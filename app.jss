/* ===============================
   THEME TOGGLE
================================ */
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
  themeBtn.innerHTML = document.body.classList.contains("dark")
    ? '<i class="fas fa-moon"></i>'
    : '<i class="fas fa-sun"></i>';
});

/* ===============================
   MODAL CONTROL
================================ */
const modal = document.getElementById("toolModal");
const toolUI = document.getElementById("toolUI");

function openTool(id) {
  modal.style.display = "flex";
  toolUI.innerHTML = getToolUI(id);
}

function closeTool() {
  modal.style.display = "none";
  toolUI.innerHTML = "";
}

/* ===============================
   TOOL UI TEMPLATES
================================ */
function getToolUI(id) {
  switch (id) {

    case "word-counter":
      return `
        <h3>Word Counter</h3>
        <textarea id="wcText"></textarea>
        <button class="action-btn" onclick="countWords()">Count</button>
        <p id="wcResult"></p>
      `;

    case "math-solver":
      return `
        <h3>Math Solver</h3>
        <input id="mathExp" placeholder="2*(3+4)">
        <button class="action-btn" onclick="solveMath()">Solve</button>
        <p id="mathResult"></p>
      `;

    case "gpa-calculator":
      return `
        <h3>GPA Calculator</h3>
        <input id="grades" placeholder="Grades (e.g. 9,8,7)">
        <input id="credits" placeholder="Credits (e.g. 4,3,3)">
        <button class="action-btn" onclick="calcGPA()">Calculate</button>
        <p id="gpaResult"></p>
      `;

    case "text-summary":
      return `
        <h3>Text Summarizer (Basic)</h3>
        <textarea id="sumText"></textarea>
        <button class="action-btn" onclick="summarizeText()">Summarize</button>
        <p id="sumResult"></p>
      `;

    case "image-compress":
      return `
        <h3>Image Compressor</h3>
        <input type="file" id="imgComp" accept="image/*">
        <label>Target Size (KB)</label>
        <input type="number" id="targetSize" value="200">
        <button class="action-btn" onclick="compressImage()">Compress</button>
        <div id="imgCompOut"></div>
      `;

    case "image-resize":
      return `
        <h3>Image Resizer</h3>
        <input type="file" id="imgResize" accept="image/*">
        <input id="rw" placeholder="Width (px)">
        <input id="rh" placeholder="Height (px)">
        <button class="action-btn" onclick="resizeImage()">Resize</button>
        <div id="imgResizeOut"></div>
      `;

    case "image-convert":
      return `
        <h3>Image Converter</h3>
        <input type="file" id="imgConvert" accept="image/*">
        <select id="imgFormat">
          <option value="image/jpeg">JPG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp">WEBP</option>
        </select>
        <button class="action-btn" onclick="convertImage()">Convert</button>
        <div id="imgConvertOut"></div>
      `;

    case "bg-remove":
      return `
        <h3>Background Remover (Basic)</h3>
        <input type="file" id="bgImg" accept="image/*">
        <button class="action-btn" onclick="removeBG()">Remove Background</button>
        <canvas id="bgCanvas"></canvas>
        <a id="bgDownload" class="download-btn" style="display:none">Download</a>
      `;

    default:
      return `<p>Tool loading error</p>`;
  }
}

/* ===============================
   TOOL FUNCTIONS
================================ */

function countWords() {
  const text = wcText.value.trim();
  wcResult.textContent = "Words: " + (text ? text.split(/\s+/).length : 0);
}

function solveMath() {
  try {
    mathResult.textContent = eval(mathExp.value);
  } catch {
    mathResult.textContent = "Invalid expression";
  }
}

function calcGPA() {
  const g = grades.value.split(",").map(Number);
  const c = credits.value.split(",").map(Number);
  let sum = 0, total = 0;
  g.forEach((v, i) => {
    sum += v * c[i];
    total += c[i];
  });
  gpaResult.textContent = "GPA: " + (sum / total).toFixed(2);
}

function summarizeText() {
  const sentences = sumText.value.split(".");
  sumResult.textContent = sentences.slice(0, 3).join(".") + ".";
}

/* ===============================
   IMAGE TOOLS
================================ */

function compressImage() {
  const file = imgComp.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext("2d").drawImage(img, 0, 0);

    let quality = 0.9;
    let blob;

    do {
      blob = canvas.toDataURL("image/jpeg", quality);
      quality -= 0.05;
    } while ((blob.length / 1024) > targetSize.value && quality > 0.1);

    const a = document.createElement("a");
    a.href = blob;
    a.download = "compressed.jpg";
    a.className = "download-btn";
    a.textContent = "Download Image";
    imgCompOut.innerHTML = "";
    imgCompOut.appendChild(a);
  };
  img.src = URL.createObjectURL(file);
}

function resizeImage() {
  const file = imgResize.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = rw.value;
    canvas.height = rh.value;
    canvas.getContext("2d").drawImage(img, 0, 0, rw.value, rh.value);
    const a = document.createElement("a");
    a.href = canvas.toDataURL();
    a.download = "resized.png";
    a.className = "download-btn";
    a.textContent = "Download Image";
    imgResizeOut.innerHTML = "";
    imgResizeOut.appendChild(a);
  };
  img.src = URL.createObjectURL(file);
}

function convertImage() {
  const file = imgConvert.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext("2d").drawImage(img, 0, 0);
    const a = document.createElement("a");
    a.href = canvas.toDataURL(imgFormat.value);
    a.download = "converted";
    a.className = "download-btn";
    a.textContent = "Download Image";
    imgConvertOut.innerHTML = "";
    imgConvertOut.appendChild(a);
  };
  img.src = URL.createObjectURL(file);
}

/* ===============================
   BASIC BG REMOVER
================================ */

function removeBG() {
  const file = bgImg.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = () => {
    const canvas = bgCanvas;
    const ctx = canvas.getContext("2d");
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;

    for (let i = 0; i < d.length; i += 4) {
      if (d[i] > 200 && d[i+1] > 200 && d[i+2] > 200) {
        d[i+3] = 0;
      }
    }

    ctx.putImageData(imgData, 0, 0);

    bgDownload.href = canvas.toDataURL("image/png");
    bgDownload.download = "bg-removed.png";
    bgDownload.style.display = "inline-block";
    bgDownload.textContent = "Download Image";
  };
  img.src = URL.createObjectURL(file);
}
