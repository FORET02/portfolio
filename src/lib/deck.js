import { BACK, SCREEN, leaf, paper, pic, shape } from './site.js';

// 상세 페이지의 그림 칸. 항목마다 글은 왼쪽, 창은 오른쪽에 하나만 두고, 그림이나 코드가 여러 개면 탭으로 나눕니다.
// 창의 높이는 안에 든 것 가운데 가장 큰 것에 맞추되 너무 높거나 낮아지지 않게 합니다. 사이트를 만들 때 한 번만 계산합니다.
const WIDE = 733, LOW = 280, HIGH = 458;
// 알림처럼 작은 캡처를 창 안에 놓을 너비. 글자 크기가 서로 비슷해지도록 맞췄습니다.
const AT = { 'alert-hits': 230, 'alert-iam': 500, 'alert-log': 560, 'alert-s3': 640, 'alert-ami': 620, 'alert-ami-share': 596, 'alert-before': 540, 'alert-after': 620, 'alert-sqli': 560, 'alert-xss': 560, 'event-iam': 560, 'event-log': 600, 'ctf-dos': 460, 'ctf-signal': 460, ipset: 480, 'ai-fields': 560, 'ai-doc': 560, 'cap-rule': 640, 'waf-lua': 640 };
const long = (name) => /^report-/.test(name);
const view = (f) => f.view ?? SCREEN[f.pic]?.view;
const ratio = (f) => { const v = view(f); return v ? v[2] / v[3] : shape(f.pic); };
const most = (f) => AT[f.pic] ?? view(f)?.[2] ?? pic(f.pic).width;
const edge = (f) => (SCREEN[f.pic]?.back ? 40 : 0);
const LINE = 21.45;
// 놓는 방법: 코드(text), 그래프(graph), 논문(leaf), 특허증 전체(stand), 긴 화면은 위쪽부터(web), 구성도(sheet), 나머지는 가운데(fit)
const kind = (f) => (f.code ? 'text' : f.pic ? (f.pic === 'paper-patent' ? 'stand' : leaf(f.pic) ? 'leaf' : long(f.pic) ? 'web' : paper(f.pic) && !f.view ? 'sheet' : 'fit') : 'graph');
const lines = (f) => f.code.trimEnd().split('\n').length * LINE + 42; // 위아래 여백과 가로 스크롤 막대
// 글의 높이를 어림합니다. 보고서나 논문처럼 긴 화면은 글이 길면 창도 그만큼 높게 둡니다.
const words = (parts) => parts.reduce((sum, p) => sum + 48 + 27 * (p.list ? p.list.length : Math.ceil(p.v.length / 22)), 0);
const need = (f, two, text) => {
  const k = kind(f);
  if (k === 'text') return lines(f);
  if (k === 'graph') return f.charts ? 400 : f.bars.rows.length > 8 ? f.bars.rows.length * 30 + 48 : Math.min(360, Math.max(f.bars.rows.length * 46 + 64, text * 0.7));
  if (k === 'sheet') return Math.min(WIDE - 56, most(f)) / ratio(f) + 48;
  if (k === 'fit') return (Math.min(WIDE - edge(f), most(f)) / ratio(f)) * (two ? 2 : 1) + edge(f);
  return k === 'stand' ? HIGH : Math.min(680, Math.max(HIGH, text - 40));
};
export function deck(figs, parts = []) {
  const tabs = [];
  for (const f of figs) {
    const name = f.tab ?? SCREEN[f.pic]?.title ?? f.file, last = tabs.at(-1);
    if (last?.name === name) last.figs.push(f); else tabs.push({ name, kind: kind(f), figs: [f], back: SCREEN[f.pic]?.back ?? BACK[f.pic] ?? '#fff' });
  }
  for (const t of tabs) {
    t.cap = t.figs.map((f) => f.cap).filter(Boolean).join(' '); t.note = t.figs[0].note;
    t.shots = t.figs.filter((f) => f.pic).map((f) => ({ name: f.pic, alt: f.alt ?? f.cap ?? '', view: view(f), style: `--most:${most(f)}px;--shape:${ratio(f).toFixed(3)}` }));
  }
  const text = words(parts), tall = Math.max(...tabs.map((t) => need(t.figs[0], t.figs.length > 1, text)));
  const high = tabs.some((t) => ['web', 'leaf'].includes(t.kind)) ? 680 : HIGH;
  const code = tabs.filter((t) => t.kind === 'text').map((t) => lines(t.figs[0]));
  return { tabs, style: `--ratio:${(WIDE / Math.min(high, Math.max(LOW, tall))).toFixed(3)};--least:${code.length ? Math.max(...code) : 0}px` };
}
// 가로로 아주 긴 그림 하나는 글 옆에 두면 글자가 보이지 않으므로 위에 넓게 놓습니다.
export const broad = (figs) => figs.length === 1 && figs[0].pic && paper(figs[0].pic) && figs[0].wide;
