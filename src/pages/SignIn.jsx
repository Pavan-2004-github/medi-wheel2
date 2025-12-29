import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Settings, Plus, Activity, Thermometer, Database } from 'lucide-react';

const SignIn = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/login-bg.png')",
                }}
            >
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
            </div>

            {/* HUD Overlay Effects */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {/* Grid Lines */}
                <div className="absolute top-0 left-0 w-full h-full opacity-20"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(0, 255, 242, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 242, 0.1) 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}>
                </div>

                {/* Corners */}
                <div className="absolute top-8 left-8 w-32 h-32 border-l-2 border-t-2 border-cyan-400 rounded-tl-3xl opacity-60"></div>
                <div className="absolute top-8 right-8 w-32 h-32 border-r-2 border-t-2 border-cyan-400 rounded-tr-3xl opacity-60"></div>
                <div className="absolute bottom-8 left-8 w-32 h-32 border-l-2 border-b-2 border-cyan-400 rounded-bl-3xl opacity-60"></div>
                <div className="absolute bottom-8 right-8 w-32 h-32 border-r-2 border-b-2 border-cyan-400 rounded-br-3xl opacity-60"></div>

                {/* Decorative Widgets */}
                <div className="absolute top-1/4 left-10 p-4 border border-cyan-500/30 rounded-lg bg-slate-900/50 backdrop-blur-md hidden lg:block">
                    <Activity className="text-cyan-400 h-8 w-8 mb-2 animate-pulse" />
                    <div className="h-1 w-24 bg-cyan-900/50 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-400 w-2/3 animate-[pulse_2s_infinite]"></div>
                    </div>
                    <div className="text-cyan-200 text-xs mt-1 font-mono">SYSTEM NORMAL</div>
                </div>

                <div className="absolute bottom-1/4 right-10 p-4 border border-cyan-500/30 rounded-lg bg-slate-900/50 backdrop-blur-md text-cyan-400 hidden lg:block">
                    <div className="flex gap-2 font-mono text-xs mb-2">
                        <Thermometer className="h-4 w-4" />
                        <span>TEMP: 24°C</span>
                    </div>
                    <div className="flex gap-2 font-mono text-xs">
                        <Database className="h-4 w-4" />
                        <span>DATA: SECURE</span>
                    </div>
                </div>
            </div>

            {/* Main Center HUD */}
            <div className="relative z-20 w-full max-w-lg mx-4">
                {/* Rotating Circles Background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-cyan-500/20 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none hidden md:block"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border border-dashed border-cyan-400/30 rounded-full animate-[spin_20s_linear_infinite_reverse] pointer-events-none hidden md:block"></div>

                <div className="bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(8,145,178,0.2)] relative overflow-hidden">
                    {/* Decorative Plus */}
                    <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-800 border border-cyan-500 rounded-full flex items-center justify-center z-30">
                        <Plus className="text-cyan-400 h-5 w-5" />
                    </div>

                    <div className="text-center mb-10">
                        <div className="inline-block p-3 rounded-full border-2 border-cyan-400/50 mb-4 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                            <User className="h-8 w-8 text-cyan-400" />
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-widest font-mono">AUTHENTICATION</h1>
                        <p className="text-cyan-200/60 text-sm mt-2">SECURE ACCESS REQUIRED</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        <div className="group">
                            <div className="relative">
                                <input
                                    type="text"
                                    required
                                    className="block w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:bg-slate-800/80 transition-all font-mono tracking-wide"
                                    placeholder="USERNAME"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                                <div className="absolute right-3 top-3 text-slate-500 group-focus-within:text-cyan-400 transition-colors">
                                    <User className="h-5 w-5" />
                                </div>
                            </div>
                        </div>

                        <div className="group">
                            <div className="relative">
                                <input
                                    type="email"
                                    required
                                    className="block w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:bg-slate-800/80 transition-all font-mono tracking-wide"
                                    placeholder="EMAIL IDENTIFICATION"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                                <div className="absolute right-3 top-3 text-slate-500 group-focus-within:text-cyan-400 transition-colors">
                                    <Mail className="h-5 w-5" />
                                </div>
                            </div>
                        </div>

                        <div className="group">
                            <div className="relative">
                                <input
                                    type="password"
                                    required
                                    className="block w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:bg-slate-800/80 transition-all font-mono tracking-wide"
                                    placeholder="PASSCODE"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                                <div className="absolute right-3 top-3 text-slate-500 group-focus-within:text-cyan-400 transition-colors">
                                    <Lock className="h-5 w-5" />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3.5 px-4 bg-[#FFB366] hover:bg-[#FF9933] text-slate-900 font-bold rounded-lg shadow-[0_0_20px_rgba(255,179,102,0.4)] transition-all transform hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,179,102,0.6)] uppercase tracking-widest flex items-center justify-center gap-2"
                        >
                            <Settings className="h-4 w-4 animate-spin-slow" />
                            Login Securely
                        </button>
                    </form>

                    {/* Decorative bottom lines */}
                    <div className="mt-8 flex justify-center gap-2 opacity-50">
                        <div className="w-16 h-1 bg-cyan-500/50 rounded-full"></div>
                        <div className="w-8 h-1 bg-cyan-500/30 rounded-full"></div>
                        <div className="w-4 h-1 bg-cyan-500/20 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
