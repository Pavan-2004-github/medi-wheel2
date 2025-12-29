import React from 'react';

const AllergiesList = () => {
    return (
        <div className="h-full flex flex-col">
            <div className="bg-white p-6 rounded-xl shadow-sm mb-6 flex-1">
                <h3 className="text-slate-500 font-medium mb-4">Allergies</h3>
                <div className="space-y-3">
                    <div className="border-b border-slate-100 pb-2">
                        <div className="text-slate-800">Nuts</div>
                    </div>
                    <div className="border-b border-slate-100 pb-2">
                        <div className="text-slate-800">Penicilin</div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm flex-1 flex flex-col">
                <h3 className="text-slate-500 font-medium mb-4">Conditions</h3>
                <div className="flex-1">
                    <div className="text-slate-800">Glaucoma</div>
                </div>

                <div className="flex gap-2 mt-auto">
                    <button className="px-4 py-1.5 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                        Add
                    </button>
                    <button className="px-4 py-1.5 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center">
                        Edit <span className="ml-1 text-xs">✎</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AllergiesList;
