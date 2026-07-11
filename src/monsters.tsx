import type { ReactElement } from 'react';
import type { Subject } from './db';

export interface Monster {
  id: string;
  name: string;
  subject: Subject;
  svg: ReactElement;
  boss?: boolean;
}

export const SUBJECT_LABELS: Record<Subject, string> = {
  math: 'さんすう',
  japanese: 'こくご',
  kanji: 'かんじ',
  other: 'そのほか',
};

export const SUBJECT_ICONS: Record<Subject, string> = {
  math: '🔢',
  japanese: '📖',
  kanji: '🖌️',
  other: '🎒',
};

const HANDMADE: Monster[] = [
  {
    id: 'suji-slime',
    name: 'すうじスライム',
    subject: 'math',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 16 C74 16 84 44 84 62 C84 80 68 88 50 88 C32 88 16 80 16 62 C16 44 26 16 50 16 Z" fill="#38bdf8" />
        <path d="M50 20 C70 20 80 44 80 60 C80 66 78 70 74 73 C76 60 70 32 50 28 C36 25 30 34 28 44 C30 32 36 20 50 20 Z" fill="#7dd3fc" opacity="0.7" />
        <circle cx="38" cy="50" r="7" fill="#fff" />
        <circle cx="62" cy="50" r="7" fill="#fff" />
        <circle cx="39.5" cy="51.5" r="3.5" fill="#0c4a6e" />
        <circle cx="60.5" cy="51.5" r="3.5" fill="#0c4a6e" />
        <path d="M42 64 Q50 70 58 64" stroke="#0c4a6e" strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="50" y="83" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#0369a1">1 2 3</text>
      </svg>
    ),
  },
  {
    id: 'keisan-golem',
    name: 'けいさんゴーレム',
    subject: 'math',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="14" width="48" height="38" rx="10" fill="#94a3b8" />
        <rect x="18" y="50" width="64" height="34" rx="12" fill="#64748b" />
        <rect x="8" y="54" width="12" height="24" rx="6" fill="#94a3b8" />
        <rect x="80" y="54" width="12" height="24" rx="6" fill="#94a3b8" />
        <g stroke="#f8fafc" strokeWidth="4" strokeLinecap="round">
          <line x1="34" y1="32" x2="46" y2="32" />
          <line x1="40" y1="26" x2="40" y2="38" />
          <line x1="56" y1="32" x2="68" y2="32" />
        </g>
        <path d="M38 44 Q50 49 62 44" stroke="#f8fafc" strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="50" y="74" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#e2e8f0">= ?</text>
      </svg>
    ),
  },
  {
    id: 'kotoba-obake',
    name: 'ことばオバケ',
    subject: 'japanese',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 12 C70 12 80 28 80 48 L80 82 L70 74 L60 84 L50 74 L40 84 L30 74 L20 82 L20 48 C20 28 30 12 50 12 Z" fill="#e9d5ff" />
        <circle cx="40" cy="42" r="6" fill="#581c87" />
        <circle cx="60" cy="42" r="6" fill="#581c87" />
        <circle cx="42" cy="40" r="2" fill="#fff" />
        <circle cx="62" cy="40" r="2" fill="#fff" />
        <ellipse cx="50" cy="58" rx="6" ry="8" fill="#581c87" />
        <ellipse cx="50" cy="61" rx="3.5" ry="4" fill="#f472b6" />
        <text x="50" y="30" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7e22ce">あいう</text>
      </svg>
    ),
  },
  {
    id: 'monoshiri-fukurou',
    name: 'ものしりフクロウ',
    subject: 'japanese',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="56" rx="30" ry="32" fill="#a16207" />
        <ellipse cx="50" cy="64" rx="20" ry="22" fill="#fde68a" />
        <path d="M26 30 L34 16 L42 30 Z" fill="#a16207" />
        <path d="M58 30 L66 16 L74 30 Z" fill="#a16207" />
        <circle cx="40" cy="44" r="10" fill="#fff" />
        <circle cx="60" cy="44" r="10" fill="#fff" />
        <circle cx="41" cy="45" r="4.5" fill="#1c1917" />
        <circle cx="59" cy="45" r="4.5" fill="#1c1917" />
        <path d="M46 56 L50 62 L54 56 Z" fill="#f97316" />
        <rect x="36" y="72" width="28" height="16" rx="3" fill="#dc2626" />
        <line x1="50" y1="72" x2="50" y2="88" stroke="#fecaca" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'kanji-dragon',
    name: 'カンジドラゴン',
    subject: 'kanji',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 60 Q12 50 18 42 L26 46 Z" fill="#dc2626" />
        <ellipse cx="52" cy="58" rx="30" ry="26" fill="#ef4444" />
        <ellipse cx="52" cy="66" rx="18" ry="14" fill="#fecaca" />
        <circle cx="52" cy="30" r="18" fill="#ef4444" />
        <path d="M40 16 L36 4 L46 10 Z" fill="#facc15" />
        <path d="M64 16 L68 4 L58 10 Z" fill="#facc15" />
        <circle cx="45" cy="28" r="5" fill="#fff" />
        <circle cx="59" cy="28" r="5" fill="#fff" />
        <circle cx="46" cy="29" r="2.5" fill="#450a0a" />
        <circle cx="58" cy="29" r="2.5" fill="#450a0a" />
        <path d="M46 40 Q52 44 58 40" stroke="#450a0a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text x="52" y="72" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#b91c1c">漢</text>
        <path d="M80 52 Q92 44 88 32 Q96 42 90 54 Z" fill="#dc2626" />
      </svg>
    ),
  },
  {
    id: 'fude-kitsune',
    name: 'ふでキツネ',
    subject: 'kanji',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M28 34 L22 12 L40 24 Z" fill="#f97316" />
        <path d="M72 34 L78 12 L60 24 Z" fill="#f97316" />
        <path d="M28 34 L26 20 L38 27 Z" fill="#fff7ed" />
        <path d="M72 34 L74 20 L62 27 Z" fill="#fff7ed" />
        <ellipse cx="50" cy="48" rx="26" ry="24" fill="#fb923c" />
        <path d="M50 58 C60 58 66 64 66 70 L34 70 C34 64 40 58 50 58 Z" fill="#fff7ed" />
        <circle cx="41" cy="44" r="4" fill="#431407" />
        <circle cx="59" cy="44" r="4" fill="#431407" />
        <ellipse cx="50" cy="54" rx="3" ry="2.5" fill="#431407" />
        <g transform="rotate(-30 78 74)">
          <rect x="75" y="52" width="6" height="26" rx="3" fill="#a16207" />
          <path d="M75 78 L81 78 L78 90 Z" fill="#1c1917" />
        </g>
        <path d="M62 88 Q70 84 78 88" stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'nazonazo-cat',
    name: 'なぞなぞキャット',
    subject: 'other',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 36 L20 14 L38 26 Z" fill="#a855f7" />
        <path d="M74 36 L80 14 L62 26 Z" fill="#a855f7" />
        <circle cx="50" cy="52" r="30" fill="#c084fc" />
        <circle cx="40" cy="46" r="6" fill="#fff" />
        <circle cx="60" cy="46" r="6" fill="#fff" />
        <circle cx="41" cy="47" r="3" fill="#3b0764" />
        <circle cx="59" cy="47" r="3" fill="#3b0764" />
        <ellipse cx="50" cy="58" rx="3" ry="2.5" fill="#3b0764" />
        <g stroke="#3b0764" strokeWidth="1.5" strokeLinecap="round">
          <line x1="22" y1="54" x2="34" y2="56" />
          <line x1="22" y1="62" x2="34" y2="60" />
          <line x1="78" y1="54" x2="66" y2="56" />
          <line x1="78" y1="62" x2="66" y2="60" />
        </g>
        <text x="50" y="34" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#fef08a">?</text>
      </svg>
    ),
  },
  {
    id: 'mimic-box',
    name: 'ミミックボックス',
    subject: 'other',
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 46 C18 30 30 24 50 24 C70 24 82 30 82 46 L82 52 L18 52 Z" fill="#b45309" />
        <rect x="18" y="56" width="64" height="30" rx="6" fill="#92400e" />
        <rect x="18" y="50" width="64" height="8" fill="#78350f" />
        <g fill="#fff">
          <path d="M24 50 L30 58 L36 50 Z" />
          <path d="M40 50 L46 58 L52 50 Z" />
          <path d="M56 50 L62 58 L68 50 Z" />
          <path d="M32 58 L38 50 L44 58 Z" opacity="0" />
        </g>
        <circle cx="38" cy="38" r="5" fill="#fef08a" />
        <circle cx="62" cy="38" r="5" fill="#fef08a" />
        <circle cx="38" cy="38" r="2.5" fill="#451a03" />
        <circle cx="62" cy="38" r="2.5" fill="#451a03" />
        <rect x="46" y="66" width="8" height="12" rx="2" fill="#fbbf24" />
        <circle cx="50" cy="70" r="2" fill="#92400e" />
      </svg>
    ),
  },
];

// ---------- 自動生成モンスター(手描き8種 + 生成92種 = 100種) ----------
// 体型×色×目×口×頭パーツ×エンブレムの組み合わせで決定的に生成する。
// idは保存データ(quests.monsterId)から参照されるため変更しないこと。

interface Palette {
  main: string;
  light: string;
  dark: string;
  prefix: string;
}

const PALETTES: Palette[] = [
  { main: '#60a5fa', light: '#dbeafe', dark: '#1e3a8a', prefix: 'アオ' },
  { main: '#4ade80', light: '#dcfce7', dark: '#14532d', prefix: 'ミドリ' },
  { main: '#f9a8d4', light: '#fce7f3', dark: '#831843', prefix: 'ピンク' },
  { main: '#fb923c', light: '#ffedd5', dark: '#7c2d12', prefix: 'オレンジ' },
  { main: '#c084fc', light: '#f3e8ff', dark: '#581c87', prefix: 'ムラサキ' },
  { main: '#fde047', light: '#fef9c3', dark: '#713f12', prefix: 'キイロ' },
];

// 体型(shape)ごとの種族名。名前 = 色プレフィックス + 種族名
const SPECIES: Record<Subject, string[]> = {
  math: ['サンスラ', 'カウントン', 'ブロックン', 'スウジオバケ', 'タマカゾエ', 'モチザン'],
  japanese: ['コトバスラ', 'オハナシン', 'ホンノスケ', 'ヨミオバケ', 'タマゴトバ', 'モジモッチ'],
  kanji: ['カンジスラ', 'フデマル', 'ゴウカクン', 'スミオバケ', 'タマカンジ', 'カキトリン'],
  other: ['ナゾスラ', 'コロリン', 'ハコベエ', 'フシギオバケ', 'タマナゾ', 'モチモン'],
};

const EMBLEMS: Record<Subject, string[]> = {
  math: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '−', '×', '÷', '='],
  japanese: ['あ', 'い', 'う', 'え', 'お', 'か', 'さ', 'た', 'な', 'は', 'ま', 'や', 'ら', 'わ', 'ん'],
  kanji: ['山', '川', '火', '水', '木', '金', '土', '空', '花', '月', '雨', '石', '田', '虫', '力'],
  other: ['?', '!', '★', '♪', '◎', '☆', '♡', '◇', '△', '〇', '□', '♦', '♠', '♣', '※'],
};

function bodyEl(shape: number, p: Palette): ReactElement {
  switch (shape) {
    case 0: // スライム
      return <path d="M50 16 C74 16 84 44 84 62 C84 80 68 88 50 88 C32 88 16 80 16 62 C16 44 26 16 50 16 Z" fill={p.main} />;
    case 1: // まんまる
      return <circle cx="50" cy="54" r="34" fill={p.main} />;
    case 2: // しかく
      return <rect x="18" y="22" width="64" height="64" rx="14" fill={p.main} />;
    case 3: // オバケ
      return <path d="M50 14 C69 14 78 29 78 47 L78 84 L69 77 L59.5 86 L50 77 L40.5 86 L31 77 L22 84 L22 47 C22 29 31 14 50 14 Z" fill={p.main} />;
    case 4: // タマゴ
      return <ellipse cx="50" cy="54" rx="28" ry="36" fill={p.main} />;
    default: // よこながモチ
      return <path d="M50 26 C76 26 88 42 88 60 C88 76 72 84 50 84 C28 84 12 76 12 60 C12 42 24 26 50 26 Z" fill={p.main} />;
  }
}

function eyesEl(kind: number, dark: string): ReactElement {
  switch (kind) {
    case 0: // まる目
      return (
        <g>
          <circle cx="40" cy="46" r="6" fill="#fff" />
          <circle cx="60" cy="46" r="6" fill="#fff" />
          <circle cx="41.5" cy="47" r="3" fill={dark} />
          <circle cx="58.5" cy="47" r="3" fill={dark} />
        </g>
      );
    case 1: // てん目
      return (
        <g fill={dark}>
          <circle cx="40" cy="46" r="3.5" />
          <circle cx="60" cy="46" r="3.5" />
        </g>
      );
    case 2: // にこにこ目
      return (
        <g stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M34 47 Q40 41 46 47" />
          <path d="M54 47 Q60 41 66 47" />
        </g>
      );
    default: // ウインク
      return (
        <g>
          <circle cx="40" cy="46" r="6" fill="#fff" />
          <circle cx="41.5" cy="47" r="3" fill={dark} />
          <path d="M54 46 Q60 42 66 46" stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
  }
}

function mouthEl(kind: number, dark: string): ReactElement {
  switch (kind) {
    case 0: // にっこり
      return <path d="M42 56 Q50 63 58 56" stroke={dark} strokeWidth="3" fill="none" strokeLinecap="round" />;
    case 1: // あんぐり
      return (
        <g>
          <ellipse cx="50" cy="58" rx="5" ry="6" fill={dark} />
          <ellipse cx="50" cy="60" rx="2.5" ry="3" fill="#f472b6" />
        </g>
      );
    case 2: // ギザギザ
      return <path d="M41 57 L45.5 61 L50 57 L54.5 61 L59 57" stroke={dark} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    default: // ねこぐち
      return <path d="M43 57 Q46.5 61 50 57 Q53.5 61 57 57" stroke={dark} strokeWidth="2.5" fill="none" strokeLinecap="round" />;
  }
}

function headEl(kind: number, p: Palette): ReactElement | null {
  switch (kind) {
    case 0: // ツノ
      return (
        <g fill={p.main}>
          <path d="M34 30 L28 10 L44 20 Z" />
          <path d="M66 30 L72 10 L56 20 Z" />
        </g>
      );
    case 1: // みみ
      return (
        <g fill={p.main}>
          <circle cx="30" cy="22" r="8" />
          <circle cx="70" cy="22" r="8" />
        </g>
      );
    case 2: // アンテナ
      return (
        <g>
          <line x1="50" y1="26" x2="50" y2="8" stroke={p.main} strokeWidth="3" />
          <circle cx="50" cy="8" r="4.5" fill={p.dark} />
        </g>
      );
    default: // なし
      return null;
  }
}

function buildSvg(shape: number, eyes: number, mouth: number, head: number, p: Palette, emblem: string): ReactElement {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {headEl(head, p)}
      {bodyEl(shape, p)}
      <ellipse cx="50" cy="70" rx="15" ry="11" fill={p.light} />
      <text x="50" y="75" textAnchor="middle" fontSize="13" fontWeight="bold" fill={p.dark}>{emblem}</text>
      {eyesEl(eyes, p.dark)}
      {mouthEl(mouth, p.dark)}
    </svg>
  );
}

const GENERATED: Monster[] = (['math', 'japanese', 'kanji', 'other'] as Subject[]).flatMap((subject) =>
  Array.from({ length: 23 }, (_, k) => {
    const shape = k % 6;
    const palette = (k + Math.floor(k / 6)) % 6; // (体型, 色)の組み合わせが被らないようにずらす
    const eyes = k % 4;
    const mouth = (k + 1) % 4;
    const head = (k + Math.floor(k / 4)) % 4;
    const p = PALETTES[palette];
    const emblem = EMBLEMS[subject][k % EMBLEMS[subject].length];
    return {
      id: `${subject}-g${String(k + 1).padStart(2, '0')}`,
      name: p.prefix + SPECIES[subject][shape],
      subject,
      svg: buildSvg(shape, eyes, mouth, head, p, emblem),
    };
  }),
);

// ---------- ボスモンスター(教科ごとに1体) ----------

const BOSSES: Monster[] = [
  {
    id: 'boss-math',
    name: 'ケイサンダイマオウ',
    subject: 'math',
    boss: true,
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 18 L34 6 L42 14 L50 4 L58 14 L66 6 L70 18 Z" fill="#fbbf24" />
        <rect x="16" y="18" width="68" height="44" rx="10" fill="#475569" />
        <rect x="10" y="58" width="80" height="32" rx="12" fill="#334155" />
        <rect x="1" y="60" width="12" height="26" rx="6" fill="#475569" />
        <rect x="87" y="60" width="12" height="26" rx="6" fill="#475569" />
        <g stroke="#f8fafc" strokeWidth="4" strokeLinecap="round">
          <line x1="30" y1="32" x2="42" y2="42" />
          <line x1="42" y1="32" x2="30" y2="42" />
          <line x1="58" y1="37" x2="70" y2="37" />
        </g>
        <circle cx="64" cy="30" r="2.5" fill="#f8fafc" />
        <circle cx="64" cy="44" r="2.5" fill="#f8fafc" />
        <path d="M34 50 L40 55 L46 50 L52 55 L58 50 L64 55" stroke="#f8fafc" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="50" y="80" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#e2e8f0">× ÷</text>
      </svg>
    ),
  },
  {
    id: 'boss-japanese',
    name: 'ホンノダイマオウ',
    subject: 'japanese',
    boss: true,
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 22 L40 10 L47 18 L50 8 L53 18 L60 10 L64 22 Z" fill="#fbbf24" />
        <path d="M8 30 Q30 20 50 30 Q70 20 92 30 L92 78 Q70 70 50 78 Q30 70 8 78 Z" fill="#7c3aed" />
        <path d="M14 35 Q31 28 47 35 L47 71 Q31 64 14 71 Z" fill="#ede9fe" />
        <path d="M86 35 Q69 28 53 35 L53 71 Q69 64 86 71 Z" fill="#ede9fe" />
        <circle cx="30" cy="46" r="6" fill="#fff" stroke="#4c1d95" strokeWidth="2" />
        <circle cx="70" cy="46" r="6" fill="#fff" stroke="#4c1d95" strokeWidth="2" />
        <circle cx="31" cy="47" r="3" fill="#4c1d95" />
        <circle cx="69" cy="47" r="3" fill="#4c1d95" />
        <path d="M38 62 L44 57 L50 62 L56 57 L62 62" stroke="#4c1d95" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="30" y="60" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#6d28d9">あ</text>
        <text x="70" y="60" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#6d28d9">ん</text>
      </svg>
    ),
  },
  {
    id: 'boss-kanji',
    name: 'カンジテイオウ',
    subject: 'kanji',
    boss: true,
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 16 L40 4 L47 12 L50 2 L53 12 L60 4 L64 16 Z" fill="#fbbf24" />
        <path d="M12 46 Q2 34 8 24 Q18 30 20 42 Z" fill="#7f1d1d" />
        <path d="M88 46 Q98 34 92 24 Q82 30 80 42 Z" fill="#7f1d1d" />
        <ellipse cx="50" cy="58" rx="36" ry="32" fill="#b91c1c" />
        <ellipse cx="50" cy="68" rx="22" ry="17" fill="#fecaca" />
        <circle cx="50" cy="30" r="17" fill="#b91c1c" />
        <path d="M38 18 L33 6 L44 12 Z" fill="#fbbf24" />
        <path d="M62 18 L67 6 L56 12 Z" fill="#fbbf24" />
        <path d="M40 26 L48 30" stroke="#450a0a" strokeWidth="3" strokeLinecap="round" />
        <path d="M60 26 L52 30" stroke="#450a0a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="44" cy="31" r="2.5" fill="#450a0a" />
        <circle cx="56" cy="31" r="2.5" fill="#450a0a" />
        <path d="M44 40 L48 37 L52 40 L56 37" stroke="#450a0a" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="50" y="74" textAnchor="middle" fontSize="19" fontWeight="bold" fill="#7f1d1d">王</text>
      </svg>
    ),
  },
  {
    id: 'boss-other',
    name: 'ナゾノダイマオウ',
    subject: 'other',
    boss: true,
    svg: (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 20 L40 8 L47 16 L50 6 L53 16 L60 8 L64 20 Z" fill="#fbbf24" />
        <path d="M24 34 L16 12 L36 24 Z" fill="#1e1b4b" />
        <path d="M76 34 L84 12 L64 24 Z" fill="#1e1b4b" />
        <circle cx="50" cy="56" r="36" fill="#312e81" />
        <path d="M34 46 L46 50" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 46 L54 50" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="40" cy="52" rx="4" ry="3" fill="#fde047" />
        <ellipse cx="60" cy="52" rx="4" ry="3" fill="#fde047" />
        <path d="M38 64 Q42 69 46 64 Q50 69 54 64 Q58 69 62 64" stroke="#fde047" strokeWidth="3" fill="none" strokeLinecap="round" />
        <text x="20" y="40" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#c084fc">?</text>
        <text x="82" y="46" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#c084fc">?</text>
        <text x="50" y="88" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fde047">?</text>
      </svg>
    ),
  },
];

export const MONSTERS: Monster[] = [...HANDMADE, ...GENERATED, ...BOSSES];

export function getMonster(id: string): Monster {
  return MONSTERS.find((m) => m.id === id) ?? MONSTERS[0];
}

export function MonsterView({ monsterId, size, silhouette }: { monsterId: string; size: number; silhouette?: boolean }) {
  const monster = getMonster(monsterId);
  return (
    <div
      className={silhouette ? 'monster-view silhouette' : 'monster-view'}
      style={{ width: size, height: size }}
    >
      {monster.svg}
    </div>
  );
}
