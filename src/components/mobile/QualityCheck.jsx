import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    ClipboardCheck,
    Camera,
    CheckCircle2,
    ChevronRight,
    HardHat,
    Monitor,
    Truck,
    PlusCircle,
    FileText
} from 'lucide-react'
import { cn } from '../../utils/cn'

const assetTypes = [
    { id: 'heavy', label: 'Heavy Machinery', icon: HardHat, color: 'bg-orange-50 text-orange-600' },
    { id: 'it', label: 'IT Assets', icon: Monitor, color: 'bg-blue-50 text-blue-600' },
    { id: 'vehicle', label: 'Transport / Vehicles', icon: Truck, color: 'bg-green-50 text-green-600' },
    { id: 'other', label: 'General Equipment', icon: FileText, color: 'bg-slate-50 text-slate-600' },
]

const qcForms = {
    heavy: [
        { label: 'Hydraulic Pressure (PSI)', type: 'number', placeholder: 'e.g. 2500' },
        { label: 'Lubrication Status', type: 'select', options: ['Optimal', 'Action Req', 'Critical'] },
        { label: 'Structural Integrity', type: 'text', placeholder: 'Visual findings...' },
    ],
    it: [
        { label: 'Configuration Check', type: 'select', options: ['Standard', 'Modified'] },
        { label: 'OS Patch Version', type: 'text', placeholder: 'e.g. v22.04' },
        { label: 'Storage Health (%)', type: 'number', placeholder: '0-100' },
    ],
    vehicle: [
        { label: 'Odometer Reading', type: 'number', placeholder: 'Current KM' },
        { label: 'Tyre Condition', type: 'select', options: ['Good', 'Worn', 'Critical'] },
        { label: 'Fuel level', type: 'select', options: ['Full', 'Half', 'Low'] },
    ]
}

export default function QualityCheck({ onComplete }) {
    const [selectedType, setSelectedType] = useState(null)
    const [isCapturingPhoto, setIsCapturingPhoto] = useState(false)
    const [photos, setPhotos] = useState([])

    const handleCapture = () => {
        setIsCapturingPhoto(true)
        setTimeout(() => {
            setPhotos([...photos, `Photo_${photos.length + 1}.jpg`])
            setIsCapturingPhoto(false)
        }, 1500)
    }

    if (!selectedType) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 overflow-y-auto p-6"
            >
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Select Asset Category</h3>
                <div className="space-y-4">
                    {assetTypes.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedType(type)}
                            className="w-full p-5 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
                        >
                            <div className="flex items-center gap-4">
                                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", type.color)}>
                                    <type.icon className="w-6 h-6" />
                                </div>
                                <span className="font-bold text-slate-800">{type.label}</span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform" />
                        </button>
                    ))}
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 overflow-y-auto p-6 flex flex-col"
        >
            <div className="flex items-center gap-3 mb-8">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", selectedType.color)}>
                    <selectedType.icon className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none">{selectedType.label}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">QC Checklist</p>
                </div>
            </div>

            <div className="space-y-6 flex-1">
                {(qcForms[selectedType.id] || qcForms.heavy).map((field, i) => (
                    <div key={i} className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">{field.label}</label>
                        {field.type === 'select' ? (
                            <div className="flex gap-2">
                                {field.options.map(opt => (
                                    <button key={opt} className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-[10px] font-black uppercase border border-slate-100 text-slate-600 transition-colors">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <input
                                type={field.type}
                                placeholder={field.placeholder}
                                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-vedanta-blue text-sm font-medium transition-all"
                            />
                        )}
                    </div>
                ))}

                {/* Photo Evidence */}
                <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Photographic Evidence</label>
                    <div className="flex gap-3 overflow-x-auto pb-2 scroll-hide">
                        {photos.map((p, i) => (
                            <div key={i} className="w-24 h-24 rounded-2xl bg-slate-200 shrink-0 relative overflow-hidden group">
                                <img src="https://api.dicebear.com/7.x/initials/svg?seed=Asset" alt="" className="w-full h-full object-cover opacity-50" />
                                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase tracking-tighter bg-black/5">{p}</div>
                            </div>
                        ))}
                        <button
                            onClick={handleCapture}
                            disabled={isCapturingPhoto}
                            className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-vedanta-blue hover:border-vedanta-blue/30 transition-all shrink-0 active:scale-95"
                        >
                            {isCapturingPhoto ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                    <Camera className="w-6 h-6" />
                                </motion.div>
                            ) : (
                                <>
                                    <PlusCircle className="w-6 h-6" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Capture</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-8 shrink-0">
                <button
                    onClick={() => onComplete()}
                    className="w-full py-4 bg-slate-900 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 group"
                >
                    Submit for Approval <CheckCircle2 className="w-4 h-4 text-vedanta-green group-hover:scale-125 transition-transform" />
                </button>
            </div>
        </motion.div>
    )
}
