import React from 'react';
import { Activity, Bell, FileText, Settings, ArrowLeft } from 'lucide-react';

const Sidebar = () => {
    return (
        <div className="w-20 bg-blue-600 min-h-screen flex flex-col items-center py-6 fixed left-0 top-0 z-50">
            <div className="mb-10 text-white">
                <Activity className="h-8 w-8" />
            </div>

            <nav className="flex-1 flex flex-col gap-8 w-full items-center">
                <button className="p-3 bg-blue-500/50 rounded-xl text-white relative">
                    <div className="absolute top-3 right-3 w-2 h-2 bg-red-400 rounded-full border-2 border-blue-500"></div>
                    <Bell className="h-6 w-6" />
                </button>

                <button className="p-3 text-blue-200 hover:text-white hover:bg-blue-500/30 rounded-xl transition-colors">
                    <FileText className="h-6 w-6" />
                </button>

                <button className="p-3 text-blue-200 hover:text-white hover:bg-blue-500/30 rounded-xl transition-colors">
                    <Settings className="h-6 w-6" />
                </button>
            </nav>
        </div>
    );
};

export default Sidebar;
