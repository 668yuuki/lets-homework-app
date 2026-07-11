import type { AppData, Screen } from '../App';
import { questMaxHp } from '../game';
import { getMonster, MonsterView, SUBJECT_ICONS, SUBJECT_LABELS } from '../monsters';

function hpClass(pct: number): string {
  if (pct > 50) return 'hp-high';
  if (pct > 25) return 'hp-mid';
  return 'hp-low';
}

export default function Home({ data, navigate }: { data: AppData; navigate: (s: Screen) => void }) {
  const activeQuests = data.quests
    .filter((q) => q.status === 'active')
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="screen">
      <header className="home-header">
        <h1 className="app-title">しゅくだいクエスト</h1>
        <div className="chips">
          <span className="chip coin-chip">🪙 {data.balance}</span>
          <span className="chip streak-chip">🔥 {data.streak}にち</span>
        </div>
      </header>

      <button className="camera-btn" onClick={() => navigate({ name: 'new' })}>
        📸 しゅくだいを とる!
      </button>

      <section className="quest-list">
        <h2 className="section-title">いま たたかっているモンスター</h2>
        {activeQuests.length === 0 && (
          <p className="empty-note">モンスターは いないよ。しゅくだいを とって クエストを はじめよう!</p>
        )}
        {activeQuests.map((quest) => {
          const monster = getMonster(quest.monsterId);
          const maxHp = questMaxHp(quest);
          const pct = (quest.hp / maxHp) * 100;
          return (
            <button
              key={quest.id}
              className="quest-card"
              onClick={() => navigate({ name: 'battle', questId: quest.id })}
            >
              <MonsterView monsterId={quest.monsterId} size={64} />
              <div className="quest-card-body">
                <div className="quest-card-name">
                  {monster.name}
                  {quest.boss && <span className="boss-tag">👑 ボス</span>}
                  <span className="subject-tag">
                    {SUBJECT_ICONS[quest.subject]} {SUBJECT_LABELS[quest.subject]}
                  </span>
                </div>
                <div className="hp-bar">
                  <div className={`hp-fill ${hpClass(pct)}`} style={{ width: `${pct}%` }} />
                </div>
                <div className="hp-text">HP {quest.hp} / {maxHp}</div>
              </div>
              <span className="quest-card-go">たたかう ▶</span>
            </button>
          );
        })}
      </section>

      <nav className="nav-row">
        <button className="nav-btn" onClick={() => navigate({ name: 'collection' })}>
          📕<span>ずかん</span>
        </button>
        <button className="nav-btn" onClick={() => navigate({ name: 'shop' })}>
          🛒<span>ショップ</span>
        </button>
        <button className="nav-btn" onClick={() => navigate({ name: 'settings' })}>
          ⚙️<span>せってい</span>
        </button>
      </nav>
    </div>
  );
}
