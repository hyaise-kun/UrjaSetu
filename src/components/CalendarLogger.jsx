import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Calendar as CalendarIcon } from 'lucide-react';
import ApplianceCard from './ApplianceCard';
import { APPLIANCES, INTENSITY_THRESHOLDS } from '../utils/constants';
import UsageComparison from './UsageComparison';
import { useLanguage } from '../contexts/LanguageContext';
import WelcomeCard from './WelcomeCard';
import StreakCard from './StreakCard';
import OfflineStatus from './OfflineStatus';
// WeeklyReport is now the Text-Based Snapshot
import WeeklySnapshot from './WeeklyReport';
import MonthlyReflection from './MonthlyReflection';

const CalendarLogger = ({ userAppliances = [], userSettings = {}, logs = {}, setLogs }) => {
    const { t } = useLanguage();
    const [selectedDate, setSelectedDate] = useState(null); // 'YYYY-MM-DD'

    // Helper to get days in current month
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today);

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const days = new Date(year, month + 1, 0).getDate();
        return Array.from({ length: days }, (_, i) => i + 1);
    };

    const formatDate = (day) => {
        const year = currentMonth.getFullYear();
        const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
        const d = String(day).padStart(2, '0');
        return `${year}-${month}-${d}`;
    };

    const getDayColor = (dateString, dayLogs) => {
        if (!dayLogs) return 'bg-gray-50 text-gray-300'; // No data, subtle

        let totalMinutes = 0;
        Object.entries(dayLogs).forEach(([instanceId, intensityLevel]) => {
            const instance = userAppliances.find(a => a.id === instanceId);
            if (!instance) return;

            const config = APPLIANCES[instance.type];
            if (config && config.intensity[intensityLevel]) {
                totalMinutes += config.intensity[intensityLevel].minutes;
            }
        });

        if (totalMinutes < INTENSITY_THRESHOLDS.LOW) return 'bg-green-100 text-green-700 font-bold border-green-200';
        if (totalMinutes > INTENSITY_THRESHOLDS.HIGH) return 'bg-red-100 text-red-700 font-bold border-red-200';
        return 'bg-yellow-100 text-yellow-700 font-bold border-yellow-200';
    };



    const handleLogChange = (applianceId, level) => {
        if (!selectedDate) return;

        setLogs(prev => ({
            ...prev,
            [selectedDate]: {
                ...prev[selectedDate],
                [applianceId]: level
            }
        }));
    };

    const closePanel = () => setSelectedDate(null);

    const days = getDaysInMonth(currentMonth);
    const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

    // Calculate Today's Cost
    const getTodayCost = () => {
        const todayStr = new Date().toISOString().split('T')[0];
        const dayLog = logs[todayStr];
        if (!dayLog) return 0;

        let totalKWh = 0;
        Object.entries(dayLog).forEach(([id, level]) => {
            const app = userAppliances.find(a => a.id === id);
            if (app) {
                const config = APPLIANCES[app.type];
                if (config?.intensity[level]) {
                    const mins = config.intensity[level].minutes;
                    const watts = config.wattage || 100; // Default 100W
                    totalKWh += (mins / 60) * (watts / 1000);
                }
            }
        });
        return Math.round(totalKWh * (userSettings.costPerUnit || 7));
    };

    const todayCost = getTodayCost();

    return (
        <div className="p-4 max-w-lg mx-auto pb-4">
            {/* 1. Welcome & Status */}
            <WelcomeCard logs={logs} />

            {/* Daily Cost Pill */}
            {todayCost > 0 && (
                <div className="mt-4 mb-2 flex justify-center">
                    <div
                        className="bg-green-500/10 backdrop-blur-md text-green-400 px-6 py-2 rounded-full text-sm font-bold border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.3)] flex items-center transition-colors"
                    >
                        Running Cost Today: ₹{todayCost}
                    </div>
                </div>
            )}

            {/* Calendar Card */}
            <div className="glass-card rounded-2xl p-5 mb-6 transition-colors">
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-white/5 rounded-full transition-colors"><ChevronLeft /></button>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white drop-shadow-sm">{monthName}</h2>
                    <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-white/5 rounded-full transition-colors"><ChevronRight /></button>
                </div>

                <div className="grid grid-cols-7 gap-3 mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d} className="text-center text-xs text-gray-400 font-bold mb-2 uppercase tracking-wider">{d}</div>)}
                    {Array.from({ length: new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay() }).map((_, i) => (
                        <div key={`empty-${i}`} />
                    ))}

                    {days.map(day => {
                        const dateStr = formatDate(day);
                        const isToday = dateStr === new Date().toISOString().split('T')[0];
                        const dayLogs = logs[dateStr];

                        let colorClass = 'bg-white/5 text-gray-400 hover:bg-white/10 dark:text-gray-500'; // Default empty

                        if (dayLogs) {
                            let totalMinutes = 0;
                            Object.entries(dayLogs).forEach(([instanceId, intensityLevel]) => {
                                const instance = userAppliances.find(a => a.id === instanceId);
                                if (!instance) return;
                                const config = APPLIANCES[instance.type];
                                if (config && config.intensity[intensityLevel]) {
                                    totalMinutes += config.intensity[intensityLevel].minutes;
                                }
                            });

                            if (totalMinutes < INTENSITY_THRESHOLDS.LOW) colorClass = 'bg-green-500/20 text-green-400 border-green-500/30';
                            else if (totalMinutes > INTENSITY_THRESHOLDS.HIGH) colorClass = 'bg-red-500/20 text-red-400 border-red-500/30';
                            else colorClass = 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';

                            colorClass += ' font-bold border shadow-[0_0_10px_rgba(0,0,0,0.2)]';
                        }

                        const todayClass = isToday ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900 z-10 shadow-[0_0_15px_rgba(34,211,238,0.4)]' : '';

                        return (
                            <button
                                key={day}
                                onClick={() => setSelectedDate(dateStr)}
                                className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all active:scale-95 hover:scale-110 ${colorClass} ${todayClass}`}
                            >
                                {day}
                            </button>
                        );
                    })}
                </div>
                {!Object.keys(logs).some(k => k.startsWith(formatDate(1).substring(0, 7))) && (
                    <p className="text-center text-xs text-gray-400 mt-4 italic">
                        Tap today's date to begin logging.
                    </p>
                )}
            </div>

            {/* 6. Streak Indicator & Today At A Glance */}
            <div className="mb-6">
                <StreakCard logs={logs} />
                <UsageComparison logs={logs} />
            </div>

            {/* 4. Weekly Snapshot (Text Only + Dots) */}
            <div className="mb-6">
                <WeeklySnapshot logs={logs} userAppliances={userAppliances} userSettings={userSettings} />
            </div>

            <div className="mb-6 space-y-4">
                {/* Tips moved to Guide Tab */}
            </div>

            {/* 7. Monthly Reflection */}
            <MonthlyReflection logs={logs} userAppliances={userAppliances} />

            {/* Energy Guide moved to Guide Tab */}
            <div className="mb-8">
            </div>

            <OfflineStatus />
            <div className="h-20"></div> {/* Spacer for bottom safe area */}

            {/* Logging Panel (Bottom Sheet) */}
            {selectedDate && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
                    <div
                        onClick={closePanel}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    <div
                        className="bg-[#1e293b] w-full max-w-md h-[85vh] sm:h-auto sm:max-h-[90vh] sm:rounded-2xl rounded-t-3xl p-6 shadow-2xl overflow-y-auto relative z-10 border-t border-white/10"
                    >
                        <div className="flex items-center justify-between mb-6 border-b border-gray-700 pb-4">
                            <div>
                                <h3 className="text-xl font-bold text-white">
                                    {new Date(selectedDate).toLocaleDateString('default', { month: 'long', day: 'numeric' })}
                                </h3>
                                <p className="text-gray-400 text-sm mt-1">Tap appliances to log usage</p>
                            </div>
                            <button onClick={closePanel} className="p-2 bg-gray-700 rounded-full text-gray-400 hover:bg-gray-600 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4 pb-4">
                            {userAppliances.map(appliance => (
                                <ApplianceCard
                                    key={appliance.id}
                                    appliance={appliance}
                                    value={logs[selectedDate]?.[appliance.id] || null}
                                    onChange={(level) => handleLogChange(appliance.id, level)}
                                />
                            ))}
                        </div>

                        <button onClick={closePanel} className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl text-lg shadow-lg shadow-green-500/30 active:scale-95 hover:scale-[1.02] transition-all mt-4 border border-white/10">
                            {t('calendar.save')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CalendarLogger;
