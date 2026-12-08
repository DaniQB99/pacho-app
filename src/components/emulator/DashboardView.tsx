import React from 'react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import {
  Landmark,
  ArrowUpDown,
  Eye,
  EyeOff,
  Settings,
  ChevronRight,
  ChevronLeft,
  Calendar,
  RefreshCw,
  User,
  ShoppingBag,
  Home,
  Utensils,
  Zap,
  Target,
  Banknote,
  Car,
  Smartphone,
  ShieldCheck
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

const UPCOMING_ICONS: Record<string, { icon: React.ElementType; color: string }> = {
  home: { icon: Home, color: 'text-indigo-600 dark:text-indigo-400' },
  zap: { icon: Zap, color: 'text-amber-600 dark:text-amber-400' },
  car: { icon: Car, color: 'text-blue-600 dark:text-blue-400' },
  shield: { icon: ShieldCheck, color: 'text-emerald-600 dark:text-emerald-400' },
};

export const DashboardView: React.FC = () => {
  const { t } = useI18n();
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

  const formatEuro = (val: number) => {
    return val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* 1. Tarjeta de cuenta: aspecto clásico de la app (.bank-card[data-variant="classic"]) */}
      <div className="relative">
        <div
          className="bank-card"
          data-variant="classic"
          style={{ '--bank-card-primary': activeAccount.color } as React.CSSProperties}
        >
          <div className="bank-card__in px-6 py-[22px] justify-between">
            {/* Fila superior: nombre y acciones */}
            <div className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <Landmark className="w-5 h-5 shrink-0" />
                <span className="bank-card__name text-base font-semibold tracking-[0.01em] truncate">
                  {activeAccount.name}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={selectNextAccount}
                  className="bank-card-action w-[38px] h-[38px] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                  title={t('emulator.reorderCards')}
                >
                  <ArrowUpDown className="w-4 h-4" />
                </button>
                <button
                  onClick={toggleBalanceVisibility}
                  className="bank-card-action w-[38px] h-[38px] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                  title={isBalanceHidden ? t('emulator.showBalance') : t('emulator.hideBalance')}
                >
                  {isBalanceHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  onClick={openSettings}
                  className="bank-card-action w-[38px] h-[38px] rounded-full flex items-center justify-center active:scale-95 transition-transform"
                  title={t('emulator.tabSettings')}
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Saldo disponible */}
            <div className="my-3.5 pl-[18px]">
              <div className="bank-card__label text-xs uppercase tracking-[0.05em] mb-1">
                {t('emulator.available')}
              </div>
              <div
                className="bank-card__balance text-[2.2rem] font-bold tracking-[-0.02em] leading-[1.1]"
                style={isBalanceHidden ? { filter: 'blur(var(--blur-sm))' } : undefined}
              >
                {`${formatEuro(activeAccount.balance)} €`}
              </div>
            </div>

            {/* Fila inferior: pastilla Personal / A pachas */}
            <div className="flex items-center justify-end gap-2">
              <div className="bank-card-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[0.8rem] font-semibold whitespace-nowrap">
                {activeAccount.scope === 'shared' ? (
                  <>
                    <img
                      src="/pacho/poses/13_companero.png"
                      alt="A pachas"
                      className="w-4 h-4 object-contain"
                    />
                    <span>{t('emulator.screenShared')}</span>
                  </>
                ) : (
                  <>
                    <User className="bank-card-pill__personal w-3.5 h-3.5" />
                    <span>{t('emulator.screenPersonal')}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Flecha derecha para avanzar de tarjeta en el carrusel */}
        <button
          onClick={selectNextAccount}
          className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-pacho-phone-bgCard border border-pacho-phone-border shadow-phone-sm text-pacho-phone-textPrimary flex items-center justify-center hover:border-pacho-phone-borderHover transition-colors z-20 right-[-10px]"
          title="Siguiente tarjeta"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Flecha izquierda si no es la primera */}
        {activeAccountIndex > 0 && (
          <button
            onClick={selectPrevAccount}
            className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-pacho-phone-bgCard border border-pacho-phone-border shadow-phone-sm text-pacho-phone-textPrimary flex items-center justify-center hover:border-pacho-phone-borderHover transition-colors z-20 left-[-10px]"
            title="Tarjeta anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Puntos de paginación del carrusel */}
      <div className="flex items-center justify-center gap-1.5 pt-0.5 pb-0.5">
        {data.accounts.map((acc, idx) => {
          const isActive = idx === activeAccountIndex;
          return (
            <button
              key={acc.id}
              onClick={() => setActiveAccountId(acc.id)}
              className={`h-1.5 transition-all rounded-full ${
                isActive
                  ? 'w-6 bg-pacho-phone-accent'
                  : 'w-1.5 bg-pacho-phone-borderHover'
              }`}
              title={acc.name}
            />
          );
        })}
      </div>

      {/* 2. Píldora «Puedes gastar hoy» en estado positivo (.safe-spend-pill-card.positive) */}
      <div className="safe-spend-pill-card positive w-full flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/pacho/poses/04_ok.png"
            alt="Pacho"
            className="safe-spend-pill-avatar w-10 h-10 object-contain shrink-0"
          />
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="safe-spend-pill-title text-[0.7rem] font-bold uppercase tracking-[0.08em]">
              {t('emulator.safeToSpend')}
            </span>
            <span className="text-[0.94rem] font-bold text-pacho-phone-textPrimary tracking-[-0.01em] truncate">
              {isBalanceHidden
                ? '•••• € disponibles sin estrés'
                : `${formatEuro(data.safeToSpend.dailyAmount)} € disponibles sin es...`}
            </span>
          </div>
        </div>
        <span className="safe-spend-pill-badge text-[0.82rem] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0">
          {data.safeToSpend.badge}
        </span>
      </div>

      {/* 3. Recuadro 1: ÚLTIMOS MOVIMIENTOS (.card) */}
      <div className="card p-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-pacho-phone-textSecondary tracking-[0.06em] uppercase">
            {t('emulator.latestMovements')}
          </span>
          <button
            onClick={() => setActiveTab('transactions')}
            className="text-[11px] font-semibold text-pacho-phone-textAccent hover:underline flex items-center gap-0.5"
          >
            <span>{t('emulator.viewAll')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-col">
          {data.transactions
            .filter(tx => tx.accountId === activeAccount.id)
            .slice(0, 3)
            .map(tx => {
              const catCfg = CATEGORY_CONFIG[tx.category] || { icon: ShoppingBag, color: 'text-pacho-phone-textAccent' };
              const Icon = catCfg.icon;
              const isIncome = tx.amount > 0;
              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between py-2 border-b border-pacho-phone-textTertiary last:border-b-0"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-pacho-phone-bgTertiary border border-pacho-phone-border flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${catCfg.color}`} />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-medium text-pacho-phone-textPrimary leading-tight">
                          {tx.title}
                        </p>
                        {tx.isRecurring && (
                          <RefreshCw className="w-3 h-3 text-pacho-phone-textAccent" />
                        )}
                      </div>
                      <p className="text-[10px] text-pacho-phone-textTertiary mt-0.5">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`transaction-amount text-xs font-bold ${
                        isIncome ? 'text-pacho-phone-success' : 'expense'
                      }`}
                    >
                      {isBalanceHidden
                        ? '••••'
                        : `${isIncome ? '+' : ''}${formatEuro(tx.amount)} €`}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* 4. Recuadro 2: PRÓXIMOS PAGOS (.card) */}
      <div className="card p-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-pacho-phone-textSecondary tracking-[0.06em] uppercase">
            {t('emulator.upcomingPayments')}
          </span>
          <button
            onClick={() => setActiveTab('transactions')}
            className="text-[11px] font-semibold text-pacho-phone-textAccent hover:underline flex items-center gap-0.5"
          >
            <span>{t('emulator.viewAll')}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {data.upcomingPayments.map(payment => {
            const payCfg = UPCOMING_ICONS[payment.icon] || { icon: Home, color: 'text-indigo-600 dark:text-indigo-400' };
            const PaymentIcon = payCfg.icon;
            return (
              <div
                key={payment.id}
                className="flex items-center justify-between py-1"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-pacho-phone-bgTertiary border border-pacho-phone-border flex items-center justify-center shrink-0">
                    <PaymentIcon className={`w-4 h-4 ${payCfg.color}`} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-medium text-pacho-phone-textPrimary leading-tight">
                      {payment.title}
                    </p>
                    <p className="text-[10px] text-pacho-phone-textTertiary mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{payment.dueDate} · {payment.periodicity}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-pacho-phone-textPrimary">
                    {isBalanceHidden ? '••••' : `${formatEuro(payment.amount)} €`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
