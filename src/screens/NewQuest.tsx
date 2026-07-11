import { useEffect, useMemo, useState } from 'react';
import type { AppData, Screen } from '../App';
import { newId, putQuest, type Quest, type Subject } from '../db';
import { BOSS_HP, MAX_HP, nextBossMilestone, pickMonster } from '../game';
import { getMonster, MonsterView, SUBJECT_ICONS, SUBJECT_LABELS } from '../monsters';

const SUBJECTS: Subject[] = ['math', 'japanese', 'kanji', 'other'];

export default function NewQuest({
  data,
  reload,
  navigate,
}: {
  data: AppData;
  reload: () => Promise<void>;
  navigate: (s: Screen) => void;
}) {
  const [photo, setPhoto] = useState<File | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [spawned, setSpawned] = useState<Quest | null>(null);

  const photoUrl = useMemo(() => (photo ? URL.createObjectURL(photo) : null), [photo]);
  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const bossMilestone = nextBossMilestone(data.quests);
  const isBoss = bossMilestone !== null;

  async function startQuest() {
    if (!photo || !subject) return;
    const quest: Quest = {
      id: newId(),
      photo,
      subject,
      monsterId: pickMonster(subject, isBoss),
      hp: isBoss ? BOSS_HP : MAX_HP,
      maxHp: isBoss ? BOSS_HP : MAX_HP,
      status: 'active',
      createdAt: Date.now(),
      ...(isBoss ? { boss: true, bossMilestone } : {}),
    };
    await putQuest(quest);
    await reload();
    setSpawned(quest);
  }

  if (spawned) {
    const monster = getMonster(spawned.monsterId);
    return (
      <div className="screen center-screen">
        <p className={spawned.boss ? 'appear-text boss-appear' : 'appear-text'}>
          {spawned.boss ? '👑 ボスが あらわれた!!' : 'モンスターが あらわれた!'}
        </p>
        <div className="appear-monster">
          <MonsterView monsterId={spawned.monsterId} size={spawned.boss ? 240 : 200} />
        </div>
        <p className="appear-name">{monster.name}</p>
        <button
          className="btn btn-primary btn-big"
          onClick={() => navigate({ name: 'battle', questId: spawned.id })}
        >
          ⚔️ たたかう!
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <header className="sub-header">
        <button className="btn btn-back" onClick={() => navigate({ name: 'home' })}>
          ◀ もどる
        </button>
        <h1 className="screen-title">あたらしいクエスト</h1>
      </header>

      {isBoss && <div className="boss-banner">⚠ つぎの あいては ボス だ!</div>}

      <div className="step-block">
        <h2 className="section-title">1. しゅくだいを しゃしんに とろう</h2>
        <label className="photo-label">
          {photoUrl ? (
            <img src={photoUrl} alt="しゅくだいのしゃしん" className="photo-preview" />
          ) : (
            <span className="photo-placeholder">📸 ここをおして さつえい</span>
          )}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden-input"
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      <div className="step-block">
        <h2 className="section-title">2. なんの しゅくだい?</h2>
        <div className="subject-grid">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              className={subject === s ? 'subject-btn selected' : 'subject-btn'}
              onClick={() => setSubject(s)}
            >
              <span className="subject-icon">{SUBJECT_ICONS[s]}</span>
              {SUBJECT_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      <button
        className="btn btn-primary btn-big"
        disabled={!photo || !subject}
        onClick={() => void startQuest()}
      >
        クエスト スタート!
      </button>
    </div>
  );
}
