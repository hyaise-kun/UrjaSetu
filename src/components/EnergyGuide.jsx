import React from 'react';
import { Lightbulb, ShieldCheck, Zap, ThermometerSun } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const EnergyGuide = () => {
    const { t } = useLanguage();

    return (
        <div className="mt-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">{t('guide.title')}</h3>

            <div className="space-y-4">
                {/* Efficient Habits */}
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                    <div className="flex items-center space-x-2 mb-3">
                        <ThermometerSun className="text-amber-600" size={20} />
                        <h4 className="font-semibold text-amber-800">{t('guide.cooling.title')}</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start">
                            <span className="mr-2 text-amber-500">•</span>
                            {t('guide.cooling.1')}
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2 text-amber-500">•</span>
                            {t('guide.cooling.2')}
                        </li>
                    </ul>
                </div>

                {/* Vampire Power */}
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center space-x-2 mb-3">
                        <Zap className="text-blue-600" size={20} />
                        <h4 className="font-semibold text-blue-800">{t('guide.vampire.title')}</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start">
                            <span className="mr-2 text-blue-500">•</span>
                            {t('guide.vampire.1')}
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2 text-blue-500">•</span>
                            {t('guide.vampire.2')}
                        </li>
                    </ul>
                </div>

                {/* Safety */}
                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                    <div className="flex items-center space-x-2 mb-3">
                        <ShieldCheck className="text-green-600" size={20} />
                        <h4 className="font-semibold text-green-800">{t('guide.safety.title')}</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start">
                            <span className="mr-2 text-green-500">•</span>
                            {t('guide.safety.1')}
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2 text-green-500">•</span>
                            {t('guide.safety.2')}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default EnergyGuide;
