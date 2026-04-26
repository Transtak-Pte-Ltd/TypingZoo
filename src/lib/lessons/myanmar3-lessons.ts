import type { LessonDefinition } from '@/types';

/**
 * Myanmar3 lessons for kids.
 *
 * Myanmar consonants (U+1000–U+1021) and common vowel diacritics.
 * Lessons start with the most common / simplest consonants and build up.
 */
export const MYANMAR3_LESSONS: LessonDefinition[] = [
  // ── Consonants ───────────────────────────────────────────────────────────
  {
    id: 'mm-consonants-1',
    layoutId: 'myanmar3',
    title: 'ဗျည်းများ ၁ – က, ခ, ဂ, ဃ',
    description: 'မြန်မာဗျည်းများကို လေ့ကျင့်ကြစို့!',
    category: 'myanmar-consonants',
    order: 1,
    focusKeys: ['KeyA', 'KeyC', 'KeyG'],
    fingerHint: 'က → A key  |  ခ → C key  |  ဂ → G key',
    steps: [
      { chars: 'က က က', hint: 'key A' },
      { chars: 'ခ ခ ခ', hint: 'key C' },
      { chars: 'ဂ ဂ ဂ', hint: 'key G' },
      { chars: 'က ခ ဂ က ခ ဂ' },
    ],
  },
  {
    id: 'mm-consonants-2',
    layoutId: 'myanmar3',
    title: 'ဗျည်းများ ၂ – တ, ထ, ဒ, ဓ',
    description: 'နောက်ဗျည်းများ!',
    category: 'myanmar-consonants',
    order: 2,
    focusKeys: ['KeyW', 'KeyD'],
    fingerHint: 'တ → W key  |  ဒ → D key',
    steps: [
      { chars: 'တ တ တ', hint: 'key W' },
      { chars: 'ဒ ဒ ဒ', hint: 'key D' },
      { chars: 'တ ဒ တ ဒ' },
    ],
  },
  {
    id: 'mm-consonants-3',
    layoutId: 'myanmar3',
    title: 'ဗျည်းများ ၃ – ပ, ဖ, ဗ, ဘ',
    description: 'ပစ်ကုန်ဗျည်းများ!',
    category: 'myanmar-consonants',
    order: 3,
    focusKeys: ['KeyP', 'KeyF', 'KeyV', 'KeyB'],
    fingerHint: 'ပ → P key  |  ဗ → V key  |  ဘ → B key',
    steps: [
      { chars: 'ပ ပ ပ', hint: 'key P' },
      { chars: 'ဗ ဗ ဗ', hint: 'key V' },
      { chars: 'ဘ ဘ ဘ', hint: 'key B' },
      { chars: 'ပ ဗ ဘ ပ ဗ ဘ' },
    ],
  },
  {
    id: 'mm-consonants-4',
    layoutId: 'myanmar3',
    title: 'ဗျည်းများ ၄ – မ, နှ, လ, သ',
    description: 'မြန်မာဗျည်းများ ဆက်လေ့ကျင့်!',
    category: 'myanmar-consonants',
    order: 4,
    focusKeys: ['KeyR', 'KeyE', 'KeyL', 'KeyS'],
    fingerHint: 'မ → R key  |  နှ → N key  |  လ → L key  |  သ → S key',
    steps: [
      { chars: 'မ မ မ', hint: 'key R' },
      { chars: 'လ လ လ', hint: 'key L' },
      { chars: 'သ သ သ', hint: 'key S' },
      { chars: 'မ လ သ မ လ သ' },
    ],
  },
  {
    id: 'mm-consonants-5',
    layoutId: 'myanmar3',
    title: 'ဗျည်းများ ၅ – စ, ဆ, ဇ',
    description: 'ဆဆဆ ဗျည်းများ!',
    category: 'myanmar-consonants',
    order: 5,
    focusKeys: ['KeyX', 'KeyQ', 'KeyZ'],
    fingerHint: 'စ → X key  |  ဆ → Q key  |  ဇ → Z key',
    steps: [
      { chars: 'စ စ စ', hint: 'key X' },
      { chars: 'ဆ ဆ ဆ', hint: 'key Q' },
      { chars: 'ဇ ဇ ဇ', hint: 'key Z' },
      { chars: 'စ ဆ ဇ စ ဆ ဇ' },
    ],
  },

  // ── Vowels ───────────────────────────────────────────────────────────────
  {
    id: 'mm-vowels-1',
    layoutId: 'myanmar3',
    title: 'သရများ – ာ, ိ, ု, ေ',
    description: 'သရဝေဒနာကို လေ့ကျင့်!',
    category: 'myanmar-vowels',
    order: 1,
    focusKeys: ['KeyY', 'KeyU', 'KeyI', 'KeyO'],
    fingerHint: 'ာ → Y key  |  ိ → U key  |  ု → I key  |  ေ → O key',
    steps: [
      { chars: 'ာ ာ ာ', hint: 'key Y — the "ah" vowel' },
      { chars: 'ိ ိ ိ', hint: 'key U — short "i" vowel' },
      { chars: 'ု ု ု', hint: 'key I — short "u" vowel' },
      { chars: 'ေ ေ ေ', hint: 'key O — "ay" vowel' },
    ],
  },

  // ── Words ─────────────────────────────────────────────────────────────────
  {
    id: 'mm-words-1',
    layoutId: 'myanmar3',
    title: 'မြန်မာစကားလုံးများ ၁',
    description: 'ရိုးရှင်းသောစကားလုံးများ!',
    category: 'myanmar-words',
    order: 1,
    focusKeys: [],
    steps: [
      { chars: 'မကာ လကာ', hint: 'Simple syllables' },
      { chars: 'တာ ပာ မာ' },
      { chars: 'ကား မြင်း ဆိပ်' },
    ],
  },
  {
    id: 'mm-words-2',
    layoutId: 'myanmar3',
    title: 'မြန်မာစကားလုံးများ ၂',
    description: 'တိရစ္ဆာန်နာမည်များ!',
    category: 'myanmar-words',
    order: 2,
    focusKeys: [],
    steps: [
      { chars: 'ကြောင် ကြက်', hint: 'Cat, Chicken' },
      { chars: 'ဝက် ငှက်', hint: 'Pig, Bird' },
      { chars: 'ကျား မြင်း ဆင်', hint: 'Tiger, Horse, Elephant' },
    ],
  },
];
