/* DevSnippet — copy buttons for code snippets.
   Works with the full markup (.dev-header / .dev-code / .copy-btn ...) and with the
   plain markup used in articles: <div class="dev-snippet"><pre><code>...</code></pre></div>
   For plain markup a header with Copy (and "Copy & Run" when data-run="true") is added. */
document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".dev-snippet").forEach(snippet => {

    const codeBlock = snippet.querySelector(".dev-code") || snippet.querySelector("pre");
    if (!codeBlock) return;

    let copyBtn = snippet.querySelector(".copy-btn");
    let runBtn = snippet.querySelector(".run-btn");
    const linuxBtn = snippet.querySelector(".linux-btn");
    const macBtn = snippet.querySelector(".mac-btn");

    // Plain markup: build the header and buttons.
    if (!copyBtn && !runBtn && !linuxBtn && !macBtn) {
      const header = document.createElement("div");
      header.className = "dev-header";
      const title = document.createElement("span");
      title.className = "dev-title";
      title.textContent = "Code";
      const actions = document.createElement("div");
      actions.className = "dev-actions";
      copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-btn";
      copyBtn.textContent = "Copy";
      actions.appendChild(copyBtn);
      if (snippet.dataset.run === "true") {
        runBtn = document.createElement("button");
        runBtn.type = "button";
        runBtn.className = "run-btn";
        runBtn.textContent = "Copy & Run";
        actions.appendChild(runBtn);
      }
      header.appendChild(title);
      header.appendChild(actions);
      snippet.insertBefore(header, snippet.firstChild);
    }

    function snippetText() {
      // Skip a leading "File: /path" caption so only the code is copied.
      return codeBlock.innerText.replace(/^\s*File:[^\n]*\n/, "").trim();
    }

    function copyCode(btn, label) {
      const text = snippetText();
      const done = () => { btn.innerText = "Copied!"; setTimeout(() => btn.innerText = label, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {});
      }
    }

    if (copyBtn) copyBtn.addEventListener("click", () => copyCode(copyBtn, "Copy"));

    if (runBtn) {
      runBtn.addEventListener("click", () => {
        const text = snippetText();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(() => {});
        runBtn.innerText = "Ready to Run ✓";
        setTimeout(() => runBtn.innerText = "Copy & Run", 2000);
      });
    }

    if (linuxBtn) linuxBtn.addEventListener("click", () => copyCode(linuxBtn, linuxBtn.innerText));
    if (macBtn) macBtn.addEventListener("click", () => copyCode(macBtn, macBtn.innerText));

  });

});
