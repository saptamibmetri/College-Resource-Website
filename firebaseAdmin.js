require("dotenv").config();

const {
  initializeApp,
  cert,
  getApps
} = require("firebase-admin/app");

const {
  getAuth
} = require("firebase-admin/auth");


// =====================================================
// FIREBASE ADMIN INITIALIZATION
// =====================================================

if (getApps().length === 0) {

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  // Check that environment variables exist
  if (!projectId) {
    throw new Error(
      "FIREBASE_PROJECT_ID is missing from .env"
    );
  }

  if (!clientEmail) {
    throw new Error(
      "FIREBASE_CLIENT_EMAIL is missing from .env"
    );
  }

  if (!privateKey) {
    throw new Error(
      "FIREBASE_PRIVATE_KEY is missing from .env"
    );
  }

  initializeApp({

    credential: cert({

      projectId: projectId,

      clientEmail: clientEmail,

      privateKey: privateKey.replace(
        /\\n/g,
        "\n"
      )

    })

  });

  console.log(
    "Firebase Admin initialized for project:",
    projectId
  );

}


// =====================================================
// EXPORT AUTH
// =====================================================

const adminAuth = getAuth();

module.exports = adminAuth;