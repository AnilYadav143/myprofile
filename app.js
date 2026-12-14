const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const c = document.getElementById('bg'), g = c.getContext('2d');
const stars = Array.from({length: 250}, () => ({x: Math.random()*2-1, y: Math.random()*2-1, z: Math.random()}));
function draw() {
  const w = c.width = innerWidth, h = c.height = innerHeight;
  for (const s of stars) {
    if (!still && (s.z -= 0.002) <= 0.02) s.z = 1;
    const x = w/2 + s.x/s.z*w/2, y = h/2 + s.y/s.z*h/2;
    g.fillStyle = `rgba(110,231,255,${1 - s.z})`;
    g.beginPath(); g.arc(x, y, (1 - s.z)*2.5, 0, 7); g.fill();
  }
  if (!still) requestAnimationFrame(draw);
}
draw();
if (!still) document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
    el.style.transform = `perspective(700px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.03)`;
  });
  el.addEventListener('pointerleave', () => el.style.transform = '');
});
