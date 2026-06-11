const inicio = new Date(2023, 3, 15); // 15 de abril de 2023

function actualizar() {
    const ahora = new Date();
    
    let años = ahora.getFullYear() - inicio.getFullYear();
    let meses = ahora.getMonth() - inicio.getMonth();
    let dias = ahora.getDate() - inicio.getDate();
    let horas = ahora.getHours() - inicio.getHours();

    if (horas < 0) { dias--; horas += 24; }
    if (dias < 0) { 
        meses--; 
        const ultimoDiaMesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0).getDate();
        dias += ultimoDiaMesAnterior; 
    }
    if (meses < 0) { años--; meses += 12; }

    document.getElementById('contador').innerHTML = 
        `Mi amor empezó por ti hace:<br>` +
        `${años} años, ${meses} meses, ${dias} días y ${horas} horas.`;
}

setInterval(actualizar, 1000); 
actualizar();

// Dibujar el corazón (igual que antes)
const contenedor = document.getElementById('arbol');
for (let i = 0; i < 50; i++) {
    const flor = document.createElement('div');
    flor.className = 'flor';
    let t = (i / 50) * Math.PI * 2;
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    flor.style.left = `calc(50% + ${x * 8}px)`;
    flor.style.top = `calc(40% + ${y * 8}px)`;
    flor.style.animationDelay = (i * 0.05) + 's';
    contenedor.appendChild(flor);
}