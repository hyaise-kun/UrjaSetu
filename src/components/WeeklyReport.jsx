
import React, { useMemo } from 'react';
import * as LucideIcons from 'lucide-react';
import { APPLIANCES, INTENSITY_THRESHOLDS } from '../utils/constants';
import { useLanguage } from '../contexts/LanguageContext';

const WeeklyReport = ({ logs = {}, userAppliances = [], userSettings = {} }) => {
    const { t } = useLanguage();
    const [showDetails, setShowDetails] = React.useState(false);

    const snapshot = useMemo(() => {
        const today = new Date();

        const days = [];
        const chartData = [];

        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            days.push(dateStr);
            chartData.push({ date: dateStr, day: d.toLocaleDateString(undefined, { weekday: 'narrow' }), minutes: 0, cost: 0 });
        }

        let totalMinutes = 0;
        let highDays = 0;
        let maxMinutes = 0;

        // Process each day
        chartData.forEach(item => {
            const dateStr = item.date;
            if (logs[dateStr]) {
                let dailyMins = 0;
                let dailyCost = 0;
                Object.entries(logs[dateStr]).forEach(([id, level]) => {
                    const app = userAppliances.find(a => a.id === id);
                    if (app) {
                        const config = APPLIANCES[app.type];
                        if (config?.intensity[level]) {
                            const mins = config.intensity[level].minutes;
                            dailyMins += mins;

                            const watts = config.wattage || 100; // Default 100W
                            const kWh = (mins / 60) * (watts / 1000);
                            dailyCost += kWh * (userSettings?.costPerUnit || 7);
                        }
                    }
                });
                item.minutes = dailyMins;
                item.cost = Math.round(dailyCost);

                totalMinutes += dailyMins;
                if (dailyMins > maxMinutes) maxMinutes = dailyMins;
                if (dailyMins > INTENSITY_THRESHOLDS.HIGH) highDays++;
            }
        });

        // Determine Narrative
        let narrative = 'weekly.snapshot.normal';
        if (highDays > 2) narrative = 'weekly.snapshot.high';
        if (highDays > 4) narrative = 'weekly.snapshot.heavy';
        if (totalMinutes === 0) narrative = 'weekly.snapshot.empty';

        return { narrative, days, chartData, maxMinutes };
    }, [logs, userAppliances, userSettings]);

    // Appliance Dots Logic
    const getApplianceIntensity = (applianceId) => {
        // Calculate abstract intensity score (0-5) for the week
        // Based on frequency of usage
        let usageCount = 0;
        snapshot.days.forEach(d => {
            const dayLog = logs[d];
            if (dayLog && dayLog[applianceId]) {
                const level = dayLog[applianceId];
                if (level === 'HEAVY') usageCount += 1.5; // Weight it
                else if (level === 'NORMAL') usageCount += 1;
                else usageCount += 0.5;
            }
        });

        // Scale to 0-5. Max possible score = 7 * 1.5 = 10.5.
        // 5 dots = ~10 score.
        const score = Math.min(5, Math.ceil(usageCount / 1.5));
        return score;
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t('weekly.snapshot.title')}</h4>
                <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-md transition-colors"
                >
                    {showDetails ? 'Hide Graph' : 'View Graph'}
                </button>
            </div>

            {/* Narrative */}
            <div className="mb-6">
                <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                    {t(snapshot.narrative)}
                </p>
            </div>

            {showDetails ? (
                <div className="mb-6 animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-end justify-between h-32 space-x-2 border-b border-gray-200 dark:border-gray-700 pb-2">
                        {snapshot.chartData.map((d, i) => {
                            const heightPercent = snapshot.maxMinutes > 0 ? (d.minutes / snapshot.maxMinutes) * 100 : 0;
                            return (
                                <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
                                    <div
                                        style={{ height: `${Math.max(heightPercent, 5)}% ` }}
                                        className={`w-full max-w-[20px] rounded-t-sm transition-all duration-500 ease-out ${d.minutes > INTENSITY_THRESHOLDS.HIGH ? 'bg-red-400' :
                                            d.minutes > INTENSITY_THRESHOLDS.NORMAL ? 'bg-yellow-400' : 'bg-green-400'
                                            } opacity-80 group-hover:opacity-100`}
                                    ></div>
                                    <div className="text-center mt-1">
                                        <span className="block text-[10px] text-gray-400 dark:text-gray-500 font-medium uppercase">{d.day}</span>
                                        <span className="block text-[9px] text-gray-800 dark:text-gray-300 font-bold">₹{d.cost}</span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <p className="text-xs text-center text-gray-400 mt-2">Daily Cost & Intensity</p>
                </div>
            ) : (
                /* Appliance Visualization */
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                    {userAppliances.map(app => {
                        if (typeof app === 'string') return null;
                        const config = APPLIANCES[app.type];
                        if (!config) return null;
                        const Icon = LucideIcons[config.icon];
                        const score = getApplianceIntensity(app.id);

                        return (
                            <div key={app.id} className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <Icon size={18} className="text-gray-400 dark:text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{app.name}</span>
                                </div>
                                <div className="flex space-x-1">
                                    {[1, 2, 3, 4, 5].map(dot => (
                                        <div
                                            key={dot}
                                            className={`w-2 h-2 rounded-full transition-all ${score >= dot ? 'bg-blue-500 scale-110' : 'bg-gray-200 dark:bg-gray-700'
                                                } `}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {snapshot.narrative === 'weekly.snapshot.empty' && !showDetails && (
                <p className="text-xs text-gray-400 mt-4 text-center italic">{t('weekly.snapshot.empty')}</p>
            )}
        </div>
    );
};

export default WeeklyReport;
