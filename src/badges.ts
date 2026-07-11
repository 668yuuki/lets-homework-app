import type { EarnedBadge, Quest, Subject } from './db';
import { calcStreak } from './game';
import { MONSTERS } from './monsters';

export interface BadgeStats {
  totalDefeats: number;
  streak: number;
  bySubject: Record<Subject, number>;
  uniqueMonsters: number;
  bossDefeats: number;
}

export interface BadgeDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
  check: (stats: BadgeStats) => boolean;
}

export function buildStats(quests: Quest[]): BadgeStats {
  const defeated = quests.filter((q) => q.status === 'defeated');
  const bySubject: Record<Subject, number> = { math: 0, japanese: 0, kanji: 0, other: 0 };
  for (const q of defeated) bySubject[q.subject]++;
  return {
    totalDefeats: defeated.length,
    streak: calcStreak(defeated.map((q) => q.defeatedAt ?? q.createdAt)),
    bySubject,
    uniqueMonsters: new Set(defeated.map((q) => q.monsterId)).size,
    bossDefeats: defeated.filter((q) => q.boss).length,
  };
}

export const BADGES: BadgeDef[] = [
  { id: 'first-defeat', name: 'はじめてのとうばつ', desc: 'モンスターを1たい たおした', icon: '⚔️', check: (s) => s.totalDefeats >= 1 },
  { id: 'defeat-10', name: 'かけだしゆうしゃ', desc: 'モンスターを10たい たおした', icon: '🛡️', check: (s) => s.totalDefeats >= 10 },
  { id: 'defeat-50', name: 'でんせつのゆうしゃ', desc: 'モンスターを50たい たおした', icon: '👑', check: (s) => s.totalDefeats >= 50 },
  { id: 'streak-3', name: '3にちれんぞく!', desc: '3にち れんぞくで たおした', icon: '🔥', check: (s) => s.streak >= 3 },
  { id: 'streak-7', name: '1しゅうかんチャンピオン', desc: '7にち れんぞくで たおした', icon: '🏆', check: (s) => s.streak >= 7 },
  { id: 'streak-30', name: 'つづけるたつじん', desc: '30にち れんぞくで たおした', icon: '🌟', check: (s) => s.streak >= 30 },
  { id: 'math-5', name: 'さんすうマスター', desc: 'さんすうのモンスターを5たい たおした', icon: '🔢', check: (s) => s.bySubject.math >= 5 },
  { id: 'japanese-5', name: 'こくごマスター', desc: 'こくごのモンスターを5たい たおした', icon: '📖', check: (s) => s.bySubject.japanese >= 5 },
  { id: 'kanji-5', name: 'かんじマスター', desc: 'かんじのモンスターを5たい たおした', icon: '🖌️', check: (s) => s.bySubject.kanji >= 5 },
  { id: 'other-5', name: 'なんでもマスター', desc: 'そのほかのモンスターを5たい たおした', icon: '🎒', check: (s) => s.bySubject.other >= 5 },
  { id: 'boss-1', name: 'ボスバスター', desc: 'ボスを1たい たおした', icon: '⚡', check: (s) => s.bossDefeats >= 1 },
  { id: 'boss-5', name: 'ボスマスター', desc: 'ボスを5たい たおした', icon: '🔱', check: (s) => s.bossDefeats >= 5 },
  { id: 'zukan-10', name: 'ずかんビギナー', desc: '10しゅるいのモンスターを たおした', icon: '📗', check: (s) => s.uniqueMonsters >= 10 },
  { id: 'zukan-30', name: 'ずかんハカセ', desc: '30しゅるいのモンスターを たおした', icon: '📘', check: (s) => s.uniqueMonsters >= 30 },
  { id: 'zukan-60', name: 'ずかんマイスター', desc: '60しゅるいのモンスターを たおした', icon: '📙', check: (s) => s.uniqueMonsters >= 60 },
  { id: 'zukan-complete', name: 'ずかんコンプリート', desc: 'ぜんしゅるいのモンスターを たおした', icon: '📕', check: (s) => s.uniqueMonsters >= MONSTERS.length },
];

export function findNewBadges(stats: BadgeStats, earned: EarnedBadge[]): BadgeDef[] {
  const owned = new Set(earned.map((e) => e.badgeId));
  return BADGES.filter((b) => !owned.has(b.id) && b.check(stats));
}
