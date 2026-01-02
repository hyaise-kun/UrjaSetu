import React, { useMemo } from 'react';
import { Flag, Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { INTENSITY_THRESHOLDS, APPLIANCES } from '../utils/constants';

const MonthlyReflection = ({ logs = {}, userAppliances = [] }) => {
    const { t } = useLanguage();

    const reflection = useMemo(() => {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();

        // Filter logs for current month
        let heavyDays = 0;
        let totalDays = 0;

        Object.keys(logs).forEach(dateStr => {
            const d = new Date(dateStr);
            if (d.getFullYear() === year && d.getMonth() === month) {
                totalDays++;

                // Calculate intensity
                let minutes = 0;
                Object.entries(logs[dateStr]).forEach(([id, level]) => {
                    const app = userAppliances.find(a => a.id === id);
                    if (app) {
                        const config = APPLIANCES[app.type];
                        if (config?.intensity[level]) {
                            minutes += config.intensity[level].minutes;
                        }
                    }
                });

                if (minutes > INTENSITY_THRESHOLDS.HIGH) heavyDays++;
            }
        });

        if (totalDays === 0) return 'monthly.empty';
        if (heavyDays > 5) return 'monthly.high';
        return 'monthly.balanced';
    }, [logs, userAppliances]);

    return (
        <div className="bg-indigo-50/50 dark:bg-indigo-900/10 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 text-center mb-8 transition-colors">
            <div className="inline-flex p-3 bg-white dark:bg-indigo-900/30 rounded-full shadow-sm text-indigo-500 dark:text-indigo-400 mb-3 transition-colors">
                <Award size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('monthly.title')}</h3>
            <p className="text-gray-600 dark:text-gray-300 font-medium">
                {t(reflection)}
            </p>
        </div>
    );
};

export default MonthlyReflection;
