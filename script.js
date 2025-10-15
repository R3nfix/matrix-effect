const canvasElement = document.querySelector('[data-matrix-effect]');
const ctx = canvasElement.getContext('2d');
const canvasElementWidth = canvasElement.width = window.innerWidth;
const canvasElementHeight = canvasElement.height = window.innerHeight;

const str = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const matrix = str.split('');

let font = 11;
let columns = canvasElementWidth / font;
let arr = [];

for (let i = 0; i < columns; i++) {
    arr[i] = 1
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvasElementWidth, canvasElementHeight);
    ctx.fillStyle = '#0f0';
    ctx.font = font + 'px monospace';

    for (let i = 0; i < arr.length; i++) {
        let randomSymbols = matrix[Math.floor(Math.random() * matrix.length)];

        ctx.fillText(randomSymbols, i * font, arr[i] * font);

        // Разница отрисовки отдельных колонок
        if (arr[i] * font > canvasElementHeight && Math.random() > 0.975) arr[i] = 0;

        arr[i]++;
    }
}

setInterval(drawMatrix, 123);
window.addEventListener('reload', () => location.reload());