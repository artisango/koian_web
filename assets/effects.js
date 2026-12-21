// ARTISAN 효과 프리셋 실행: 로고 인트로, 사진 위 효과 레이어, 제목 글자 등장
window.ArtisanFX = (() => {
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 로고 인트로: 한 번 본 뒤에는 같은 방문 동안 다시 안 나옴
  function intro(force) {
    const el = document.querySelector('.intro');
    if (!el) return;
    let seen = false;
    try { seen = sessionStorage.getItem('artisan-intro') === '1'; } catch (e) {}
    if (reduce || body.dataset.fxLogo === 'none' || (seen && !force)) { el.classList.add('done'); return; }
    el.classList.remove('done');
    // 애니메이션 다시 시작
    el.querySelectorAll('svg, svg *').forEach(n => { n.style.animation = 'none'; void n.getBBox?.(); n.style.animation = ''; });
    el.querySelectorAll('path').forEach(p => p.setAttribute('pathLength', '1'));
    const t = { draw: 3000, ink: 2400, blur: 1900 }[body.dataset.fxLogo] || 1800;
    clearTimeout(intro.timer);
    intro.timer = setTimeout(() => el.classList.add('done'), t);
    try { sessionStorage.setItem('artisan-intro', '1'); } catch (e) {}
  }

  // 사진 위 효과: data-fx-overlay="grain vignette" 처럼 적은 것들을 모든 사진 칸에 겹침
  function overlays() {
    document.querySelectorAll('.pic .fx').forEach(n => n.remove());
    const list = (body.dataset.fxOverlay || '').split(/\s+/).filter(Boolean);
    document.querySelectorAll('.pic').forEach(pic => list.forEach(name => {
      const s = document.createElement('span');
      s.className = 'fx fx-' + name;
      pic.appendChild(s);
    }));
  }

  // 제목을 한 글자씩
  function headings() {
    const on = body.dataset.fxHeading === 'letters' && !reduce;
    document.querySelectorAll('h1, h2').forEach(h => {
      if (!h.dataset.text) h.dataset.text = h.innerHTML;
      if (!on) { h.innerHTML = h.dataset.text; return; }
      let i = 0;
      const tpl = document.createElement('div');
      tpl.innerHTML = h.dataset.text;
      const walk = node => Array.from(node.childNodes).map(n => {
        if (n.nodeType === 3) return Array.from(n.textContent).map(c => c === ' ' ? ' ' : `<span class="ch" style="--i:${i++}">${c.replace(/[&<>]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[x]))}</span>`).join('');
        if (n.nodeName === 'BR') return '<br>';
        return n.outerHTML;
      }).join('');
      h.innerHTML = walk(tpl);
    });
    const hero = document.querySelector('.hero');
    if (hero) { hero.classList.remove('in'); requestAnimationFrame(() => setTimeout(() => hero.classList.add('in'), 60)); }
  }

  function apply(force) { overlays(); headings(); intro(force); }
  apply(false);
  return { apply, intro };
})();
