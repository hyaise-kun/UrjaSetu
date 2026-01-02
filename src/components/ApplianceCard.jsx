import React, { useState } from 'react';
import { Fan, Lightbulb, Snowflake, Refrigerator, Tv, ThermometerSun, Droplets, Waves, Check } from 'lucide-react';
import { APPLIANCES } from '../utils/constants';
import * as LucideIcons from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ApplianceCard = ({ appliance, value, onChange }) => {
    const { t } = useLanguage();
    const config = APPLIANCES[appliance.type];

    // Fallback if type not found (migration safety)
    if (!config) return null;

    const Icon = LucideIcons[config.icon];
    const [isPressed, setIsPressed] = useState(false);

    const handlePress = (level) => {
        setIsPressed(true);
        onChange(level);
        setTimeout(() => setIsPressed(false), 200);
    };


    return (
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-sm transition-colors hover:border-cyan-500/30">
            <div className="flex items-center space-x-3 mb-4">
                <div className={`p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors`}>
                    <Icon size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 dark:text-white leading-tight">{appliance.name}</h3>
                    {value && (
                        <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center mt-1">
                            <Check size={12} className="mr-0.5" /> Logged: {t('intensity.' + value)}
                        </span>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
                {Object.entries(config.intensity).map(([key, details]) => {
                    const isSelected = value === key;

                    let colorClass = "bg-gray-50 text-gray-500 hover:bg-gray-100 border border-transparent dark:bg-gray-700/50 dark:text-gray-400 dark:hover:bg-gray-700";
                    if (isSelected) {
                        if (key === 'SHORT') colorClass = "bg-green-100 text-green-700 border-green-200 ring-2 ring-green-500 ring-offset-1 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800 dark:ring-offset-gray-800";
                        if (key === 'NORMAL') colorClass = "bg-yellow-100 text-yellow-700 border-yellow-200 ring-2 ring-yellow-500 ring-offset-1 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800 dark:ring-offset-gray-800";
                        if (key === 'HEAVY') colorClass = "bg-red-100 text-red-700 border-red-200 ring-2 ring-red-500 ring-offset-1 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800 dark:ring-offset-gray-800";
                    }

                    return (
                        <button
                            key={key}
                            onClick={() => handlePress(key)}
                            // Combine base class with dynamic color class
                            className={`h-11 rounded-full text-sm font-bold transition-all transform active:scale-95 flex items-center justify-center ${colorClass}`}
                        >
                            {t('intensity.' + key)}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default ApplianceCard;
