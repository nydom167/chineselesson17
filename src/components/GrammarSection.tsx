import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { BI_PAIRS, ORDER_ITEMS, ORDER_QTYS, YOU_YOU_ADJS } from '../data/lessonData';

interface GrammarSectionProps {
  lang: string;
  t: (key: string) => string;
}

export function GrammarSection({ lang, t }: GrammarSectionProps) {
  const [yA, setYA] = useState(2);
  const [yB, setYB] = useState(3);
  const [oItem, setOItem] = useState(0);
  const [oQty, setOQty] = useState(0);

  const [biPairIdx, setBiPairIdx] = useState(0);
  const [biAdjIdx, setBiAdjIdx] = useState(0);
  const [biNeg, setBiNeg] = useState(false);

  const adjA = YOU_YOU_ADJS[yA];
  const adjB = YOU_YOU_ADJS[yB];
  const ordItem = ORDER_ITEMS[oItem];
  const ordQty = ORDER_QTYS[oQty];

  const ordUnit = ordItem.unitKey
    ? `${ordQty.num > 1 ? `${ordItem.unitKey}s` : ordItem.unitKey}`
    : '';
  const ordEn =
    lang === 'en'
      ? `${ordQty.num} ${ordUnit ? `${t(ordItem.unitKey)}${ordQty.num > 1 ? 's' : ''} of ` : ''}${t(ordItem.key)}${!ordUnit && ordQty.num > 1 ? 's' : ''}, please.`
      : `${t(ordItem.key)}: ${ordQty.num}${ordItem.unitKey ? ` ${t(ordItem.unitKey)}` : ''}`;

  const biPair = BI_PAIRS[biPairIdx];
  const biAdj = biPair.adjs[biAdjIdx] ?? biPair.adjs[0];

  const handleBiPairChange = (idx: number) => {
    setBiPairIdx(idx);
    setBiAdjIdx(0);
  };

  const biSentenceZh = biNeg
    ? `${biPair.aZh}没有${biPair.bZh}${biAdj.zh}。`
    : `${biPair.aZh}比${biPair.bZh}${biAdj.zh}。`;
  const biSentencePy = biNeg
    ? `${biPair.aPy} méiyǒu ${biPair.bPy} ${biAdj.py}.`
    : `${biPair.aPy} bǐ ${biPair.bPy} ${biAdj.py}.`;

  const biTranslationText = () => {
    if (biPairIdx === 0 && biAdjIdx === 0) {
      return biNeg ? t('bi_ex3') : t('bi_ex1');
    }
    if (biPairIdx === 1 && biAdjIdx === 0 && !biNeg) {
      return t('bi_ex2');
    }
    return biNeg
      ? `${biPair.aZh} 没有 ${biPair.bZh} ${t(biAdj.key)}`
      : `${biPair.aZh} 比 ${biPair.bZh} ${t(biAdj.key)}`;
  };

  return (
    <section id="grammar">
      <h2>
        <span className="cn">语法</span> {t('h_grammar')}
      </h2>

      {/* 1. 又……又…… */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>
          1 · 又……又…… <span className="text-[var(--muted)] font-normal">{t('both')}</span>
        </h3>
        <div className="inline-flex flex-wrap gap-1.5 items-center font-head bg-[var(--jade-soft)] text-[var(--fg)] px-3 py-1.5 rounded-lg font-bold text-sm">
          又 + A + 又 + B
        </div>
        <p className="mt-2">{t('yy_p')}</p>
        <div className="flex flex-wrap gap-3 items-center my-3">
          <label className="flex items-center gap-2 text-sm font-head">
            <span>A</span>
            <select
              value={yA}
              onChange={(e) => setYA(Number(e.target.value))}
              className="min-h-[40px] rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
            >
              {YOU_YOU_ADJS.map((a, i) => (
                <option key={a.zh} value={i}>
                  {a.zh} {a.py}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm font-head">
            <span>B</span>
            <select
              value={yB}
              onChange={(e) => setYB(Number(e.target.value))}
              className="min-h-[40px] rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
            >
              {YOU_YOU_ADJS.map((a, i) => (
                <option key={a.zh} value={i}>
                  {a.zh} {a.py}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div key={`${yA}-${yB}`} className="pop">
          <div className="font-cn font-black text-[clamp(1.6rem,5vw,2.3rem)] leading-tight">
            这个菜又{adjA.zh}又{adjB.zh}。
          </div>
          <div className="text-[var(--muted)] text-sm mt-1">
            Zhège cài yòu {adjA.py} yòu {adjB.py}.
          </div>
          <div className="text-[var(--muted)] text-sm">
            {lang === 'en'
              ? `This dish is ${t(adjA.key)} and ${t(adjB.key)}.`
              : `${t('both')}: ${t(adjA.key)} · ${t(adjB.key)}`}
          </div>
        </div>

        <div className="overflow-x-auto mt-4">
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
                ['又酸又甜', 'yòu suān yòu tián', 'yy1'],
                ['又高又帅', 'yòu gāo yòu shuài', 'yy2'],
                ['又白又胖', 'yòu bái yòu pàng', 'yy3'],
                ['又大又漂亮', 'yòu dà yòu piàoliang', 'yy4'],
                ['又便宜又好吃', 'yòu piányi yòu hǎochī', 'sub'],
                ['又聪明又努力', 'yòu cōngming yòu nǔlì', 'smart'],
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
          <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
            <div className="font-cn font-semibold text-lg">这个苹果又大又甜。</div>
            <div className="text-[var(--muted)] text-xs">Zhège píngguǒ yòu dà yòu tián.</div>
            <div className="text-[var(--muted)] text-sm mt-0.5">{t('ex_apple')}</div>
          </div>
          <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
            <div className="font-cn font-semibold text-lg">他又会唱歌，又会跳舞。</div>
            <div className="text-[var(--muted)] text-xs">Tā yòu huì chànggē, yòu huì tiàowǔ.</div>
            <div className="text-[var(--muted)] text-sm mt-0.5">{t('ex_sing')}</div>
          </div>
        </div>
      </div>

      {/* 2. 什么的 */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>
          2 · 什么的 <span className="text-[var(--muted)] font-normal">{t('etc_h')}</span>
        </h3>
        <p className="mt-1">{t('etc_p')}</p>
        <div className="grid gap-3 mt-3">
          {[
            ['我喜欢吃鱼、鸡肉、牛肉什么的。', 'Wǒ xǐhuan chī yú, jīròu, niúròu shénme de.', 'etc1'],
            ['我喜欢打球、唱歌、游泳什么的。', 'Wǒ xǐhuan dǎ qiú, chànggē, yóuyǒng shénme de.', 'etc2'],
            ['早饭有包子、饺子、面包什么的。', 'Zǎofàn yǒu bāozi, jiǎozi, miànbāo shénme de.', 'etc3'],
          ].map(([zh, py, key]) => (
            <div key={zh} className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
              <div className="font-cn font-semibold text-lg">{zh}</div>
              <div className="text-[var(--muted)] text-xs">{py}</div>
              <div className="text-[var(--muted)] text-sm mt-0.5">{t(key)}</div>
            </div>
          ))}
        </div>
        <div className="bg-[var(--gold-soft)] rounded-lg px-3.5 py-2 mt-3 text-sm">
          什么？ = {t('what')} &nbsp;|&nbsp; 什么的 = {t('etc_lower')}
        </div>
      </div>

      {/* 3. 来 */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>
          3 · 来 <span className="text-[var(--muted)] font-normal">{t('lai_h')}</span>
        </h3>
        <div className="inline-flex flex-wrap gap-1.5 items-center font-head bg-[var(--jade-soft)] text-[var(--fg)] px-3 py-1.5 rounded-lg font-bold text-sm">
          来 + {t('quantity')} + {t('item')}
        </div>
        <p className="mt-2">{t('lai_p')}</p>
        <div className="flex flex-wrap gap-3 items-center my-3">
          <label className="flex items-center gap-2 text-sm font-head">
            <span>{t('lbl_item')}</span>
            <select
              value={oItem}
              onChange={(e) => setOItem(Number(e.target.value))}
              className="min-h-[40px] rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
            >
              {ORDER_ITEMS.map((item, i) => (
                <option key={item.zh} value={i}>
                  {item.zh} {item.py}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm font-head">
            <span>{t('lbl_qty')}</span>
            <select
              value={oQty}
              onChange={(e) => setOQty(Number(e.target.value))}
              className="min-h-[40px] rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
            >
              {ORDER_QTYS.map((q, i) => (
                <option key={q.zh} value={i}>
                  {q.zh} ({q.num})
                </option>
              ))}
            </select>
          </label>
        </div>
        <div key={`${oItem}-${oQty}`} className="pop">
          <div className="font-cn font-black text-[clamp(1.6rem,5vw,2.3rem)] leading-tight">
            来{ordQty.zh}
            {ordItem.mwZh}
            {ordItem.zh}
          </div>
          <div className="text-[var(--muted)] text-sm mt-1">
            lái {ordQty.py} {ordItem.mwPy} {ordItem.py}
          </div>
          <div className="text-[var(--muted)] text-sm">{ordEn}</div>
        </div>
        <div className="overflow-x-auto mt-4">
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
                ['来一瓶啤酒', 'lái yì píng píjiǔ', 'ord1'],
                ['来两碗米饭', 'lái liǎng wǎn mǐfàn', 'ord2'],
                ['来一碗面条', 'lái yì wǎn miàntiáo', 'ord3'],
                ['来三个包子', 'lái sān ge bāozi', 'ord4'],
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

      {/* 4. 别 + verb */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>
          4 · 别 + {t('verb')} <span className="text-[var(--muted)] font-normal">{t('bie_h')}</span>
        </h3>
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
                ['别担心', 'bié dānxīn', 's_worry'],
                ['别说话', 'bié shuōhuà', 'bie1'],
                ['别吃', 'bié chī', 'bie2'],
                ['别走', 'bié zǒu', 'bie3'],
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

      {/* 5. “比”比较句 (From Classroom Board Photo) */}
      <div
        id="bi-comparison"
        className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4"
      >
        <h3>
          5 · “比”比较句{' '}
          <span className="text-[var(--muted)] font-normal">{t('bi_h')}</span>
        </h3>
        <p className="mt-1">{t('bi_p')}</p>

        <div className="flex flex-wrap gap-2 mt-2">
          <span className="inline-flex items-center font-head bg-[var(--jade-soft)] text-[var(--fg)] px-3 py-1.5 rounded-lg font-bold text-sm">
            {t('bi_f_pos')}
          </span>
          <span className="inline-flex items-center font-head bg-[var(--lantern-soft)] text-[var(--fg)] px-3 py-1.5 rounded-lg font-bold text-sm">
            {t('bi_f_neg')}
          </span>
        </div>

        <div className="bg-[var(--gold-soft)] rounded-lg px-3.5 py-2 mt-3 text-sm">
          {t('bi_note')}
        </div>

        {/* Interactive 比 vs 没有 builder */}
        <div className="flex flex-wrap gap-3 items-center mt-4">
          <label className="flex items-center gap-2 text-sm font-head">
            <span>{t('bi_pair_lbl')}</span>
            <select
              value={biPairIdx}
              onChange={(e) => handleBiPairChange(Number(e.target.value))}
              className="min-h-[40px] rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
            >
              {BI_PAIRS.map((pair, i) => (
                <option key={pair.labelKey} value={i}>
                  {pair.aZh} / {pair.bZh} ({t(pair.labelKey)})
                </option>
              ))}
            </select>
          </label>

          {biPair.adjs.length > 1 && (
            <label className="flex items-center gap-2 text-sm font-head">
              <span>{t('bi_adj_lbl')}</span>
              <select
                value={biAdjIdx}
                onChange={(e) => setBiAdjIdx(Number(e.target.value))}
                className="min-h-[40px] rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
              >
                {biPair.adjs.map((a, i) => (
                  <option key={a.zh} value={i}>
                    {a.zh} {a.py} ({t(a.key)})
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {/* Visual A 比/没有 B + adj stage */}
        <div className="flex flex-wrap gap-3 items-center justify-center my-5">
          <span className="font-cn font-black text-2xl sm:text-3xl">{biPair.aZh}</span>
          <span
            className={`px-4 py-2 rounded-full font-cn font-black text-2xl sm:text-3xl text-[var(--bg)] transition-transform duration-300 ${
              biNeg ? 'bg-[var(--lantern)]' : 'bg-[var(--jade)]'
            }`}
          >
            {biNeg ? '没有' : '比'}
          </span>
          <span className="font-cn font-black text-2xl sm:text-3xl">{biPair.bZh}</span>
          <span className="font-cn font-black text-2xl sm:text-3xl text-[var(--gold)]">
            {biAdj.zh}
          </span>
        </div>

        <div
          className="inline-flex border border-[var(--line)] rounded-full overflow-hidden"
          role="group"
          aria-label="Affirmative or negative comparative"
        >
          <button
            type="button"
            onClick={() => setBiNeg(false)}
            aria-pressed={!biNeg}
            className={`min-h-[40px] px-4 py-2 font-head text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              !biNeg ? 'bg-[var(--fg)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--fg)]'
            }`}
          >
            {t('bi_aff')}
          </button>
          <button
            type="button"
            onClick={() => setBiNeg(true)}
            aria-pressed={biNeg}
            className={`min-h-[40px] px-4 py-2 font-head text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              biNeg ? 'bg-[var(--fg)] text-[var(--bg)]' : 'bg-[var(--surface)] text-[var(--fg)]'
            }`}
          >
            {t('bi_neg')}
          </button>
        </div>

        <div key={`${biPairIdx}-${biAdjIdx}-${biNeg}`} className="pop rounded-lg border border-[var(--line)] px-3.5 py-2.5 mt-4">
          <div className="font-cn font-semibold text-xl">{biSentenceZh}</div>
          <div className="text-[var(--muted)] text-xs mt-0.5">{biSentencePy}</div>
          <div className="text-[var(--muted)] text-sm mt-0.5">{biTranslationText()}</div>
        </div>

        {/* Exact board examples */}
        <h4 className="font-head text-sm font-bold mt-5 mb-2 text-[var(--muted)]">
          {t('can_slide_h')} · “A 比 B + 形容词性成分”
        </h4>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
            <div className="font-cn font-semibold text-lg">(1) 小王比小张高。</div>
            <div className="text-[var(--muted)] text-xs">Xiǎo Wáng bǐ Xiǎo Zhāng gāo.</div>
            <div className="text-[var(--muted)] text-sm mt-0.5">{t('bi_ex1')}</div>
          </div>
          <div className="rounded-lg border border-[var(--line)] px-3.5 py-2.5">
            <div className="font-cn font-semibold text-lg">(2) 今天比昨天冷。</div>
            <div className="text-[var(--muted)] text-xs">Jīntiān bǐ zuótiān lěng.</div>
            <div className="text-[var(--muted)] text-sm mt-0.5">{t('bi_ex2')}</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <div className="rounded-lg border border-[var(--jade)] bg-[var(--jade-soft)]/50 px-3.5 py-2.5 flex items-start gap-2.5">
            <Check className="w-5 h-5 text-[var(--jade)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-head font-bold uppercase tracking-wider text-[var(--jade)]">
                {t('bi_right_lbl')}
              </div>
              <div className="font-cn font-semibold text-lg">小张没有小王高。</div>
              <div className="text-[var(--muted)] text-xs">Xiǎo Zhāng méiyǒu Xiǎo Wáng gāo.</div>
              <div className="text-sm mt-0.5">{t('bi_ex3')}</div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--lantern)] bg-[var(--lantern-soft)]/50 px-3.5 py-2.5 flex items-start gap-2.5">
            <X className="w-5 h-5 text-[var(--lantern)] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-head font-bold uppercase tracking-wider text-[var(--lantern)]">
                {t('bi_wrong_lbl')}
              </div>
              <div className="font-cn font-semibold text-lg line-through text-[var(--lantern)]">
                小张比小王不高。
              </div>
              <div className="text-sm text-[var(--muted)] mt-0.5">{t('bi_ex_wrong')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Measure words */}
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 mt-4">
        <h3>
          量词 <span className="text-[var(--muted)] font-normal">{t('mw_h')}</span>
        </h3>
        <div className="overflow-x-auto mt-3">
          <table className="w-full min-w-[420px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)]">
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_word')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_py')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_use')}
                </th>
                <th className="text-start py-2 px-2.5 font-head text-xs uppercase tracking-wider text-[var(--muted)]">
                  {t('hdr_ex')}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['瓶', 'píng', 'mw1', '一瓶牛奶', 'mwe1'],
                ['碗', 'wǎn', 'mw2', '一碗米饭', 'mwe2'],
                ['个', 'ge', 'mw3', '一个人', 'mwe3'],
                ['条', 'tiáo', 'mw4', '一条鱼', 'mwe4'],
                ['位', 'wèi', 'mw5', '三位客人', 'mwe5'],
              ].map(([w, py, useKey, exZh, exKey]) => (
                <tr key={w} className="border-b border-[var(--line)]">
                  <td className="py-2 px-2.5 font-cn font-semibold text-lg whitespace-nowrap">{w}</td>
                  <td className="py-2 px-2.5 text-sm">{py}</td>
                  <td className="py-2 px-2.5 text-sm">{t(useKey)}</td>
                  <td className="py-2 px-2.5 text-sm">
                    <span className="font-cn">{exZh}</span> · <span>{t(exKey)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
