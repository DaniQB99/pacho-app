import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDownCircle,
  ArrowLeftRight,
  ArrowUpCircle,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Delete,
  RefreshCw,
  Tag,
  X,
  type LucideIcon,
} from 'lucide-react';
import { DEMO_TODAY, useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { fillTemplate } from '../../lib/fillTemplate';
import { formatDate, formatMoney } from '../../lib/localeFormat';
import type { Account, TransactionType } from '../../types/emulator';
import { categoryKey, tint } from './phoneParts';

const TYPES: { id: TransactionType; icon: LucideIcon; labelKey: string; titleKey: string; ink: string; fill: string }[] = [
  { id: 'expense', icon: ArrowDownCircle, labelKey: 'emulator.tabExpense', titleKey: 'emulator.newExpense', ink: 'var(--danger)', fill: 'var(--danger-fill)' },
  { id: 'income', icon: ArrowUpCircle, labelKey: 'emulator.tabIncome', titleKey: 'emulator.newIncome', ink: 'var(--success)', fill: 'var(--success)' },
  { id: 'transfer', icon: ArrowLeftRight, labelKey: 'emulator.tabTransfer', titleKey: 'emulator.newTransfer', ink: 'var(--transfer-text)', fill: 'var(--transfer)' },
];

const INCOME_CATEGORY = 'cat-income';
const QUICK_CATEGORIES = 3;
const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
const KEY = 'h-[51px] rounded-[12px] bg-pacho-phone-bgGlass flex items-center justify-center text-[24px] font-medium transition-colors active:bg-pacho-phone-glassFillPressed';

/** Hasta 6 cifras y 2 decimales, con el separador del idioma. */
const AMOUNT_PATTERN = /^\d{0,6}(?:[.,]\d{0,2})?$/;

interface TransactionModalProps {
  onClose: () => void;
  onSuccess: (message: string) => void;
}

/** Hoja de nuevo movimiento, con el teclado de importes propio de la app. */
export const TransactionModal: React.FC<TransactionModalProps> = ({ onClose, onSuccess }) => {
  const { t, locale } = useI18n();
  const { data, activeAccount, addTransaction } = useEmulator();
  const dialogRef = useRef<HTMLDivElement>(null);
  const separator = locale === 'es' ? ',' : '.';

  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [accountId, setAccountId] = useState(activeAccount.id);
  const [targetAccountId, setTargetAccountId] = useState(() => data.accounts.find(a => a.id !== activeAccount.id)?.id ?? '');
  const [categoryId, setCategoryId] = useState(data.categories[0].id);

  useEffect(() => {
    const opener = document.activeElement;
    dialogRef.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  const current = TYPES.find(item => item.id === type) ?? TYPES[0];
  const expenseCategories = data.categories.filter(c => c.id !== INCOME_CATEGORY);
  const category = data.categories.find(c => c.id === (type === 'income' ? INCOME_CATEGORY : categoryId)) ?? data.categories[0];
  const quickCategories = type === 'expense' ? expenseCategories.filter(c => c.id !== categoryId).slice(0, QUICK_CATEGORIES) : [];
  const value = Number(amount.replace(',', '.'));
  const canSave = value > 0;

  const typeAmount = (next: string) => {
    if (AMOUNT_PATTERN.test(next)) setAmount(next.replace(/^0+(?=\d)/, '').replace(/^[.,]/, `0${separator}`));
  };

  /** Pasa a la cuenta siguiente sin repetir la otra cuenta de la transferencia. */
  const nextAccount = (from: string, exclude?: string) => {
    const options = data.accounts.filter(a => a.id !== exclude);
    return options[(options.findIndex(a => a.id === from) + 1) % options.length].id;
  };

  const nextCategory = () => {
    const index = expenseCategories.findIndex(c => c.id === categoryId);
    setCategoryId(expenseCategories[(index + 1) % expenseCategories.length].id);
  };

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSave) return;
    addTransaction({
      title: description.trim() || undefined,
      amount: value,
      type,
      accountId,
      targetAccountId: type === 'transfer' ? targetAccountId : undefined,
      categoryId: type === 'transfer' ? undefined : category.id,
    });
    onSuccess(t('emulator.quickSuccess'));
    onClose();
  };

  const isTransfer = type === 'transfer';

  return (
    <div className="modal-overlay absolute inset-0 z-50 flex flex-col justify-end">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={t(current.titleKey)}
        tabIndex={-1}
        onKeyDown={e => e.key === 'Escape' && onClose()}
        className="bs-sheet h-[calc(100%-51px)] focus:outline-none"
      >
        <form onSubmit={save} className="h-full flex flex-col">
          {/* Cerrar y tipo de movimiento */}
          <div className="flex items-center gap-1 px-4 pt-2.5">
            <button
              type="button"
              onClick={onClose}
              aria-label={t('emulator.close')}
              className="w-11 h-11 shrink-0 flex items-center justify-center text-pacho-phone-textTertiary"
            >
              <X size={20} />
            </button>
            <div className="flex-1 flex gap-1.5">
              {TYPES.map(({ id, icon: Icon, labelKey, ink, fill }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={type === id}
                  onClick={() => setType(id)}
                  className={`flex-auto h-[34px] px-1.5 rounded-[20px] border flex items-center justify-center gap-1.5 text-[13.1px] ${
                    type === id ? 'font-semibold' : 'font-medium border-transparent bg-[color:var(--field-card-bg)] text-pacho-phone-textSecondary'
                  }`}
                  style={type === id ? { color: ink, backgroundColor: tint(fill, 14), borderColor: tint(fill, 40) } : undefined}
                >
                  <Icon size={15} aria-hidden="true" />
                  {t(labelKey)}
                </button>
              ))}
            </div>
          </div>

          {/* Importe: se escribe con el teclado de la hoja o con el del ordenador */}
          <label className="flex-1 min-h-0 flex items-center justify-center gap-2">
            <span className="sr-only">{t('emulator.amountLabel')}</span>
            <input
              inputMode="none"
              autoComplete="off"
              value={amount}
              onChange={e => typeAmount(e.target.value)}
              placeholder="0"
              style={{ width: `${Math.max(1, amount.length) * 0.64}em` }}
              className="bg-transparent text-right text-[57px] leading-none font-bold tracking-[-1px] text-pacho-phone-textPrimary placeholder:text-pacho-phone-textSecondary focus:outline-none"
            />
            <span className="text-[33.8px] font-semibold text-pacho-phone-textSecondary" aria-hidden="true">€</span>
          </label>

          <div className="flex flex-col gap-3 px-4 pb-3">
            <AccountField
              label={t(isTransfer ? 'emulator.accountSource' : 'emulator.account')}
              account={data.accounts.find(a => a.id === accountId) ?? activeAccount}
              onClick={() => setAccountId(nextAccount(accountId, isTransfer ? targetAccountId : undefined))}
            />
            {isTransfer && (
              <AccountField
                label={t('emulator.accountTarget')}
                account={data.accounts.find(a => a.id === targetAccountId) ?? activeAccount}
                onClick={() => setTargetAccountId(nextAccount(targetAccountId, accountId))}
              />
            )}

            <label className="field-card h-[46px] px-3.5 flex items-center gap-3">
              <Tag size={17} className="shrink-0" aria-hidden="true" />
              <span className="sr-only">{t('emulator.descriptionLabel')}</span>
              <input
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder={t('emulator.descriptionPlaceholder')}
                maxLength={40}
                className="flex-1 min-w-0 bg-transparent text-[14.7px] text-pacho-phone-textPrimary placeholder:text-pacho-phone-textTertiary focus:outline-none"
              />
            </label>

            {!isTransfer && (
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={nextCategory}
                  disabled={type === 'income'}
                  aria-label={`${t('emulator.categoryLabel')}: ${t(categoryKey(category.id))}`}
                  className="field-card flex-1 min-w-0 h-[46px] px-2.5 flex items-center gap-2 text-[14.7px] font-medium"
                >
                  <span className="text-[20px]" aria-hidden="true">{category.emoji}</span>
                  <span className="flex-1 truncate text-left">{t(categoryKey(category.id))}</span>
                  {type === 'expense' && <ChevronDown size={16} className="text-pacho-phone-textTertiary" aria-hidden="true" />}
                </button>
                {quickCategories.map(quick => (
                  <button
                    key={quick.id}
                    type="button"
                    onClick={() => setCategoryId(quick.id)}
                    aria-label={t(categoryKey(quick.id))}
                    className="field-card w-11 h-[46px] shrink-0 text-[20px]"
                  >
                    {quick.emoji}
                  </button>
                ))}
              </div>
            )}

            {/* Fecha y repetición: fijas en la demo */}
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              <span className="field-card h-[46px] px-3.5 flex items-center gap-2">
                <Calendar size={17} aria-hidden="true" />
                <span className="flex-1">{formatDate(locale, DEMO_TODAY, 'weekdayShort')}</span>
                <ChevronRight size={15} aria-hidden="true" />
              </span>
              <span className="field-card h-[46px] px-3.5 flex items-center gap-2">
                <RefreshCw size={15} aria-hidden="true" />
                <span className="flex-1">{t('emulator.frequencyNever')}</span>
                <ChevronRight size={15} aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Teclado (.ui-keypad) */}
          <div className="grid grid-cols-6 gap-2.5 px-4 pt-2.5 pb-5 border-t border-pacho-phone-border">
            {DIGITS.map(digit => (
              <button key={digit} type="button" onClick={() => typeAmount(amount + digit)} className={`${KEY} col-span-2`}>
                {digit}
              </button>
            ))}
            <button type="button" onClick={() => typeAmount(amount + separator)} className={`${KEY} col-span-2`}>
              {separator}
            </button>
            <button type="button" onClick={() => typeAmount(`${amount}0`)} className={`${KEY} col-span-2`}>
              0
            </button>
            <button type="button" onClick={() => setAmount(amount.slice(0, -1))} aria-label={t('emulator.deleteDigit')} className={KEY}>
              <Delete size={22} />
            </button>
            <button
              type="submit"
              disabled={!canSave}
              aria-label={t('emulator.btnSave')}
              className="h-[51px] rounded-[12px] flex items-center justify-center text-white transition-opacity disabled:cursor-not-allowed"
              style={{ backgroundColor: current.fill }}
            >
              <Check size={26} strokeWidth={2.5} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const AccountField: React.FC<{ label: string; account: Account; onClick: () => void }> = ({ label, account, onClick }) => {
  const { t, locale } = useI18n();
  return (
    <button type="button" onClick={onClick} className="field-card h-[61px] px-3.5 flex items-center gap-3 text-left">
      <span
        className="w-9 h-9 shrink-0 rounded-[10px] border border-[color:var(--field-card-border)] flex items-center justify-center text-[19.2px]"
        style={{ backgroundColor: tint(account.color, 14.5) }}
        aria-hidden="true"
      >
        💳
      </span>
      <span className="flex-1 min-w-0">
        <span className="sr-only">{label}: </span>
        <span className="block text-[14.7px] leading-[24px] font-semibold">{t(account.nameKey)}</span>
        <span className="block text-[12px] leading-[19px] text-pacho-phone-textSecondary">
          {fillTemplate(t('emulator.accountBalance'), { amount: formatMoney(locale, account.balance) })}
        </span>
      </span>
      <ChevronDown size={18} aria-hidden="true" />
    </button>
  );
};
