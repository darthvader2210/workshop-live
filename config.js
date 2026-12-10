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
  sessionId: "cio-roundtable",
  // Facilitator PIN for #host on the standalone version. Inside Claude, only you (the owner/editors) see the controls.
  hostPin: "138136",
  // The link the QR code opens. Leave empty to use this page's own address.
  joinUrl: "",
  title: "Use-Case Discovery Workshop",
  subtitle: "Finding your next AI & automation win",
  hostedBy: "Hosted by Redington with SapphireUno, MYSTiQUE AI and Qumulo",
  currency: "AED",
  experts: [
    { name: "SapphireUno", focus: "Procure-to-pay & healthcare", q: "Where do invoices, approvals, claims or patient paperwork slow you down?" },
    { name: "MYSTiQUE AI", focus: "Logistics & supply chain", q: "Where do you lose visibility, time or money between order and delivery?" },
    { name: "Qumulo", focus: "Data & infrastructure", q: "Is your data AI-ready? Where is it stored, how fast is it growing, what blocks access?" }
  ],
  pollOptions: [
    "Manual invoice & approval processing", "Claims & patient paperwork", "Order-to-delivery visibility",
    "Inventory & demand planning", "Data scattered across systems", "Data growth & storage cost",
    "Slow reporting & decisions", "Customer service load", "Compliance & audit effort", "AI pilots that never scale"
  ]
};
