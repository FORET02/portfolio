import { links } from './glide.js';

links();
document.getElementById('moon').addEventListener('click', () => {
  const root = document.documentElement, on = root.dataset.dark !== 'on';
  root.dataset.dark = on ? 'on' : 'off';
  try { localStorage.setItem('foret-dark', on ? 'on' : 'off'); } catch { /* 이번에만 바뀝니다 */ }
});

// 그림을 누르면 크게 봅니다. 화면에 맞추느라 줄어든 그림은 한 번 더 누르면 누른 자리가 크게 보이고, 그다음이나 바깥을 누르면 닫힙니다.
// 휴대폰에서 옆으로 긴 그림은 처음부터 크게 열고, 논문처럼 세로로 긴 그림(tall)은 한 장이 다 보이게 먼저 엽니다.
const zoom = document.getElementById('zoom'), big = zoom.querySelector('img');
// 화면에 맞추면 쪽에 있을 때와 크기가 비슷한 긴 그림(보고서)은 읽을 수 있는 너비로 열고, 아래로 내리며 봅니다.
const read = (a) => innerWidth > 700 && zoom.classList.contains('tall') && !a.closest('.paper,.leaf,.note') && big.clientWidth < a.clientWidth * 1.3;
const fits = () => zoom.classList.toggle('more', !zoom.classList.contains('read') && (innerWidth > 700 || zoom.classList.contains('tall')) && !zoom.classList.contains('real') && big.naturalWidth > big.clientWidth * 1.15);
addEventListener('click', (e) => {
  const a = e.target.closest?.('a.zoom'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const small = a.querySelector('img');
  e.preventDefault(); big.src = a.href; big.alt = small.alt; zoom.classList.remove('real', 'more', 'read'); zoom.classList.toggle('tall', +small.getAttribute('height') > +small.getAttribute('width'));
  zoom.showModal(); zoom.scrollTo(0, 0); big.decode().then(() => { zoom.classList.toggle('read', read(a)); fits(); }, () => {});
});
zoom.addEventListener('click', (e) => {
  if (e.target !== big || !zoom.classList.contains('more')) { zoom.close(); return; }
  // 누른 자리가 화면 가운데에 오게 합니다.
  const x = e.offsetX / big.clientWidth, y = e.offsetY / big.clientHeight;
  zoom.classList.add('real'); fits();
  zoom.scrollTo(big.offsetLeft + x * big.clientWidth - zoom.clientWidth / 2, big.offsetTop + y * big.clientHeight - zoom.clientHeight / 2);
});

// 지금 읽는 곳을 상세 페이지에서는 목차에, 메인에서는 위쪽 메뉴에 표시합니다.
const toc = document.querySelector('.toc'), menu = document.querySelectorAll(toc ? '.toc a' : '.tabs a');
const marks = new Map([...menu].map((a) => [a.hash && document.getElementById(decodeURIComponent(a.hash.slice(1))), a]).filter(([spot]) => spot));
// 휴대폰에서는 표시된 항목이 화면 안에 들어오도록 그 줄을 옆으로 옮깁니다.
const tabs = document.querySelector(toc ? '.toc .wrap' : '.tabs');
const show = () => { const a = tabs.querySelector('[aria-current]'); if (a) tabs.scrollLeft = a.offsetLeft - (tabs.clientWidth - a.offsetWidth) / 2; };
show();
if (marks.size) {
  const look = () => {
    const line = toc ? Math.max(180, innerHeight * 0.35) : Math.max(150, innerHeight * 0.4);
    let now = toc && marks.keys().next().value, high = -Infinity;
    for (const spot of marks.keys()) { const top = spot.getBoundingClientRect().top; if (top < line && top > high + 4) { now = spot; high = top; } }
    // 나란히 놓인 두 항목(학력과 자격증)은 높이가 같으므로, 메뉴에서 고른 쪽을 표시합니다.
    const asked = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (now && asked && asked !== now && marks.has(asked) && Math.abs(asked.getBoundingClientRect().top - now.getBoundingClientRect().top) < 4) now = asked;
    // 맨 아래까지 내렸으면 마지막 항목입니다.
    if (!toc && scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) now = [...marks.keys()].pop();
    for (const [spot, a] of marks) if (spot === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    show();
  };
  let wait = 0; const soon = () => { wait ||= requestAnimationFrame(() => { wait = 0; look(); }); };
  addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); addEventListener('hashchange', soon); look();
}

// 블로그 글쓰기에 연결한 적이 있는 내 기기에서만 "수정하기"가 보입니다. 누르면 GitHub에서 글 파일이 열립니다.
const mine = ['localStorage', 'sessionStorage'].some((box) => { try { return !!(globalThis[box].getItem('foret-me') || globalThis[box].getItem('foret-key')); } catch { return false; } });
if (mine) for (const a of document.querySelectorAll('[data-mine]')) a.hidden = false;
