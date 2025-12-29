import React from 'react';
import { Watch } from 'lucide-react';

const BodyActivityWatch = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-slate-500 font-medium mb-1">Body Activity</h3>
                    <span className="bg-pink-500 text-white text-xs px-2 py-1 rounded-md font-bold uppercase tracking-wider">
                        Activity Detected
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4 mt-4">
                <div className="flex-1">
                    <p className="text-sm text-slate-500 leading-relaxed">
                        We have detected an abnormal activity and sent a notification to the doctor.
                    </p>
                </div>

                {/* Simplified Watch UI using CSS/SVG */}
                <div className="relative w-20 h-28 bg-slate-800 rounded-3xl shrink-0 border-4 border-slate-700 shadow-xl flex items-center justify-center">
                    <div className="absolute inset-x-2 top-0 h-1 bg-slate-600 rounded-b-lg"></div>
                    <div className="absolute inset-x-2 bottom-0 h-1 bg-slate-600 rounded-t-lg"></div>

                    {/* Screen Content */}
                    <div className="w-16 h-20 bg-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute w-12 h-12 rounded-full border-2 border-pink-500 flex items-center justify-center animate-pulse">
                            <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center">
                                <span className="text-pink-500 font-bold text-xs">!</span>
                            </div>
                        </div>
                    </div>

                    {/* Strap suggestions */}
                    <div className="absolute -top-4 w-12 h-4 bg-slate-700 rounded-t-lg -z-10"></div>
                    <div className="absolute -bottom-4 w-12 h-4 bg-slate-700 rounded-b-lg -z-10"></div>
                </div>
            </div>
        </div>
    );
};

export default BodyActivityWatch;
