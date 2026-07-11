import { useState } from 'react';
import type { AppData, Screen } from '../App';
import { BADGES } from '../badges';
import { dayKey } from '../game';
import { MONSTERS, MonsterView } from '../monsters';

type Tab = 'zukan' | 'badge' | 'kiroku';

const WEEKDAYS = ['にち', 'げつ', 'か', 'すい', 'もく', 'きん', 'ど'];

export default function Collection({ data, navigate }: { data: AppData; navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState<Tab>('zukan');
  const now = new Date();
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() });

  const defeated = data.quests.filter((q) => q.status === 'defeated');
  const defeatCounts = new Map<string, number>();
  for (const q of defeated) {
    defeatCounts.set(q.monsterId, (defeatCounts.get(q.monsterId) ?? 0) + 1);
  }
  const earnedMap = new Map(data.earnedBadges.map((b) => [b.badgeId, b.earnedAt]));

  const defeatsByDay = new Map<string, number>();
  for (const q of defeated) {
    const key = dayKey(q.defeatedAt ?? q.createdAt);
    defeatsByDay.set(key, (defeatsByDay.get(key) ?? 0) + 1);
  }
  const totalCoinsEarned = data.transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const firstWeekday = new Date(ym.y, ym.m, 1).getDay();
  const daysInMonth = new Date(ym.y, ym.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function moveMonth(diff: number) {
    const d = new Date(ym.y, ym.m + diff, 1);
    setYm({ y: d.getFullYear(), m: d.getMonth() });
  }

  return (
    <div className="screen">
      <header className="sub-header">
        <button className="btn btn-back" onClick={() => navigate({ name: 'home' })}>
          ◀ もどる
        </button>
        <h1 className="screen-title">ずかん・じっせき</h1>
      </header>

      <div className="tab-row">
        <button className={tab === 'zukan' ? 'tab selected' : 'tab'} onClick={() => setTab('zukan')}>
          📕 ずかん
        </button>
        <button className={tab === 'badge' ? 'tab selected' : 'tab'} onClick={() => setTab('badge')}>
          🎖️ バッジ
        </button>
        <button className={tab === 'kiroku' ? 'tab selected' : 'tab'} onClick={() => setTab('kiroku')}>
          📅 きろく
        </button>
      </div>

      {tab === 'zukan' && (
        <div className="zukan-grid">
          {MONSTERS.map((monster) => {
            const count = defeatCounts.get(monster.id) ?? 0;
            return (
              <div key={monster.id} className="zukan-card">
                <MonsterView monsterId={monster.id} size={90} silhouette={count === 0} />
                <p className="zukan-name">{count > 0 ? monster.name : '???'}</p>
                {count > 0 && <p className="zukan-count">たおした かず: {count}</p>}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'badge' && (
        <div className="badge-grid">
          {BADGES.map((badge) => {
            const earnedAt = earnedMap.get(badge.id);
            return (
              <div key={badge.id} className={earnedAt ? 'badge-card' : 'badge-card locked'}>
                <span className="badge-icon">{badge.icon}</span>
                <div>
                  <p className="badge-name">{badge.name}</p>
                  <p className="badge-desc">{badge.desc}</p>
                  {earnedAt && (
                    <p className="badge-date">{new Date(earnedAt).toLocaleDateString('ja-JP')} かくとく</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'kiroku' && (
        <div className="kiroku">
          <div className="kiroku-totals">
            <div className="total-card">⚔️ とうばつ {defeated.length}たい</div>
            <div className="total-card">🪙 かくとく {totalCoinsEarned}コイン</div>
          </div>
          <div className="calendar-head">
            <button className="btn btn-back" onClick={() => moveMonth(-1)}>◀</button>
            <span className="calendar-title">{ym.y}ねん {ym.m + 1}がつ</span>
            <button className="btn btn-back" onClick={() => moveMonth(1)}>▶</button>
          </div>
          <div className="calendar">
            {WEEKDAYS.map((w) => (
              <div key={w} className="calendar-weekday">{w}</div>
            ))}
            {cells.map((day, i) => {
              if (day === null) return <div key={`blank-${i}`} className="calendar-cell blank" />;
              const count = defeatsByDay.get(dayKey(new Date(ym.y, ym.m, day).getTime())) ?? 0;
              return (
                <div key={day} className={count > 0 ? 'calendar-cell done' : 'calendar-cell'}>
                  <span className="calendar-day">{day}</span>
                  {count > 0 && <span className="calendar-count">⚔️{count}</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
