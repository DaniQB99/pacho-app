import React, { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CreditCard,
  Car,
  Home
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { t } = useI18n();
  const [metricTab, setMetricTab] = useState<'expenses' | 'incomes'>('expenses');

  return (
    <div className="flex flex-col gap-3.5">
      {/* 1. Selector de Año */}
      <div className="flex items-center justify-center gap-4 py-0.5">
        <button className="text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-sm font-bold text-pacho-phone-textPrimary">2026</span>
          <ChevronDown className="w-3.5 h-3.5 text-pacho-phone-textSecondary" />
        </div>
        <button className="text-pacho-phone-textSecondary hover:text-pacho-phone-textPrimary transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Gran Saldo Neto */}
      <div className="text-center py-1">
        <h2 className="text-4xl font-black text-pacho-phone-textPrimary tracking-tight">
          -232,00 €
        </h2>
      </div>

      {/* 3. Selector de Cuenta (.ui-field con su título encima) */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold text-pacho-phone-textSecondary uppercase tracking-[0.06em] block">
          CUENTA
        </span>
        <div className="ui-field p-3 rounded-[14px] flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pacho-phone-infoBg text-pacho-phone-info flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-pacho-phone-textPrimary block">
                {t('emulator.allAccounts')}
              </span>
              <span className="text-[10px] text-pacho-phone-textSecondary block">
                Balance: 3904,77 €
              </span>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-pacho-phone-textSecondary" />
        </div>
      </div>

      {/* 4. Selector Dual: Gastos / Ingresos (.goal-segmented-btn) */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setMetricTab('expenses')}
          className={`goal-segmented-btn p-3 rounded-[14px] text-center transition-colors ${
            metricTab === 'expenses' ? 'is-active' : ''
          }`}
        >
          <span className="text-[11px] font-semibold text-pacho-phone-textSecondary uppercase tracking-[0.06em] block">
            {t('emulator.expenses')}
          </span>
          <span className="text-sm font-extrabold text-pacho-phone-danger block mt-1">
            252,00 €
          </span>
        </button>

        <button
          onClick={() => setMetricTab('incomes')}
          className={`goal-segmented-btn p-3 rounded-[14px] text-center transition-colors ${
            metricTab === 'incomes' ? 'is-active' : ''
          }`}
        >
          <span className="text-[11px] font-semibold text-pacho-phone-textSecondary uppercase tracking-[0.06em] block">
            {t('emulator.incomes')}
          </span>
          <span className="text-sm font-extrabold text-pacho-phone-success block mt-1">
            20,00 €
          </span>
        </button>
      </div>

      {/* 5. Donut Chart Circular */}
      <div className="flex flex-col items-center justify-center py-2 relative">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg className="w-40 h-40 -rotate-90">
            {/* Base Arc */}
            <circle
              cx="80"
              cy="80"
              r="62"
              className="stroke-pacho-phone-border"
              strokeWidth="14"
              fill="none"
            />
            {/* Coche */}
            <circle
              cx="80"
              cy="80"
              r="62"
              className="stroke-pacho-phone-info"
              strokeWidth="14"
              strokeDasharray="389"
              strokeDashoffset="180"
              strokeLinecap="round"
              fill="none"
            />
            {/* Piso */}
            <circle
              cx="80"
              cy="80"
              r="62"
              className="stroke-pacho-phone-warning"
              strokeWidth="14"
              strokeDasharray="389"
              strokeDashoffset="340"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-base font-black text-pacho-phone-textPrimary">252,00 €</span>
            <span className="text-[9px] font-bold text-pacho-phone-textSecondary uppercase tracking-widest mt-0.5">
              GASTOS
            </span>
          </div>
        </div>
      </div>

      {/* 6. Desglose de Categorías (.card) */}
      <div className="card p-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between py-1 border-b border-pacho-phone-border">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-pacho-phone-infoBg text-pacho-phone-info flex items-center justify-center shrink-0">
              <Car className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-pacho-phone-textPrimary block">Coche</span>
              <span className="text-[10px] text-pacho-phone-textTertiary block">2 transacciones</span>
            </div>
          </div>
          <span className="text-xs font-bold text-pacho-phone-textPrimary">102,00 €</span>
        </div>

        <div className="flex items-center justify-between py-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-pacho-phone-warningBg text-pacho-phone-warning flex items-center justify-center shrink-0">
              <Home className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-pacho-phone-textPrimary block">Piso</span>
              <span className="text-[10px] text-pacho-phone-textTertiary block">1 transacción</span>
            </div>
          </div>
          <span className="text-xs font-bold text-pacho-phone-textPrimary">100,00 €</span>
        </div>
      </div>
    </div>
  );
};
