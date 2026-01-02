import React, { useState } from 'react';
import { Plus, Trash2, Pencil, Check, User, Calendar, Shield } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { APPLIANCES } from '../utils/constants';
import WeeklyReport from './WeeklyReport';
import { useLanguage } from '../contexts/LanguageContext';

const Profile = ({ userAppliances, setUserAppliances, userSettings, setUserSettings, logs }) => {
    const { t } = useLanguage();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editPurchaseDate, setEditPurchaseDate] = useState('');
    const [editWarranty, setEditWarranty] = useState('');

    const handleAddInstance = (type) => {
        const isCustom = type === 'custom';
        const newAppliance = {
            id: `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
            type: type,
            // Use translation for default name
            name: t(`appliance.${type}`),
            purchaseDate: '',
            warranty: ''
        };
        setUserAppliances([...userAppliances, newAppliance]);
        setIsAdding(false);

        setEditingId(newAppliance.id);
        setEditName(newAppliance.name);
        setEditPurchaseDate('');
        setEditWarranty('');
    };

    const deleteAppliance = (id) => {
        if (confirm('Are you sure you want to remove this appliance?')) {
            setUserAppliances(userAppliances.filter(a => a.id !== id));
        }
    };

    const startEdit = (appliance) => {
        setEditingId(appliance.id);
        setEditName(appliance.name);
        setEditPurchaseDate(appliance.purchaseDate || '');
        setEditWarranty(appliance.warranty || '');
    };

    const saveEdit = () => {
        setUserAppliances(userAppliances.map(a =>
            a.id === editingId ? {
                ...a,
                name: editName,
                purchaseDate: editPurchaseDate,
                warranty: editWarranty
            } : a
        ));
        setEditingId(null);
    };

    return (
        <div className="p-4 pb-24 max-w-md mx-auto">
            <div className="flex items-center mb-6 pt-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">{t('profile.title')}</h2>
            </div>

            {/* Settings Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-blue-100 dark:border-gray-700 p-6 mb-8 shadow-sm relative overflow-hidden transition-colors">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-blue-500"></div>
                <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-500 dark:text-gray-400 transition-colors">
                        <User size={24} />
                    </div>
                    <div>
                        <h3 className="text-base font-medium text-gray-900 dark:text-white">{t('profile.user.title')}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t('profile.appliances.count', { count: userAppliances.length })}</p>
                    </div>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-700 pt-4 transition-colors">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('profile.settings.rate')}
                    </label>
                    <div className="flex items-center bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2 border border-gray-200 dark:border-gray-600 focus-within:border-blue-500 dark:focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-500 transition-colors">
                        <span className="text-gray-500 dark:text-gray-400 mr-2">₹</span>
                        <input
                            type="number"
                            value={userSettings?.costPerUnit || ''}
                            onChange={(e) => setUserSettings({ ...userSettings, costPerUnit: parseFloat(e.target.value) || 0 })}
                            className="bg-transparent w-full text-gray-900 dark:text-white font-medium focus:outline-none"
                            placeholder="7.00"
                        />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{t('profile.settings.hint')}</p>
                </div>
            </div>

            {/* Weekly Report */}
            <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">{t('profile.sections.report')}</h3>
                <WeeklyReport
                    logs={logs}
                    userAppliances={userAppliances}
                    userSettings={userSettings}
                />
                {!Object.keys(logs || {}).length && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 italic p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 text-center transition-colors">
                        {t('profile.empty_report')}
                    </p>
                )}
            </div>

            <div className="flex items-center justify-between mb-4 mt-8">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">{t('profile.sections.appliances')}</h3>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="flex items-center text-sm font-medium text-[#2563EB] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-3 py-1.5 rounded-lg transition-colors"
                >
                    <Plus size={16} className="mr-1" /> {t('profile.add_new')}
                </button>
            </div>

            {isAdding && (
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl mb-6 border border-gray-200 dark:border-gray-700 shadow-sm animate-in fade-in slide-in-from-top-2 transition-colors">
                    <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Select Appliance</h4>
                    <div className="grid grid-cols-2 gap-3">
                        {Object.values(APPLIANCES).map(app => (
                            <button
                                key={app.id}
                                onClick={() => handleAddInstance(app.id)}
                                className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                            >
                                {/* Use computed Icon */}
                                {React.createElement(LucideIcons[app.icon], { size: 24, className: "text-gray-600 dark:text-gray-300 mb-2" })}
                                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{t(`appliance.${app.id}`)}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="space-y-3">
                {userAppliances.map(appliance => {
                    if (typeof appliance === 'string') return null;

                    const config = APPLIANCES[appliance.type];
                    if (!config) return null;
                    const Icon = LucideIcons[config.icon];
                    const isEditing = editingId === appliance.id;

                    return (
                        <div key={appliance.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
                            <div className="flex items-center flex-1">
                                <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400 mr-3 border border-gray-100 dark:border-gray-600 shrink-0 self-start transition-colors">
                                    <Icon size={20} />
                                </div>

                                {isEditing ? (
                                    <div className="flex flex-col space-y-3 flex-1 mr-2 animate-in fade-in slide-in-from-left-1">
                                        <div className="space-y-1">
                                            <label className="text-[10px] uppercase text-gray-400 dark:text-gray-500 font-bold tracking-wider">Name</label>
                                            <input
                                                type="text"
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                className="w-full text-base font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none bg-transparent pb-1"
                                                placeholder="Appliance Name"
                                                autoFocus
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase text-gray-400 dark:text-gray-500 font-bold tracking-wider">Bought On</label>
                                                <input
                                                    type="date"
                                                    value={editPurchaseDate}
                                                    onChange={(e) => setEditPurchaseDate(e.target.value)}
                                                    className="w-full text-sm text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none bg-transparent pb-1"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase text-gray-400 dark:text-gray-500 font-bold tracking-wider">Warranty</label>
                                                <input
                                                    type="text"
                                                    value={editWarranty}
                                                    onChange={(e) => setEditWarranty(e.target.value)}
                                                    className="w-full text-sm text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none bg-transparent pb-1"
                                                    placeholder="e.g. 2 Years"
                                                    onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col">
                                        <span className="block font-medium text-gray-900 dark:text-white">{appliance.name}</span>
                                        <div className="flex items-center space-x-3 mt-1">
                                            {appliance.purchaseDate && (
                                                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                                    <Calendar size={12} className="mr-1 text-gray-400 dark:text-gray-500" />
                                                    <span>{new Date(appliance.purchaseDate).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                            {appliance.warranty && (
                                                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                                    <Shield size={12} className="mr-1 text-gray-400 dark:text-gray-500" />
                                                    <span>{appliance.warranty}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center space-x-1">
                                {isEditing ? (
                                    <button onClick={saveEdit} className="p-2 text-green-600 bg-green-50 dark:bg-green-900/30 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50">
                                        <Check size={18} />
                                    </button>
                                ) : (
                                    <>
                                        <button onClick={() => startEdit(appliance)} className="p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                                            <Pencil size={18} />
                                        </button>
                                        <button onClick={() => deleteAppliance(appliance.id)} className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                                            <Trash2 size={18} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Profile;
