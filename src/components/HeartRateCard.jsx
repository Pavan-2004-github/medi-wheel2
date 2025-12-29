import React from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Heart } from 'lucide-react';

const data = [
    { time: '1', value: 80 },
    { time: '2', value: 82 },
    { time: '3', value: 81 },
    { time: '4', value: 85 },
    { time: '5', value: 100 },
    { time: '6', value: 110 },
    { time: '7', value: 105 },
    { time: '8', value: 88 },
    { time: '9', value: 84 },
    { time: '10', value: 82 },
    { time: '11', value: 85 },
];

const HeartRateCard = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-slate-500 font-medium mb-1">Heart Rate</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-slate-800">84</span>
                        <span className="text-slate-500 font-medium">bpm</span>
                    </div>
                </div>
                <div className="p-2 bg-teal-50 rounded-lg">
                    <Heart className="h-6 w-6 text-teal-500 fill-current" />
                </div>
            </div>

            <div className="h-32 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#14b8a6"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorHeart)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center border-t border-slate-100 pt-4">
                <div>
                    <div className="text-lg font-bold text-slate-800">165</div>
                    <div className="text-xs text-slate-400">Average</div>
                </div>
                <div className="border-l border-slate-100">
                    <div className="text-lg font-bold text-slate-800">188</div>
                    <div className="text-xs text-slate-400">Highest</div>
                </div>
                <div className="border-l border-slate-100">
                    <div className="text-lg font-bold text-slate-800">83</div>
                    <div className="text-xs text-slate-400">Lowest</div>
                </div>
            </div>
        </div>
    );
};

export default HeartRateCard;
