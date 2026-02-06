import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Info, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const HairCalculator = () => {
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [calculation, setCalculation] = useState(null);

    const norwoodLevels = [
        { level: 1, grafts: '0', description: 'No significant hair loss or recession of the hairline.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
        { level: 2, grafts: '500 - 1,000', description: 'Slight recession at the temples, creating a mature hairline.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
        { level: 3, grafts: '1,000 - 1,500', description: 'Deepening recession at the temples; the first stage of clinical balding.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
        { level: 4, grafts: '1,500 - 2,500', description: 'Recession is more severe; vertex (top of head) begins to thin.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
        { level: 5, grafts: '2,500 - 3,500', description: 'Larger area of baldness at the vertex and temples; thin bridge remains.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
        { level: 6, grafts: '3,500 - 4,500', description: 'The bridge of hair between the vertex and front is lost.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
        { level: 7, grafts: '4,500+', description: 'Most severe form; only a horseshoe pattern of hair remains.', image: 'https://images.unsplash.com/photo-1599351431247-f10f21d182ff?auto=format&fit=crop&q=80&w=200' },
    ];

    const handleCalculate = () => {
        if (!selectedLevel) return;
        const levelData = norwoodLevels.find(l => l.level === selectedLevel);
        setCalculation(levelData);
    };

    return (
        <div className="pt-32 pb-20 min-h-screen bg-medical-gray">
            <div className="max-container px-4">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-blue-50 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-4">Science-Based Estimator</span>
                    <h1 className="text-4xl md:text-6xl font-black text-medical-text mb-6">Hair Transplant <span className="text-primary">Calculator</span></h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Determine your degree of hair loss using the Norwood Scale and get an instant estimate of the grafts required for your procedure.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Step 1: Selection */}
                    <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-blue-50">
                        <h2 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">1</div>
                            Select Your Baldness Level
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                            {norwoodLevels.map((l) => (
                                <button
                                    key={l.level}
                                    onClick={() => setSelectedLevel(l.level)}
                                    className={`relative group aspect-square rounded-2xl border-2 transition-all duration-300 overflow-hidden ${selectedLevel === l.level ? 'border-primary ring-4 ring-primary/10' : 'border-gray-100 hover:border-primary/50'
                                        }`}
                                >
                                    <img src={l.image} alt={`Level ${l.level}`} className={`w-full h-full object-cover transition-transform duration-500 ${selectedLevel === l.level ? 'scale-110' : 'group-hover:scale-105'}`} />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-white font-bold">Level {l.level}</span>
                                    </div>
                                    {selectedLevel === l.level && (
                                        <div className="absolute top-2 right-2 bg-primary text-white p-1 rounded-full">
                                            <Check size={12} />
                                        </div>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 py-2 bg-white/90 backdrop-blur-sm text-center">
                                        <span className="text-[10px] font-bold text-gray-900 uppercase">Stage {l.level}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                        <Button
                            onClick={handleCalculate}
                            disabled={!selectedLevel}
                            variant="primary"
                            className="w-full py-5 text-lg uppercase tracking-widest font-bold flex items-center justify-center gap-3"
                        >
                            <Calculator size={24} /> Get Estimation
                        </Button>
                    </div>

                    {/* Step 2: Result */}
                    <div className="relative">
                        {calculation ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-medical-text text-white p-8 md:p-12 rounded-[3rem] shadow-2xl overflow-hidden"
                            >
                                <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>

                                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                                    Your Estimation Result
                                </h2>

                                <div className="space-y-8 mb-12">
                                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                        <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-1">Norwood Classification</span>
                                        <span className="text-4xl font-black text-white">Stage {calculation.level}</span>
                                    </div>

                                    <div className="bg-primary/20 p-8 rounded-3xl border border-primary/30 text-center relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                                        <span className="text-xs font-bold text-white/60 uppercase tracking-widest block mb-2">Estimated Grafts Required</span>
                                        <span className="text-6xl font-black text-white">{calculation.grafts}</span>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-grow bg-white/5 p-4 rounded-2xl border border-white/10">
                                            <Info size={18} className="text-secondary mb-2" />
                                            <p className="text-sm text-white/70 leading-relaxed italic">{calculation.description}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <Link to="/book-appointment">
                                        <Button variant="secondary" className="w-full py-4 uppercase tracking-widest font-bold flex items-center justify-center gap-2">
                                            Book Consultation <ArrowRight size={20} />
                                        </Button>
                                    </Link>
                                    <p className="text-[10px] text-white/40 text-center italic mt-4">
                                        *This is a preliminary estimate. Actual requirements may vary based on donor area density and scalp characteristics during clinical examination.
                                    </p>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="bg-gray-100/50 border-2 border-dashed border-gray-200 h-full min-h-[500px] rounded-[3rem] flex flex-col items-center justify-center p-12 text-center opacity-60">
                                <Calculator size={64} className="text-gray-300 mb-6" />
                                <h3 className="text-2xl font-bold text-gray-400 mb-2">Estimation Pending</h3>
                                <p className="text-gray-400">Please select your baldness stage and click calculate to see the results.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HairCalculator;
