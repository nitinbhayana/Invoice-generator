
import React from 'react';
import SettingsIcon from './icons/SettingsIcon';

interface HeaderProps {
    onPreview: () => void;
    onGoToSettings: () => void;
    pageTitle: string;
}

const Header: React.FC<HeaderProps> = ({ onPreview, onGoToSettings, pageTitle }) => {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-10 no-print">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <h1 className="text-xl font-bold text-slate-800">
                        {pageTitle}
                    </h1>
                    <div className="flex items-center gap-2">
                        {pageTitle === 'AI Invoice Generator' && (
                             <button
                                onClick={onGoToSettings}
                                className="p-2 rounded-full text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                aria-label="Settings"
                            >
                               <SettingsIcon />
                            </button>
                        )}
                        <button
                            onClick={onPreview}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Preview & Send
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
