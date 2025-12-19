import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Scan,
    Tag,
    MapPin,
    Maximize2,
    CheckCircle,
    Zap,
    Info
} from 'lucide-react'
import { cn } from '../../utils/cn'

export default function Scanner({ onComplete }) {
    const [scanning, setScanning] = useState(true)
    const [scannedData, setScannedData] = useState(null)

    useEffect(() => {
        if (scanning) {
            const timer = setTimeout(() => {
                setScannedData({
                    id: 'VED-MN-2025-0881',
                    description: 'High Voltage Transformer T1',
                    location: 'Switchyard - Section B',
                    status: 'Verified'
                })
                setScanning(false)
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [scanning])

    return (
        <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden relative">
            <AnimatePresence mode="wait">
                {scanning ? (
                    <motion.div
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 flex flex-col items-center justify-center p-8 relative"
                    >
                        {/* Viewfinder */}
                        <div className="relative w-64 h-64 border-2 border-white/20 rounded-[3rem] overflow-hidden flex items-center justify-center">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-4 border border-vedanta-blue/50 rounded-[2rem]"
                            />
                            <motion.div
                                animate={{ y: [-100, 100, -100] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                className="absolute w-full h-1 bg-vedanta-blue shadow-[0_0_15px_#002D62] shadow-blue-500"
                            />
                            <Scan className="w-12 h-12 text-white/20" />
                        </div>

                        <div className="mt-8 text-center px-4">
                            <h3 className="text-xl font-black text-white tracking-tight">Point at RFID/Barcode</h3>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-2 flex items-center justify-center gap-2">
                                <Zap className="w-3 h-3 text-vedanta-green fill-vedanta-green" /> Auto-detecting Source...
                            </p>
                        </div>

                        <div className="mt-auto mb-8 w-full px-6 flex items-center gap-3">
                            <button className="flex-1 py-4 bg-white/10 rounded-2xl text-white font-black text-[10px] uppercase tracking-widest border border-white/10 whitespace-nowrap">
                                Type ID Instead
                            </button>
                            <button className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shrink-0">
                                <Maximize2 className="w-6 h-6" />
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="scanned"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex-1 bg-white p-6"
                    >
                        <div className="bg-green-50 rounded-[2.5rem] p-8 text-center border border-green-100 mb-6">
                            <div className="w-20 h-20 bg-vedanta-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-vedanta-green/30">
                                <CheckCircle className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Asset Identified</h3>
                            <p className="text-vedanta-green font-bold text-xs uppercase tracking-widest mt-1">Successfully Decoded</p>
                        </div>

                        <div className="space-y-4">
                            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 shrink-0 border border-slate-100">
                                    <Tag className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asset Code</p>
                                    <p className="text-sm font-black text-slate-900 font-mono tracking-tight">{scannedData.id}</p>
                                </div>
                            </div>

                            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 shrink-0 border border-slate-100">
                                    <Info className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</p>
                                    <p className="text-sm font-bold text-slate-800 leading-tight">{scannedData.description}</p>
                                </div>
                            </div>

                            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 shrink-0 border border-slate-100">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current FAR Location</p>
                                    <p className="text-sm font-bold text-slate-800 tracking-tight">{scannedData.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col gap-3">
                            <button
                                onClick={() => onComplete(scannedData)}
                                className="w-full py-4 bg-slate-900 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-900/10"
                            >
                                Verify Physical Presence
                            </button>
                            <button
                                onClick={() => setScanning(true)}
                                className="w-full py-4 bg-slate-100 text-slate-500 rounded-3xl font-bold text-xs uppercase tracking-widest"
                            >
                                Scan Again
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
