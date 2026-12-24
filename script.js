(() => {
  const c = document.getElementById('universo'), x = c.getContext('2d');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const copos = Array.from({length:90}, () => [Math.random(), Math.random(), Math.random()*10+6, Math.random()*6.3]);
  function dibujar(ms){
    const t = ms/1000, w = c.width = c.clientWidth, h = c.height = c.clientHeight;
    x.strokeStyle = '#6ea8e899'; x.lineWidth = 1.5;
    for (const [a,b,r,f] of copos){
      const px = a*w + Math.sin(t+f)*15, py = (b*h + t*r*2.5) % (h+20) - 10;
      x.beginPath();
      for (let k = 0; k < 3; k++){
        const g = f + t*.3 + k*Math.PI/3, dx = Math.cos(g)*r/2, dy = Math.sin(g)*r/2;
        x.moveTo(px-dx, py-dy); x.lineTo(px+dx, py+dy);
      }
      x.stroke();
    }
    if (!quieto) requestAnimationFrame(dibujar);
  }
  requestAnimationFrame(dibujar);
})();
;
document.getElementById('entrar').onclick = () => document.getElementById('intro').hidden = true;
document.getElementById('repetir').onclick = () => {
  const i = document.getElementById('intro');
  i.hidden = true; void i.offsetWidth; i.hidden = false;
};
;
function boton(caja, texto){
  const x = document.createElement('button');
  x.textContent = texto; caja.appendChild(x); return x;
}
function juegos(){
  const el = id => document.getElementById(id);
  const aviso = (n, t) => el('a'+n).textContent = t;
  const ganar = n => el('p'+n).hidden = false;

  const manos = ['✊','✋','✌️'];
  let puntos = 0;
  manos.forEach((mano, yo) => {
    const x = boton(el('j1'), mano);
    x.onclick = () => {
      if (puntos === 3) return;
      const otro = Math.floor(Math.random()*3), r = (yo - otro + 3) % 3;
      if (r === 1) puntos++;
      aviso(1, `Yo saqué ${manos[otro]}. ${['Empate.','Punto para ti.','Punto para mí.'][r]} Llevas ${puntos}.`);
      if (puntos === 3) ganar(1);
    };
  });

  let serie = [], paso = 0, activo = false;
  const copos = ['❄️','⭐','🎈','💌'].map((icono, i) => {
    const x = boton(el('j2'), icono);
    x.onclick = () => {
      if (!activo) return;
      if (serie[paso] !== i) { activo = false; aviso(2, 'Casi. Toca «Empezar» otra vez.'); return; }
      if (++paso < serie.length) return;
      activo = false;
      if (serie.length === 4) { aviso(2, '¡Completado!'); ganar(2); }
      else setTimeout(turno, 700);
    };
    return x;
  });
  function turno(){
    serie.push(Math.floor(Math.random()*4)); paso = 0;
    aviso(2, 'Mira…');
    serie.forEach((i, k) => {
      setTimeout(() => copos[i].classList.add('luz'), k*700);
      setTimeout(() => copos[i].classList.remove('luz'), k*700 + 450);
    });
    setTimeout(() => { activo = true; aviso(2, 'Tu turno'); }, serie.length*700);
  }
  const empezar = boton(el('j2'), 'Empezar');
  empezar.onclick = () => {
    empezar.disabled = true; setTimeout(() => empezar.disabled = false, 3500);
    if (!activo) { serie = []; turno(); }
  };

  const secreto = 1 + Math.floor(Math.random()*20);
  for (let n = 1; n <= 20; n++){
    const x = boton(el('j3'), n);
    x.onclick = () => {
      x.disabled = true;
      if (n === secreto) { aviso(3, '¡Ese es!'); ganar(3); }
      else aviso(3, n < secreto ? 'Es más grande.' : 'Es más pequeño.');
    };
  }
}
juegos();
if (location.hash.startsWith('#carta')) document.getElementById('intro').hidden = true;

const cancion = document.getElementById('musica');
const botonSonido = document.getElementById('sonido');

function tocar() {
  cancion.volume = 0.4;
  cancion.play().catch(e => alert('No se pudo reproducir: ' + e.message));
}

document.getElementById('entrar').addEventListener('click', tocar);
botonSonido.onclick = () => cancion.paused ? tocar() : cancion.pause();
