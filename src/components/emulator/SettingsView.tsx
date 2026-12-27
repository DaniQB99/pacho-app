import React from 'react';
import { CalendarCheck, ChevronRight, Globe, Monitor, Moon, RefreshCw, Sun, Tag, Wallet, Zap, type LucideIcon } from 'lucide-react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { useTheme } from '../../context/ThemeContext';

const DATA_ITEMS: { icon: LucideIcon; labelKey: string; descKey?: string }[] = [
  { icon: Wallet, labelKey: 'emulator.manageAccounts' },
  { icon: Tag, labelKey: 'emulator.manageCategories' },
  { icon: RefreshCw, labelKey: 'emulator.manageRecurring', descKey: 'emulator.manageRecurringDesc' },
  { icon: CalendarCheck, labelKey: 'emulator.safeToSpend', descKey: 'emulator.manageSafeToSpendDesc' },
  { icon: Zap, labelKey: 'emulator.manageCapture', descKey: 'emulator.manageCaptureDesc' },
];

/** Ajustes. Tema e idioma funcionan y cambian también la web; el resto de filas es de muestra. */
export const SettingsView: React.FC = () => {
  const { t, locale, setLocale } = useI18n();
  const { data } = useEmulator();
  const { theme, toggleTheme } = useTheme();

  const chooseTheme = (next: 'dark' | 'light') => {
    if (next !== theme) toggleTheme();
  };
  const systemTheme = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const themeOptions = [
    { id: 'dark', icon: Moon, labelKey: 'emulator.themeDark', choose: () => chooseTheme('dark') },
    { id: 'system', icon: Monitor, labelKey: 'emulator.themeSystem', choose: () => chooseTheme(systemTheme()) },
    { id: 'light', icon: Sun, labelKey: 'emulator.themeLight', choose: () => chooseTheme('light') },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="card p-4 flex items-center gap-4">
        <img
          src={data.currentUser.avatar}
          alt=""
          className="w-12 h-12 shrink-0 rounded-full object-cover object-top bg-phone-accent-gradient"
        />
        <div className="flex-1 min-w-0">
          <p className="text-[17.6px] leading-[28px] font-bold">{data.currentUser.name}</p>
          <p className="truncate text-[13.6px] leading-[22px] text-pacho-phone-textSecondary">{data.currentUser.email}</p>
        </div>
        <span className="px-3.5 py-1.5 rounded-[12px] border border-pacho-phone-border bg-pacho-phone-bgGlass text-[12.8px] leading-none font-semibold">
          {t('emulator.edit')}
        </span>
        <ChevronRight size={18} className="-ml-2 shrink-0" aria-hidden="true" />
      </div>

      <Section title={t('emulator.dataManagement')}>
        {DATA_ITEMS.map(({ icon: Icon, labelKey, descKey }) => (
          <Item key={labelKey} icon={<Icon size={20} />} label={t(labelKey)} desc={descKey && t(descKey)} />
        ))}
      </Section>

      <Section title={t('emulator.partnerSection')}>
        <Item
          icon={<img src={data.couple.partnerAvatar} alt="" className="w-[22px] h-[22px] object-contain" />}
          label={t('emulator.partnerLinked')}
          desc={t('emulator.partnerLinkedDesc')}
        />
      </Section>

      <Section title={t('emulator.appearance')}>
        <div className="px-3 pt-3 pb-1">
          <div className="grid grid-cols-3 h-14 p-1 rounded-[16px] border border-pacho-phone-border bg-pacho-phone-segmentedTrackBg">
            {themeOptions.map(({ id, icon: Icon, labelKey, choose }) => (
              <button
                key={id}
                type="button"
                aria-pressed={theme === id}
                onClick={choose}
                className={`rounded-[12px] flex items-center justify-center gap-2 text-[14px] font-semibold ${
                  theme === id ? 'segmented-pill text-pacho-phone-accent' : 'text-pacho-phone-textSecondary'
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                {t(labelKey)}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="w-full text-left" onClick={() => setLocale(locale === 'es' ? 'en' : 'es')}>
          <Item icon={<Globe size={20} />} label={t('emulator.language')} desc={t('emulator.languageName')} />
        </button>
      </Section>
    </div>
  );
};

/** Bloque con título (.settings-section). */
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h2 className="ml-4 mb-3 pb-2 border-b border-pacho-phone-border text-[12px] leading-[19px] font-bold uppercase tracking-[1.2px] text-pacho-phone-textTertiary">
      {title}
    </h2>
    <div className="card">{children}</div>
  </section>
);

/** Fila de ajustes (.settings-item). */
const Item: React.FC<{ icon: React.ReactNode; label: string; desc?: string }> = ({ icon, label, desc }) => (
  <span className="flex items-center gap-4 px-5 py-4">
    <span className="w-10 shrink-0 flex justify-center text-pacho-phone-textSecondary" aria-hidden="true">
      {icon}
    </span>
    <span className="flex-1 min-w-0">
      <span className="block text-[15.2px] leading-[25px] font-semibold">{label}</span>
      {desc && <span className="block text-[12.8px] leading-[20.5px] text-pacho-phone-textSecondary">{desc}</span>}
    </span>
    <ChevronRight size={18} className="shrink-0" aria-hidden="true" />
  </span>
);
