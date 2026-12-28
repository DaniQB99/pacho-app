import React, { useState } from 'react';
import { DEMO_TODAY, useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { formatDate, formatDateRange } from '../../lib/localeFormat';
import type { AccountScope, Goal } from '../../types/emulator';
import { useMoney } from './phoneParts';

const SCOPES: { id: AccountScope; labelKey: string; image: string }[] = [
  { id: 'personal', labelKey: 'emulator.goalsPersonal', image: '/pacho/poses/01_busqueda.png' },
  { id: 'shared', labelKey: 'emulator.goalsShared', image: '/pacho/poses/13_companero.png' },
];

const SECTIONS: { kind: Goal['kind']; labelKey: string }[] = [
  { kind: 'savings', labelKey: 'emulator.goalsSavings' },
  { kind: 'budget', labelKey: 'emulator.goalsBudgets' },
];

/** Metas de ahorro y presupuestos. */
export const GoalsView: React.FC = () => {
  const { t } = useI18n();
  const { data } = useEmulator();
  const [scope, setScope] = useState<AccountScope>('personal');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-2 p-1 rounded-[14px] bg-pacho-phone-bgTertiary">
        {SCOPES.map(({ id, labelKey, image }) => (
          <button
            key={id}
            type="button"
            aria-pressed={scope === id}
            onClick={() => setScope(id)}
            className={`flex-1 h-11 rounded-[10px] flex items-center justify-center gap-2 text-[14px] font-semibold transition-colors ${
              scope === id
                ? 'bg-phone-accent-gradient text-pacho-phone-onAccent shadow-phone-sm'
                : 'bg-pacho-phone-bgGlass text-pacho-phone-textPrimary'
            }`}
          >
            <img src={image} alt="" className="w-5 h-5 object-contain" />
            {t(labelKey)}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {SECTIONS.map(({ kind, labelKey }) => {
          const goals = data.goals.filter(goal => goal.kind === kind && goal.scope === scope);
          if (goals.length === 0) return null;
          return (
            <section key={kind}>
              <h2 className="mb-2 px-1 text-[12.5px] leading-[20px] font-semibold text-pacho-phone-textSecondary">{t(labelKey)}</h2>
              <ul className="card !rounded-[20px]">
                {goals.map(goal => (
                  <GoalRow key={goal.id} goal={goal} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
};

const GoalRow: React.FC<{ goal: Goal }> = ({ goal }) => {
  const { t, locale } = useI18n();
  const { data } = useEmulator();
  const money = useMoney();

  const progress =
    goal.kind === 'savings'
      ? goal.savedAmount
      : -data.transactions
          .filter(tx => tx.type === 'expense' && tx.category === goal.categoryId)
          .reduce((total, tx) => total + tx.amount, 0);

  return (
    <li className="flex items-center gap-3 h-16 pl-3 pr-4 border-b border-pacho-phone-border last:border-b-0">
      <ProgressRing ratio={progress / goal.targetAmount} emoji={goal.emoji} />
      <div className="flex-1 min-w-0 -mr-1.5">
        <p className="truncate text-[15.7px] leading-[25px] font-semibold">{t(goal.nameKey)}</p>
        <p className="mt-0.5 truncate text-[12.5px] leading-[20px] tracking-[-0.1px] text-pacho-phone-textSecondary">
          {goal.kind === 'savings' ? (
            <>
              <span
                className={`inline-block w-1.5 h-1.5 mr-1 mb-0.5 rounded-full ${goal.onTrack ? 'bg-pacho-phone-success' : 'bg-pacho-phone-warning'}`}
                aria-hidden="true"
              />
              <span className="font-semibold text-pacho-phone-textPrimary">{t(goal.onTrack ? 'emulator.goalOnTrack' : 'emulator.goalBehind')}</span>
              {' · '}
              {formatDateRange(locale, goal.startDate, goal.endDate)}
            </>
          ) : (
            <>
              {formatDate(locale, DEMO_TODAY, 'monthYear')} · {t(goal.periodicityKey)}
            </>
          )}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-[17.3px] leading-[28px] font-extrabold">{money(Math.max(0, goal.targetAmount - progress), 0)}</p>
        <p className="text-[11.8px] leading-[19px] text-pacho-phone-textSecondary">
          {t(goal.kind === 'savings' ? 'emulator.goalMissing' : 'emulator.remaining')}
        </p>
      </div>
    </li>
  );
};

const RING = { size: 44, stroke: 3.5 };
const RING_RADIUS = (RING.size - RING.stroke) / 2;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const ProgressRing: React.FC<{ ratio: number; emoji: string }> = ({ ratio, emoji }) => {
  const circle = { cx: RING.size / 2, cy: RING.size / 2, r: RING_RADIUS, fill: 'none', strokeWidth: RING.stroke };
  return (
    <span className="relative w-11 h-11 shrink-0 flex items-center justify-center text-[20px] leading-none" aria-hidden="true">
      <svg width={RING.size} height={RING.size} className="absolute inset-0 -rotate-90">
        <circle {...circle} stroke="var(--border)" />
        {ratio > 0 && (
          <circle
            {...circle}
            stroke={ratio > 1 ? 'var(--danger)' : 'var(--accent-primary)'}
            strokeLinecap="round"
            strokeDasharray={RING_LENGTH}
            strokeDashoffset={RING_LENGTH * (1 - Math.min(1, ratio))}
          />
        )}
      </svg>
      {emoji}
    </span>
  );
};
