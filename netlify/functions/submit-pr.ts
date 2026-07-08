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
    const { docId, fileName, newContent, summary, pinned, icon, color } = body;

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

    // 1. Get latest main branch SHA
    const { data: refData } = await octokit.rest.git.getRef({
      owner,
      repo,
      ref: "heads/main",
    });
    const baseSha = refData.object.sha;

    // 2. Create new branch
    const timestamp = Date.now();
    const branchName = `editor-update-${docId}-${timestamp}`;
    await octokit.rest.git.createRef({
      owner,
      repo,
      ref: `refs/heads/${branchName}`,
      sha: baseSha,
    });

    // 3. Get current file SHA (required by GitHub API to update an existing file)
    let fileSha: string | undefined;
    try {
      const { data: fileData } = await octokit.rest.repos.getContent({
        owner,
        repo,
        path: filePath,
        ref: branchName,
      });
      if (!Array.isArray(fileData) && fileData.type === "file") {
        fileSha = fileData.sha;
      }
    } catch (e: any) {
      // 404 means the file doesn't exist yet, which is fine if it's a new file
      if (e.status !== 404) {
        throw e;
      }
    }

    // 4. Commit assets to the new branch if any
    const assetsData: { name: string, content: string }[] = body.assetsData || [];
    for (const asset of assetsData) {
      const assetPath = `public/images/uploads/${asset.name}`;
      
      // Check if asset already exists
      let assetSha: string | undefined;
      try {
        const { data: fileData } = await octokit.rest.repos.getContent({
          owner, repo, path: assetPath, ref: branchName,
        });
        if (!Array.isArray(fileData) && fileData.type === "file") {
          assetSha = fileData.sha;
        }
      } catch (e: any) {
        if (e.status !== 404) throw e;
      }

      await octokit.rest.repos.createOrUpdateFileContents({
        owner,
        repo,
        path: assetPath,
        message: `Upload asset ${asset.name}`,
        content: asset.content, // already base64 from client
        branch: branchName,
        sha: assetSha,
      });
    }

    // 5. Commit markdown file to the new branch
    await octokit.rest.repos.createOrUpdateFileContents({
      owner,
      repo,
      path: filePath,
      message: summary || `Update ${fileName}`,
      content: Buffer.from(newContent).toString("base64"),
      branch: branchName,
      sha: fileSha,
    });

    // 5. Create Pull Request
    const { data: pr } = await octokit.rest.pulls.create({
      owner,
      repo,
      title: summary || `Update ${fileName} via Web Editor`,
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
