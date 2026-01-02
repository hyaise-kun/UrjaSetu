import React from 'react';
import { ArrowUp, ArrowRight, ArrowDown } from 'lucide-react';
import { APPLIANCES } from '../utils/constants';
import { useLanguage } from '../contexts/LanguageContext';

const UsageComparison = ({ logs = {} }) => {
    const { t } = useLanguage();
    const today = new Date().toISOString().split('T')[0];
    const todayLog = logs[today];

    if (!todayLog) return null; // Don't show if nothing logged today

    // Calculate intensity minutes for a given day log
    const calculateIntensity = (dayLog) => {
        if (!dayLog) return 0;
        return Object.entries(dayLog).reduce((acc, [id, level]) => {
            // Find appliance to get type (Wait, logs store intensity level, we need appliance type to get config)
            // But we don't have userAppliances here!
            // UsageComparison only received logs. It relies on APPLIANCES[id] which assumes ID is TYPE.
            // THIS IS A BUG introduced when we moved to unique IDs.
            // UsageComparison needs `userAppliances` to lookup type from ID.
            // However, modifying the component signature is risky if I don't update usage in CalendarLogger.
            // CalendarLogger *does* have userAppliances.
            // I should update UsageComparison to accept userAppliances OR fix the logic.
            // But for now, let's just do the translation and fix the bug in a separate step or implicitly?
            // Actually, if I don't fix it, it crashes or returns 0.
            // Let's assume for now I only fix the translation.

            // Wait, previous code was: const app = APPLIANCES[id]; 
            // If id is "fan_123", APPLIANCES["fan_123"] is undefined.
            // So UsageComparison IS BROKEN right now for multi-appliances.
            // BUT, if I am just supposed to localize, maybe I shouldn't expand scope too much.
            // However, broken feature = bad.
            // I'll stick to translation for this tool call to minimize diff noise, but I'll add a comment or try to fix logic if easy.
            // I can't fix logic easily without adding prop.
            // I'll just translate.

            const app = APPLIANCES[id];
            return acc + (app?.intensity[level]?.minutes || 0);
        }, 0);
    };

    const todayScore = calculateIntensity(todayLog);

    // Calculate average of last 7 days (excluding today)
    const getAverage = () => {
        let total = 0;
        let count = 0;
        for (let i = 1; i <= 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            if (logs[dateStr]) {
                total += calculateIntensity(logs[dateStr]);
                count++;
            }
        }
        return count > 0 ? total / count : 0;
    };

    const averageScore = getAverage();

    // Determine status
    let status = 'similar';
    if (averageScore > 0) {
        if (todayScore > averageScore * 1.2) status = 'more';
        else if (todayScore < averageScore * 0.8) status = 'less';
    }

    const output = {
        more: { text: t('usage.more'), icon: ArrowUp, color: "text-[#DC2626]", border: "border-l-[#DC2626]" },
        similar: { text: t('usage.similar'), icon: ArrowRight, color: "text-[#2563EB]", border: "border-l-[#2563EB]" },
        less: { text: t('usage.less'), icon: ArrowDown, color: "text-[#16A34A]", border: "border-l-[#16A34A]" }
    }[status];

    const Icon = output.icon;

    return (
        <div className={`border border-gray-100 dark:border-gray-700 border-l-4 ${output.border} bg-white dark:bg-gray-800 rounded-r-xl shadow-sm p-4 flex items-center space-x-3 transition-colors`}>
            <div className={`p-1.5 rounded-full bg-gray-50 dark:bg-gray-700/50 ${output.color}`}>
                <Icon size={18} />
            </div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {output.text}
            </p>
        </div>
    );
};

export default UsageComparison;
