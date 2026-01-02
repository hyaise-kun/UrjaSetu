import React from 'react';
import { Lightbulb, BookOpen } from 'lucide-react';
import Tips from './Tips';
import EnergyGuide from './EnergyGuide';
import { useLanguage } from '../contexts/LanguageContext';

const GuideView = ({ logs }) => {
    const { t } = useLanguage();

    return (
        <div className="p-4 pb-24 max-w-md mx-auto animate-in fade-in duration-300">
            <div className="flex items-center mb-6 pt-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">{t('nav.guide')}</h2>
            </div>

            <div className="space-y-6">
                {/* Tips Section */}
                <section>
                    <div className="flex items-center space-x-2 mb-3">
                        <Lightbulb className="text-yellow-500" size={20} />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Smart Tips</h3>
                    </div>
                    <Tips logs={logs} />
                </section>

                {/* Energy Guide Section */}
                <section>
                    <div className="flex items-center space-x-2 mb-3">
                        <BookOpen className="text-blue-500" size={20} />
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Energy Awareness</h3>
                    </div>
                    <EnergyGuide />
                </section>
            </div>
        </div>
    );
};

export default GuideView;
