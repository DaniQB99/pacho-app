import React, { useEffect, useRef, useState } from 'react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { fillTemplate } from '../../lib/fillTemplate';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import { formatMoney } from '../../lib/localeFormat';
import type { EmulatorTab } from '../../types/emulator';
import { DashboardView } from './DashboardView';
import { TransactionsView } from './TransactionsView';
import { GoalsView } from './GoalsView';
import { AnalyticsView } from './AnalyticsView';
import { SettingsView } from './SettingsView';
import { TransactionModal } from './TransactionModal';
import { NavIcon, type NavIconName } from './NavIcon';
import { HeaderButton } from './phoneParts';
import { Bell, CheckCircle, ChevronLeft, Info, Plus, RotateCcw, Settings, ShieldCheck } from 'lucide-react';

const TABS: { id: EmulatorTab; icon: NavIconName; labelKey: string }[] = [
  { id: 'home', icon: 'wallet', labelKey: 'emulator.tabHome' },
  { id: 'transactions', icon: 'arrows', labelKey: 'emulator.tabMovements' },
  { id: 'goals', icon: 'target', labelKey: 'emulator.tabGoals' },
  { id: 'analytics', icon: 'chart', labelKey: 'emulator.tabAnalytics' },
];

/** Alto de la cabecera fija de la web (h-20). */
const HEADER_HEIGHT = 80;

const VIEWS: Record<EmulatorTab, React.FC> = {
  home: DashboardView,
  transactions: TransactionsView,
  goals: GoalsView,
  analytics: AnalyticsView,
  settings: SettingsView,
};

export const InteractivePhoneEmulator: React.FC = () => {
  const { t, locale } = useI18n();
  const { data, activeTab, setActiveTab, openSettings, closeSettings, resetEmulator } = useEmulator();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  // Cada pantalla se abre desde arriba, como en la app
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [activeTab]);

  const View = VIEWS[activeTab];
  const activeTabItem = TABS.find(tab => tab.id === activeTab);
  const openModal = () => setIsModalOpen(true);

  // El botón de fuera puede quedar lejos del móvil: la hoja se abre dentro, así que se lleva a la vista.
  const phoneRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const openModalFromPanel = () => {
    openModal();
    const phone = phoneRef.current;
    if (!phone) return;
    const { top, bottom } = phone.getBoundingClientRect();
    if (top < HEADER_HEIGHT || bottom > window.innerHeight) {
      phone.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="emulador" className="scroll-mt-20 py-16 md:py-20 lg:py-28 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-pacho-green/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pacho-green/10 border border-pacho-green/20 text-pacho-greenInk dark:text-pacho-green text-xs font-semibold uppercase tracking-wider mb-3">
            {t('emulator.badge')}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('emulator.title')}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            {t('emulator.subtitle')}
          </p>
        </div>

        {/* Emulator Grid: Controls on left / Phone Frame on right */}
        <div className="grid md:grid-cols-12 gap-10 items-center max-w-5xl mx-auto">
          {/* Guide & Quick Controls Panel */}
          <div className="md:col-span-5 flex flex-col gap-6 order-2 md:order-1">
            <div className="p-6 md:p-4 lg:p-6 rounded-3xl pacho-card liquid-glass flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-pacho-greenInk dark:text-pacho-green font-bold">
                  {t('emulator.liveActions')}
                </span>
                <button
                  onClick={resetEmulator}
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
                  title={t('emulator.reset')}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('emulator.reset')}</span>
                </button>
              </div>

              <p className="text-sm text-slate-600 dark:text-zinc-300">
                {t('emulator.liveTip')}
              </p>

              <button
                onClick={openModalFromPanel}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-pacho-green hover:bg-pacho-greenBright text-black font-extrabold text-sm shadow-lg shadow-pacho-green/25 transition-all hover:scale-[1.02]"
              >
                <Plus className="w-5 h-5" />
                <span>{t('emulator.addExpenseBtn')}</span>
              </button>

              {/* Status Pill Indicator */}
              <div className="p-4 rounded-2xl bg-black/5 border border-black/10 dark:bg-white/5 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-pacho-green/15 flex items-center justify-center text-pacho-greenInk dark:text-pacho-green">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">
                      {t('emulator.safeToSpend')}
                    </span>
                    <span className="text-xs text-slate-600 dark:text-zinc-400">
                      {formatMoney(locale, Math.max(0, data.safeToSpend.dailyAmount))} {t('emulator.safeToSpendDaily')}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap text-xs font-mono font-bold text-pacho-greenInk dark:text-pacho-green">
                  {t(data.safeToSpend.dailyAmount < 0 ? 'emulator.overBudget' : 'emulator.onTrack')}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-zinc-500 text-center md:text-left">
              {t('emulator.resetWarning')}
            </p>
          </div>

          {/* Interactive Mobile Device Mockup */}
          <div className="md:col-span-7 flex justify-center order-1 md:order-2">
            {/* Se dibuja a 390 px, el ancho real, y se reduce al marco (.phone-demo en src/index.css) */}
            <div ref={phoneRef} className="scroll-mt-[5.5rem] pacho-phone phone-demo shrink-0 border-[8px] border-pacho-phone-bezel rounded-[48px] shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.85)] relative overflow-hidden">
              <div className="phone-demo__screen relative flex flex-col">
                <StatusBar />

                <div role="status" className="absolute top-12 inset-x-4 z-40 pointer-events-none">
                  {feedback && (
                    <div className="p-3 rounded-[14px] auth-toast-success text-[14px] font-semibold shadow-phone-md backdrop-blur-xl flex items-center justify-center gap-2">
                      <CheckCircle size={18} aria-hidden="true" />
                      {feedback}
                    </div>
                  )}
                </div>

                {/* Cabecera (.unified-page-header) */}
                <div className="shrink-0 h-14 px-4 flex items-center gap-3">
                  {activeTabItem ? (
                    <>
                      <span className="relative shrink-0">
                        <img
                          src={data.currentUser.avatar}
                          alt=""
                          className="w-11 h-11 rounded-full object-cover object-top bg-pacho-phone-bgCard shadow-phone-sm"
                        />
                        <span className="absolute -bottom-px -right-px w-[9px] h-[9px] rounded-full box-content border-2 border-pacho-phone-appGlowColor bg-pacho-phone-success" />
                      </span>
                      <h3 className="flex-1 min-w-0 truncate text-[20px] leading-[27px] font-bold tracking-[-0.5px]">
                        {activeTab === 'home'
                          ? fillTemplate(t('emulator.greeting'), { name: data.currentUser.name })
                          : t(activeTabItem.labelKey)}
                      </h3>
                      <div className="flex gap-2">
                        <HeaderButton label={t('emulator.help')}>
                          <Info size={24} />
                        </HeaderButton>
                        <HeaderButton label={t('emulator.notifications')}>
                          <Bell size={24} />
                          <span className="absolute top-1 right-0.5 min-w-[19px] h-[18px] px-[5px] rounded-full border border-pacho-phone-bgCard bg-pacho-phone-accent text-pacho-phone-onAccent text-[10.9px] leading-[16px] font-bold">
                            1
                          </span>
                        </HeaderButton>
                        <HeaderButton label={t('emulator.tabSettings')} onClick={openSettings}>
                          <Settings size={24} />
                        </HeaderButton>
                        {activeTab === 'goals' && (
                          <HeaderButton label={t('emulator.addExpenseBtn')} onClick={openModal} accent>
                            <Plus size={24} strokeWidth={2.4} />
                          </HeaderButton>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <HeaderButton label={t('emulator.back')} onClick={closeSettings}>
                        <ChevronLeft size={24} />
                      </HeaderButton>
                      <h3 className="flex-1 pr-14 text-center text-[20px] leading-[27px] font-bold tracking-[-0.5px]">
                        {t('emulator.tabSettings')}
                      </h3>
                    </>
                  )}
                </div>

                <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-[110px]">
                  <View />
                </div>

                {/* Barra inferior ([SEC-17]): cápsula de cristal con 4 pestañas y botón «+» aparte */}
                <div className="absolute bottom-6 inset-x-2.5 z-30 flex items-center gap-2">
                  <div className="bottom-nav flex-1 min-w-0 h-16 p-[3px] rounded-full flex">
                    {TABS.map(({ id, icon, labelKey }) => {
                      const isActive = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveTab(id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex-1 min-w-0 rounded-full flex flex-col items-center justify-center gap-0.5 text-[11.3px] leading-[12.4px] font-semibold tracking-[-0.34px] transition-colors ${
                            isActive ? 'bg-pacho-phone-navBubbleBg text-pacho-phone-accent' : 'text-pacho-phone-textPrimary'
                          }`}
                        >
                          <NavIcon name={icon} active={isActive} />
                          {t(labelKey)}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={openModal}
                    aria-label={t('emulator.addExpenseBtn')}
                    className="w-16 h-16 shrink-0 rounded-full bg-phone-accent-gradient text-pacho-phone-onAccent shadow-phone-nav flex items-center justify-center active:scale-95 transition-transform"
                  >
                    <Plus size={28} />
                  </button>
                </div>

                {isModalOpen && <TransactionModal onClose={() => setIsModalOpen(false)} onSuccess={showToast} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/** Barra de estado del móvil: hora, isla y señal. */
const StatusBar: React.FC = () => (
  <div className="relative shrink-0 h-11 px-9 pt-2 flex items-center justify-between text-[16px] font-semibold" aria-hidden="true">
    <span>9:41</span>
    <span className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black" />
    <svg width="66" height="13" viewBox="0 0 66 13" fill="currentColor">
      <path d="M0 9a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3H0zM4.7 7a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v5h-3zM9.4 4a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v8h-3zM14.1 1a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11h-3z" />
      <path d="M29.5 11.8l2-2.2a3 3 0 0 0-4 0z" />
      <path d="M22.7 4.2a9.8 9.8 0 0 1 13.6 0M25.2 7a6.2 6.2 0 0 1 8.6 0" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <rect x="42.5" y="0.5" width="20" height="11" rx="3.3" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="44" y="2" width="17" height="8" rx="2" />
      <rect x="64" y="4" width="1.3" height="4" rx="0.6" opacity="0.5" />
    </svg>
  </div>
);
