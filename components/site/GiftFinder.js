'use client';

import { useState, useMemo } from 'react';
import { RECIPIENTS, OCCASIONS, BUDGETS } from '@/lib/data/site';
import { products } from '@/lib/data/catalog';
import { inBudget } from '@/lib/format';
import { ProductGrid } from './ProductGrid';
import { Button } from '@/components/ui/button';
import { Check, RotateCcw, Gift } from 'lucide-react';

const STEPS = [
  { key: 'recipient', title: 'Who is it for?', options: RECIPIENTS },
  { key: 'occasion', title: 'The occasion?', options: OCCASIONS },
  { key: 'budget', title: 'Your budget?', options: BUDGETS },
];

export function GiftFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ recipient: null, occasion: null, budget: null });
  const [done, setDone] = useState(false);

  const results = useMemo(() => {
    if (!done) return [];
    let list = products.filter((p) =>
      (!answers.recipient || p.recipients.includes(answers.recipient)) &&
      (!answers.occasion || p.occasions.includes(answers.occasion)) &&
      (!answers.budget || inBudget(p.priceINR, answers.budget))
    );
    if (list.length === 0) {
      list = products.filter((p) => (!answers.occasion || p.occasions.includes(answers.occasion))).slice(0, 8);
    }
    return list.slice(0, 8);
  }, [done, answers]);

  const select = (key, value) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    if (step < STEPS.length - 1) setStep(step + 1);
    else setDone(true);
  };

  const reset = () => { setAnswers({ recipient: null, occasion: null, budget: null }); setStep(0); setDone(false); };

  const current = STEPS[step];

  return (
    <div className="overflow-hidden border border-olive/15 bg-ivory">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center gap-6 bg-olive p-8 text-ivory md:p-12">
          <Gift className="h-8 w-8 text-ivory/80" />
          <div>
            <span className="text-[11px] uppercase tracking-luxe text-ivory/60">Gift Finder</span>
            <h3 className="mt-2 font-display text-3xl leading-tight md:text-4xl">Find the Perfect Gift</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/70">Answer three quick questions and we’ll curate a considered selection for your occasion.</p>
          </div>
          <div className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s.key} className={`h-1 flex-1 rounded-full transition-colors ${i <= step || done ? 'bg-ivory' : 'bg-ivory/25'}`} />
            ))}
          </div>
        </div>

        <div className="p-8 md:p-12">
          {!done ? (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wideish text-muted-foreground">Step {step + 1} of {STEPS.length}</span>
                {step > 0 ? <button onClick={() => setStep(step - 1)} className="text-xs text-muted-foreground hover:text-olive">Back</button> : null}
              </div>
              <h4 className="font-display text-2xl text-charcoal">{current.title}</h4>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {current.options.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => select(current.key, opt.key)}
                    className={`group flex items-center justify-between border px-4 py-3.5 text-left text-sm transition-colors ${answers[current.key] === opt.key ? 'border-olive bg-olive/5 text-olive' : 'border-border text-charcoal hover:border-olive hover:text-olive'}`}
                  >
                    <span>{opt.label}</span>
                    <Check className={`h-4 w-4 transition-opacity ${answers[current.key] === opt.key ? 'opacity-100 text-olive' : 'opacity-0 group-hover:opacity-40'}`} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wideish text-muted-foreground">Curated for you</span>
                  <h4 className="font-display text-2xl text-charcoal">{results.length} gift{results.length === 1 ? '' : 's'} to consider</h4>
                </div>
                <Button variant="outline" size="sm" className="rounded-none gap-1.5" onClick={reset}><RotateCcw className="h-3.5 w-3.5" /> Restart</Button>
              </div>
              <div className="max-h-[520px] overflow-y-auto no-scrollbar">
                <ProductGrid products={results} cols={3} ratio="portrait" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
