import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const OfflineStatus = () => {
    const { t } = useLanguage();

    return (
        <div className="flex items-center justify-center space-x-2 text-xs text-gray-400 py-4 opacity-75">
            <ShieldCheck size={14} />
            <span>{t('offline.trust')} • {t('offline.works')}</span>
        </div>
    );
};

export default OfflineStatus;
