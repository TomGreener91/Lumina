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
    const { docId, fileName, newContent, summary, pinned, icon, color, authorName, commitMessage } = body;

    if (!docId || !fileName || newContent === undefined) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields" }),
      };
    }

    const { GITHUB_PAT, GITHUB_OWNER, GITHUB_REPO } = process.env;

    if (!GITHUB_PAT || !GITHUB_OWNER || !GITHUB_REPO) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Server configuration error: Missing GitHub credentials" }),
      };
    }

    const octokit = new Octokit({ auth: GITHUB_PAT });
    const owner = GITHUB_OWNER;
    const repo = GITHUB_REPO;
    const filePath = `public/docs/${fileName}`;

    // 1. Get latest main branch SHA (this is a commit SHA)
    const { data: refData } = await octokit.rest.git.getRef({
      owner,
      repo,
      ref: "heads/main",
    });
    const baseSha = refData.object.sha;

    // 2. Prepare blobs for assets and markdown file
    const tree: any[] = [];
    const assetsData: { name: string, content: string }[] = body.assetsData || [];
    
    for (const asset of assetsData) {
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

    const { data: mdBlob } = await octokit.rest.git.createBlob({
      owner,
      repo,
      content: Buffer.from(newContent).toString("base64"),
      encoding: "base64",
    });
    tree.push({
      path: filePath,
      mode: "100644",
      type: "blob",
      sha: mdBlob.sha,
    });

    // 3. Create a new Tree extending the base branch
    const { data: newTree } = await octokit.rest.git.createTree({
      owner,
      repo,
      base_tree: baseSha,
      tree,
    });

    // 4. Create a single Commit
    let finalCommitMessage = commitMessage || summary || `Update ${fileName}`;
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
    const branchName = `editor-update-${docId}-${timestamp}`;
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
      base: "main",
      body: `Automated PR generated from web editor for \`${fileName}\`.\n\n**Metadata Changes:**\n- Pinned: ${pinned}\n- Icon: ${icon || 'None'}\n- Color: ${color || 'None'}\n\nPlease review the changes before merging.`,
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
