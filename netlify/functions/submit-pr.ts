import { Handler } from "@netlify/functions";
import { Octokit } from "@octokit/rest";

export const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { changes, assetsData, authorName, commitMessage } = body;

    if (!changes || !Array.isArray(changes) || changes.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields: changes array" }),
      };
    }

    const { GITHUB_PAT, GITHUB_OWNER, GITHUB_REPO, GITHUB_BASE_BRANCH } = process.env;

    if (!GITHUB_PAT || !GITHUB_OWNER || !GITHUB_REPO) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Server configuration error: Missing GitHub credentials" }),
      };
    }

    const octokit = new Octokit({ auth: GITHUB_PAT });
    const owner = GITHUB_OWNER;
    const repo = GITHUB_REPO;
    const baseBranch = GITHUB_BASE_BRANCH || "main";

    // 1. Get latest base branch SHA (this is a commit SHA)
    const { data: refData } = await octokit.rest.git.getRef({
      owner,
      repo,
      ref: `heads/${baseBranch}`,
    });
    const baseSha = refData.object.sha;

    // Fetch the commit to get its tree SHA
    const { data: commit } = await octokit.rest.git.getCommit({
      owner,
      repo,
      commit_sha: baseSha,
    });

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
            sha: null, // sha: null deletes the file
          });
        }
      } else if (change.type === 'MOVE_ITEM') {
        // delete old path
        const fullPath = `public/docs/${normalizedPath}`;
        if (existingPaths.has(fullPath)) {
          tree.push({
            path: fullPath,
            mode: "100644",
            type: "blob",
            sha: null,
          });
        }
        // we assume content is provided for the new path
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
        // Create or update file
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

    // 3. Create a new Tree extending the base branch
    const { data: newTree } = await octokit.rest.git.createTree({
      owner,
      repo,
      base_tree: baseSha,
      tree,
    });

    // 4. Create a single Commit
    let finalCommitMessage = commitMessage || `Update workspace workspace`;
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
    await octokit.rest.git.createRef({
      owner,
      repo,
      ref: `refs/heads/${branchName}`,
      sha: newCommit.sha,
    });

    // 6. Create Pull Request
    const { data: pr } = await octokit.rest.pulls.create({
      owner,
      repo,
      title: finalCommitMessage,
      head: branchName,
      base: baseBranch,
      body: `Automated PR generated from workspace staging area.\n\nChanges included:\n${changes.map((c: any) => `- ${c.type}: ${c.path}`).join('\n')}\n\nPlease review the changes before merging.`,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ 
        message: "Pull Request created successfully",
        prUrl: pr.html_url,
        prNumber: pr.number
      }),
    };
  } catch (error: any) {
    console.error("Error creating PR:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: "Failed to create Pull Request", 
        details: error.message 
      }),
    };
  }
};
