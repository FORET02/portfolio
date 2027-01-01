import { getCollection, getEntry } from 'astro:content';

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const REPO = 'https://github.com/FORET02/portfolio';
export const list = async () => (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
export const me = async () => (await getEntry('profile', 'profile')).data;

const pics = import.meta.glob('../assets/pics/*.webp', { eager: true, import: 'default' });
export const pic = (name) => pics[`../assets/pics/${name}.webp`] ?? miss('그림', name);

// 실제 화면은 모두 맥 창에 담고, 창 위에 어떤 화면인지 적습니다. 그림이 창보다 작으면 둘레를 back 색으로 채우고, back이 없으면 흰 창 바탕에 놓습니다.
//   view: 그림에서 보여 줄 부분(왼쪽, 위, 너비, 높이), wide: 그림의 가장 큰 너비, mid: 창 가운데에 놓기
const LIGHT = '#fcfbfc', DARK = '#1b1a1f', EMBED = '#242328', CTF = '#333245';
export const SCREEN = {
  'ai-web-home': { title: '웹 분석 콘솔 · 개요' }, 'ai-web-graph': { title: '웹 분석 콘솔 · 그래프' },
  'ai-web-ask': { title: '웹 분석 콘솔 · 질문' }, 'ai-web-session': { title: '웹 분석 콘솔 · 세션' },
  'ai-graph-file': { title: '프로비넌스 그래프', back: '#1b1a1d', wide: 1951 },
  'report-top': { title: '분석 보고서' }, 'report-chat': { title: '분석 보고서' }, 'report-check': { title: '분석 보고서' },
  // 글자 크기가 서로 비슷해지도록 너비를 맞춘 Discord 알림
  'alert-sqli': { title: 'Discord 알림', back: DARK, view: [-42, -24, 1140, 460] }, 'alert-xss': { title: 'Discord 알림', back: DARK, view: [-13, -26, 1140, 460] },
  'alert-hits': { title: 'Discord 알림', back: EMBED, view: [40, 10, 330, 476], wide: 140 },
  'alert-before': { title: 'Discord 알림', back: EMBED, wide: 350 }, 'alert-after': { title: 'Discord 알림', back: EMBED, view: [24, 0, 708, 453], wide: 425 },
  'alert-s3': { title: 'Discord 알림', back: LIGHT, wide: 473 }, 'alert-log': { title: 'Discord 알림', back: LIGHT, wide: 370 },
  'alert-iam': { title: 'Discord 알림', back: LIGHT, wide: 340 }, 'alert-ami': { title: 'Discord 알림', back: LIGHT, wide: 517 }, 'alert-ami-share': { title: 'Discord 알림', back: LIGHT, wide: 497 },
  'aws-dvwa': { title: '실습용 웹 서버(DVWA)' }, 'aws-config': { title: 'AWS Config' }, 'aws-step': { title: 'Step Functions' },
  'siem-trigger': { title: 'Sumo Logic' }, 'event-log': { title: 'EventBridge', even: true }, 'event-iam': { title: 'EventBridge', even: true },
  'webhook-header': { title: 'Sumo Logic' }, 'aws-payload': { title: 'Sumo Logic' },
  ipset: { title: 'AWS WAF · 차단 목록', back: '#fff', view: [22, 8, 690, 581], wide: 380, mid: true },
  'waf-dash': { title: '대시보드', back: '#f8f9fc' },
  'waf-lua': { title: 'insert.lua', back: '#0e1015', view: [0, 215, 1044, 676] },
  'ctf-wiki': { title: 'SafeCarCTF WIKI' }, 'ctf-dos': { title: 'SafeCarCTF', back: CTF, wide: 460, mid: true }, 'ctf-signal': { title: 'SafeCarCTF', back: CTF, wide: 460, mid: true }
};
// 바탕이 흰 구성도와 도표는 여백이 있는 흰 종이에 올립니다. 나머지 화면 캡처는 여백 없이 그대로 둡니다.
const PAPER = /^(ai-(arch|aws|doc|fields|flow|harness|mft|rules|split)|aws-(ami|block|block-all|iam|log|policy|s3)|waf-(arch|flow|result)|cap-(example|result|rule)|ctf-users)$/;
export const paper = (name) => PAPER.test(name);
// 논문은 종이 한 장으로 보여 줍니다.
export const leaf = (name) => name.startsWith('paper-');
// 원래 파일의 글자가 흐린 그림은 더 작게 놓습니다. 숫자는 가장 큰 너비입니다.
const SOFT = { 'ctf-wiki': 860, 'ctf-dos': 460, 'ctf-signal': 460, ipset: 380, 'cap-example': 400, 'cap-rule': 640, 'ai-doc': 540, 'ai-fields': 520 };
const widest = (name) => Math.min(pic(name).width, SOFT[name] ?? Infinity);
// 그림이 놓일 수 있는 가장 큰 너비. 원래 크기보다 늘리지 않고, high를 주면 그 높이도 넘지 않습니다. 흰 칸은 양옆 여백 56을 더합니다.
export const most = (name, high, view) => { const p = pic(name), w = Math.min(widest(name), view?.[2] ?? Infinity, high ? Math.round((high * p.width) / p.height) : Infinity); return `--most:${w + (paper(name) ? 56 : 0)}px;--shape:${(view ? view[2] / (view[3] ?? p.height - view[1]) : p.width / p.height).toFixed(3)}`; };
// 그림이 차지하는 가로세로 비율. 잘라서 보여 주는 그림은 자른 부분의 비율입니다.
export const shape = (name) => { const v = SCREEN[name]?.view, p = pic(name); return v ? v[2] / v[3] : p.width / p.height; };
// 결과 줄 번호마다 그 위에 놓을 묶음 이름
export const heads = (d) => { const at = {}; let i = 0; for (const g of d.groups ?? []) { at[i] = g.name; i += g.count; } return at; };
// 창의 막대그래프 탭에 쓸 그래프들
export const charts = (d) => [...d.work, ...d.fixes].flatMap((w) => w.figs).concat(d.chart ?? []).filter((f) => f.bars || f.charts);
// 논문·특허의 설명은 "종류, 실린 곳, 역할" 순서로 적혀 있습니다. 화면에서는 종류만 떼어 제목 위에 둡니다.
export const apart = (note) => { const [kind, ...rest] = note.split(', '); return { kind, rest }; };

// 창 안에 놓는 방법: 웹 화면과 보고서는 창에 가득(web), 논문은 책상 위의 종이로(leaf), 구성도는 흰 바탕 가운데(sheet), 작은 캡처는 가운데(note)
export const inside = (name, view) => (view && leaf(name) ? 'note' : leaf(name) ? 'leaf' : paper(name) ? 'sheet' : /^(ctf-(dos|signal)|ipset)/.test(name) ? 'note' : name.startsWith('alert') ? 'chat' : 'web');
// 그림이 창보다 작을 때 둘레를 그림과 같은 색으로 채웁니다.
export const BACK = { 'ai-web-graph': '#0a0d18', 'ai-web-session': '#0a0d18', 'ctf-wiki': '#0b0c15', 'report-chat': '#f5f7fb', 'aws-step': '#fdfdfd', 'ctf-users': '#fdfdfd', 'alert-sqli': DARK, 'ctf-signal': CTF, 'ctf-dos': CTF };

const miss = (kind, name) => { throw new Error(`${kind} 파일을 찾지 못했습니다: ${name}`); };

// 줄이 어색한 곳에서 갈라지지 않게 보이지 않는 이음 글자를 넣습니다.
//   "전 → 후"의 화살표 양쪽, "논문 채택"처럼 짧은 끝말, "할 수 있다", "정답률 20%"
//   "및"과 "기반"은 앞말에 붙이고, 괄호와 그 앞말, 닫는 괄호 뒤의 조사도 붙입니다.
export const tie = (s) => s
  .replace(/ → /g, '\u00a0→\u00a0').replace(/논문 (?=채택|게재)/g, '논문\u00a0')
  .replace(/ 수 (?=있|없)/g, '\u00a0수\u00a0').replace(/ (?=\d+%)/g, '\u00a0')
  .replace(/ICAIIC (?=\d)/g, 'ICAIIC\u00a0').replace(/ (및|기반)(?= )/g, '\u00a0$1').replace(/(?<=[가-힣])\(/g, '\u2060(').replace(/(?<=[)%\]])(?=[가-힣,.)])/g, '\u2060');

// 제목 끝의 [문제 이름]은 통째로 다음 줄에 놓아 가운데가 끊기지 않게 합니다.
export const heading = (s) => safe(tie(s)).replace(/ (\[.+\])$/, ' <span class="whole">$1</span>');
const safe = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 글 파일에서 **굵게**와 `코드`를 쓸 수 있습니다. 굵은 글자나 코드 바로 뒤에 붙은 조사도 다음 줄로 떨어지지 않게 합니다.
// 긴 코드 이름은 마지막 낱말 앞에서만 줄을 바꿉니다(DeleteSubscription / Filter).
const camel = (s) => (/^[A-Za-z]{19,}$/.test(s) ? s.replace(/([a-z])(?=[A-Z][a-z]+$)/, '$1<wbr>') : s);
// 띄어쓰기가 있는 명령은 낱말 사이에서만 줄을 바꿉니다.
const chip = (s) => `<code>${s.includes(' ') ? s.split(' ').map((w) => `<span class="nb">${w}</span>`).join(' ') : camel(s)}</code>`;
export const rich = (s) => safe(s).split(/(`[^`]+`)/).map((t) => (/^`.+`$/.test(t) ? chip(t.slice(1, -1)) : tie(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/TF-IDF/g, '<span class="nb">TF-IDF</span>'))).join('').replace(/(<\/(?:strong|code)>)(?=[가-힣,.)])/g, '$1\u2060');
