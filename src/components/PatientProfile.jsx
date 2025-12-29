import React from 'react';
import { Bed } from 'lucide-react';

const PatientProfile = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center h-full">
            <div className="relative mb-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-100">
                    <img
                        src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                        alt="Patient"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <h2 className="text-xl font-bold text-slate-800">Rebecca Rowe</h2>
            <div className="flex items-center text-slate-500 text-sm mt-1 mb-6">
                <Bed className="h-4 w-4 mr-1" />
                <span>3rd F, Room 7, Bed 4</span>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full border-t border-slate-100 pt-6">
                <div className="text-center p-2">
                    <div className="text-lg font-bold text-slate-800">67</div>
                    <div className="text-xs text-slate-500 uppercase tracking-tighter">Years old</div>
                </div>
                <div className="text-center p-2 border-l border-slate-100">
                    <div className="text-lg font-bold text-slate-800">Female</div>
                    <div className="text-xs text-slate-500 uppercase tracking-tighter">Gender</div>
                </div>
                <div className="text-center p-2 border-t border-slate-100">
                    <div className="text-lg font-bold text-slate-800">176 cm</div>
                    <div className="text-xs text-slate-500 uppercase tracking-tighter">Height</div>
                </div>
                <div className="text-center p-2 border-l border-t border-slate-100">
                    <div className="text-lg font-bold text-slate-800">63.4 kg</div>
                    <div className="text-xs text-slate-500 uppercase tracking-tighter">Weight</div>
                </div>
            </div>
        </div>
    );
};

export default PatientProfile;
