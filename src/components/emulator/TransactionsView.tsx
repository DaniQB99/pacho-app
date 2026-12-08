import React, { useState, useMemo } from 'react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  RotateCcw,
  CheckSquare,
  Search,
  RefreshCw,
  ShoppingBag,
  Home,
  Utensils,
  Car,
  Smartphone,
  Zap,
  Banknote,
  Target
} from 'lucide-react';

const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; color: string }> = {
  'cat-super': { icon: ShoppingBag, color: 'text-emerald-600 dark:text-emerald-400' },
  'cat-home': { icon: Home, color: 'text-indigo-600 dark:text-indigo-400' },
  'cat-dine': { icon: Utensils, color: 'text-amber-600 dark:text-amber-400' },
  'cat-transport': { icon: Car, color: 'text-blue-600 dark:text-blue-400' },
  'cat-subs': { icon: Smartphone, color: 'text-purple-600 dark:text-purple-400' },
  'cat-bills': { icon: Zap, color: 'text-pink-600 dark:text-pink-400' },
  'cat-savings': { icon: Target, color: 'text-cyan-600 dark:text-cyan-400' },
  'cat-income': { icon: Banknote, color: 'text-pacho-phone-success' },
};

export const TransactionsView: React.FC = () => {
  const { t } = useI18n();
  const { data } = useEmulator();
  const [filterScope, setFilterScope] = useState<'all' | 'personal' | 'shared'>('all');

  const formatEuro = (val: number) => {
    return val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const filteredTxs = useMemo(() => {
    return data.transactions.filter(tx => {
      if (filterScope === 'personal') return tx.scope === 'personal';
      if (filterScope === 'shared') return tx.scope === 'shared';
      return true;
    });
  }, [data.transactions, filterScope]);

  const totalIncome = useMemo(() => {
    return data.transactions
      .filter(tx => tx.amount > 0)
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [data.transactions]);

  const totalExpense = useMemo(() => {
    return data.transactions
      .filter(tx => tx.amount < 0)
      .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
  }, [data.transactions]);

  const totalToPay = useMemo(() => {
    return data.transactions
      .filter(tx => tx.scope === 'shared' && tx.paidBy !== data.currentUser.name)
      .reduce((sum, tx) => sum + Math.abs(tx.amount) / 2, 0);
  }, [data.transactions, data.currentUser.name]);

  return (
    <div className="flex flex-col gap-3">
      {/* 1-2. Tarjeta del periodo con sus cifras (.tx-hero-card) */}
      <div className="bg-pacho-phone-bgCardBrand backdrop-blur-[20px] border border-pacho-phone-border border-t-pacho-phone-edgeBrand rounded-[20px] shadow-phone-sm px-3.5 pt-3 pb-3.5 flex flex-col gap-2.5">
        <div className="flex items-center justify-center gap-4">
          <button className="text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5 cursor-pointer px-2.5 py-0.5 rounded-full bg-pacho-phone-bgTertiary border border-pacho-phone-border">
            <span className="text-sm font-bold text-pacho-phone-textPrimary">Octubre de 2026</span>
            <ChevronDown className="w-3.5 h-3.5 text-pacho-phone-textSecondary" />
          </div>
          <button className="text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full h-px bg-pacho-phone-border opacity-60" />

        <div className="flex items-center justify-between gap-1">
          <div className="flex-1 min-w-0 flex flex-col items-center text-center px-1 py-0.5">
            <span className="text-[0.65rem] font-bold text-pacho-phone-textTertiary uppercase tracking-[0.05em] mb-0.5">
              {t('emulator.incomeTotal')}
            </span>
            <span className="max-w-full truncate text-sm font-extrabold text-pacho-phone-success">
              {formatEuro(totalIncome)} €
            </span>
          </div>
          <div className="w-px h-7 bg-pacho-phone-border opacity-60 shrink-0" />
          <div className="flex-1 min-w-0 flex flex-col items-center text-center px-1 py-0.5">
            <span className="text-[0.65rem] font-bold text-pacho-phone-textTertiary uppercase tracking-[0.05em] mb-0.5">
              {t('emulator.spentTotal')}
            </span>
            <span className="max-w-full truncate text-sm font-extrabold text-pacho-phone-danger">
              {formatEuro(totalExpense)} €
            </span>
          </div>
          <div className="w-px h-7 bg-pacho-phone-border opacity-60 shrink-0" />
          <div className="flex-1 min-w-0 flex flex-col items-center text-center px-1 py-0.5">
            <span className="text-[0.65rem] font-bold text-pacho-phone-textTertiary uppercase tracking-[0.05em] mb-0.5">
              {t('emulator.toPayTotal')}
            </span>
            <span className="max-w-full truncate text-sm font-extrabold text-pacho-phone-textPrimary">
              {formatEuro(totalToPay)} €
            </span>
          </div>
        </div>
      </div>

      {/* 3. Filtros (piel .ui-field) y Refresh */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        <button className="ui-field px-3 py-1.5 rounded-[14px] text-xs font-medium flex items-center gap-1 shrink-0">
          <span>Cuenta</span>
          <ChevronDown className="w-3 h-3 text-pacho-phone-textSecondary" />
        </button>
        <button className="ui-field px-3 py-1.5 rounded-[14px] text-xs font-medium flex items-center gap-1 shrink-0">
          <span>Categoría</span>
          <ChevronDown className="w-3 h-3 text-pacho-phone-textSecondary" />
        </button>
        <button className="ui-field px-3 py-1.5 rounded-[14px] text-xs font-medium flex items-center gap-1 shrink-0">
          <span>Tipo</span>
          <ChevronDown className="w-3 h-3 text-pacho-phone-textSecondary" />
        </button>
        <button className="ui-field w-8 h-8 rounded-[14px] flex items-center justify-center text-pacho-phone-textAccent shrink-0">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4. Barra de Selección y Búsqueda */}
      <div className="flex items-center gap-2">
        <button className="ui-field px-3 py-2 rounded-[14px] text-xs font-bold flex items-center gap-1.5 shrink-0">
          <CheckSquare className="w-3.5 h-3.5 text-pacho-phone-textSecondary" />
          <span>{t('emulator.selectBtn')}</span>
        </button>
        <div className="flex-1 relative">
          <Search className="w-3.5 h-3.5 text-pacho-phone-textSecondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            readOnly
            placeholder={t('emulator.searchPlaceholder')}
            className="ui-field w-full pl-8 pr-3 py-1.5 rounded-[14px] text-xs placeholder-pacho-phone-textTertiary focus:outline-none"
          />
        </div>
      </div>

      {/* 5. Selector Ámbito: Todo / Personal / Compartido (.tx-scope-container .toggle-group) */}
      <div className="flex p-[3px] rounded-xl bg-pacho-phone-segmentedTrackBg border border-pacho-phone-border">
        <button
          onClick={() => setFilterScope('all')}
          className={`flex-1 min-w-0 py-2 px-3 text-xs font-medium rounded-lg transition-all ${
            filterScope === 'all'
              ? 'segmented-pill text-pacho-phone-textPrimary'
              : 'text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary'
          }`}
        >
          {t('emulator.filterAll')}
        </button>
        <button
          onClick={() => setFilterScope('personal')}
          className={`flex-1 min-w-0 py-2 px-3 text-xs font-medium rounded-lg transition-all ${
            filterScope === 'personal'
              ? 'segmented-pill text-pacho-phone-textPrimary'
              : 'text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary'
          }`}
        >
          {t('emulator.filterPersonal')}
        </button>
        <button
          onClick={() => setFilterScope('shared')}
          className={`flex-1 min-w-0 py-2 px-3 text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1 ${
            filterScope === 'shared'
              ? 'segmented-pill text-pacho-phone-textPrimary'
              : 'text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary'
          }`}
        >
          <img
            src="/pacho/poses/13_companero.png"
            alt="Compartido"
            className="w-3.5 h-3.5 object-contain"
          />
          <span>{t('emulator.filterShared')}</span>
        </button>
      </div>

      {/* 6. Listado Dinámico */}
      <div className="flex flex-col gap-3 mt-1">
        {filteredTxs.map(tx => {
          const isIncome = tx.amount > 0;
          const amountClass = isIncome ? 'text-pacho-phone-success' : 'expense';
          return (
            <div key={tx.id}>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5 px-0.5">
                <span className="text-pacho-phone-textSecondary">{tx.dayGroup || tx.date}</span>
                <span className={`transaction-amount ${amountClass}`}>
                  {isIncome ? '+' : ''}{formatEuro(tx.amount)} €
                </span>
              </div>
              <div className="card p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pacho-phone-bgTertiary border border-pacho-phone-border flex items-center justify-center shrink-0">
                    {(() => {
                      const catCfg = CATEGORY_CONFIG[tx.category] || { icon: ShoppingBag, color: 'text-pacho-phone-textAccent' };
                      const CategoryIcon = catCfg.icon;
                      return <CategoryIcon className={`w-5 h-5 ${catCfg.color}`} />;
                    })()}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-pacho-phone-textPrimary">{tx.title}</span>
                      {tx.isRecurring && <RefreshCw className="w-3 h-3 text-pacho-phone-textAccent" />}
                    </div>
                    <p className="text-[10px] text-pacho-phone-textTertiary mt-0.5 flex items-center gap-1">
                      <span className="w-3.5 h-3.5 rounded-full bg-pacho-phone-accentGlow text-pacho-phone-textAccent font-bold text-[8px] flex items-center justify-center">
                        {tx.paidBy[0]}
                      </span>
                      <span>{tx.scope === 'shared' ? 'Nuestra' : 'Personal'} · 👤 {tx.paidBy}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-1.5">
                  <div>
                    <span className={`transaction-amount text-sm font-bold ${amountClass}`}>
                      {isIncome ? '+' : ''}{formatEuro(tx.amount)} €
                    </span>
                    <p className="text-[10px] text-pacho-phone-textTertiary">{tx.date}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-pacho-phone-textTertiary" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
