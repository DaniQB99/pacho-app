import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { DEMO_TODAY, useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { fillTemplate } from '../../lib/fillTemplate';
import { formatDate } from '../../lib/localeFormat';
import type { Category } from '../../types/emulator';
import { categoryKey, tint, useMoney } from './phoneParts';

type Flow = 'expense' | 'income';

const ALL_ACCOUNTS = 'all';
const FLOWS: { id: Flow; labelKey: string; tone: string }[] = [
  { id: 'expense', labelKey: 'emulator.expenses', tone: 'text-pacho-phone-danger' },
  { id: 'income', labelKey: 'emulator.incomes', tone: 'text-pacho-phone-success' },
];

interface CategoryTotal {
  category: Category;
  amount: number;
  count: number;
}

/** Análisis del mes: sale de los movimientos, así que cambia al añadir uno. */
export const AnalyticsView: React.FC = () => {
  const { t, locale } = useI18n();
  const { data } = useEmulator();
  const money = useMoney();
  const [flow, setFlow] = useState<Flow>('expense');
  const [accountId, setAccountId] = useState(ALL_ACCOUNTS);

  const transactions = data.transactions.filter(tx => accountId === ALL_ACCOUNTS || tx.accountId === accountId);
  const totalOf = (type: Flow) =>
    Math.abs(transactions.filter(tx => tx.type === type).reduce((total, tx) => total + tx.amount, 0));
  const totals: Record<Flow, number> = { expense: totalOf('expense'), income: totalOf('income') };

  const categories: CategoryTotal[] = data.categories
    .map(category => {
      const items = transactions.filter(tx => tx.type === flow && tx.category === category.id);
      return { category, count: items.length, amount: Math.abs(items.reduce((total, tx) => total + tx.amount, 0)) };
    })
    .filter(item => item.count > 0)
    .sort((a, b) => b.amount - a.amount);

  const accountOptions = [ALL_ACCOUNTS, ...data.accounts.map(a => a.id)];
  const account = data.accounts.find(a => a.id === accountId);
  const nextAccount = () => setAccountId(accountOptions[(accountOptions.indexOf(accountId) + 1) % accountOptions.length]);

  return (
    <div className="flex flex-col gap-5">
      {/* Cápsula del mes: la demo solo tiene octubre, así que es decorativa */}
      <div className="sticky top-0 z-20 -mt-2 mx-auto w-[268px] h-[50px] px-3 card !rounded-full backdrop-blur-xl flex items-center justify-between">
        <ChevronLeft size={20} aria-hidden="true" />
        <span className="flex items-center gap-1.5 text-[15.2px] font-bold tracking-[-0.23px]">
          {formatDate(locale, DEMO_TODAY, 'monthYear')}
          <ChevronDown size={16} className="text-pacho-phone-textSecondary" aria-hidden="true" />
        </span>
        <ChevronRight size={20} className="opacity-30" aria-hidden="true" />
      </div>

      <div className="text-center">
        <p className="text-[14px] leading-[22px] text-pacho-phone-textSecondary">{t('emulator.netBalance')}</p>
        <p className="text-[44.8px] leading-[72px] font-bold tracking-[-1px]">{money(totals.income - totals.expense)}</p>
      </div>

      <button type="button" onClick={nextAccount} className="ui-field w-full h-14 px-3.5 rounded-[14px] flex items-center justify-between text-left">
        <span>
          <span className="block text-[11px] leading-[14px] font-semibold uppercase tracking-[0.66px] text-pacho-phone-textSecondary">
            {t('emulator.account')}
          </span>
          <span className="block mt-0.5 text-[15px] leading-[19px] font-semibold">
            {t(account ? account.nameKey : 'emulator.allAccounts')}
          </span>
        </span>
        <ChevronDown size={18} className="text-pacho-phone-textSecondary" aria-hidden="true" />
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        {FLOWS.map(({ id, labelKey, tone }) => (
          <button
            key={id}
            type="button"
            aria-pressed={flow === id}
            onClick={() => setFlow(id)}
            className="h-20 rounded-[16px] border bg-pacho-phone-bgCard shadow-phone-sm transition-colors"
            style={{ borderColor: flow === id ? `var(${id === 'expense' ? '--danger-fill' : '--success'})` : 'var(--border)' }}
          >
            <span className="block mb-1 text-[12.8px] leading-[20px] text-pacho-phone-textSecondary">{t(labelKey)}</span>
            <span className={`block text-[16px] leading-[26px] font-semibold ${tone}`}>{money(totals[id])}</span>
          </button>
        ))}
      </div>

      {categories.length === 0 ? (
        <p className="py-14 text-center text-[14px] text-pacho-phone-textSecondary">{t('emulator.noMovements')}</p>
      ) : (
        <>
          <Donut items={categories} total={totals[flow]}>
            <p className="text-[20px] leading-[22px] font-bold tracking-[-0.5px]">{money(totals[flow])}</p>
            <p className="mt-[3px] text-[12px] leading-[19px] font-medium uppercase tracking-[0.6px] text-pacho-phone-textSecondary">
              {t(flow === 'expense' ? 'emulator.expenses' : 'emulator.incomes')}
            </p>
          </Donut>

          <ul className="rounded-[24px] border border-pacho-phone-border bg-pacho-phone-bgCard shadow-phone-sm">
            {categories.map(({ category, amount, count }) => (
              <li key={category.id} className="flex items-center gap-3.5 px-5 py-4 border-b border-pacho-phone-border last:border-b-0">
                <span
                  className="w-11 h-11 shrink-0 rounded-full border-2 flex items-center justify-center text-[19.2px]"
                  style={{ backgroundColor: tint(category.color, 12.5), borderColor: tint(category.color, 25) }}
                  aria-hidden="true"
                >
                  {category.emoji}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block truncate text-[15.2px] leading-[24px] font-medium">{t(categoryKey(category.id))}</span>
                  <span className="block mt-0.5 text-[12px] leading-[19px] text-pacho-phone-textTertiary">
                    {fillTemplate(t(count === 1 ? 'emulator.movementCountOne' : 'emulator.movementCountOther'), { count: String(count) })}
                  </span>
                </span>
                <span className="shrink-0 text-[15.2px] font-semibold">{money(amount)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

const DONUT = { size: 220, radius: 82, stroke: 18, gap: 2.5 };
const DONUT_LENGTH = 2 * Math.PI * DONUT.radius;

const Donut: React.FC<{ items: CategoryTotal[]; total: number; children: React.ReactNode }> = ({ items, total, children }) => {
  const gap = items.length > 1 ? DONUT.gap : 0;
  return (
    <div
      className="relative mx-auto my-3 w-[220px] h-[220px] flex flex-col items-center justify-center text-center rounded-full"
      style={{ boxShadow: `0 0 60px ${tint(items[0].category.color, 9)}` }}
    >
      <svg viewBox={`0 0 ${DONUT.size} ${DONUT.size}`} className="absolute inset-0 -rotate-90" aria-hidden="true">
        {items.map(({ category, amount }, index) => {
          const length = (amount / total) * DONUT_LENGTH;
          const start = (items.slice(0, index).reduce((sum, item) => sum + item.amount, 0) / total) * DONUT_LENGTH;
          return (
            <circle
              key={category.id}
              cx={DONUT.size / 2}
              cy={DONUT.size / 2}
              r={DONUT.radius}
              fill="none"
              stroke={category.color}
              strokeWidth={DONUT.stroke}
              strokeDasharray={`${Math.max(1, length - gap)} ${DONUT_LENGTH}`}
              strokeDashoffset={-start}
            />
          );
        })}
      </svg>
      {children}
    </div>
  );
};
