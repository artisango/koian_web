// ARTISAN 매장 홈페이지 공통 효과: 스크롤 등장, 히어로 패럴랙스, 헤더 전환, 메뉴 탭, 하단 예약 바
{
  document.documentElement.classList.remove('no-js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 스크롤하면 아래에서 떠오르며 나타남
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  // 시안 배너 높이만큼 헤더를 내림
  const db = document.querySelector('.draft-bar');
  if (db) document.documentElement.style.setProperty('--db', db.offsetHeight + 'px');

  // 헤더 배경 전환, 히어로 패럴랙스, 예약 바 표시
  const hd = document.querySelector('.hd');
  const media = document.querySelector('.hero .media');
  const dock = document.querySelector('.dock');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = innerHeight;
    hd && hd.classList.toggle('solid', y > h * 0.6);
    dock && dock.classList.toggle('show', y > h * 0.8);
    if (media && !reduce && y < h * 1.2) media.style.transform = `translate3d(0,${y * 0.25}px,0)`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  // 메뉴: 휴대폰에서는 탭하면 설명이 올라옴
  document.querySelectorAll('.item').forEach(it => {
    it.addEventListener('click', () => it.classList.toggle('open'));
    it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); it.classList.toggle('open'); } });
  });

  // 히어로 영상: 화면에 보일 때만 재생
  const v = document.querySelector('.hero video');
  if (v && reduce) v.pause();
}
