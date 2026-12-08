import React from 'react';
import { useEmulator } from '../../context/EmulatorContext';
import { useI18n } from '../../context/I18nContext';
import { useTheme } from '../../context/ThemeContext';
import {
  ChevronLeft,
  ChevronRight,
  Bell,
  Wallet,
  Tag,
  RefreshCw,
  Sun,
  Moon
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { t } = useI18n();
  const { data, closeSettings } = useEmulator();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex flex-col gap-4">
      {/* 1. Cabecera con botón volver (.unified-page-header-back-btn) */}
      <div className="flex items-center justify-between pt-1 pb-1">
        <div className="flex items-center gap-2">
          <button
            onClick={closeSettings}
            className="w-9 h-9 rounded-full bg-pacho-phone-bgCard border border-pacho-phone-border shadow-phone-sm flex items-center justify-center text-pacho-phone-textPrimary hover:border-pacho-phone-borderHover transition-colors"
            title="Volver"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h2 className="text-xl font-black text-pacho-phone-textPrimary tracking-tight">
            {t('emulator.tabSettings')}
          </h2>
        </div>
        <button
          className="w-9 h-9 rounded-full bg-pacho-phone-bgCard border border-pacho-phone-border shadow-phone-sm flex items-center justify-center text-pacho-phone-textPrimary hover:border-pacho-phone-borderHover transition-colors"
        >
          <Bell className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Tarjeta de Perfil Ficticio (Pacho) */}
      <div className="card p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border border-pacho-phone-border overflow-hidden bg-pacho-phone-bgCard shrink-0">
            <img
              src="/pacho/poses/04_ok.png"
              alt="Pacho"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="text-left">
            <h3 className="text-base font-bold text-pacho-phone-textPrimary leading-tight">
              {data.currentUser.name}
            </h3>
            <p className="text-xs text-pacho-phone-textSecondary mt-0.5">
              {data.currentUser.email}
            </p>
          </div>
        </div>

        {/* .btn.btn-secondary.btn-sm */}
        <button className="px-3.5 py-1.5 rounded-xl bg-pacho-phone-bgGlass border border-pacho-phone-border text-xs font-semibold text-pacho-phone-textPrimary hover:bg-pacho-phone-bgGlassHover hover:border-pacho-phone-borderHover transition-colors flex items-center gap-1">
          <span>{t('emulator.edit')}</span>
          <ChevronRight className="w-3.5 h-3.5 text-pacho-phone-textSecondary" />
        </button>
      </div>

      {/* 3. Sección: GESTIÓN DE DATOS (.settings-section con .settings-item) */}
      <div>
        <span className="text-[10px] font-bold text-pacho-phone-textTertiary uppercase tracking-[0.1em] block mb-2 ml-3">
          {t('emulator.dataManagement')}
        </span>
        <div className="card overflow-hidden">
          <div className="settings-item px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-pacho-phone-bgSecondary transition-colors border-b border-pacho-phone-border">
            <div className="flex items-center gap-3">
              <div className="w-8 flex items-center justify-center text-pacho-phone-textSecondary shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold text-pacho-phone-textPrimary block">
                  {t('emulator.manageAccounts')}
                </span>
                <span className="text-[10px] text-pacho-phone-textSecondary block mt-0.5">
                  {t('emulator.manageAccountsDesc')}
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-pacho-phone-textTertiary shrink-0" />
          </div>

          <div className="settings-item px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-pacho-phone-bgSecondary transition-colors border-b border-pacho-phone-border">
            <div className="flex items-center gap-3">
              <div className="w-8 flex items-center justify-center text-pacho-phone-textSecondary shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold text-pacho-phone-textPrimary block">
                  {t('emulator.manageCategories')}
                </span>
                <span className="text-[10px] text-pacho-phone-textSecondary block mt-0.5">
                  {t('emulator.manageCategoriesDesc')}
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-pacho-phone-textTertiary shrink-0" />
          </div>

          <div className="settings-item px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-pacho-phone-bgSecondary transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 flex items-center justify-center text-pacho-phone-textSecondary shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold text-pacho-phone-textPrimary block">
                  {t('emulator.manageRecurring')}
                </span>
                <span className="text-[10px] text-pacho-phone-textSecondary block mt-0.5">
                  {t('emulator.manageRecurringDesc')}
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-pacho-phone-textTertiary shrink-0" />
          </div>
        </div>
      </div>

      {/* 4. Sección: COMPAÑERO/A */}
      <div>
        <span className="text-[10px] font-bold text-pacho-phone-textTertiary uppercase tracking-[0.1em] block mb-2 ml-3">
          {t('emulator.partnerSection')}
        </span>
        <div className="card overflow-hidden">
          <div className="settings-item px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-pacho-phone-bgSecondary transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 flex items-center justify-center text-pacho-phone-textSecondary shrink-0">
                <img
                  src="/pacho/poses/13_companero.png"
                  alt="Compañero"
                  className="w-5 h-5 object-contain"
                />
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold text-pacho-phone-textPrimary block">
                  {t('emulator.partnerLinked')}
                </span>
                <span className="text-[10px] text-pacho-phone-textSecondary block mt-0.5 line-clamp-2 max-w-[210px]">
                  {t('emulator.partnerLinkedDesc')}
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-pacho-phone-textTertiary shrink-0" />
          </div>
        </div>
      </div>

      {/* 5. Sección: APARIENCIA (interruptor .ui-switch) */}
      <div>
        <span className="text-[10px] font-bold text-pacho-phone-textTertiary uppercase tracking-[0.1em] block mb-2 ml-3">
          {t('emulator.appearance')}
        </span>
        <div className="card overflow-hidden">
          <div
            onClick={toggleTheme}
            className="settings-item px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-pacho-phone-bgSecondary transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 flex items-center justify-center text-pacho-phone-textSecondary shrink-0">
                {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold text-pacho-phone-textPrimary block">
                  {theme === 'dark' ? t('emulator.darkMode') : t('emulator.lightMode')}
                </span>
                <span className="text-[10px] text-pacho-phone-textSecondary block mt-0.5">
                  {t('emulator.appearance')}
                </span>
              </div>
            </div>
            <div
              role="switch"
              aria-checked={theme === 'dark'}
              className={`w-[42px] h-6 p-0.5 shrink-0 rounded-full border border-pacho-phone-border flex items-center transition-colors ${
                theme === 'dark' ? 'bg-pacho-phone-accent' : 'bg-pacho-phone-bgSecondary'
              }`}
            >
              <div
                className={`w-[18px] h-[18px] rounded-full bg-pacho-phone-textPrimary transition-transform ${
                  theme === 'dark' ? 'translate-x-[18px]' : ''
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
