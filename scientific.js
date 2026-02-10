document.addEventListener("DOMContentLoaded", () => {

  /*DISPLAY*/
  const display = document.getElementById("enter");
  let currentInput = "";

  const toRad = d => d * (Math.PI / 180);
  const safeEval = e => Function('"use strict";return(' + e + ')')();
  const format = n => (!isFinite(n) ? "Error" : +n.toFixed(10));

  /*PREVIEW*/
  const wrapper = document.createElement("div");
  wrapper.className = "input-container";

  display.parentNode.insertBefore(wrapper, display);
  wrapper.appendChild(display);

  const preview = document.createElement("div");
  preview.id = "preview";
  preview.textContent = "";
  wrapper.appendChild(preview);

  const clearPreview = () => preview.textContent = "";

  /*BUTTONS*/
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
            preview.textContent = currentInput;
            currentInput = format(
              safeEval(
                currentInput
                  .replace(/×/g, "*")
                  .replace(/÷/g, "/")
              )
            );
            display.value = currentInput;
            break;

          case "%":
            preview.textContent = currentInput + "%";
            currentInput = format(currentInput / 100);
            display.value = currentInput;
            break;

          case "sin":
            preview.textContent = `sin(${currentInput})`;
            currentInput = format(Math.sin(toRad(currentInput)));
            display.value = currentInput;
            break;

          case "cos":
            preview.textContent = `cos(${currentInput})`;
            currentInput = format(Math.cos(toRad(currentInput)));
            display.value = currentInput;
            break;

          case "tan":
            preview.textContent = `tan(${currentInput})`;
            currentInput = format(Math.tan(toRad(currentInput)));
            display.value = currentInput;
            break;

          case "log":
            preview.textContent = `log(${currentInput})`;
            currentInput = format(Math.log10(currentInput));
            display.value = currentInput;
            break;

          case "√":
            preview.textContent = `√(${currentInput})`;
            currentInput = format(Math.sqrt(currentInput));
            display.value = currentInput;
            break;

          case "x²":
            preview.textContent = `(${currentInput})²`;
            currentInput = format(currentInput ** 2);
            display.value = currentInput;
            break;

          case "π":
            currentInput += Math.PI;
            display.value = currentInput;
            break;

          case "e":
            currentInput += Math.E;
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

  /*CAL BUTTON*/
  const calBtn = document.getElementById("hexacal");
  if (calBtn) {
    calBtn.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  /*NOTES*/
  const notesBtn = document.getElementById("pich");
  const notesPanel = document.getElementById("notes-panel");
  const closeNotes = document.getElementById("close-notes");
  const notesArea = document.getElementById("notes-area");

  // for restore notes
  notesArea.value = sessionStorage.getItem("calc_notes") || "";

  notesArea.addEventListener("input", () => {
    sessionStorage.setItem("calc_notes", notesArea.value);
  });

  notesBtn.addEventListener("click", () => {
    notesPanel.classList.add("open");
  });

  closeNotes.addEventListener("click", () => {
    notesPanel.classList.remove("open");
  });

});
