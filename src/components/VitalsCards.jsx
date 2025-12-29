import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Droplet } from 'lucide-react';

const tempData = [
    { value: 36.5 }, { value: 36.6 }, { value: 36.8 }, { value: 36.7 }, { value: 36.9 }
];

const oxygenData = [
    { value: 95 }, { value: 94 }, { value: 92 }, { value: 96 }, { value: 93 }
];

const bpData = [
    { value: 120 }, { value: 125 }, { value: 118 }, { value: 130 }, { value: 128 }, { value: 135 }, { value: 120 }
];

export const TemperatureCard = () => (
    <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col justify-between h-full">
        <div>
            <h3 className="text-slate-500 font-medium mb-1">Temperature</h3>
            <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-800">36.8</span>
                <span className="text-slate-500">°C</span>
            </div>
        </div>
        <div className="h-12 mt-2">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tempData}>
                    <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fill="none" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    </div>
);

export const OxygenLevelCard = () => (
    <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col justify-between h-full">
        <div>
            <h3 className="text-slate-500 font-medium mb-1">Oxygen Level</h3>
            <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-800">93</span>
                <span className="text-slate-500">%</span>
            </div>
        </div>
        <div className="h-12 mt-2">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={oxygenData}>
                    <Area type="monotone" dataKey="value" stroke="#d946ef" strokeWidth={2} fill="none" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    </div>
);

export const BloodPressureCard = () => (
    <div className="bg-white rounded-xl shadow-sm p-6 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="text-slate-500 font-medium mb-1">Blood Pressure</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-800">130/80</span>
                    <span className="text-slate-500 text-sm">mmHG</span>
                </div>
            </div>
            <div className="p-2 bg-red-50 rounded-lg">
                <Droplet className="h-5 w-5 text-red-400 fill-current" />
            </div>
        </div>

        <div className="h-16">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={bpData}>
                    <defs>
                        {/* Orange gradient */}
                        <linearGradient id="colorBp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#fdba74"
                        strokeWidth={2}
                        fill="url(#colorBp)"
                        dot={true}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    </div>
);
