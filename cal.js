document.addEventListener("DOMContentLoaded", () => {

  /* ================= DISPLAY & LOGIC ================= */
  const display = document.getElementById("enter");
  let currentInput = "";

  const safeEval = e => Function('"use strict";return(' + e + ')')();
  const format = n => !isFinite(n) ? "Error" : parseFloat(n.toFixed(10)).toString();

  /* ================= PREVIEW (MATCH SCIENTIFIC.JS) ================= */
  let wrapper = display.parentElement;

  if (!wrapper.classList.contains("input-container")) {
    wrapper = document.createElement("div");
    wrapper.className = "input-container";
    display.parentNode.insertBefore(wrapper, display);
    wrapper.appendChild(display);
  }

  let preview = document.getElementById("preview");
  if (!preview) {
    preview = document.createElement("div");
    preview.id = "preview";
    preview.textContent = "";
    wrapper.appendChild(preview);
  }

  const clearPreview = () => preview.textContent = "";

  /* ================= BUTTONS ================= */
  document.querySelectorAll(".btn, .btnl").forEach(btn => {
    btn.addEventListener("click", () => {
      const v = btn.innerText.trim();

      try {
        switch (v) {
          case "AC":
            currentInput = "";
            display.value = "";
            clearPreview();
            break;

          case "DEL":
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
            break;

          case "=":
            if (!currentInput) return;
            preview.textContent = currentInput;
            currentInput = format(
              safeEval(currentInput.replace(/×/g, "*").replace(/÷/g, "/"))
            );
            display.value = currentInput;
            break;

          case "%":
            if (!currentInput) return;
            preview.textContent = currentInput + "%";
            currentInput = format(currentInput / 100);
            display.value = currentInput;
            break;

          default:
            currentInput += v;
            display.value = currentInput;
        }
      } catch {
        display.value = "Error";
        currentInput = "";
        clearPreview();
      }
    });
  });

  /* ================= FS → SCIENTIFIC ================= */
  const fsBtn = document.getElementById("hexa");
  if (fsBtn) {
    fsBtn.addEventListener("click", () => {
      window.location.href = "scientific.html";
    });
  }

  /* ================= NOTES (MATCH SCIENTIFIC.JS) ================= */
  const notesBtn = document.getElementById("pich");
  const notesPanel = document.getElementById("notes-panel");
  const notesArea = document.getElementById("notes-area");
  const closeNotes = document.getElementById("close-notes");

  if (notesPanel) notesPanel.classList.remove("open");

  if (notesArea) {
    notesArea.value = sessionStorage.getItem("calc_notes") || "";
    notesArea.addEventListener("input", () => {
      sessionStorage.setItem("calc_notes", notesArea.value);
    });
  }

  if (notesBtn && notesPanel) {
    notesBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      notesPanel.classList.toggle("open");
    });
  }

  if (closeNotes && notesPanel) {
    closeNotes.addEventListener("click", () => {
      notesPanel.classList.remove("open");
    });
  }

  document.addEventListener("click", (e) => {
    if (
      notesPanel &&
      notesPanel.classList.contains("open") &&
      !notesPanel.contains(e.target) &&
      e.target !== notesBtn
    ) {
      notesPanel.classList.remove("open");
    }
  });

});
