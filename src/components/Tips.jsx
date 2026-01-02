import React, { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { APPLIANCES } from '../utils/constants';

const Tips = ({ logs = {} }) => {
    const tip = useMemo(() => {
        // Basic logic to pick a tip based on recent usage
        // This is a simplified version of "AI" logic

        // Check yesterday's log
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const dateStr = yesterday.toISOString().split('T')[0];
        const dayLog = logs[dateStr];

        if (!dayLog) return "Tracking your usage daily helps you find ways to save.";

        // Check for heavy usage
        const heavyAppliances = Object.entries(dayLog)
            .filter(([_, level]) => level === 'heavy')
            .map(([id]) => APPLIANCES[id]?.name);

        if (heavyAppliances.length > 0) {
            if (heavyAppliances.includes('AC')) return "AC usage was heavy yesterday. Try using a fan at night to save energy.";
            if (heavyAppliances.includes('Light')) return "Lights were on for long periods. Remember to switch them off when leaving a room.";
            return `High usage on ${heavyAppliances[0]} yesterday. heavy usage consumes significantly more power.`;
        }

        // Check for good habits (all short/normal)
        const allLow = Object.values(dayLog).every(level => level === 'short');
        if (allLow) return "Great job keeping usage low yesterday! Consistently low usage saves money.";

        return "Turning off appliances at the switch prevents 'vampire' power drain.";
    }, [logs]);

    return (
        <div className="border border-gray-100 border-l-4 border-l-[#2563EB] bg-white rounded-r-xl shadow-sm p-4 flex items-start space-x-3">
            {/* User said: Icon + short text. */}
            <Lightbulb className="text-gray-400 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-gray-700 leading-relaxed">
                {tip}
            </p>
        </div>
    );

};

export default Tips;
