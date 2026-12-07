import { useEffect, useState } from 'react';
import { Check, Moon, Sun, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { GrammarSection } from './components/GrammarSection';
import { PotentialSection } from './components/PotentialSection';
import {
  DIALOGUE_LINES,
  DISHES,
  LANGUAGES,
  QUIZ_QUESTIONS,
  TASTES,
  VOCAB_CATEGORIES,
  type VocabCategory,
} from './data/lessonData';
import { useTranslation } from './hooks/useTranslation';

export default function App() {
  const { lang, setLang, t, isRtl, loadError } = useTranslation();

  // Theme state (respects system preference until user toggles)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('l17theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('l17theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Goals state (6 goals including 比 comparative sentences)
  const goalLabels = [
    t('g1'),
    t('g2'),
    '又……又……、什么的、来、别',
    t('g_bi'),
    t('g4'),
    t('g5'),
  ];
  const [goalsDone, setGoalsDone] = useState<boolean[]>([false, false, false, false, false, false]);
  const completedGoals = goalsDone.filter(Boolean).length;

  // Vocabulary state
  const [vocabCat, setVocabCat] = useState<VocabCategory>('restaurant');
  const [testMode, setTestMode] = useState(false);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [tasteIdx, setTasteIdx] = useState(0);

  const toggleCard = (zh: string) => {
    setRevealedCards((prev) => ({ ...prev, [zh]: !prev[zh] }));
  };

  // Dialogue state
  const [dlgCount, setDlgCount] = useState(0);
  const dlgFinished = dlgCount >= DIALOGUE_LINES.length;

  // Quiz state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce(
    (acc, q, idx) => (answers[idx] === q.answerIndex ? acc + 1 : acc),
    0,
  );

  const activeTaste = TASTES[tasteIdx];

  return (
    <div className="wrap" dir={isRtl ? 'rtl' : 'ltr'}>
      <Hero t={t} />

      <nav
        aria-label="Sections"
        className="sticky top-[env(safe-area-inset-top,0px)] z-20 bg-[var(--bg)] border-b border-[var(--line)] mt-7"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto py-2 [scrollbar-width:none]">
          <select
            id="lang"
            aria-label="Language / 语言"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="min-h-[38px] max-w-[210px] shrink-0 font-head text-sm rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-2.5 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>

          {[
            ['#goals', 'n_goals'],
            ['#words', 'n_words'],
            ['#dishes', 'n_dishes'],
            ['#grammar', 'n_grammar'],
            ['#dialogue', 'n_dialogue'],
            ['#can', 'n_can'],
            ['#quiz', 'n_quiz'],
            ['#recap', 'n_recap'],
          ].map(([href, key]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap shrink-0 text-[var(--fg)] no-underline font-head text-sm px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--jade)] hover:text-[var(--jade)] focus-visible:outline-2 focus-visible:outline-[var(--gold)] transition-colors"
            >
              {t(key)}
            </a>
          ))}

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="ms-auto shrink-0 min-h-[38px] min-w-[38px] grid place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--jade)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {loadError && (
        <p className="text-[var(--muted)] text-sm mt-3">
          This translation could not load, so the page is showing English.
        </p>
      )}

      {/* Goals */}
      <section id="goals">
        <h2>
          <span className="cn">目标</span> {t('h_goals')}
        </h2>
        <p className="text-[var(--muted)] max-w-[60ch] mt-1">{t('goals_hint')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          {goalLabels.map((label, i) => {
            const pressed = goalsDone[i];
            return (
              <button
                key={i}
                type="button"
                aria-pressed={pressed}
                onClick={() =>
                  setGoalsDone((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
                }
                className={`flex gap-3 items-start rounded-xl border p-3.5 text-start cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${
                  pressed
                    ? 'border-[var(--jade)] bg-[var(--jade-soft)]'
                    : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--jade)]'
                }`}
              >
                <span
                  className={`shrink-0 w-6 h-6 rounded-md border-2 grid place-items-center transition-colors ${
                    pressed
                      ? 'bg-[var(--jade)] border-[var(--jade)] text-[var(--bg)]'
                      : 'border-[var(--muted)]'
                  }`}
                >
                  {pressed && <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />}
                </span>
                <span className="text-sm leading-snug">{label}</span>
              </button>
            );
          })}
        </div>
        <div className="h-2 bg-[var(--line)] rounded-full overflow-hidden mt-3.5" aria-hidden="true">
          <div
            className="h-full bg-[var(--jade)] transition-all duration-300"
            style={{ width: `${(completedGoals / goalLabels.length) * 100}%` }}
          />
        </div>
        <p className="text-[var(--muted)] text-sm mt-2 tabular-nums" aria-live="polite">
          {completedGoals} / {goalLabels.length} {t('goals_done')}
          {completedGoals === goalLabels.length ? ' — 太棒了!' : ''}
        </p>
      </section>

      {/* Vocabulary */}
      <section id="words">
        <h2>
          <span className="cn">生词</span> {t('h_words')}
        </h2>
        <p className="text-[var(--muted)] max-w-[60ch] mt-1">{t('words_hint')}</p>

        <div className="flex flex-wrap gap-2 my-4">
          {(['restaurant', 'c_food', 'c_compare', 'c_other'] as VocabCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={vocabCat === cat}
              onClick={() => setVocabCat(cat)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-head text-sm border whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${
                vocabCat === cat
                  ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                  : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--line)] hover:border-[var(--jade)]'
              }`}
            >
              {t(cat)} ({VOCAB_CATEGORIES[cat].length})
            </button>
          ))}
          <button
            type="button"
            aria-pressed={testMode}
            onClick={() => setTestMode((prev) => !prev)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-head text-sm border whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${
              testMode
                ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--line)] hover:border-[var(--jade)]'
            }`}
          >
            {t(testMode ? 'test_on' : 'test_off')}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {VOCAB_CATEGORIES[vocabCat].map((w) => {
            const isOpen = !!revealedCards[w.zh];
            const blurred = testMode && !isOpen;
            return (
              <button
                key={w.zh}
                type="button"
                onClick={() => toggleCard(w.zh)}
                className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-3 text-start cursor-pointer hover:border-[var(--jade)] focus-visible:outline-2 focus-visible:outline-[var(--gold)] transition-colors"
              >
                <div className="font-cn font-semibold text-2xl leading-tight">{w.zh}</div>
                <div
                  className={`text-[var(--muted)] text-xs mt-1 transition-all duration-200 ${
                    blurred ? 'blur-[6px] select-none' : ''
                  }`}
                >
                  {w.py}
                </div>
                <div
                  className={`text-sm mt-0.5 transition-all duration-200 ${
                    blurred ? 'blur-[6px] select-none' : ''
                  }`}
                >
                  {t(w.key)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Taste board */}
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-5">
          <h3>
            味道 <span className="text-[var(--muted)] font-normal">{t('taste_board')}</span>
          </h3>
          <p className="text-[var(--muted)] text-sm">{t('taste_hint')}</p>
          <div className="grid grid-cols-5 gap-2.5 mt-3 max-sm:grid-cols-3">
            {TASTES.map((item, i) => (
              <button
                key={item.zh}
                type="button"
                onClick={() => setTasteIdx(i)}
                className={`rounded-xl py-3.5 px-2 text-center border cursor-pointer transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${
                  tasteIdx === i
                    ? 'bg-[var(--gold-soft)] border-[var(--gold)]'
                    : 'bg-[var(--surface)] border-[var(--line)]'
                }`}
              >
                <strong className="block font-cn text-3xl leading-tight">{item.zh}</strong>
                <span className="text-[var(--muted)] text-xs">{item.py}</span>
              </button>
            ))}
          </div>
          <p key={tasteIdx} className="pop font-cn font-black text-3xl mt-4" aria-live="polite">
            {activeTaste.zh}{' '}
            <span className="font-body font-normal text-base text-[var(--muted)]">
              {activeTaste.py} · {t(activeTaste.key)}
            </span>
          </p>
        </div>

        {/* Useful opposites */}
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
          <h3>{t('opposites')}</h3>
          <div className="overflow-x-auto mt-3">
            <table className="w-full min-w-[420px] border-collapse">
              <thead>
                <tr className="border-b border-[var(--line)]">
                  <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                    {t('hdr_ch')}
                  </th>
                  <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                    {t('hdr_py')}
                  </th>
                  <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                    {t('hdr_en')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['饿 ↔ 饱', 'è ↔ bǎo', 'opp1'],
                  ['贵 ↔ 便宜', 'guì ↔ piányi', 'opp2'],
                  ['酸 ↔ 甜', 'suān ↔ tián', 'opp3'],
                ].map(([zh, py, key]) => (
                  <tr key={zh} className="border-b border-[var(--line)]">
                    <td className="py-2 px-2.5 font-cn font-semibold text-lg whitespace-nowrap">{zh}</td>
                    <td className="py-2 px-2.5 text-sm">{py}</td>
                    <td className="py-2 px-2.5 text-sm">{t(key)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            {[
              ['我饿了。', 'Wǒ è le.', 's_hungry'],
              ['我吃饱了。', 'Wǒ chī bǎo le.', 's_full'],
              ['我会说中文。', 'Wǒ huì shuō Zhōngwén.', 's_speak'],
              ['别担心。', 'Bié dānxīn.', 's_worry'],
            ].map(([zh, py, key]) => (
              <div key={zh} className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
                <div className="font-cn font-semibold text-lg">{zh}</div>
                <div className="text-[var(--muted)] text-xs">{py}</div>
                <div className="text-[var(--muted)] text-sm mt-0.5">{t(key)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chinese dish names */}
      <section id="dishes">
        <h2>
          <span className="cn">菜名</span> {t('h_dishes')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          {DISHES.map((dish) => (
            <div
              key={dish.zh}
              className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-4"
            >
              <div className="font-cn font-black text-xl">{dish.zh}</div>
              <div className="text-[var(--muted)] text-xs mt-0.5">{dish.py}</div>
              <div className="text-sm mt-1">{t(dish.key)}</div>
              {dish.noteKey && (
                <div className="bg-[var(--gold-soft)] rounded-lg px-3 py-1.5 mt-2.5 text-xs">
                  {t(dish.noteKey)}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Grammar (includes new “比”比较句) */}
      <GrammarSection lang={lang} t={t} />

      {/* Dialogue */}
      <section id="dialogue">
        <h2>
          <span className="cn">对话</span> {t('h_dialogue')}
        </h2>
        <p className="text-[var(--muted)] max-w-[60ch] mt-1">{t('dlg_hint')}</p>
        <div className="flex flex-wrap gap-2.5 my-3">
          <button
            type="button"
            disabled={dlgFinished}
            onClick={() => setDlgCount((c) => Math.min(DIALOGUE_LINES.length, c + 1))}
            className="min-h-[40px] px-4 py-2 rounded-lg font-head text-sm bg-[var(--fg)] text-[var(--bg)] border border-[var(--fg)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            {dlgFinished ? t('b_done') : dlgCount === 0 ? t('b_start') : t('b_next')}
          </button>
          <button
            type="button"
            onClick={() => setDlgCount(DIALOGUE_LINES.length)}
            className="min-h-[40px] px-4 py-2 rounded-lg font-head text-sm bg-[var(--surface)] text-[var(--fg)] border border-[var(--line)] hover:border-[var(--jade)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            {t('b_all')}
          </button>
          <button
            type="button"
            onClick={() => setDlgCount(0)}
            className="min-h-[40px] px-4 py-2 rounded-lg font-head text-sm bg-[var(--surface)] text-[var(--fg)] border border-[var(--line)] hover:border-[var(--jade)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            {t('b_reset')}
          </button>
        </div>

        <div className="flex flex-col gap-2.5 mt-3 min-h-[60px]" aria-live="polite">
          {DIALOGUE_LINES.slice(0, dlgCount).map((line, i) => (
            <div
              key={i}
              className={`rise flex gap-2.5 max-w-[92%] ${
                line.right ? 'self-end flex-row-reverse' : ''
              }`}
            >
              <div
                className={`shrink-0 w-13 font-cn font-semibold text-xs text-[var(--muted)] pt-2.5 ${
                  line.right ? 'text-start' : 'text-end'
                }`}
              >
                {line.who}
              </div>
              <div
                className={`px-3.5 py-2 min-w-0 ${
                  line.right
                    ? 'bg-[var(--lantern-soft)] rounded-[14px_4px_14px_14px]'
                    : 'bg-[var(--jade-soft)] rounded-[4px_14px_14px_14px]'
                }`}
              >
                <div className="font-cn font-semibold text-lg">{line.zh}</div>
                <div className="text-[var(--muted)] text-xs">{line.py}</div>
                <div className="text-[var(--muted)] text-sm">{t(line.key)}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
          <h3>{t('expr')}</h3>
          <div className="overflow-x-auto mt-2">
            <table className="w-full min-w-[420px] border-collapse">
              <tbody>
                {[
                  ['您几位？', 'Nín jǐ wèi?', 'ex1'],
                  ['里面请。', 'Lǐmiàn qǐng.', 'dl3'],
                  ['你呢？', 'Nǐ ne?', 'ex3'],
                  ['我喜欢辣的。', 'Wǒ xǐhuan là de.', 'dl6'],
                  ['我喜欢又酸又甜的。', 'Wǒ xǐhuan yòu suān yòu tián de.', 'dl5'],
                ].map(([zh, py, key]) => (
                  <tr key={zh} className="border-b border-[var(--line)]">
                    <td className="py-2 px-2.5 font-cn font-semibold text-lg whitespace-nowrap">{zh}</td>
                    <td className="py-2 px-2.5 text-sm">{py}</td>
                    <td className="py-2 px-2.5 text-sm">{t(key)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Potential complements (includes whiteboard examples) */}
      <PotentialSection t={t} />

      {/* Practice Quiz */}
      <section id="quiz">
        <h2>
          <span className="cn">练习</span> {t('h_quiz')}
        </h2>
        <p className="text-[var(--muted)] max-w-[60ch] mt-1">{t('quiz_p')}</p>

        <div className="mt-4 space-y-5">
          {QUIZ_QUESTIONS.map((q, qi) => {
            const picked = answers[qi];
            const hasAnswered = picked !== undefined;
            return (
              <div key={q.qKey}>
                <div className="font-bold tabular-nums">
                  {qi + 1}. {t(q.qKey)}
                </div>
                <div className="grid gap-2 mt-2">
                  {q.options.map((opt, oi) => {
                    const label = opt.key ? t(opt.key) : (opt.text ?? '');
                    const isPicked = picked === oi;
                    const isRight = oi === q.answerIndex;
                    let cls =
                      'bg-[var(--surface)] border-[var(--line)] hover:border-[var(--jade)]';
                    if (hasAnswered) {
                      if (isRight) {
                        cls = 'bg-[var(--jade-soft)] border-[var(--jade)]';
                      } else if (isPicked) {
                        cls = 'bg-[var(--lantern-soft)] border-[var(--lantern)]';
                      }
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                        className={`min-h-[42px] text-start border rounded-lg px-3.5 py-2.5 cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${cls}`}
                      >
                        <span>{label}</span>
                        {hasAnswered && isRight && (
                          <Check className="w-4 h-4 text-[var(--jade)] shrink-0" aria-hidden="true" />
                        )}
                        {hasAnswered && isPicked && !isRight && (
                          <X className="w-4 h-4 text-[var(--lantern)] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {answeredCount > 0 && (
          <div className="font-head font-bold text-lg mt-5 tabular-nums" aria-live="polite">
            {answeredCount === QUIZ_QUESTIONS.length ? (
              <>
                {t('score')}: {correctCount} / {QUIZ_QUESTIONS.length}{' '}
                {correctCount === QUIZ_QUESTIONS.length
                  ? '太棒了!'
                  : correctCount >= 8
                    ? '很好!'
                    : t('keep')}
              </>
            ) : (
              <>
                {answeredCount} / {QUIZ_QUESTIONS.length} {t('answered')}
              </>
            )}
          </div>
        )}

        <div className="mt-3">
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="min-h-[40px] px-4 py-2 rounded-lg font-head text-sm bg-[var(--surface)] text-[var(--fg)] border border-[var(--line)] hover:border-[var(--jade)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            {t('retry')}
          </button>
        </div>
      </section>

      {/* Recap */}
      <section id="recap">
        <h2>
          <span className="cn">总结</span> {t('h_recap')}
        </h2>
        <div className="grid gap-2.5 mt-4">
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-3">
            <strong>又……又……</strong> <span>{t('r1')}</span>
            <br />
            <span className="text-[var(--muted)] text-sm">
              这个菜又辣又好吃。 Zhège cài yòu là yòu hǎochī.
            </span>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-3">
            <strong>什么的</strong> <span>{t('r2')}</span>
            <br />
            <span className="text-[var(--muted)] text-sm">
              我喜欢鱼、肉、鸡蛋什么的。 Wǒ xǐhuan yú, ròu, jīdàn shénme de.
            </span>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-3">
            <strong>
              来 + {t('quantity')} + {t('item')}
            </strong>{' '}
            <span>{t('r3')}</span>
            <br />
            <span className="text-[var(--muted)] text-sm">来一瓶牛奶。 Lái yì píng niúnǎi.</span>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-3">
            <strong>别 + {t('verb')}</strong> <span>{t('r4')}</span>
            <br />
            <span className="text-[var(--muted)] text-sm">别担心。 Bié dānxīn.</span>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-3">
            <strong>“比”比较句</strong> <span>{t('r5')}</span>
            <br />
            <span className="text-[var(--muted)] text-sm">
              小王比小张高。 / 小张没有小王高。（不能说：小张比小王不高。）
            </span>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl px-4 py-3">
            <strong>可能补语</strong>
            <br />
            <span>{t('r_pos')}</span>
            <br />
            <span className="text-[var(--muted)] text-sm">
              听得懂 / 听不懂；看得懂 / 看不懂；吃得完 / 吃不完；说得清楚 / 说不清楚。
            </span>
          </div>
        </div>

        <div className="mt-4 bg-[var(--gold-soft)] rounded-xl px-4 py-3">
          <strong>{t('tip_b')}</strong> {t('tip')}
        </div>

        <footer className="mt-14 text-[var(--muted)] text-sm">
          Lesson 17 · Chinese • Pinyin • English · HSK 2–3–4 study notes
        </footer>
      </section>
    </div>
  );
}
