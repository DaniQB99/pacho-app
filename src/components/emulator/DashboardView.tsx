import React from 'react';
import { ArrowUpDown, Calendar, ChevronLeft, ChevronRight, Eye, EyeOff, Settings, User } from 'lucide-react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { formatDate, formatMoney } from '../../lib/localeFormat';
import { CardHeading, TransactionRow, useMoney } from './phoneParts';

const CARD_ACTION =
  'bank-card-action w-[38px] h-[38px] rounded-full flex items-center justify-center active:scale-95 transition-transform';
const CARD_ARROW =
  'absolute top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center border shadow-[0_4px_12px_rgba(0,0,0,0.25)] bg-white/95 border-black/10 text-slate-900 dark:bg-[#0f211a]/95 dark:border-white/15 dark:text-white';

/** Cartera: la pantalla de inicio de la app. */
export const DashboardView: React.FC = () => {
  const { t, locale } = useI18n();
  const {
    data,
    activeAccount,
    activeAccountIndex,
    setActiveAccountId,
    selectNextAccount,
    selectPrevAccount,
    isBalanceHidden,
    toggleBalanceVisibility,
    openSettings,
    setActiveTab,
  } = useEmulator();
  const money = useMoney();
  const isOverBudget = data.safeToSpend.dailyAmount < 0;

  return (
    <div className="flex flex-col gap-5">
      {/* Carrusel de cuentas (.bank-card, aspecto clásico) */}
      <div>
        <div className="relative rounded-[24px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
          <div
            className="bank-card h-[215px]"
            data-variant="classic"
            style={{ '--bank-card-primary': activeAccount.color } as React.CSSProperties}
          >
            <div className="bank-card__in px-6 py-[22px] justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[22.4px] leading-none" aria-hidden="true">💳</span>
                  <span className="bank-card__name text-[16px] font-semibold tracking-[0.16px] truncate">
                    {t(activeAccount.nameKey)}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" onClick={selectNextAccount} className={CARD_ACTION} aria-label={t('emulator.reorderCards')}>
                    <ArrowUpDown size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={toggleBalanceVisibility}
                    className={CARD_ACTION}
                    aria-label={t(isBalanceHidden ? 'emulator.showBalance' : 'emulator.hideBalance')}
                  >
                    {isBalanceHidden ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <button type="button" onClick={openSettings} className={CARD_ACTION} aria-label={t('emulator.tabSettings')}>
                    <Settings size={18} />
                  </button>
                </div>
              </div>

              <div className="pl-[18px]">
                <div className="bank-card__label text-[12px] uppercase tracking-[0.6px] mb-1">{t('emulator.available')}</div>
                <div
                  className="bank-card__balance text-[35.2px] font-bold tracking-[-0.7px] leading-[1.1]"
                  style={isBalanceHidden ? { filter: 'blur(var(--blur-sm))' } : undefined}
                >
                  {formatMoney(locale, activeAccount.balance)}
                </div>
              </div>

              <div className="flex justify-end">
                <span className="bank-card-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.8px] leading-[20px] font-semibold">
                  {activeAccount.scope === 'shared' ? (
                    <img src={data.couple.partnerAvatar} alt="" className="w-4 h-4 object-contain" />
                  ) : (
                    <User size={14} className="bank-card-pill__personal" aria-hidden="true" />
                  )}
                  {t(activeAccount.scope === 'shared' ? 'emulator.screenShared' : 'emulator.screenPersonal')}
                </span>
              </div>
            </div>
          </div>

          {activeAccountIndex > 0 && (
            <button type="button" onClick={selectPrevAccount} className={`${CARD_ARROW} -left-3.5`} aria-label={t('emulator.previousCard')}>
              <ChevronLeft size={18} />
            </button>
          )}
          {activeAccountIndex < data.accounts.length - 1 && (
            <button type="button" onClick={selectNextAccount} className={`${CARD_ARROW} -right-3.5`} aria-label={t('emulator.nextCard')}>
              <ChevronRight size={18} />
            </button>
          )}
        </div>

        <div className="mt-4 flex justify-center gap-4">
          {data.accounts.map((account, index) => {
            const isActive = index === activeAccountIndex;
            return (
              <button
                key={account.id}
                type="button"
                onClick={() => setActiveAccountId(account.id)}
                aria-label={t(account.nameKey)}
                aria-current={isActive}
                className={`relative h-2 rounded transition-all after:absolute after:-inset-x-2 after:-inset-y-4 ${
                  isActive ? 'w-[26px]' : 'w-2 bg-black/20 dark:bg-white/20'
                }`}
                style={isActive ? { backgroundColor: account.color, boxShadow: `0 0 10px ${account.color}80` } : undefined}
              />
            );
          })}
        </div>
      </div>

      {/* Píldora «Puedes gastar hoy» (.safe-spend-pill-card) */}
      <div className={`safe-spend-pill-card ${isOverBudget ? 'negative' : 'positive'} flex items-center justify-between gap-3 px-4 py-3`}>
        <div className="flex items-center gap-3 min-w-0">
          <img src={data.currentUser.avatar} alt="" className="safe-spend-pill-avatar w-10 h-10 object-contain shrink-0" />
          <div className="min-w-0">
            <p className="safe-spend-pill-title text-[11.2px] leading-[18px] font-bold uppercase tracking-[0.9px]">
              {t('emulator.safeToSpend')}
            </p>
            <p className="mt-0.5 text-[15px] leading-[24px] font-bold tracking-[-0.15px] text-pacho-phone-textPrimary">
              {money(data.safeToSpend.dailyAmount)}
            </p>
          </div>
        </div>
        <span className="safe-spend-pill-badge shrink-0 text-[13.1px] font-semibold tracking-[0.26px]">
          {t(isOverBudget ? 'emulator.overBudget' : 'emulator.onTrack')}
        </span>
      </div>

      <div className="card !rounded-[20px] p-4">
        <CardHeading title={t('emulator.latestMovements')} onViewAll={() => setActiveTab('transactions')} />
        {data.transactions
          .filter(tx => tx.accountId === activeAccount.id)
          .slice(0, 3)
          .map(tx => (
            <TransactionRow key={tx.id} tx={tx} meta="date" />
          ))}
      </div>

      <div className="card !rounded-[20px] p-4">
        <CardHeading title={t('emulator.upcomingPayments')} onViewAll={() => setActiveTab('transactions')} />
        <div className="flex flex-col gap-2">
          {data.upcomingPayments.map(payment => (
            <div
              key={payment.id}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-[14px] bg-pacho-phone-bgTertiary border border-pacho-phone-border"
            >
              <span
                className="w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center text-[18.4px] bg-[rgba(239,68,68,0.15)]"
                aria-hidden="true"
              >
                {payment.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <p className="truncate text-[14px] leading-[23px] font-semibold text-pacho-phone-textPrimary">{t(payment.titleKey)}</p>
                <p className="flex items-center gap-1 text-[12px] leading-[19px] text-pacho-phone-textTertiary">
                  <Calendar size={12} aria-hidden="true" />
                  {formatDate(locale, payment.dueDate, 'short')} · {t(payment.periodicityKey)}
                </p>
              </div>
              <span className="shrink-0 text-[14.7px] font-bold text-pacho-phone-textPrimary">{money(payment.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
