import React from 'react';
import { BarChart, Bar, XAxis, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Vitamine', value: 55.2, fill: '#8b5cf6' }, // Purple
    { name: 'HDL', value: 43, fill: '#6366f1' },      // Indigo
    { name: 'LDL', value: 73, fill: '#a855f7' },      // Purple
    { name: 'Sodium', value: 51.6, fill: '#8b5cf6' }, // Purple
    { name: 'Glucose', value: 69, fill: '#d946ef' },  // Fuschia
];

const BloodLevelsChart = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 h-full flex flex-col">
            <h3 className="text-slate-500 font-medium mb-4">Blood Levels</h3>

            <div className="flex-1 min-h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barSize={20}>
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#94a3b8' }}
                            dy={10}
                        />
                        <Bar
                            dataKey="value"
                            radius={[4, 4, 4, 4]}
                            background={{ fill: '#f1f5f9', radius: [4, 4, 4, 4] }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Values below bars manually constructed to match design precise look or using label list */}
            <div className="flex justify-between px-2 mt-2">
                {data.map((item, index) => (
                    <span key={index} className="text-sm font-bold text-slate-600 w-full text-center">{item.value}</span>
                ))}
            </div>
        </div>
    );
};

export default BloodLevelsChart;
