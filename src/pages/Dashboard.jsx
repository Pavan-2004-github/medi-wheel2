import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { ArrowLeft, Calendar } from 'lucide-react';

import PatientProfile from '../components/PatientProfile';
import HeartRateCard from '../components/HeartRateCard';
import { TemperatureCard, OxygenLevelCard, BloodPressureCard } from '../components/VitalsCards';
import BloodLevelsChart from '../components/BloodLevelsChart';
import RecentActivityChart from '../components/RecentActivityChart';
import BodyActivityWatch from '../components/BodyActivityWatch';
import AllergiesList from '../components/AllergiesList';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('Daily');

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <main className="flex-1 ml-20 p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button className="flex items-center text-slate-500 hover:text-slate-800 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              <span className="font-medium">Back to Patients list</span>
            </button>
          </div>

          <h1 className="text-2xl font-bold text-slate-800">Preventative Care <span className="text-blue-500">Dashboard</span></h1>

          <div className="flex items-center bg-white rounded-lg p-1 shadow-sm border border-slate-100">
            <Calendar className="h-4 w-4 text-slate-400 ml-2 mr-2" />
            {['Daily', 'Weekly', 'Monthly'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${timeRange === range
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-500 hover:text-slate-700'
                  }`}
              >
                {range}
              </button>
            ))}
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column (Profile & Conditions) - 3 cols */}
          <div className="col-span-12 lg:col-span-3 space-y-6 flex flex-col">
            <div className="h-[400px]">
              <PatientProfile />
            </div>
            <div className="flex-1">
              <AllergiesList />
            </div>
          </div>

          {/* Middle Column (Vitals & Temp) - 6 cols */}
          <div className="col-span-12 lg:col-span-6 space-y-6 grid grid-rows-[300px_200px_250px] gap-6 block">
            <div className="h-full">
              <HeartRateCard />
            </div>
            <div className="grid grid-cols-2 gap-6 h-full">
              <TemperatureCard />
              <OxygenLevelCard />
            </div>
            <div className="h-full">
              <RecentActivityChart />
            </div>
          </div>

          {/* Right Column (BP, Blood, Watch) - 3 cols */}
          <div className="col-span-12 lg:col-span-3 space-y-6 flex flex-col bg-transparent">
            <div className="h-[200px]">
              <BloodPressureCard />
            </div>
            <div className="h-[300px]">
              <BloodLevelsChart />
            </div>
            <div className="flex-1">
              <BodyActivityWatch />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
