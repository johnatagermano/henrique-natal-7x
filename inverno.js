(() => {
  const poster = document.querySelector('.poster');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const snow = document.createElement('div');
  const light = document.createElement('div');
  snow.className = 'winter-snow';
  light.className = 'winter-touch';
  for (const layer of [snow, light]) layer.setAttribute('aria-hidden', 'true');
  poster.prepend(snow, light);
  function render() {
    snow.replaceChildren();
    snow.style.setProperty('--fall', poster.clientHeight + 'px');
    for (let n = 0; n < (innerWidth <= 720 ? 20 : 34); n++) {
      const flake = document.createElement('i');
      flake.textContent = n % 5 === 0 ? '❄' : '•';
      flake.style.cssText = `--still:${(7 + n * 23.7) % 100}%;--left:${(4 + n * 37.7) % 100}%;--size:${7 + n % 7}px;--opacity:${.12 + (n % 5) * .025};--duration:${12 + n % 11}s;--delay:-${3 + n * 3.73}s;--drift:${(n % 7 - 3) * 13}px`;
      snow.append(flake);
    }
  }
  render();
  addEventListener('resize', render, {passive:true});
  motion.addEventListener('change', render);
  let timer;
  poster.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || motion.matches) return;
    const box = poster.getBoundingClientRect();
    light.style.setProperty('--tx', event.clientX - box.left + 'px');
    light.style.setProperty('--ty', event.clientY - box.top + 'px');
    light.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => light.classList.remove('on'), 220);
  }, {passive:true});
})();
