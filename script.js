console.log("MedVault Clean Version Loaded");

document.addEventListener("DOMContentLoaded", function () {

  const input = document.getElementById("searchBox");
  const btn = document.getElementById("searchBtn");
  const result = document.getElementById("result");

  if (!input || !btn || !result) {
    console.error("Missing HTML elements");
    return;
  }

  async function searchDrug() {

    const query = input.value.trim().toLowerCase();

    if (!query) {
      result.innerHTML = `<div class="section"><h3>⚠️ Enter a drug name</h3></div>`;
      return;
    }

    result.innerHTML = `<div class="section"><h3>⏳ Loading...</h3></div>`;

    try {

      const response = await fetch("drugs.json");

      if (!response.ok) {
        throw new Error("Cannot load drugs.json (check file location)");
      }

      const drugs = await response.json();

      const drug = drugs.find(d =>
        d.name.toLowerCase().includes(query)
      );

      if (!drug) {
        result.innerHTML = `<div class="section"><h2>❌ Not Found</h2></div>`;
        return;
      }

      const organList = drug.organEffect
        ? drug.organEffect.map(x => `<li>${x}</li>`).join("")
        : "<li>N/A</li>";

      result.innerHTML = `
        <div class="drug-header">
          <h2>💊 ${drug.name}</h2>
          <p class="drug-class">${drug.classification || "N/A"}</p>
        </div>

        <div class="section">
          <h3>🧬 Family</h3>
          <p>${drug.family || "N/A"}</p>
        </div>

        <div class="section">
          <h3>💉 Dose</h3>
          <p>${drug.dose || "N/A"}</p>
        </div>

        <div class="section">
          <h3>🧠 System</h3>
          <p><b>Primary:</b> ${drug.system?.primary || "N/A"}</p>
          <p><b>Secondary:</b> ${drug.system?.secondary || "N/A"}</p>
        </div>

        <div class="section">
          <h3>🫀 Organ Effects</h3>
          <ul>${organList}</ul>
        </div>

        <div class="section">
          <h3>📖 Introduction</h3>
          <p>${drug.introduction || "N/A"}</p>
        </div>

        <div class="section">
          <h3>⚙️ Mechanism</h3>
          <p>${drug.mechanism || "N/A"}</p>
        </div>

        <div class="section">
          <h3>🏥 Uses</h3>
          <p>${drug.uses || "N/A"}</p>
        </div>

        <div class="section">
          <h3>🚫 Contraindications</h3>
          <p>${drug.contraindications || "N/A"}</p>
        </div>

        <div class="section">
          <h3>⚠️ Adverse Effects</h3>
          <p>${drug.adverseEffects || "N/A"}</p>
        </div>
      `;

    } catch (error) {

      console.error(error);

      result.innerHTML = `
        <div class="section">
          <h2>⚠️ Error</h2>
          <p>Unable to load drugs.json</p>
        </div>
      `;
    }
  }

  btn.addEventListener("click", searchDrug);

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") searchDrug();
  });

});