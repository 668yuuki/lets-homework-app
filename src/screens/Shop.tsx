import { useState } from 'react';
import type { AppData, Screen } from '../App';
import { addTransaction, newId, type Reward } from '../db';

export default function Shop({
  data,
  reload,
  navigate,
}: {
  data: AppData;
  reload: () => Promise<void>;
  navigate: (s: Screen) => void;
}) {
  const [confirming, setConfirming] = useState<Reward | null>(null);
  const [ticket, setTicket] = useState<Reward | null>(null);

  const activeRewards = data.rewards.filter((r) => r.active);
  const rewardNames = new Map(data.rewards.map((r) => [r.id, r.name]));
  const history = data.transactions
    .filter((t) => t.reason === 'redeem')
    .sort((a, b) => b.createdAt - a.createdAt);

  async function redeem(reward: Reward) {
    await addTransaction({
      id: newId(),
      amount: -reward.price,
      reason: 'redeem',
      refId: reward.id,
      createdAt: Date.now(),
    });
    await reload();
    setConfirming(null);
    setTicket(reward);
  }

  return (
    <div className="screen">
      <header className="sub-header">
        <button className="btn btn-back" onClick={() => navigate({ name: 'home' })}>
          ◀ もどる
        </button>
        <h1 className="screen-title">ごほうびショップ</h1>
      </header>

      <div className="shop-balance">いまのコイン 🪙 <strong>{data.balance}</strong></div>

      {activeRewards.length === 0 && (
        <p className="empty-note">
          ごほうびが まだないよ。おうちのひとに「せってい」がめんで とうろくしてもらおう!
        </p>
      )}

      {activeRewards.map((reward) => (
        <div key={reward.id} className="shop-card">
          <div className="shop-card-body">
            <p className="shop-name">🎁 {reward.name}</p>
            <p className="shop-price">🪙 {reward.price} コイン</p>
          </div>
          <button
            className="btn btn-primary"
            disabled={data.balance < reward.price}
            onClick={() => setConfirming(reward)}
          >
            {data.balance < reward.price ? 'コインがたりない' : 'こうかんする'}
          </button>
        </div>
      ))}

      {history.length > 0 && (
        <section>
          <h2 className="section-title">こうかんした きろく</h2>
          {history.map((t) => (
            <div key={t.id} className="history-row">
              <span>🎫 {rewardNames.get(t.refId) ?? 'ごほうび'}</span>
              <span className="history-date">{new Date(t.createdAt).toLocaleDateString('ja-JP')}</span>
            </div>
          ))}
        </section>
      )}

      {confirming && (
        <div className="overlay">
          <div className="victory-card">
            <p className="victory-title">「{confirming.name}」と こうかんする?</p>
            <p className="shop-price">🪙 {confirming.price} コイン つかうよ</p>
            <button className="btn btn-primary btn-big" onClick={() => void redeem(confirming)}>
              こうかんする!
            </button>
            <button className="btn btn-back" onClick={() => setConfirming(null)}>
              やめておく
            </button>
          </div>
        </div>
      )}

      {ticket && (
        <div className="overlay">
          <div className="victory-card ticket">
            <p className="ticket-emoji">🎫</p>
            <p className="victory-title">{ticket.name}</p>
            <p className="battle-hint">この がめんを おうちのひとに みせてね!</p>
            <button className="btn btn-primary btn-big" onClick={() => setTicket(null)}>
              とじる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
