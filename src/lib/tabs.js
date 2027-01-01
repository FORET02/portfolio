// 맥 창의 탭. 누르거나 화살표 글쇠로 옮기면 같은 자리에서 화면이 바뀝니다.
// 글의 결과 줄과 작은 창(data-show)을 눌러도 같은 프로젝트의 창이 그 탭으로 바뀝니다.
for (const win of document.querySelectorAll('[data-window]')) {
  const strip = win.querySelector('.strip'), tabs = [...strip.children], panes = tabs.map((t) => document.getElementById(t.dataset.for));
  // 상세 페이지의 창은 아래의 설명도 탭마다 다릅니다.
  const caps = win.nextElementSibling?.matches('.caps') ? [...win.nextElementSibling.children] : [];
  const links = [...(win.closest('.project')?.querySelectorAll('[data-show]') ?? [])];
  const pick = (n, asked = true) => {
    tabs.forEach((t, i) => { const on = i === n; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; panes[i].hidden = !on; });
    caps.forEach((c, i) => c.classList.toggle('on', i === n));
    for (const a of links) a.classList.toggle('on', asked && a.dataset.show === tabs[n].textContent);
    const t = tabs[n]; strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2 });
  };
  strip.setAttribute('role', 'tablist');
  tabs.forEach((t, i) => { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', panes[i].id); panes[i].setAttribute('role', 'tabpanel'); panes[i].setAttribute('aria-labelledby', t.id); });
  // 휴대폰에서는 작은 창 대신 이 창이 결과 화면부터 보여 줍니다.
  const small = matchMedia('(max-width: 700px)').matches && tabs.findIndex((t) => t.textContent === win.dataset.small);
  pick(small > 0 ? small : +(win.dataset.first ?? 0), false);
  // 페이지를 내리는 중에 창 안의 문서가 대신 움직이지 않도록, 탭을 고르거나 창을 누른 다음부터 창 안을 내릴 수 있게 하고 마우스가 나가면 다시 멈춥니다.
  // 손가락으로 미는 기기에서는 그래프만 창 안에서 움직입니다. 그림은 누르면 크게 열립니다.
  win.classList.add('still');
  const mouse = matchMedia('(hover: hover)'), wake = () => win.classList.remove('still');
  win.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') wake(); });
  win.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') win.classList.add('still'); });
  win.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) wake(); });
  const choose = (n) => { pick(n); win.classList.toggle('still', !mouse.matches && !panes[n].matches('.graph')); };
  const plain = (e) => !(e.ctrlKey || e.metaKey || e.shiftKey || e.button);
  strip.addEventListener('click', (e) => { const n = tabs.indexOf(e.target.closest('a')); if (n < 0 || !plain(e)) return; e.preventDefault(); choose(n); });
  strip.addEventListener('keydown', (e) => {
    const now = tabs.indexOf(document.activeElement), n = { ArrowLeft: now - 1, ArrowRight: now + 1, Home: 0, End: tabs.length - 1, ' ': now }[e.key];
    if (n === undefined || now < 0) return;
    e.preventDefault(); const to = (n + tabs.length) % tabs.length; pick(to); tabs[to].focus();
  });
  for (const a of links) a.addEventListener('click', (e) => {
    const n = tabs.findIndex((t) => t.textContent === a.dataset.show); if (n < 0 || !plain(e)) return;
    e.preventDefault(); choose(n);
    // 이미 열려 있는 탭이어도 눌렀다는 것을 알 수 있게 창의 테두리를 잠깐 표시합니다.
    win.classList.remove('ping'); void win.offsetWidth; win.classList.add('ping');
    // 휴대폰처럼 창이 화면 밖에 있으면 창이 보이는 자리까지만 옮깁니다.
    win.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
