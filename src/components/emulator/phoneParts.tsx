import React from 'react';
import { ArrowLeftRight, ChevronRight, RefreshCw } from 'lucide-react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { formatDate, formatMoney } from '../../lib/localeFormat';
import type { Transaction } from '../../types/emulator';

/** Piezas que se repiten en las pantallas de la demo, con las medidas de la app. */

export const categoryKey = (categoryId: string) => `emulator.categories.${categoryId}`;

/** Mezcla de un color con transparente, para los fondos suaves de los iconos. */
export const tint = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

/** Importe que respeta el botón de ocultar saldos. */
export function useMoney() {
  const { locale } = useI18n();
  const { isBalanceHidden } = useEmulator();
  return (amount: number, decimals?: number) => (isBalanceHidden ? '••••' : formatMoney(locale, amount, decimals));
}

/** Botón redondo de la cabecera (.unified-page-header-btn). */
export const HeaderButton: React.FC<{ label: string; onClick?: () => void; accent?: boolean; children: React.ReactNode }> = ({
  label,
  onClick,
  accent = false,
  children,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title={label}
    className={`relative w-11 h-11 shrink-0 rounded-full flex items-center justify-center transition-transform active:scale-95 ${
      accent
        ? 'bg-pacho-phone-accent text-white shadow-[0_3px_12px_var(--accent-primary-glow)]'
        : 'bg-pacho-phone-bgCard text-pacho-phone-textPrimary shadow-phone-sm'
    }`}
  >
    {children}
  </button>
);

/** Título de tarjeta con «Ver todos» (.tx-ver-mas). */
export const CardHeading: React.FC<{ title: string; onViewAll: () => void }> = ({ title, onViewAll }) => {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between h-11 mb-3">
      <span className="text-[12px] font-bold uppercase tracking-[0.96px] text-pacho-phone-textSecondary">{title}</span>
      <button
        type="button"
        onClick={onViewAll}
        className="h-11 px-1.5 flex items-center gap-1 text-[13.6px] font-semibold text-pacho-phone-accentHover"
      >
        {t('emulator.viewAll')}
        <ChevronRight size={14} aria-hidden="true" />
      </button>
    </div>
  );
};

/** Fila de movimiento (.transaction-item). El segundo dato es la fecha o la cuenta. */
export const TransactionRow: React.FC<{ tx: Transaction; meta: 'date' | 'account' }> = ({ tx, meta }) => {
  const { t, locale } = useI18n();
  const { data } = useEmulator();
  const money = useMoney();
  const category = data.categories.find(c => c.id === tx.category);
  const account = data.accounts.find(a => a.id === tx.accountId);
  const isIncome = tx.type === 'income';
  const isFromPartner = tx.paidBy !== data.currentUser.name;
  const metaText =
    meta === 'account'
      ? account && t(account.nameKey)
      : tx.isNew
        ? t('emulator.today')
        : formatDate(locale, tx.date, 'short');
  const color = category?.color ?? 'var(--transfer)';

  return (
    <div className="flex items-center gap-2 pl-3 pr-3.5 py-2.5 border-b border-pacho-phone-border last:border-b-0">
      <div className="relative shrink-0">
        <div
          className="w-11 h-11 rounded-[12px] flex items-center justify-center text-[20px]"
          style={{ backgroundColor: tint(color, 8.2), color: 'var(--transfer-text)' }}
          aria-hidden="true"
        >
          {category ? category.emoji : <ArrowLeftRight size={20} />}
        </div>
        {isFromPartner && (
          <span
            className="absolute -right-[4px] -bottom-[4px] w-[18px] h-[18px] rounded-full border-2 border-pacho-phone-bgPrimary bg-pacho-phone-accent text-white text-[9.6px] font-bold flex items-center justify-center"
            aria-hidden="true"
          >
            {tx.paidBy[0]}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="flex items-center gap-[5px] text-[14.8px] leading-[24px] font-bold text-pacho-phone-textPrimary">
          <span className="truncate">{t(tx.category ? categoryKey(tx.category) : 'emulator.tabTransfer')}</span>
          {tx.isRecurring && (
            <RefreshCw size={12} strokeWidth={2.8} className="shrink-0 text-pacho-phone-success" aria-hidden="true" />
          )}
        </p>
        <p className="mt-[5px] flex items-center gap-1 text-[12px] leading-[19px] text-pacho-phone-textTertiary">
          <span className="truncate">{[tx.title, metaText].filter(Boolean).join(' · ')}</span>
          {isFromPartner && (
            <span className="inline-flex items-center gap-1 font-medium text-pacho-phone-textSecondary">
              <span className="opacity-50" aria-hidden="true">•</span>
              <img src={data.couple.partnerAvatar} alt="" className="w-[13px] h-[13px] object-contain" />
              {tx.paidBy}
            </span>
          )}
        </p>
      </div>
      <span className={`transaction-amount shrink-0 text-[16px] font-bold ${isIncome ? 'text-pacho-phone-success' : 'expense'}`}>
        {isIncome ? '+' : ''}
        {money(tx.amount)}
      </span>
    </div>
  );
};
