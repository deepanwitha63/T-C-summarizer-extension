function findRedFlags() {
  const text = document.body.innerText.toLowerCase();
  let findings = [];

  // 📍 1. Privacy & Tracking
  if (text.includes("location") || text.includes("gps") || text.includes("geolocation")) {
    findings.push("📍 **Location Tracking:** They track where you are physically.");
  }
  if (text.includes("third parties") || text.includes("affiliates") || text.includes("partners")) {
    findings.push("🤝 **Data Sharing:** They share your info with other companies.");
  }
  if (text.includes("browsing history") || text.includes("tracking pixels") || text.includes("cookies")) {
    findings.push("👁️ **Activity Watch:** They follow what you do on other websites.");
  }

  // 💰 2. Money & Subscriptions (Crucial for students!)
  if (text.includes("automatic renewal") || text.includes("auto-renew") || text.includes("recurring")) {
    findings.push("💳 **Auto-Pay:** They will charge your card automatically every month.");
  }
  if (text.includes("no refund") || text.includes("non-refundable")) {
    findings.push("💸 **No Refunds:** Once you pay, your money is gone.");
  }
  if (text.includes("free trial") && text.includes("credit card")) {
    findings.push("⚠️ **Trial Trap:** They need a card for a 'free' trial (don't forget to cancel!).");
  }

  // ⚖️ 3. Legal & Rights
  if (text.includes("waive") || text.includes("class action")) {
    findings.push("⚖️ **Legal Limits:** You are giving up your right to sue them in court.");
  }
  if (text.includes("ownership") || text.includes("license to use your content")) {
    findings.push("📸 **Content Ownership:** They can use your photos/posts however they want.");
  }

  // 🗑️ 4. The "Hard to Leave" Trap
  if (text.includes("delete your account") && (text.includes("contact us") || text.includes("email us"))) {
    findings.push("🚪 **Hard to Exit:** You can't delete your account easily; you have to email them.");
  }

  // 🛑 5. Selling Data (The Big One)
  if (text.includes("sell") || text.includes("sale of personal information") || text.includes("monetize")) {
    findings.push("🛑 **DATA FOR SALE:** This company explicitly sells your personal data.");
  }

  // Return the list or a "Safe" message
  return findings.length > 0 ? findings : ["✅ No major red flags found! (Still, stay alert)"];
}

findRedFlags();