import { useEffect, useMemo, useRef, useState } from 'react';
import type { Screen } from '../App';
import { buildStats, findNewBadges, type BadgeDef } from '../badges';
import {
  addEarnedBadge,
  addTransaction,
  listEarnedBadges,
  listQuests,
  newId,
  putQuest,
  type Quest,
  type Settings,
} from '../db';
import { applyPomodoroDamage, BOSS_COINS, COINS_PER_DEFEAT, HP_FLOOR, questMaxHp } from '../game';
import { getMonster, MonsterView } from '../monsters';

type Phase = 'idle' | 'running' | 'attacking' | 'failed' | 'victory';

function hpClass(pct: number): string {
  if (pct > 50) return 'hp-high';
  if (pct > 25) return 'hp-mid';
  return 'hp-low';
}

function formatTime(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function Battle({
  quest,
  settings,
  reload,
  navigate,
}: {
  quest: Quest;
  settings: Settings;
  reload: () => Promise<void>;
  navigate: (s: Screen) => void;
}) {
  const monster = getMonster(quest.monsterId);
  const maxHp = questMaxHp(quest);
  const coins = quest.boss ? BOSS_COINS : COINS_PER_DEFEAT;
  const totalMs = settings.pomodoroMinutes * 60_000;

  const [phase, setPhase] = useState<Phase>('idle');
  const [hp, setHp] = useState(quest.hp);
  const [lastDamage, setLastDamage] = useState(0);
  const [remainingMs, setRemainingMs] = useState(totalMs);
  const [newBadges, setNewBadges] = useState<BadgeDef[]>([]);
  const endTimeRef = useRef(0);
  const firedRef = useRef(false);

  const photoUrl = useMemo(() => URL.createObjectURL(quest.photo), [quest.photo]);
  useEffect(() => {
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  useEffect(() => {
    if (phase !== 'running') return;

    const tick = () => {
      const rem = endTimeRef.current - Date.now();
      if (rem <= 0) {
        if (firedRef.current) return;
        firedRef.current = true;
        setRemainingMs(0);
        void completeAttack();
      } else {
        setRemainingMs(rem);
      }
    };
    const interval = setInterval(tick, 250);

    // タイマー中に画面を離れたら攻撃失敗(ペナルティなし・再挑戦可)
    const onVisibility = () => {
      if (document.hidden) setPhase('failed');
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function startPomodoro() {
    firedRef.current = false;
    endTimeRef.current = Date.now() + totalMs;
    setRemainingMs(totalMs);
    setPhase('running');
  }

  async function completeAttack() {
    const newHp = applyPomodoroDamage(hp);
    setLastDamage(hp - newHp);
    setHp(newHp);
    setPhase('attacking');
    await putQuest({ ...quest, hp: newHp });
    await reload();
    window.setTimeout(() => {
      setPhase((p) => (p === 'attacking' ? 'idle' : p));
    }, 1600);
  }

  async function finishHomework() {
    setPhase('victory');
    setHp(0);
    const now = Date.now();
    await putQuest({ ...quest, hp: 0, status: 'defeated', defeatedAt: now });
    await addTransaction({
      id: newId(),
      amount: coins,
      reason: 'defeat',
      refId: quest.id,
      createdAt: now,
    });
    const [quests, earned] = await Promise.all([listQuests(), listEarnedBadges()]);
    const news = findNewBadges(buildStats(quests), earned);
    for (const badge of news) {
      await addEarnedBadge({ badgeId: badge.id, earnedAt: now });
    }
    setNewBadges(news);
    await reload();
  }

  const progress = totalMs > 0 ? remainingMs / totalMs : 0;
  const R = 54;
  const CIRC = 2 * Math.PI * R;

  return (
    <div className="screen battle-screen">
      <header className="sub-header">
        {phase !== 'running' && phase !== 'victory' && (
          <button className="btn btn-back" onClick={() => navigate({ name: 'home' })}>
            ◀ もどる
          </button>
        )}
        <h1 className="screen-title">バトル!</h1>
        <img src={photoUrl} alt="しゅくだい" className="battle-photo" />
      </header>

      <div className={quest.boss ? 'battle-stage boss' : 'battle-stage'}>
        <div className={phase === 'attacking' ? 'battle-monster attacked' : 'battle-monster'}>
          <MonsterView monsterId={quest.monsterId} size={quest.boss ? 190 : 170} />
          {phase === 'attacking' && <span className="damage-float">-{lastDamage}</span>}
        </div>
        <p className="battle-monster-name">
          {quest.boss && <span className="boss-tag">👑 ボス</span>} {monster.name}
        </p>
        <div className="hp-bar hp-bar-big">
          <div className={`hp-fill ${hpClass((hp / maxHp) * 100)}`} style={{ width: `${(hp / maxHp) * 100}%` }} />
        </div>
        <p className="hp-text">HP {hp} / {maxHp}</p>
      </div>

      {phase === 'idle' && (
        <div className="battle-actions">
          <button className="btn btn-primary btn-big" onClick={startPomodoro}>
            ▶ しゅうちゅうスタート({settings.pomodoroMinutes}ふん)
          </button>
          <p className="battle-hint">
            {hp <= HP_FLOOR
              ? 'モンスターは よわりきっている!しゅくだいを おわらせて とどめを さそう!'
              : 'タイマーを かんそうすると こうげきできるよ!'}
          </p>
          <button className="btn btn-finish btn-big" onClick={() => void finishHomework()}>
            ✅ しゅくだい おわった!(とどめ)
          </button>
        </div>
      )}

      {phase === 'running' && (
        <div className="battle-actions">
          <div className="timer-wrap">
            <svg viewBox="0 0 120 120" className="timer-circle">
              <circle cx="60" cy="60" r={R} fill="none" stroke="#e9e2f7" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r={R}
                fill="none"
                stroke="#7c3aed"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={CIRC}
                strokeDashoffset={CIRC * (1 - progress)}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <span className="timer-text">{formatTime(remainingMs)}</span>
          </div>
          <p className="battle-hint">しゅうちゅう ちゅう… がめんを とじると こうげき しっぱい!</p>
          <button className="btn btn-finish btn-big" onClick={() => void finishHomework()}>
            ✅ しゅくだい おわった!(とどめ)
          </button>
        </div>
      )}

      {phase === 'attacking' && (
        <div className="battle-actions">
          <p className="attack-text">こうげき せいこう! ⚔️</p>
        </div>
      )}

      {phase === 'failed' && (
        <div className="battle-actions">
          <p className="battle-hint">とちゅうで がめんを はなれたみたい…。こうげきは しっぱい。もういちど!</p>
          <button className="btn btn-primary btn-big" onClick={startPomodoro}>
            🔁 もういちど ちょうせん
          </button>
          <button className="btn btn-back" onClick={() => setPhase('idle')}>
            やめておく
          </button>
        </div>
      )}

      {phase === 'victory' && (
        <div className="overlay">
          <div className="victory-card">
            <p className="victory-title">
              {quest.boss ? `👑 ボス ${monster.name}を たおした!!` : `🎉 ${monster.name}を たおした!`}
            </p>
            <div className="victory-monster">
              <MonsterView monsterId={quest.monsterId} size={120} />
            </div>
            <p className="victory-coin">🪙 +{coins} コイン ゲット!</p>
            {newBadges.length > 0 && (
              <div className="victory-badges">
                <p>あたらしい バッジ!</p>
                {newBadges.map((b) => (
                  <div key={b.id} className="badge-pop">
                    <span className="badge-pop-icon">{b.icon}</span> {b.name}
                  </div>
                ))}
              </div>
            )}
            <button className="btn btn-primary btn-big" onClick={() => navigate({ name: 'home' })}>
              ホームへ もどる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
