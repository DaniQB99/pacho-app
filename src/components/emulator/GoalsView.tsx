import React, { useState } from 'react';
import { useI18n } from '../../context/I18nContext';
import { Target, Calendar } from 'lucide-react';

interface GoalsViewProps {
  onOpenNewModal: () => void;
}

export const GoalsView: React.FC<GoalsViewProps> = ({ onOpenNewModal }) => {
  const { t } = useI18n();
  const [scope, setScope] = useState<'personal' | 'shared'>('personal');

  return (
    <div className="flex flex-col gap-3">
      {/* 1. Botón principal: Nueva meta (.btn.btn-primary) */}
      <button
        onClick={onOpenNewModal}
        className="w-full py-3 rounded-xl bg-phone-accent-gradient text-white font-semibold text-sm shadow-phone-sm transition-transform hover:-translate-y-px active:scale-[0.98]"
      >
        {t('emulator.newGoal')}
      </button>

      {/* 2. Selector de Ámbito: Personales / Compartidas (.goal-segmented-btn) */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setScope('personal')}
          className={`goal-segmented-btn py-2.5 px-3 rounded-[14px] font-semibold text-xs flex items-center justify-center gap-2 transition-colors ${
            scope === 'personal' ? 'is-active' : ''
          }`}
        >
          <img
            src="/pacho/poses/01_busqueda.png"
            alt="Personales"
            className="w-4 h-4 object-contain"
          />
          <span>{t('emulator.goalsPersonal')}</span>
        </button>

        <button
          onClick={() => setScope('shared')}
          className={`goal-segmented-btn py-2.5 px-3 rounded-[14px] font-semibold text-xs flex items-center justify-center gap-2 transition-colors ${
            scope === 'shared' ? 'is-active' : ''
          }`}
        >
          <img
            src="/pacho/poses/13_companero.png"
            alt="Compartidas"
            className="w-4 h-4 object-contain"
          />
          <span>{t('emulator.goalsShared')}</span>
        </button>
      </div>

      {/* 3. Meta (lista .goal-list con su fila .goal-row) */}
      <div className="p-3 rounded-[20px] bg-pacho-phone-bgCardBrand border border-pacho-phone-border shadow-phone-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Anillo de Progreso */}
          <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
            <svg className="w-11 h-11 -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-pacho-phone-border"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-pacho-phone-accent"
                strokeWidth="4"
                strokeDasharray="125.6"
                strokeDashoffset="100"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Target className="w-4 h-4 text-pacho-phone-textAccent" />
            </div>
          </div>

          {/* Info de la Meta */}
          <div className="text-left min-w-0">
            <h3 className="text-[0.98rem] font-semibold text-pacho-phone-textPrimary capitalize leading-tight truncate">
              vacaciones
            </h3>
            <p className="text-[0.78rem] text-pacho-phone-textSecondary mt-0.5 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>19 oct - 19 nov 2026</span>
            </p>
            <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-pacho-phone-glassFill border border-pacho-phone-border text-[9px] text-pacho-phone-textSecondary font-medium">
              • Extras
            </span>
          </div>
        </div>

        {/* Cifras de Progreso (.goal-row-amount) */}
        <div className="text-right grid justify-items-end gap-px shrink-0">
          <div className="text-[1.08rem] font-extrabold text-pacho-phone-textPrimary whitespace-nowrap">
            40 € <span className="text-[0.74rem] font-normal text-pacho-phone-textSecondary">{t('emulator.remaining')}</span>
          </div>
          <p className="text-[0.74rem] text-pacho-phone-textSecondary">
            10 € {t('emulator.of')} 50 €
          </p>
        </div>
      </div>
    </div>
  );
};
