#!/usr/bin/env node
/**
 * Bootstrap or revoke admin role for a Firebase user in Firestore (users/{uid}).
 *
 * Usage:
 *   npm run grant-admin -- <email> [path-to-service-account.json] [--revoke]
 *
 * If [path-to-service-account.json] is omitted, GOOGLE_APPLICATION_CREDENTIALS
 * or Application Default Credentials (gcloud auth application-default login)
 * will be used.
 */

const fs = require("fs");
const path = require("path");
const { createRequire } = require("module");

const functionsPkgPath = path.resolve(__dirname, "..", "package.json");
const requireFromFunctions = createRequire(functionsPkgPath);
const admin = requireFromFunctions("firebase-admin");

function printUsage() {
  console.log("Usage:");
  console.log("  npm run grant-admin -- <email> [path-to-service-account.json] [--revoke]");
  console.log("");
  console.log("Examples:");
  console.log("  npm run grant-admin -- you@example.com ./service-account.json");
  console.log("  npm run grant-admin -- you@example.com --revoke");
}

function getDefaultProjectId() {
  try {
    const firebasercPath = path.resolve(__dirname, "..", "..", ".firebaserc");
    if (fs.existsSync(firebasercPath)) {
      const rc = JSON.parse(fs.readFileSync(firebasercPath, "utf-8"));
      return rc?.projects?.default;
    }
  } catch {
    // Ignore .firebaserc read errors
  }
  return undefined;
}

async function main() {
  const args = process.argv.slice(2);
  const revoke = args.includes("--revoke");
  const positional = args.filter((a) => a !== "--revoke");

  const email = positional[0];
  const serviceAccountArg = positional[1];

  if (!email) {
    printUsage();
    process.exit(1);
  }

  try {
    if (serviceAccountArg) {
      const resolvedPath = path.resolve(process.cwd(), serviceAccountArg);
      if (!fs.existsSync(resolvedPath)) {
        console.error(`Service account file not found: ${resolvedPath}`);
        process.exit(1);
      }
      const serviceAccount = JSON.parse(fs.readFileSync(resolvedPath, "utf-8"));
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } else {
      const projectId = process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || getDefaultProjectId();
      admin.initializeApp({
        credential: admin.credential.applicationDefault(),
        ...(projectId ? { projectId } : {}),
      });
    }

    const auth = admin.auth();
    const db = admin.firestore();
    const user = await auth.getUserByEmail(email);
    const nextRole = revoke ? "editor" : "admin";

    await db
      .collection("users")
      .doc(user.uid)
      .set(
        {
          email: user.email || email,
          displayName: user.displayName || "",
          role: nextRole,
          disabled: user.disabled,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

    console.log(
      `Success! Updated Firestore users/${user.uid} (${user.email}) role to "${nextRole}".`
    );
  } catch (err) {
    console.error("Failed to update user role:", err?.message || err);
    console.error("");
    console.error("Ensure Firebase Admin credentials are available:");
    console.error("  1. Download a service account key JSON from Firebase Console -> Project Settings -> Service accounts, and pass its path:");
    console.error("     npm run grant-admin -- your@email.com ./service-account.json");
    console.error("  2. Or set GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json");
    console.error("  3. Or run: gcloud auth application-default login");
    process.exit(1);
  }
}

main();
