import { onCall, HttpsError } from "firebase-functions/v2/https";
import { setGlobalOptions } from "firebase-functions/v2";
import { assertCanEdit } from "./admin";

export {
  syncUserClaims,
  completePasswordReset,
  adminListUsers,
  adminCreateUser,
  adminUpdateUser,
  adminForcePasswordReset,
  adminDeleteUser,
  demoLogin,
} from "./admin";

// Set region to London
setGlobalOptions({ region: "europe-west2" });

export const submitpr = onCall({ cors: true }, async (request) => {
  console.log("=== Function Triggered ===");
  await assertCanEdit(request);

  try {

    console.log("Validating inputs...");
    const { changes, assetsData, authorName, commitMessage } = request.data;

    if (!changes || !Array.isArray(changes) || changes.length === 0) {
      console.error("Missing changes array");
      throw new HttpsError("invalid-argument", "Missing required fields: changes array");
    }

    console.log(`Processing ${changes.length} changes and ${assetsData?.length || 0} assets`);

    if (process.env.DEMO_MODE === 'true') {
      console.log("DEMO_MODE is enabled: skipping GitHub PR creation.");
      return {
        simulated: true,
        message: "In live production, this would submit a pull request to GitHub."
      };
    }

    const { GITHUB_PAT, GITHUB_OWNER, GITHUB_REPO, GITHUB_BASE_BRANCH } = process.env;

    if (!GITHUB_PAT || !GITHUB_OWNER || !GITHUB_REPO) {
      throw new HttpsError("internal", "Server configuration error: Missing GitHub credentials");
    }

    console.log("Initializing Octokit...");
    const { Octokit } = require("@octokit/rest") as typeof import("@octokit/rest");
    const octokit = new Octokit({ auth: GITHUB_PAT });
    const owner = GITHUB_OWNER;
    const repo = GITHUB_REPO;
    const baseBranch = GITHUB_BASE_BRANCH || "main";

    console.log(`Fetching latest commit for branch: ${baseBranch}...`);
    // 1. Get latest base branch SHA
    const { data: refData } = await octokit.rest.git.getRef({
      owner,
      repo,
      ref: `heads/${baseBranch}`,
    });
    const baseSha = refData.object.sha;

    console.log("Fetching commit details...");
    // Fetch the commit to get its tree SHA
    const { data: commit } = await octokit.rest.git.getCommit({
      owner,
      repo,
      commit_sha: baseSha,
    });

    console.log("Fetching base tree...");
    // Fetch the base tree to verify which files exist
    const { data: baseTree } = await octokit.rest.git.getTree({
      owner,
      repo,
      tree_sha: commit.tree.sha,
      recursive: "true",
    });
    const existingPaths = new Set(baseTree.tree.map((t: any) => t.path));

    // 2. Prepare blobs for assets and markdown files
    const tree: any[] = [];
    const assets: { name: string, content: string }[] = assetsData || [];
    
    for (const asset of assets) {
      const assetPath = `public/images/uploads/${asset.name}`;
      const { data: blob } = await octokit.rest.git.createBlob({
        owner,
        repo,
        content: asset.content,
        encoding: "base64",
      });
      tree.push({
        path: assetPath,
        mode: "100644",
        type: "blob",
        sha: blob.sha,
      });
    }

    for (const change of changes) {
      const normalizedPath = change.path?.replace(/\\/g, '/');
      const normalizedNewPath = change.newPath?.replace(/\\/g, '/');

      if (change.type === 'DELETE_FILE') {
        const fullPath = `public/docs/${normalizedPath}`;
        if (existingPaths.has(fullPath)) {
          tree.push({
            path: fullPath,
            mode: "100644",
            type: "blob",
            sha: null,
          });
        }
      } else if (change.type === 'MOVE_ITEM') {
        const fullPath = `public/docs/${normalizedPath}`;
        if (existingPaths.has(fullPath)) {
          tree.push({
            path: fullPath,
            mode: "100644",
            type: "blob",
            sha: null,
          });
        }
        if (change.content !== undefined) {
          const { data: mdBlob } = await octokit.rest.git.createBlob({
            owner,
            repo,
            content: Buffer.from(change.content).toString("base64"),
            encoding: "base64",
          });
          tree.push({
            path: `public/docs/${normalizedNewPath}`,
            mode: "100644",
            type: "blob",
            sha: mdBlob.sha,
          });
        }
      } else if (change.content !== undefined) {
        const { data: mdBlob } = await octokit.rest.git.createBlob({
          owner,
          repo,
          content: Buffer.from(change.content).toString("base64"),
          encoding: "base64",
        });
        tree.push({
          path: `public/docs/${normalizedPath}`,
          mode: "100644",
          type: "blob",
          sha: mdBlob.sha,
        });
      }
    }

    console.log("Creating new tree...");
    // 3. Create a new Tree extending the base branch
    const { data: newTree } = await octokit.rest.git.createTree({
      owner,
      repo,
      base_tree: baseSha,
      tree,
    });

    console.log("Creating commit...");
    // 4. Create a single Commit
    let finalCommitMessage = commitMessage || `Update workspace`;
    if (authorName) {
      finalCommitMessage += `\n\nSubmitted by: ${authorName}`;
    }

    const { data: newCommit } = await octokit.rest.git.createCommit({
      owner,
      repo,
      message: finalCommitMessage,
      tree: newTree.sha,
      parents: [baseSha],
    });

    // 5. Create new branch pointing to the new commit
    const timestamp = Date.now();
    const branchName = `editor-workspace-${timestamp}`;
    console.log(`Creating branch: ${branchName}...`);
    await octokit.rest.git.createRef({
      owner,
      repo,
      ref: `refs/heads/${branchName}`,
      sha: newCommit.sha,
    });

    console.log("Creating Pull Request...");
    // 6. Create Pull Request
    const { data: pr } = await octokit.rest.pulls.create({
      owner,
      repo,
      title: finalCommitMessage,
      head: branchName,
      base: baseBranch,
      body: `Automated PR generated from workspace staging area.\n\nChanges included:\n${changes.map((c: any) => `- ${c.type}: ${c.path}`).join('\n')}\n\nPlease review the changes before merging.`,
    });

    console.log("Pull Request created successfully:", pr.html_url);
    return {
      message: "Pull Request created successfully",
      prUrl: pr.html_url,
      prNumber: pr.number
    };
  } catch (error: any) {
    console.error("=== ERROR in submitpr ===", error);
    if (error instanceof HttpsError) {
      throw error;
    }
    throw new HttpsError("internal", error.message || "Failed to create Pull Request");
  }
});
