import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ListChecks, RefreshCw, Search, SlidersHorizontal } from 'lucide-react';
import { DEMO_TODAY, useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { formatDate } from '../../lib/localeFormat';
import type { Transaction } from '../../types/emulator';
import { categoryKey, TransactionRow, useMoney } from './phoneParts';

type ScopeFilter = 'personal' | 'shared' | 'split';

const SCOPES: { id: ScopeFilter; labelKey: string }[] = [
  { id: 'personal', labelKey: 'emulator.filterPersonal' },
  { id: 'shared', labelKey: 'emulator.filterShared' },
  { id: 'split', labelKey: 'emulator.filterSplit' },
];

const TOOL_BUTTON =
  'w-11 h-11 shrink-0 rounded-[12px] border bg-pacho-phone-bgCard flex items-center justify-center transition-colors';

const sumOf = (transactions: Transaction[]) => transactions.reduce((total, tx) => total + tx.amount, 0);

/** Movimientos del mes, agrupados por día. */
export const TransactionsView: React.FC = () => {
  const { t, locale } = useI18n();
  const { data } = useEmulator();
  const money = useMoney();
  const [scope, setScope] = useState<ScopeFilter | null>(null);
  const [onlyRecurring, setOnlyRecurring] = useState(false);
  const [query, setQuery] = useState('');

  const month = DEMO_TODAY.slice(0, 7);
  const metrics = [
    {
      labelKey: 'emulator.incomeTotal',
      amount: sumOf(data.transactions.filter(tx => tx.type === 'income')),
      tone: 'text-pacho-phone-success',
    },
    {
      labelKey: 'emulator.spentTotal',
      amount: -sumOf(data.transactions.filter(tx => tx.type === 'expense')),
      tone: 'text-pacho-phone-danger',
    },
    {
      labelKey: 'emulator.toPayTotal',
      amount: -data.upcomingPayments.filter(p => p.dueDate.startsWith(month)).reduce((total, p) => total + p.amount, 0),
      tone: 'text-pacho-phone-textPrimary',
    },
  ];

  const days = useMemo(() => {
    const text = query.trim().toLowerCase();
    const groups = new Map<string, Transaction[]>();
    for (const tx of data.transactions) {
      const account = data.accounts.find(a => a.id === tx.accountId);
      const haystack = [tx.title, tx.category && t(categoryKey(tx.category)), account && t(account.nameKey), tx.paidBy]
        .join(' ')
        .toLowerCase();
      // La demo no tiene grupos «A pachas»: ese filtro enseña la lista vacía, como en la app.
      if ((scope && tx.scope !== scope) || (onlyRecurring && !tx.isRecurring) || !haystack.includes(text)) continue;
      groups.set(tx.date, [...(groups.get(tx.date) ?? []), tx]);
    }
    return [...groups];
  }, [data.transactions, data.accounts, scope, onlyRecurring, query, t]);

  return (
    <div>
      {/* Resumen del mes (.tx-hero-card) */}
      <div className="card !rounded-[20px] !border-pacho-phone-edgeBrand px-3.5 pt-3 pb-3.5">
        <div className="flex items-center justify-between">
          <MonthArrow>
            <ChevronLeft size={24} />
          </MonthArrow>
          <span className="flex items-center gap-1.5 text-[15.2px] font-bold tracking-[-0.23px]">
            {formatDate(locale, DEMO_TODAY, 'monthYear')}
            <ChevronDown size={16} className="text-pacho-phone-textSecondary" aria-hidden="true" />
          </span>
          <MonthArrow>
            <ChevronRight size={24} />
          </MonthArrow>
        </div>
        <div className="my-2.5 h-px bg-pacho-phone-border" />
        <div className="flex divide-x divide-pacho-phone-border">
          {metrics.map(({ labelKey, amount, tone }) => (
            <div key={labelKey} className="flex-1 text-center py-0.5">
              <p className="text-[12px] leading-[19px] font-bold uppercase tracking-[0.6px] text-pacho-phone-textSecondary">{t(labelKey)}</p>
              <p className={`mt-0.5 text-[16.3px] leading-[20px] font-extrabold ${tone}`}>{money(amount)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Ámbito (.tx-scope-container): tocar el elegido lo quita */}
      <div className="mt-[18px] h-10 p-[3px] grid grid-cols-3 rounded-[12px] border border-pacho-phone-border bg-pacho-phone-segmentedTrackBg">
        {SCOPES.map(({ id, labelKey }) => (
          <button
            key={id}
            type="button"
            aria-pressed={scope === id}
            onClick={() => setScope(scope === id ? null : id)}
            className={`rounded-[8px] text-[13.6px] transition-colors ${
              scope === id ? 'segmented-pill font-semibold text-pacho-phone-accent' : 'font-medium text-pacho-phone-textSecondary'
            }`}
          >
            {t(labelKey)}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <label className="relative flex-1 min-w-0">
          <Search size={24} className="absolute left-2.5 top-2.5 text-pacho-phone-textTertiary" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t('emulator.searchPlaceholder')}
            aria-label={t('emulator.searchPlaceholder')}
            className="w-full h-11 pl-10 pr-3 rounded-[12px] border border-pacho-phone-border bg-pacho-phone-bgCard text-[15px] text-pacho-phone-textPrimary placeholder:text-pacho-phone-textTertiary focus-visible:outline focus-visible:outline-2 focus-visible:outline-pacho-phone-accent"
          />
        </label>
        <button
          type="button"
          aria-pressed={onlyRecurring}
          aria-label={t('emulator.filterRecurring')}
          title={t('emulator.filterRecurring')}
          onClick={() => setOnlyRecurring(value => !value)}
          className={`${TOOL_BUTTON} text-pacho-phone-accent ${onlyRecurring ? 'border-pacho-phone-accent' : 'border-pacho-phone-border'}`}
        >
          <RefreshCw size={24} />
        </button>
        {/* Seleccionar y filtros: de muestra en la demo */}
        {[ListChecks, SlidersHorizontal].map((Icon, index) => (
          <span key={index} className={`${TOOL_BUTTON} border-pacho-phone-border`} aria-hidden="true">
            <Icon size={24} />
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-5">
        {days.length === 0 && (
          <p className="py-14 text-center text-[14px] text-pacho-phone-textSecondary">{t('emulator.noMovements')}</p>
        )}
        {days.map(([date, transactions]) => {
          const total = sumOf(transactions.filter(tx => tx.type !== 'transfer'));
          return (
            <section key={date} className="card !rounded-[18px] overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2.5 border-b border-pacho-phone-border text-[13.6px] leading-[22px]">
                <h3 className="font-semibold text-pacho-phone-textSecondary">{formatDate(locale, date, 'full')}</h3>
                <span className={`font-bold ${total > 0 ? 'text-pacho-phone-success' : 'text-pacho-phone-danger'}`}>
                  {total > 0 ? '+' : ''}
                  {money(total)}
                </span>
              </div>
              {transactions.map(tx => (
                <TransactionRow key={tx.id} tx={tx} meta="account" />
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
};

/** Flecha del mes: la demo solo tiene octubre, así que es decorativa. */
const MonthArrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    className="w-11 h-11 rounded-full border border-pacho-phone-border bg-pacho-phone-bgGlass flex items-center justify-center"
    aria-hidden="true"
  >
    {children}
  </span>
);
