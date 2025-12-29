import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
    { time: '9AM', value: 250 },
    { time: '', value: 280 },
    { time: '12PM', value: 210 },
    { time: '', value: 380 },
    { time: '3PM', value: 400 }, // Highlighted in design usually
    { time: '', value: 350 },
    { time: '5PM', value: 300 },
    { time: '', value: 320 },
];

const RecentActivityChart = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 h-full flex flex-col">
            <h3 className="text-slate-500 font-medium mb-4">Recent Activity</h3>

            <div className="flex-1 min-h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barSize={12}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ecf0f1" />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#94a3b8' }}
                            orientation="right"
                        />
                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#94a3b8' }}
                            dy={10}
                        />
                        <Bar
                            dataKey="value"
                            radius={[20, 20, 20, 20]}
                            fill="#22d3ee" // Cyan
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="flex justify-center mt-2">
                <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600">3PM - 4.30PM</span>
            </div>
        </div>
    );
};

export default RecentActivityChart;
