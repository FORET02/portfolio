import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// 글 파일에 빠진 칸이나 잘못 적은 이름이 있으면 사이트를 만들 때 바로 알려 줍니다.
const cell = z.union([z.string(), z.number()]);
const bars = z.object({ unit: z.string(), max: z.number(), keys: z.array(z.string()), on: z.array(z.string()).optional(), rows: z.array(z.array(cell)) });
// 같은 대상을 여러 기준으로 견주는 막대그래프 묶음
const charts = z.object({ keys: z.array(z.string()).length(2), sets: z.array(z.object({ name: z.string(), unit: z.string(), max: z.number(), rows: z.array(z.array(cell)) }).strict()) }).strict();
const fig = z.object({
  pic: z.string().optional(), code: z.string().optional(), file: z.string().optional(), lang: z.string().optional(), mark: z.array(z.number()).optional(), bars: bars.optional(), charts: charts.optional(),
  cap: z.string().optional(), note: z.string().optional(), alt: z.string().optional(),
  // tab은 창의 탭 이름(같은 이름이 이어지면 한 탭에 함께), view는 그림에서 보여 줄 부분, wide는 글 위에 넓게 놓기
  tab: z.string().optional(), view: z.array(z.number()).length(4).optional(), wide: z.boolean().optional()
}).strict();
const shot = z.object({ pic: z.string(), alt: z.string() }).strict();
const part = z.object({ k: z.string(), v: z.string().optional(), list: z.array(z.string()).optional(), tech: z.array(z.string()).optional() }).strict();
const item = z.object({ title: z.string(), sum: z.string().optional(), link: z.url().optional(), parts: z.array(part), figs: z.array(fig).default([]) }).strict();

// 그림에서 보여 줄 부분: 왼쪽 위 자리, 너비, 높이
const view = z.array(z.number()).min(3).max(4);
const cut = z.object({ pic: z.string(), view }).strict();
const projects = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/projects' }),
  schema: z.object({
    order: z.number(),
    short: z.string(), title: z.string(), period: z.string(), result: z.array(z.string()),
    // 결과 위에 무엇을 비교했는지 설명을 붙일 때: 앞에서부터 count줄씩 그 설명 아래에 놓입니다.
    groups: z.array(z.object({ name: z.string(), count: z.number() }).strict()).optional(),
    // 결과 비교표: heads는 견주는 두 조건, sets는 모델마다의 줄([항목, 첫 조건의 값, 둘째 조건의 값])
    versus: z.object({ note: z.string(), heads: z.array(z.string()).length(2), sets: z.array(z.object({ name: z.string(), tab: z.string().optional(), rows: z.array(z.array(z.string()).length(3)) }).strict()) }).strict().optional(),
    tech: z.array(z.string()),
    // 첫 화면 카드에 놓는 짧은 설명과, 프로젝트 제목 아래에 놓는 설명
    card: z.string(), line: z.string(),
    // 창의 탭에만 쓰는 막대그래프와, 개요 아래에 넓게 놓는 구성도
    chart: fig.optional(), map: fig.optional(),
    // 상세 페이지에서 먼저 열 탭. 바로 아래에 같은 그림이 또 나올 때 씁니다.
    start: z.string().optional(),
    // 창에 넣는 탭: 그림(pics)이나 막대그래프(bars, 그래프의 이름. to는 그 그래프가 있는 자리) 가운데 하나
    tabs: z.array(z.object({ name: z.string(), pics: z.array(z.object({ pic: z.string(), alt: z.string(), view: view.optional() }).strict()).optional(), bars: z.string().optional(), to: z.string().optional() }).strict()),
    // 결과 한 줄마다 열어 볼 탭의 이름이나 바깥 주소
    seen: z.array(z.string()),
    // 첫 화면에 작게 보여 줄 그림
    face: cut,
    // 결과 아래의 작은 창. 그림을 적지 않으면 그 탭의 막대그래프가 나옵니다. 결과에 비교표가 있으면 작은 창은 두지 않습니다.
    proof: z.object({ tab: z.string(), pics: z.array(cut).min(1).optional() }).strict().optional(),
    links: z.array(z.object({ name: z.string(), url: z.url() })).default([]),
    about: z.array(part), work: z.array(item).default([]), cases: z.array(item).default([]),
    fixes: z.array(z.object({ title: z.string(), problem: z.string(), cause: z.string().optional(), solve: z.string(), result: z.string(), go: z.object({ name: z.string(), to: z.string() }).strict().optional(), figs: z.array(fig).default([]) }).strict()).default([]),
    end: z.array(part), endfigs: z.array(fig).default([])
  }).strict()
});
const profile = defineCollection({
  loader: glob({ pattern: 'profile.yml', base: './src/data' }),
  schema: z.object({
    name: z.string(), about: z.string(), email: z.email(), github: z.string(), blog: z.url(),
    sections: z.array(z.object({ id: z.string(), name: z.string(), rows: z.array(z.object({ when: z.string(), what: z.string().optional(), where: z.string().optional(), tags: z.array(z.string()).optional(), note: z.string().optional(), project: z.string().optional(), pics: z.array(shot).optional(), link: z.object({ name: z.string(), url: z.url() }).strict().optional() }).strict()) }).strict())
  }).strict()
});
export const collections = { projects, profile };
