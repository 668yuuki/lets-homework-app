import { useState } from 'react';
import type { AppData, Screen } from '../App';
import { newId, putReward, resetAll, saveSettings, type Reward } from '../db';
import { POMODORO_CHOICES } from '../game';

export default function SettingsScreen({
  data,
  reload,
  navigate,
}: {
  data: AppData;
  reload: () => Promise<void>;
  navigate: (s: Screen) => void;
}) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const activeRewards = data.rewards.filter((r) => r.active);

  async function setPomodoro(minutes: number) {
    await saveSettings({ ...data.settings, pomodoroMinutes: minutes });
    await reload();
  }

  async function submitReward() {
    const priceNum = Number(price);
    if (!name.trim() || !Number.isInteger(priceNum) || priceNum <= 0) return;
    const existing = editingId ? data.rewards.find((r) => r.id === editingId) : undefined;
    const reward: Reward = existing
      ? { ...existing, name: name.trim(), price: priceNum }
      : { id: newId(), name: name.trim(), price: priceNum, active: true };
    await putReward(reward);
    await reload();
    setName('');
    setPrice('');
    setEditingId(null);
  }

  function startEdit(reward: Reward) {
    setEditingId(reward.id);
    setName(reward.name);
    setPrice(String(reward.price));
  }

  async function removeReward(reward: Reward) {
    if (!window.confirm(`「${reward.name}」を けしますか?`)) return;
    await putReward({ ...reward, active: false });
    await reload();
  }

  async function handleReset() {
    if (!window.confirm('すべてのデータ(クエスト・コイン・バッジ・ごほうび)を消します。よろしいですか?')) return;
    if (!window.confirm('本当に消しますか?この操作は元に戻せません。')) return;
    await resetAll();
    await reload();
    navigate({ name: 'home' });
  }

  return (
    <div className="screen">
      <header className="sub-header">
        <button className="btn btn-back" onClick={() => navigate({ name: 'home' })}>
          ◀ もどる
        </button>
        <h1 className="screen-title">せってい(おうちのひと よう)</h1>
      </header>

      <section className="setting-block">
        <h2 className="section-title">ポモドーロの ながさ</h2>
        <div className="choice-row">
          {POMODORO_CHOICES.map((min) => (
            <button
              key={min}
              className={data.settings.pomodoroMinutes === min ? 'choice-btn selected' : 'choice-btn'}
              onClick={() => void setPomodoro(min)}
            >
              {min}ふん{min === 1 ? '(おためし)' : ''}
            </button>
          ))}
        </div>
      </section>

      <section className="setting-block">
        <h2 className="section-title">ごほうびの とうろく</h2>
        <div className="reward-form">
          <input
            type="text"
            placeholder="ごほうびのなまえ(れい: ゲーム30ぷん券)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="ひつようコイン"
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => void submitReward()}>
            {editingId ? 'ほぞん' : 'ついか'}
          </button>
          {editingId && (
            <button
              className="btn btn-back"
              onClick={() => {
                setEditingId(null);
                setName('');
                setPrice('');
              }}
            >
              キャンセル
            </button>
          )}
        </div>
        {activeRewards.length === 0 && <p className="empty-note">まだ ごほうびが ありません</p>}
        {activeRewards.map((reward) => (
          <div key={reward.id} className="reward-row">
            <span>🎁 {reward.name}(🪙{reward.price})</span>
            <span className="reward-actions">
              <button className="btn btn-back" onClick={() => startEdit(reward)}>へんしゅう</button>
              <button className="btn btn-danger" onClick={() => void removeReward(reward)}>けす</button>
            </span>
          </div>
        ))}
      </section>

      <section className="setting-block">
        <h2 className="section-title">データ</h2>
        <button className="btn btn-danger" onClick={() => void handleReset()}>
          すべてのデータをリセット
        </button>
      </section>
    </div>
  );
}
