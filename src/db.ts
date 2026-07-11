import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

export type Subject = 'math' | 'japanese' | 'kanji' | 'other';

export interface Quest {
  id: string;
  photo: Blob;
  subject: Subject;
  monsterId: string;
  hp: number;
  status: 'active' | 'defeated';
  createdAt: number;
  defeatedAt?: number;
  boss?: boolean; // ボス戦(省略時は通常戦)
  maxHp?: number; // 省略時は100
  bossMilestone?: number; // 何回目の節目のボスか(重複出現防止用)
}

export interface CoinTransaction {
  id: string;
  amount: number; // 獲得は正、交換は負
  reason: 'defeat' | 'redeem';
  refId: string; // questId または rewardId
  createdAt: number;
}

export interface Reward {
  id: string;
  name: string;
  price: number;
  active: boolean;
}

export interface EarnedBadge {
  badgeId: string;
  earnedAt: number;
}

export interface Settings {
  pomodoroMinutes: number;
}

export const DEFAULT_SETTINGS: Settings = { pomodoroMinutes: 15 };

interface HomeworkDB extends DBSchema {
  quests: { key: string; value: Quest };
  transactions: { key: string; value: CoinTransaction };
  rewards: { key: string; value: Reward };
  badges: { key: string; value: EarnedBadge };
  settings: { key: string; value: Settings };
}

let dbPromise: Promise<IDBPDatabase<HomeworkDB>> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<HomeworkDB>('homework-quest', 1, {
      upgrade(db) {
        db.createObjectStore('quests', { keyPath: 'id' });
        db.createObjectStore('transactions', { keyPath: 'id' });
        db.createObjectStore('rewards', { keyPath: 'id' });
        db.createObjectStore('badges', { keyPath: 'badgeId' });
        db.createObjectStore('settings');
      },
    });
  }
  return dbPromise;
}

// LAN経由のhttpでは crypto.randomUUID が使えないためフォールバックを持つ
export function newId(): string {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function listQuests(): Promise<Quest[]> {
  return (await getDB()).getAll('quests');
}

export async function getQuest(id: string): Promise<Quest | undefined> {
  return (await getDB()).get('quests', id);
}

export async function putQuest(quest: Quest): Promise<void> {
  await (await getDB()).put('quests', quest);
}

export async function listTransactions(): Promise<CoinTransaction[]> {
  return (await getDB()).getAll('transactions');
}

export async function addTransaction(t: CoinTransaction): Promise<void> {
  await (await getDB()).put('transactions', t);
}

export function balanceOf(transactions: CoinTransaction[]): number {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}

export async function listRewards(): Promise<Reward[]> {
  return (await getDB()).getAll('rewards');
}

export async function putReward(reward: Reward): Promise<void> {
  await (await getDB()).put('rewards', reward);
}

export async function listEarnedBadges(): Promise<EarnedBadge[]> {
  return (await getDB()).getAll('badges');
}

export async function addEarnedBadge(badge: EarnedBadge): Promise<void> {
  await (await getDB()).put('badges', badge);
}

export async function getSettings(): Promise<Settings> {
  return (await (await getDB()).get('settings', 'app')) ?? DEFAULT_SETTINGS;
}

export async function saveSettings(settings: Settings): Promise<void> {
  await (await getDB()).put('settings', settings, 'app');
}

export async function resetAll(): Promise<void> {
  const db = await getDB();
  await Promise.all([
    db.clear('quests'),
    db.clear('transactions'),
    db.clear('rewards'),
    db.clear('badges'),
    db.clear('settings'),
  ]);
}
