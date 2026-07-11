import type { Quest, Subject } from './db';
import { MONSTERS } from './monsters';

export const MAX_HP = 100;
export const POMODORO_DAMAGE = 40;
export const HP_FLOOR = 10; // タイマーだけでは倒せない(とどめは完了報告のみ)
export const COINS_PER_DEFEAT = 10;
export const POMODORO_CHOICES = [1, 5, 10, 15, 20, 25]; // 1分はおためし用

export const BOSS_HP = 200;
export const BOSS_COINS = 30;
export const BOSS_INTERVAL = 10; // 10体たおすごとにボス出現

export function applyPomodoroDamage(hp: number): number {
  return Math.max(HP_FLOOR, hp - POMODORO_DAMAGE);
}

export function questMaxHp(quest: Quest): number {
  return quest.maxHp ?? MAX_HP;
}

export function pickMonster(subject: Subject, boss = false): string {
  const pool = MONSTERS.filter((m) => m.subject === subject && !!m.boss === boss);
  return pool[Math.floor(Math.random() * pool.length)].id;
}

// 討伐数がBOSS_INTERVALの倍数に達するたび、その節目のボスが未出現なら節目番号を返す
export function nextBossMilestone(quests: Quest[]): number | null {
  const defeated = quests.filter((q) => q.status === 'defeated').length;
  const milestone = Math.floor(defeated / BOSS_INTERVAL);
  if (milestone < 1) return null;
  return quests.some((q) => q.bossMilestone === milestone) ? null : milestone;
}

export function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

// 「1日1体以上撃破」の連続日数。今日まだ倒していなければ昨日までの連続を返す
export function calcStreak(defeatedAts: number[], now = Date.now()): number {
  const days = new Set(defeatedAts.map(dayKey));
  const DAY = 24 * 60 * 60 * 1000;
  let cursor = now;
  if (!days.has(dayKey(cursor))) cursor -= DAY;
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor -= DAY;
  }
  return streak;
}
