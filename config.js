/* Workshop settings. Edit this file only. */
window.WORKSHOP_CONFIG = {
  // Standalone hosting: paste your Firebase web config here (must include databaseURL).
  // Leave null inside Claude (the room uses Claude's own database) or for demo mode.
  firebase: {
    apiKey: "AIzaSyAToAxY9fYQO4ISRAtHFHtweqygtWI7DfY",
    authDomain: "leak-hunt-283fa.firebaseapp.com",
    databaseURL: "https://leak-hunt-283fa-default-rtdb.firebaseio.com",
    projectId: "leak-hunt-283fa",
    storageBucket: "leak-hunt-283fa.firebasestorage.app",
    messagingSenderId: "112717693398",
    appId: "1:112717693398:web:3884457ea0f4ab65b0a477"
  },
  // A new name gives a clean room, e.g. "cio-roundtable-dec".
  sessionId: "cio-roundtable-v2",
  // Facilitator PIN for #host on the standalone version. Inside Claude, only you (the owner/editors) see the controls.
  hostPin: "138136",
  // The link the QR code opens. Leave empty to use this page's own address.
  joinUrl: "",
  title: "Use-Case Discovery Workshop",
  subtitle: "Finding your next AI & automation win",
  hostedBy: "Hosted by Redington with SapphireUno, MYSTiQUE AI and Qumulo",
  currency: "AED",
  // The pulse poll groups its topics under the speaker who covers them. Edit the wording freely.
  speakers: [
    { name: "SapphireUno", area: "Procure-to-pay & healthcare", topics: ["Invoices and approvals done by hand", "Claims and patient paperwork", "Vendor onboarding and compliance checks"] },
    { name: "MYSTiQUE AI", area: "Logistics & supply chain", topics: ["No live view from order to delivery", "Stock-outs and demand planning", "Proof of delivery and customs paperwork"] },
    { name: "Qumulo", area: "Data & infrastructure", topics: ["Data scattered across systems", "Storage growing faster than budget", "Data not ready for AI"] }
  ]
};
