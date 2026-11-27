const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');

const toolButtons = document.querySelectorAll('.tool-btn');
const swatches = document.querySelectorAll('.swatch');
const colorPicker = document.getElementById('colorPicker');
const lineWidthSlider = document.getElementById('lineWidth');
const widthValue = document.getElementById('widthValue');
const clearBtn = document.getElementById('clearBtn');
const downloadBtn = document.getElementById('downloadBtn');

let isDrawing = false;
let currentTool = 'brush';
let startX = 0;
let startY = 0;
let canvasSnapshot = null;

// Initialize clean white canvas
ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Tool selection
toolButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.tool-btn.active').classList.remove('active');
    btn.classList.add('active');
    currentTool = btn.dataset.tool;
  });
});

// Preset color swatches
swatches.forEach(swatch => {
  swatch.addEventListener('click', () => {
    document.querySelector('.swatch.active')?.classList.remove('active');
    swatch.classList.add('active');
    colorPicker.value = swatch.dataset.color;
  });
});

colorPicker.addEventListener('input', () => {
  document.querySelector('.swatch.active')?.classList.remove('active');
});

// Line width update
lineWidthSlider.addEventListener('input', (e) => {
  widthValue.textContent = e.target.value;
});

// Clear canvas
clearBtn.addEventListener('click', () => {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// Download drawing as PNG
downloadBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'my-drawing.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
});

// Drawing events
canvas.addEventListener('mousedown', (e) => {
  isDrawing = true;
  startX = e.offsetX;
  startY = e.offsetY;

  ctx.beginPath();
  ctx.lineWidth = lineWidthSlider.value;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = currentTool === 'eraser' ? '#ffffff' : colorPicker.value;

  canvasSnapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;

  const currentX = e.offsetX;
  const currentY = e.offsetY;

  if (currentTool === 'brush' || currentTool === 'eraser') {
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
  } else {
    ctx.putImageData(canvasSnapshot, 0, 0);

    if (currentTool === 'line') {
      drawLine(startX, startY, currentX, currentY);
    } else if (currentTool === 'rectangle') {
      drawRectangle(startX, startY, currentX, currentY);
    } else if (currentTool === 'circle') {
      drawCircle(startX, startY, currentX, currentY);
    }
  }
});

canvas.addEventListener('mouseup', () => {
  isDrawing = false;
  ctx.closePath();
});

canvas.addEventListener('mouseleave', () => {
  isDrawing = false;
});

function drawLine(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawRectangle(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
}

function drawCircle(x1, y1, x2, y2) {
  const radius = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  ctx.beginPath();
  ctx.arc(x1, y1, radius, 0, 2 * Math.PI);
  ctx.stroke();
}
