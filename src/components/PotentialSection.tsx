import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { POTENTIAL_PAIRS } from '../data/lessonData';

interface PotentialSectionProps {
  t: (key: string) => string;
}

export function PotentialSection({ t }: PotentialSectionProps) {
  const [pairIdx, setPairIdx] = useState(0);
  const [isNeg, setIsNeg] = useState(false);

  const pair = POTENTIAL_PAIRS[pairIdx];

  return (
    <section id="can">
      <h2>
        <span className="cn">可能补语</span> {t('h_can')}
      </h2>
      <p className="text-[var(--muted)] max-w-[60ch] mt-1">{t('can_p')}</p>

      {/* Interactive Potential Complement Switcher */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center font-head bg-[var(--jade-soft)] text-[var(--fg)] px-3 py-1.5 rounded-lg font-bold text-sm">
            {t('f_can')}
          </span>
          <span className="inline-flex items-center font-head bg-[var(--lantern-soft)] text-[var(--fg)] px-3 py-1.5 rounded-lg font-bold text-sm">
            {t('f_cannot')}
          </span>
        </div>
        <p className="text-[var(--muted)] text-sm mt-2">{t('can_note')}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {POTENTIAL_PAIRS.map((item, i) => (
            <button
              key={item.posForm}
              type="button"
              onClick={() => setPairIdx(i)}
              aria-pressed={pairIdx === i}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-head text-sm border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                pairIdx === i
                  ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                  : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--line)] hover:border-[var(--jade)]'
              }`}
            >
              {item.posForm} / {item.negForm}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 items-center justify-center my-5" aria-live="polite">
          <span className="font-cn font-black text-4xl">{pair.verb}</span>
          <span
            className={`w-[72px] h-[72px] rounded-full grid place-items-center font-cn font-black text-4xl text-[var(--bg)] transition-all duration-300 ${
              isNeg ? 'bg-[var(--lantern)] rotate-[360deg]' : 'bg-[var(--jade)]'
            }`}
          >
            {isNeg ? '不' : '得'}
          </span>
          <span className="font-cn font-black text-4xl">{pair.comp}</span>
        </div>

        <div
          className="inline-flex border border-[var(--line)] rounded-full overflow-hidden"
          role="group"
          aria-label="Positive or negative"
        >
          <button
            type="button"
            onClick={() => setIsNeg(false)}
            aria-pressed={!isNeg}
            className={`min-h-[40px] px-4 py-2 font-head text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              !isNeg ? 'bg-[var(--fg)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--fg)]'
            }`}
          >
            {t('b_pos')}
          </button>
          <button
            type="button"
            onClick={() => setIsNeg(true)}
            aria-pressed={isNeg}
            className={`min-h-[40px] px-4 py-2 font-head text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isNeg ? 'bg-[var(--fg)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--fg)]'
            }`}
          >
            {t('b_neg')}
          </button>
        </div>

        <div key={`${pairIdx}-${isNeg}`} className="pop rounded-lg border border-[var(--line)] px-3.5 py-2.5 mt-4">
          <div className="font-cn font-semibold text-xl">{isNeg ? pair.negZh : pair.posZh}</div>
          <div className="text-[var(--muted)] text-xs mt-0.5">{isNeg ? pair.negPy : pair.posPy}</div>
          <div className="text-[var(--muted)] text-sm mt-0.5">{t(isNeg ? pair.negKey : pair.posKey)}</div>
        </div>
      </div>

      {/* Class Board Examples from Photo 2 */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>{t('can_slide_h')}</h3>
        <p className="text-[var(--muted)] text-sm">{t('can_def')}</p>

        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <div className="rounded-lg border border-[var(--jade)] bg-[var(--jade-soft)]/40 px-3.5 py-2.5 flex items-start gap-2.5">
            <Check className="w-5 h-5 text-[var(--jade)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-head font-bold text-[var(--jade)]">{t('can_pos_lbl')}</div>
              <div className="font-cn font-semibold text-lg mt-0.5">吃得完、说得清楚、看得懂</div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--lantern)] bg-[var(--lantern-soft)]/40 px-3.5 py-2.5 flex items-start gap-2.5">
            <X className="w-5 h-5 text-[var(--lantern)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-head font-bold text-[var(--lantern)]">{t('can_neg_lbl')}</div>
              <div className="font-cn font-semibold text-lg mt-0.5">吃不完、说不清楚、看不懂</div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 mt-4">
          <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
            <div className="font-cn font-semibold text-lg">
              我说不清楚鱼香茄子是什么味道。
              <span className="text-sm font-normal text-[var(--muted)] ms-2">
                （不能够说清楚 · {t('cs1_note')}）
              </span>
            </div>
            <div className="text-[var(--muted)] text-xs mt-0.5">
              Wǒ shuō bu qīngchu yúxiāng qiézi shì shénme wèidào.
            </div>
            <div className="text-[var(--muted)] text-sm mt-0.5">{t('cs1')}</div>
          </div>

          <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
            <div className="font-cn font-semibold text-lg">
              菜太多，我们吃不完。
              <span className="text-sm font-normal text-[var(--muted)] ms-2">
                （不能够吃完 · {t('cs2_note')}）
              </span>
            </div>
            <div className="text-[var(--muted)] text-xs mt-0.5">Cài tài duō, wǒmen chī bu wán.</div>
            <div className="text-[var(--muted)] text-sm mt-0.5">{t('cs2')}</div>
          </div>
        </div>
      </div>

      {/* More useful pairs & Important complements */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>{t('more_h')}</h3>
        <div className="overflow-x-auto mt-3">
          <table className="w-full min-w-[420px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_can')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_cannot')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_en')}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['听得懂', '听不懂', 'mp1'],
                ['跳得好', '跳得不好', 'mp2'],
                ['唱得好', '唱得不好', 'mp3'],
                ['理解得了', '理解不了', 'mp4'],
                ['来得了', '来不了', 'mp5'],
              ].map(([canZh, cannotZh, key]) => (
                <tr key={canZh} className="border-b border-[var(--line)]">
                  <td className="py-2 px-2.5 font-cn font-semibold text-lg whitespace-nowrap">{canZh}</td>
                  <td className="py-2 px-2.5 font-cn font-semibold text-lg whitespace-nowrap">{cannotZh}</td>
                  <td className="py-2 px-2.5 text-sm">{t(key)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          {[
            ['老师说得很清楚。', 'Lǎoshī shuō de hěn qīngchu.', 'ms1'],
            ['我听不懂中文。', 'Wǒ tīng bu dǒng Zhōngwén.', 'ms2'],
            ['他唱得很好。', 'Tā chàng de hěn hǎo.', 'ms3'],
            ['明天我来不了。', 'Míngtiān wǒ lái bu liǎo.', 'ms4'],
          ].map(([zh, py, key]) => (
            <div key={zh} className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
              <div className="font-cn font-semibold text-lg">{zh}</div>
              <div className="text-[var(--muted)] text-xs">{py}</div>
              <div className="text-[var(--muted)] text-sm mt-0.5">{t(key)}</div>
            </div>
          ))}
        </div>

        <h3 className="mt-6">{t('imp_h')}</h3>
        <div className="overflow-x-auto mt-2">
          <table className="w-full min-w-[420px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_comp')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_py')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_mean')}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['完', 'wán', 'ic1'],
                ['清楚', 'qīngchu', 'ic2'],
                ['懂', 'dǒng', 'ic3'],
                ['好', 'hǎo', 'ic4'],
                ['了', 'liǎo', 'ic5'],
              ].map(([c, py, key]) => (
                <tr key={c} className="border-b border-[var(--line)]">
                  <td className="py-2 px-2.5 font-cn font-semibold text-lg whitespace-nowrap">{c}</td>
                  <td className="py-2 px-2.5 text-sm">{py}</td>
                  <td className="py-2 px-2.5 text-sm">{t(key)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-[var(--gold-soft)] rounded-lg px-3.5 py-2 mt-3 text-sm">{t('ic_note')}</div>
      </div>

      {/* 能 or 可能补语? */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>{t('neng_h')}</h3>
        <p className="mt-1">{t('neng_p')}</p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full min-w-[420px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  能
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  可能补语
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--line)]">
                <td className="py-2 px-2.5">
                  <span className="font-cn font-semibold">我能吃。</span>
                  <br />
                  <span className="text-[var(--muted)] text-xs">Wǒ néng chī.</span>{' '}
                  <span className="text-[var(--muted)] text-sm">{t('n1')}</span>
                </td>
                <td className="py-2 px-2.5">
                  <span className="font-cn font-semibold">我吃得完。</span>
                  <br />
                  <span className="text-[var(--muted)] text-xs">Wǒ chī de wán.</span>{' '}
                  <span className="text-[var(--muted)] text-sm">{t('n3')}</span>
                </td>
              </tr>
              <tr className="border-b border-[var(--line)]">
                <td className="py-2 px-2.5">
                  <span className="font-cn font-semibold">我不能吃。</span>
                  <br />
                  <span className="text-[var(--muted)] text-xs">Wǒ bù néng chī.</span>{' '}
                  <span className="text-[var(--muted)] text-sm">{t('n2')}</span>
                </td>
                <td className="py-2 px-2.5">
                  <span className="font-cn font-semibold">我吃不完。</span>
                  <br />
                  <span className="text-[var(--muted)] text-xs">Wǒ chī bu wán.</span>{' '}
                  <span className="text-[var(--muted)] text-sm">{t('n4')}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5 mt-4">
          <div className="font-cn font-semibold text-lg">我能听中文，但是听不懂。</div>
          <div className="text-[var(--muted)] text-xs">Wǒ néng tīng Zhōngwén, dànshì tīng bu dǒng.</div>
          <div className="text-[var(--muted)] text-sm mt-0.5">{t('n5')}</div>
        </div>
      </div>

      {/* Common mistakes to avoid */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>{t('mist_h')}</h3>
        <div className="overflow-x-auto mt-3">
          <table className="w-full min-w-[420px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_inc')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_cor')}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--line)]">
                <td className="py-2 px-2.5 font-cn text-[var(--lantern)] line-through">吃得不完</td>
                <td className="py-2 px-2.5 font-cn text-[var(--jade)] font-bold">吃不完</td>
              </tr>
              <tr className="border-b border-[var(--line)]">
                <td className="py-2 px-2.5 font-cn text-[var(--lantern)] line-through">看得不懂</td>
                <td className="py-2 px-2.5 font-cn text-[var(--jade)] font-bold">看不懂</td>
              </tr>
              <tr className="border-b border-[var(--line)]">
                <td className="py-2 px-2.5">
                  <span className="font-cn text-[var(--lantern)] line-through">说得不清楚</span>{' '}
                  <span className="text-sm text-[var(--muted)]">{t('mist_note')}</span>
                </td>
                <td className="py-2 px-2.5 font-cn text-[var(--jade)] font-bold">说不清楚</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
