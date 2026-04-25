const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;
const centerX = width / 2;
const centerY = height / 2;

// --- VARIABLES PARA EL RELOJ ---
let animacionReloj = null;
let offsetTiempo = 0; // Guarda la diferencia en milisegundos entre la hora real y la manual

// Detiene la animación del reloj para que no borre las demás figuras
function detenerReloj() {
    if (animacionReloj) {
        cancelAnimationFrame(animacionReloj);
        animacionReloj = null;
    }
}

// --- FUNCIONES BÁSICAS DE DIBUJO ---

function clearCanvas() {
    detenerReloj();
    ctx.clearRect(0, 0, width, height);
}

function drawPoint(x, y, radius = 3, color = 'red') {
    detenerReloj();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}

function drawLine(x1, y1, x2, y2, color = 'black', lineWidth = 2) {
    detenerReloj();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
}

function drawRectangle(x, y, w, h, color = 'black') {
    detenerReloj();
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, radius, color = 'black') {
    detenerReloj();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}

function drawTriangle(x1, y1, x2, y2, x3, y3, fillColor = null, strokeColor = 'black', lineWidth = 2) {
    detenerReloj();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = strokeColor;
    ctx.stroke();
    if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
    }
}

function drawPolygon(points, fillColor = null, strokeColor = 'black', lineWidth = 2) {
    detenerReloj();
    if (points.length < 3) return;
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath();
    
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = strokeColor;
    ctx.stroke();
    
    if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
    }
}

function drawText(text, x, y, color = 'black', font = '20px Arial') {
    detenerReloj();
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, x, y);
}

function drawImage(x, y, w, h) {
    detenerReloj();
    const img = new Image();
    img.src = './images/imagen1.jpg'; // Asegúrate de que esta ruta sea correcta
    img.onload = () => {
        ctx.drawImage(img, x, y, w, h);
    }
}

// --- ESTRELLA Y EJES ---

function drawEstrella() {
    detenerReloj();
    ctx.clearRect(0, 0, width, height); // Limpiar lienzo primero

    // 1. Dibujar Ejes X e Y
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Textos de los Ejes
    ctx.fillStyle = 'black';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('X', width - 20, centerY - 10);
    ctx.fillText('Y', centerX + 10, 20);
    ctx.fillText('-X', 20, centerY - 10);
    ctx.fillText('-Y', centerX + 10, height - 20);

    // 2. Dibujar Estrella (Astroide)
    const tamaño = Math.min(centerX, centerY) * 0.8; 
    const lineas = 25; 
    const paso = tamaño / lineas;

    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    for (let i = 0; i <= lineas; i++) {
        let distanciaX = i * paso;
        let distanciaY = tamaño - distanciaX;

        ctx.moveTo(centerX + distanciaX, centerY); // Cuadrante 1
        ctx.lineTo(centerX, centerY - distanciaY);
        ctx.moveTo(centerX - distanciaX, centerY); // Cuadrante 2
        ctx.lineTo(centerX, centerY - distanciaY);
        ctx.moveTo(centerX - distanciaX, centerY); // Cuadrante 3
        ctx.lineTo(centerX, centerY + distanciaY);
        ctx.moveTo(centerX + distanciaX, centerY); // Cuadrante 4
        ctx.lineTo(centerX, centerY + distanciaY);
    }
    ctx.stroke(); 
}

// --- LÓGICA DEL RELOJ ANIMADO ---

function aplicarHoraManual() {
    const h = parseInt(document.getElementById('inputH').value) || 0;
    const m = parseInt(document.getElementById('inputM').value) || 0;
    const s = parseInt(document.getElementById('inputS').value) || 0;
    
    const ahora = new Date();
    const fechaDeseada = new Date();
    fechaDeseada.setHours(h, m, s);
    
    // Calculamos la diferencia
    offsetTiempo = fechaDeseada.getTime() - ahora.getTime();
    
    // Forzamos el inicio de la animación
    detenerReloj(); 
    animarRelojFrame();
}

function drawReloj() {
    detenerReloj(); 
    offsetTiempo = 0; // Reiniciamos el offset para mostrar la hora real
    document.getElementById('inputH').value = ''; // Limpiamos los inputs
    document.getElementById('inputM').value = '';
    document.getElementById('inputS').value = '';
    animarRelojFrame();
}

function animarRelojFrame() {
    ctx.clearRect(0, 0, width, height);

    const now = new Date(new Date().getTime() + offsetTiempo);
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const radius = Math.min(centerX, centerY) * 0.8; 

    // Fondo del reloj
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245, 245, 245, 1)'; 
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Números del 1 al 12
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 24px Arial'; 
    
    for (let i = 1; i <= 12; i++) {
        const angle = (i * Math.PI / 6) - Math.PI / 2;
        const numX = centerX + Math.cos(angle) * (radius * 0.85); 
        const numY = centerY + Math.sin(angle) * (radius * 0.85);
        ctx.fillText(i.toString(), numX, numY);
    }

    // Punto central
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fillStyle = 'black';
    ctx.fill();

    // Función interna para manecillas
    function dibujarManecilla(angle, length, handWidth, color) {
        const x = centerX + Math.cos(angle) * length;
        const y = centerY + Math.sin(angle) * length;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = color;
        ctx.lineWidth = handWidth;
        ctx.lineCap = 'round';
        ctx.stroke();
    }

    // Calcular ángulos
    const secondAngle = (seconds * Math.PI / 30) - Math.PI / 2;
    const minuteAngle = ((minutes + seconds / 60) * Math.PI / 30) - Math.PI / 2;
    const hourAngle = ((hours % 12 + minutes / 60) * Math.PI / 6) - Math.PI / 2;

    // Dibujar manecillas
    dibujarManecilla(hourAngle, radius * 0.50, 6, 'black');   
    dibujarManecilla(minuteAngle, radius * 0.70, 4, 'blue');  
    dibujarManecilla(secondAngle, radius * 0.85, 2, 'red');   

    animacionReloj = requestAnimationFrame(animarRelojFrame);
}