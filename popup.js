document.addEventListener("DOMContentLoaded", async () => {

  const noteInput = document.getElementById("note-input");
  const saveBtn   = document.getElementById("save-btn");
  const deleteBtn = document.getElementById("delete-btn");
  const exportBtn = document.getElementById("export-btn");
  const statusMsg = document.getElementById("status");
  const siteUrl   = document.getElementById("site-url");

  // ─── Detecta o site atual ─────────────────────────────────────
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  const url  = new URL(tabs[0].url);
  const host = url.hostname;

  siteUrl.textContent = "📌 " + host;

  // ─── Carrega nota salva ───────────────────────────────────────
  const result = await browser.storage.local.get(host);
  if (result[host]) {
    noteInput.value = result[host];
  }

  // ─── Função auxiliar para mostrar status ─────────────────────
  function showStatus(msg) {
    statusMsg.textContent = msg;
    setTimeout(() => { statusMsg.textContent = ""; }, 2000);
  }

  // ─── Salvar ───────────────────────────────────────────────────
  saveBtn.addEventListener("click", async () => {
    await browser.storage.local.set({ [host]: noteInput.value });
    showStatus("✅ Nota salva!");
  });

  // ─── Apagar ───────────────────────────────────────────────────
  deleteBtn.addEventListener("click", async () => {
    await browser.storage.local.remove(host);
    noteInput.value = "";
    showStatus("🗑️ Nota apagada!");
  });

  // ─── Exportar todas as notas como .txt ───────────────────────
  exportBtn.addEventListener("click", async () => {
    const allData = await browser.storage.local.get(null);
    const keys = Object.keys(allData);

    if (keys.length === 0) {
      showStatus("⚠️ Nenhuma nota para exportar!");
      return;
    }

    // Monta o conteúdo do arquivo
    let content = "=== QUICK NOTES — EXPORTAÇÃO ===\n\n";
    keys.forEach(site => {
      content += `🌐 ${site}\n`;
      content += `${allData[site]}\n`;
      content += "─".repeat(30) + "\n\n";
    });

    // Cria e baixa o arquivo .txt
    const blob = new Blob([content], { type: "text/plain" });
    const blobUrl = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = "quick-notes.txt";
    a.click();

    URL.revokeObjectURL(blobUrl);
    showStatus("📤 Exportado com sucesso!");
  });

});