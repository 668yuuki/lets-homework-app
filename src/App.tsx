import { useCallback, useEffect, useState } from 'react';
import {
  balanceOf,
  getSettings,
  listEarnedBadges,
  listQuests,
  listRewards,
  listTransactions,
  type CoinTransaction,
  type EarnedBadge,
  type Quest,
  type Reward,
  type Settings,
} from './db';
import { calcStreak } from './game';
import Home from './screens/Home';
import NewQuest from './screens/NewQuest';
import Battle from './screens/Battle';
import Collection from './screens/Collection';
import Shop from './screens/Shop';
import SettingsScreen from './screens/SettingsScreen';

export type Screen =
  | { name: 'home' }
  | { name: 'new' }
  | { name: 'battle'; questId: string }
  | { name: 'collection' }
  | { name: 'shop' }
  | { name: 'settings' };

export interface AppData {
  quests: Quest[];
  transactions: CoinTransaction[];
  rewards: Reward[];
  earnedBadges: EarnedBadge[];
  settings: Settings;
  balance: number;
  streak: number;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [data, setData] = useState<AppData | null>(null);

  const reload = useCallback(async () => {
    const [quests, transactions, rewards, earnedBadges, settings] = await Promise.all([
      listQuests(),
      listTransactions(),
      listRewards(),
      listEarnedBadges(),
      getSettings(),
    ]);
    const defeated = quests.filter((q) => q.status === 'defeated');
    setData({
      quests,
      transactions,
      rewards,
      earnedBadges,
      settings,
      balance: balanceOf(transactions),
      streak: calcStreak(defeated.map((q) => q.defeatedAt ?? q.createdAt)),
    });
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  // 画面表示中はスリープさせない(secure contextでのみ有効。失敗しても何もしない)
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    const acquire = async () => {
      if (!('wakeLock' in navigator)) return;
      try {
        lock = await navigator.wakeLock.request('screen');
      } catch {
        // 非対応・省電力モードなどで失敗することがある
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void acquire();
    };
    void acquire();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      void lock?.release();
    };
  }, []);

  if (!data) {
    return <div className="app-loading">よみこみちゅう…</div>;
  }

  const navigate = (next: Screen) => setScreen(next);

  switch (screen.name) {
    case 'home':
      return <Home data={data} navigate={navigate} />;
    case 'new':
      return <NewQuest data={data} reload={reload} navigate={navigate} />;
    case 'battle': {
      const quest = data.quests.find((q) => q.id === screen.questId);
      if (!quest) {
        return <Home data={data} navigate={navigate} />;
      }
      return <Battle quest={quest} settings={data.settings} reload={reload} navigate={navigate} />;
    }
    case 'collection':
      return <Collection data={data} navigate={navigate} />;
    case 'shop':
      return <Shop data={data} reload={reload} navigate={navigate} />;
    case 'settings':
      return <SettingsScreen data={data} reload={reload} navigate={navigate} />;
  }
}
