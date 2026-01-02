import React, { useMemo } from 'react';
import { CalendarCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const StreakCard = ({ logs = {} }) => {
    const { t } = useLanguage();

    const streak = useMemo(() => {
        if (!logs) return 0;
        let count = 0;
        const today = new Date();
        // Check backwards from today
        // If today is not logged, check from yesterday? 
        // Logic: Streak includes today if logged, otherwise check yesterday. 
        // If yesterday not logged, streak is 0 (or just today?).

        let d = new Date(today);
        let dateStr = d.toISOString().split('T')[0];

        // If not logged today, start checking from yesterday for the streak count
        // BUT user wants reassurance. If they miss today (morning), they probably still have a streak from yesterday.
        // Let's count consecutive days including today if present.

        if (!logs[dateStr]) {
            d.setDate(d.getDate() - 1);
            dateStr = d.toISOString().split('T')[0];
        }

        while (logs[dateStr] && Object.keys(logs[dateStr]).length > 0) {
            count++;
            d.setDate(d.getDate() - 1);
            dateStr = d.toISOString().split('T')[0];
        }
        return count;
    }, [logs]);

    if (streak < 2) return null;

    return (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl flex items-center space-x-4 mb-6 relative overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                <CalendarCheck size={24} />
            </div>
            <div>
                <p className="font-bold text-lg text-slate-900 dark:text-white">
                    {t('streak.text', { days: streak })}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    {t('streak.encouragement')}
                </p>
            </div>
        </div>
    );
};

export default StreakCard;
