import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Sun, Moon, Sunrise } from 'lucide-react';

const WelcomeCard = ({ logs = {} }) => {
    const { t } = useLanguage();
    const today = new Date().toISOString().split('T')[0];
    const hasLoggedToday = !!logs[today] && Object.keys(logs[today]).length > 0;

    const hour = new Date().getHours();
    let greeting = 'welcome.morning';
    let Icon = Sunrise;

    if (hour >= 12 && hour < 17) {
        greeting = 'welcome.afternoon';
        Icon = Sun;
    } else if (hour >= 17) {
        greeting = 'welcome.evening';
        Icon = Moon;
    }

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl mb-6 relative overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700">
            {/* Background decoration */}
            <div className="absolute -right-6 -top-6 text-slate-100 dark:text-slate-700 opacity-20 pointer-events-none rotate-12">
                <Icon size={140} />
            </div>

            <div className="flex items-start space-x-4 relative z-10">
                <div className="p-3 bg-blue-100 dark:bg-slate-700 text-blue-600 dark:text-blue-400 rounded-xl">
                    <Icon size={28} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                        {t(greeting)}! 👋
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400">
                        {hasLoggedToday ? t('welcome.logged') : t('welcome.not_logged')}
                    </p>
                    {!hasLoggedToday && (
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-2 font-medium flex items-center gap-1">
                            {t('welcome.ready')}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WelcomeCard;
