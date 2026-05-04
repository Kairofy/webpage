import { useState } from 'react';
import useDarkMode from '../../../hooks/useDarkMode';

type SettingsTab = 'general' | 'privacy';

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const tabs: { id: SettingsTab; label: string; icon: string }[] = [
    { id: 'general', label: 'General', icon: 'settings' },
    { id: 'privacy', label: 'Privacidad', icon: 'lock' },
  ];

  return (
    <section className="mx-auto w-full max-w-4xl py-6 sm:py-10">
      <header className="mb-10">
        <h2 className="font-display text-4xl font-bold tracking-tight text-dashboard-text-main sm:text-5xl">
          Configuración
        </h2>
      </header>

      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full shrink-0 space-y-1 md:w-48">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-dashboard-primary/10 text-dashboard-primary'
                  : 'text-dashboard-text-main/60 hover:bg-dashboard-outline/15 hover:text-dashboard-text-main'
              }`}
            >
              <span className="material-symbols-outlined text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </aside>

        <main className="flex-1 rounded-3xl border border-dashboard-outline/15 bg-dashboard-surface/80 p-6 backdrop-blur-sm sm:p-8">
          {activeTab === 'general' ? (
            <div className="space-y-8 animate-in fade-in">
              <section>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-dashboard-text-main/55">
                  Apariencia
                </h3>
                <div className="flex items-center justify-between rounded-2xl bg-dashboard-outline/5 p-4">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-dashboard-primary">
                      {isDarkMode ? 'dark_mode' : 'light_mode'}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-dashboard-text-main">Modo Oscuro</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleDarkMode}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                      isDarkMode ? 'bg-dashboard-primary' : 'bg-dashboard-outline/30'
                    }`}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </section>
            </div>
          ) : (
            <div className="p-4 text-sm text-dashboard-text-main/50">Sección de privacidad próximamente.</div>
          )}
        </main>
      </div>
    </section>
  );
};
