import React, { useState } from 'react';
import { APPLIANCES } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

const Onboarding = ({ onComplete }) => {
    const [selectedTypes, setSelectedTypes] = useState([]);

    const toggleAppliance = (type) => {
        if (selectedTypes.includes(type)) {
            setSelectedTypes(prev => prev.filter(t => t !== type));
        } else {
            setSelectedTypes(prev => [...prev, type]);
        }
    };

    const handleContinue = () => {
        // Generate initial instances
        const newAppliances = selectedTypes.map(type => ({
            id: `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            type: type,
            name: APPLIANCES[type].name // Default name
        }));
        onComplete(newAppliances);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-900 transition-colors">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome to UrjaSetu</h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">Select the appliances you own.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {Object.values(APPLIANCES).map((appliance) => {
                        const Icon = LucideIcons[appliance.icon];
                        const isSelected = selectedTypes.includes(appliance.id);

                        return (
                            <button
                                key={appliance.id}
                                onClick={() => toggleAppliance(appliance.id)}
                                className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all duration-200 ${isSelected
                                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-900/40 dark:text-blue-300'
                                    : 'border-gray-200 hover:border-blue-300 text-gray-500 dark:border-gray-700 dark:hover:border-blue-500 dark:text-gray-400'
                                    }`}
                            >
                                <Icon size={48} className="mb-3" strokeWidth={1.5} />
                                <span className="font-medium text-lg">{appliance.name}</span>
                            </button>
                        );
                    })}
                </div>

                <button
                    onClick={handleContinue}
                    disabled={selectedTypes.length === 0}
                    className={`w-full py-4 text-xl font-semibold rounded-lg shadow-sm transition-colors ${selectedTypes.length === 0
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-800 dark:text-gray-600'
                        : 'bg-green-600 text-white hover:bg-green-700 shadow-lg dark:bg-green-600 dark:hover:bg-green-700'
                        }`}
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

export default Onboarding;
