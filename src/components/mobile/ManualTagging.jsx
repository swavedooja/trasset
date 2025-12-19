import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Hash,
    Search,
    Printer,
    CheckCircle2,
    Tag,
    AlertCircle,
    Package,
    MapPin,
    Calendar,
    Layers,
    Clock
} from 'lucide-react'
import { cn } from '../../utils/cn'

const FAR_MOCK_DATA = {
    'VED/JHS/MECH/505': {
        description: 'Conveyor Motor - Line A',
        category: 'Machinery',
        location: 'Jharsuguda Smelter',
        date: '10-Jan-2022',
        serial: 'MOT-505-ABC'
    },
    'VED/LAN/REFI/112': {
        description: 'Industrial Pump P-03',
        category: 'Plant Equipment',
        location: 'Lanigarh Refinery',
        date: '22-Mar-2023',
        serial: 'PMP-112-VED'
    }
}

export default function ManualTagging({ onComplete }) {
    const [assetId, setAssetId] = useState('')
    const [loading, setLoading] = useState(false)
    const [foundAsset, setFoundAsset] = useState(null)
    const [step, setStep] = useState('input') // input, lookup, print, finish

    const handleLookup = () => {
        const query = assetId.trim()
        console.log('Searching FAR for:', query)
        setLoading(true)
        setTimeout(() => {
            const asset = FAR_MOCK_DATA[query]
            if (asset) {
                console.log('Asset found:', asset)
                setFoundAsset(asset)
                setStep('lookup')
            } else {
                console.warn('Asset not found:', query)
                alert(`Asset ID "${query}" not found in FAR system. Please check and try again.`)
            }
            setLoading(false)
        }, 1500)
    }

    const handlePrint = () => {
        setStep('print')
        setTimeout(() => {
            setStep('finish')
        }, 3000)
    }

    if (step === 'input') {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 p-6 flex flex-col pt-10 overflow-y-auto custom-scrollbar"
            >
                <div className="bg-vedanta-blue/5 p-6 rounded-[2.5rem] mb-10 border border-vedanta-blue/10">
                    <Hash className="w-12 h-12 text-vedanta-blue mb-4" />
                    <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Manual Tagging</h3>
                    <p className="text-sm text-slate-500 font-medium">Enter Asset Serial or ID to map with the FAR system.</p>
                </div>

                <div className="space-y-6 flex-1">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Asset ID Serial</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="e.g. VED/JHS/MECH/505"
                                value={assetId}
                                onChange={(e) => setAssetId(e.target.value.toUpperCase())}
                                className="w-full p-5 bg-white border-2 border-slate-100 rounded-3xl outline-none focus:border-vedanta-blue text-sm font-bold tracking-tight transition-all"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[10px] font-black text-slate-300">
                                <Tag className="w-4 h-4" />
                                FAR LINK
                            </div>
                        </div>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold italic px-2">
                        Note: Serial will be validated against the Central Fixed Asset Register.
                    </p>
                </div>

                <button
                    onClick={handleLookup}
                    disabled={!assetId || loading}
                    className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50"
                >
                    {loading ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                            <Clock className="w-5 h-5" />
                        </motion.div>
                    ) : (
                        <>Search FAR <Search className="w-4 h-4" /></>
                    )}
                </button>
            </motion.div>
        )
    }

    if (step === 'lookup') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 p-6 flex flex-col overflow-y-auto custom-scrollbar"
            >
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-vedanta-green/10 flex items-center justify-center text-vedanta-green">
                        <Package className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Asset Found</h3>
                        <p className="text-xl font-black text-slate-900 tracking-tight leading-none mt-1">{foundAsset.description}</p>
                    </div>
                </div>

                <div className="flex-1 space-y-4">
                    {[
                        { label: 'Category', value: foundAsset.category, icon: Layers },
                        { label: 'Location', value: foundAsset.location, icon: MapPin },
                        { label: 'Capitalized', value: foundAsset.date, icon: Calendar },
                        { label: 'Asset Serial', value: foundAsset.serial, icon: Hash },
                    ].map(item => (
                        <div key={item.label} className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <item.icon className="w-4 h-4 text-slate-400" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                            </div>
                            <span className="text-sm font-bold text-slate-800">{item.value}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-8 space-y-4">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                        <p className="text-[10px] font-bold text-amber-700 leading-relaxed uppercase tracking-tight">
                            Proceeding will mark this asset as "Tagged" in the central system. Please ensure the label is applied firmly.
                        </p>
                    </div>
                    <button
                        onClick={handlePrint}
                        className="w-full py-5 bg-vedanta-blue text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-vedanta-blue/20 flex items-center justify-center gap-3"
                    >
                        Map & Print Label <Printer className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        )
    }

    if (step === 'print') {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-32 h-40 bg-white border-2 border-slate-200 rounded-lg shadow-2xl relative overflow-hidden mb-10 p-4"
                >
                    <div className="w-full h-20 bg-slate-900 flex items-center justify-center rounded-sm">
                        <motion.div
                            animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                            className="w-full h-0.5 bg-vedanta-green"
                        />
                    </div>
                    <div className="space-y-4 mt-6">
                        <div className="h-2 w-full bg-slate-100 rounded" />
                        <div className="h-2 w-3/4 bg-slate-100 rounded" />
                        <div className="h-2 w-1/2 bg-slate-100 rounded" />
                    </div>
                </motion.div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter mb-2">Simulating Print...</h3>
                <p className="text-slate-500 font-bold text-xs uppercase tracking-widest px-10">Pushing label data to bluetooth terminal VED-LP-102</p>
            </div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col items-center justify-center p-6 text-center"
        >
            <div className="w-24 h-24 rounded-full bg-vedanta-green/10 flex items-center justify-center text-vedanta-green mb-8">
                <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-3 leading-none">Mapping Complete</h2>
            <p className="text-slate-500 text-lg font-bold mb-10">Label for {foundAsset.serial} has been printed and system updated.</p>

            <button
                onClick={() => onComplete()}
                className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest"
            >
                Back to Dashboard
            </button>
        </motion.div>
    )
}
