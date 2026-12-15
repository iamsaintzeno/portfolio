import { profile } from '../data/profile';

export const github = profile.links.github.split('/').pop()!;
export const leetcode = profile.links.leetCode.split('/').pop()!;
export const githubChart = `https://ghchart.rshah.org/${github}`;
const leetCard = `https://leetcard.jacoblin.cool/${leetcode}?theme=light&ext=heatmap&animation=false&border=0`;

async function request(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!response.ok) throw new Error('Profile unavailable');
  return response;
}

export type ActivityDay = { date: string; count: number };

export async function githubSummary(signal: AbortSignal) {
  const response = await request(`https://github-contributions-api.jogruber.de/v4/${github}?y=last`, signal);
  const data = await response.json();
  const total = data?.total?.lastYear;
  const days: ActivityDay[] = data.contributions;
  if (!Number.isSafeInteger(total) || total < 0 || !Array.isArray(days) || !days.length ||
    days.some(day => !Number.isFinite(Date.parse(day.date)) || !Number.isSafeInteger(day.count) || day.count < 0)) {
    throw new Error('Missing contribution total');
  }
  return { total, days };
}

export type SolvedCounts = { total: number; easy: number; medium: number; hard: number };

function validateCounts(counts: SolvedCounts) {
  if (Object.values(counts).some(n => !Number.isSafeInteger(n) || n < 0) ||
    counts.total !== counts.easy + counts.medium + counts.hard) {
    throw new Error('Invalid solved counts');
  }
  return counts;
}

async function leetStats(signal: AbortSignal, showCounts: (counts: SolvedCounts) => void) {
  const response = await request(`https://leetcode-api-faisalshohag.vercel.app/${leetcode}`, signal);
  const { submissionCalendar, totalSolved, easySolved, mediumSolved, hardSolved } = await response.json();
  showCounts(validateCounts({ total: totalSolved, easy: easySolved, medium: mediumSolved, hard: hardSolved }));
  if (!submissionCalendar || Array.isArray(submissionCalendar) || typeof submissionCalendar !== 'object'
    || (totalSolved > 0 && !Object.keys(submissionCalendar).length)) return undefined;
  return submissionCalendar as Record<string, number>;
}

// LeetCard orders the existing 52 × 7 cells newest first, at UTC midnight.
// Its userCalendar lookup can return an entirely blank grid for active users.
async function calendarDays(svg: Document, cells: Element[], calendar: ReturnType<typeof leetStats>) {
  const end = svg.getElementById('ext-heatmap-to')?.textContent?.split('.').map(Number);
  if (!end || end.length !== 3) throw new Error('Missing submission calendar');
  const latest = Date.UTC(end[0], end[1] - 1, end[2]) / 1000;
  if (!Number.isFinite(latest)) throw new Error('Invalid calendar date');
  const colors = ['#EBEDF0', '#9BE9A8', '#40C463', '#30A14E', '#216E39'];
  let fallback: Record<string, number> | undefined;
  if (cells.every(cell => cell.classList.contains('ext-heatmap-0'))) {
    fallback = await calendar;
    if (!fallback) throw new Error('Missing submission data');
  }
  return cells.map((cell, index) => {
    const timestamp = latest - index * 86400;
    const count = fallback ? fallback[timestamp] ?? 0 : Number(cell.classList[0].split('-').pop());
    if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid submission count');
    const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
    if (fallback) cell.setAttribute('style', `fill:${colors[level]};opacity:1`);
    return { date: new Date(timestamp * 1000).toISOString().slice(0, 10), count };
  }).reverse();
}

export async function loadLeetCard(signal: AbortSignal, showCounts: (counts: SolvedCounts) => void) {
  // Either provider can display verified totals while the full card is pending.
  const calendar = leetStats(signal, showCounts).catch(() => undefined);
  const response = await request(leetCard, signal);
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
  const cells = Array.from(svg.querySelectorAll('#ext-heatmap-blocks rect'));
  if (svg.documentElement.localName !== 'svg' || cells.length !== 364 ||
    svg.getElementById('username-text')?.textContent?.trim() !== leetcode) {
    throw new Error('Unexpected LeetCard response');
  }
  const counts = ['total-solved-text', 'easy-solved-count', 'medium-solved-count', 'hard-solved-count']
    .map(id => svg.getElementById(id)?.textContent?.trim().split('/')[0].trim());
  if (counts.some(value => !value || !/^\d+$/.test(value))) throw new Error('Missing solved counts');
  const [total, easy, medium, hard] = counts.map(Number);
  showCounts(validateCounts({ total, easy, medium, hard }));
  const days = await calendarDays(svg, cells, calendar);

  // Keep external markup isolated in an image. Never inject it into the page.
  const image = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
  return { image, days, alt: `${leetcode} on LeetCode. ${total} solved, ${easy} easy, ${medium} medium, ${hard} hard. Submission activity over 52 weeks.` };
}
