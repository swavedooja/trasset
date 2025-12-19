import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Scan,
    ClipboardCheck,
    LayoutDashboard,
    User,
    Bell,
    ChevronLeft,
    CheckCircle2,
    AlertCircle,
    Hash
} from 'lucide-react'
import { cn } from '../../utils/cn'
import Scanner from './Scanner'
import QualityCheck from './QualityCheck'
import ManualTagging from './ManualTagging'

// Phone Frame Container
const PhoneFrame = ({ children, title, onBack, activeTab }) => (
    <div className="flex flex-col items-center justify-center min-h-full py-6 md:py-10 bg-slate-50">
        <div className="relative w-[340px] md:w-[360px] h-[720px] md:h-[760px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden flex flex-col scale-90 md:scale-100">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-800 rounded-b-2xl z-50 flex items-center justify-center">
                <div className="w-12 h-1 bg-slate-700/50 rounded-full" />
            </div>

            {/* Content Area (App Inside) */}
            <div className="flex-1 bg-white flex flex-col pt-8 overflow-hidden relative">
                {title && (
                    <div className="px-6 py-4 flex items-center justify-between border-b border-slate-50 shrink-0 bg-white z-10">
                        <button onClick={onBack} className="p-2 -ml-2 text-slate-400 hover:text-vedanta-blue transition-colors">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest leading-none text-center flex-1">{title}</h2>
                        <div className="w-10"></div>
                    </div>
                )}
                <div className="flex-1 overflow-hidden flex flex-col">
                    {children}
                </div>
            </div>

            {/* Indicator */}
            <div className="bg-white h-6 flex justify-center items-center pb-2 shrink-0">
                <div className="w-32 h-1.5 bg-slate-100 rounded-full" />
            </div>
        </div>
    </div>
)

const MobileDashboard = ({ onNavigate }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex-1 overflow-y-auto px-6 py-6 space-y-8 custom-scrollbar"
    >
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Namaste, Rajesh</h1>
                <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest mt-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-vedanta-green animate-pulse"></span> Mines Division • Shift A
                </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300">
                <Bell className="w-6 h-6" />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <button
                onClick={() => onNavigate('scan')}
                className="group bg-slate-900 p-6 rounded-[2.5rem] text-white flex flex-col gap-6 text-left shadow-lg hover:bg-vedanta-blue transition-all duration-300"
            >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Scan className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-xs font-bold opacity-50 uppercase tracking-widest">RFID / Barcode</p>
                    <p className="text-xl font-black tracking-tight">Scan Tag</p>
                </div>
            </button>
            <button
                onClick={() => onNavigate('manual')}
                className="group bg-vedanta-blue p-6 rounded-[2.5rem] text-white flex flex-col gap-6 text-left shadow-lg hover:bg-slate-900 transition-all duration-300"
            >
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Hash className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-xs font-bold opacity-50 uppercase tracking-widest">Manual Entry</p>
                    <p className="text-xl font-black tracking-tight">Tag Asset</p>
                </div>
            </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
            <button
                onClick={() => onNavigate('qc')}
                className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-row items-center gap-6 text-left shadow-sm hover:shadow-md transition-all duration-300 group"
            >
                <div className="w-14 h-14 rounded-2xl bg-vedanta-green/10 text-vedanta-green flex items-center justify-center group-hover:bg-vedanta-green group-hover:text-white transition-all shrink-0">
                    <ClipboardCheck className="w-7 h-7" />
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Asset Category Check</p>
                    <p className="text-lg font-black text-slate-900 tracking-tight">Quality Assurance</p>
                </div>
            </button>
        </div>

        <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mission Progress</h3>
            <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">42<span className="text-slate-300">/150</span></p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Daily Target Status</p>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-black text-vedanta-green">28%</p>
                    </div>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '28%' }}
                        className="h-full bg-vedanta-green shadow-[0_0_10px_rgba(0,171,132,0.4)]"
                    />
                </div>
            </div>
        </div>

        <div className="space-y-4 pb-10">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recent Activity</h3>
            <div className="space-y-3">
                {[
                    { id: '9002', asset: 'Heavy Drill T-04', status: 'Verified', time: '10:45 AM', color: 'green' },
                    { id: '4451', asset: 'Excavator HY-1', status: 'QC Pending', time: '09:20 AM', color: 'orange' },
                ].map(act => (
                    <div key={act.id} className="flex items-center gap-4 p-4 rounded-3xl border border-slate-50 bg-white">
                        <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                            act.color === 'green' ? "bg-green-50 text-green-600" : "bg-blue-50 text-vedanta-blue"
                        )}>
                            {act.color === 'green' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-black text-slate-900 truncate leading-tight">{act.asset}</p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">ID: VED-{act.id}</p>
                        </div>
                        <span className="text-[10px] font-bold text-slate-300">{act.time}</span>
                    </div>
                ))}
            </div>
        </div>
    </motion.div>
)

export default function MobileApp() {
    const [screen, setScreen] = useState('dashboard')

    const handleBack = () => setScreen('dashboard')

    const renderScreen = () => {
        switch (screen) {
            case 'dashboard': return <MobileDashboard onNavigate={setScreen} />
            case 'scan': return <Scanner onComplete={() => setScreen('qc')} />
            case 'manual': return <ManualTagging onComplete={() => setScreen('dashboard')} />
            case 'qc': return <QualityCheck onComplete={() => setScreen('dashboard')} />
            case 'profile': return <div className="p-10 text-center font-bold text-slate-400 uppercase tracking-widest flex-1 flex items-center justify-center">Profile View In Progress</div>
            default: return <MobileDashboard onNavigate={setScreen} />
        }
    }

    const getTitle = () => {
        switch (screen) {
            case 'scan': return 'Asset Scanner'
            case 'manual': return 'Manual Asset Tagging'
            case 'qc': return 'Asset Quality Check'
            case 'profile': return 'User Profile'
            default: return 'Field Terminal'
        }
    }

    return (
        <PhoneFrame
            title={getTitle()}
            onBack={handleBack}
            activeTab={screen}
        >
            <AnimatePresence mode="wait">
                {renderScreen()}
            </AnimatePresence>

            {/* Persistent Bottom Nav */}
            <div className="h-20 bg-white border-t border-slate-50 flex items-center justify-center shrink-0 px-4 z-10">
                {[
                    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
                    { id: 'scan', icon: Scan, label: 'Scan' },
                    { id: 'manual', icon: Hash, label: 'Manual' },
                    { id: 'qc', icon: ClipboardCheck, label: 'QC' },
                ].map(nav => (
                    <button
                        key={nav.id}
                        onClick={() => setScreen(nav.id)}
                        className={cn(
                            "flex-1 flex flex-col items-center justify-center gap-1 transition-all duration-300",
                            screen === nav.id ? "text-vedanta-blue opacity-100" : "text-slate-300 opacity-60 hover:opacity-100"
                        )}
                    >
                        <nav.icon className={cn("w-5 h-5", screen === nav.id && "scale-110")} />
                        <span className="text-[8px] font-black uppercase tracking-widest">{nav.label}</span>
                        <AnimatePresence>
                            {screen === nav.id && (
                                <motion.div
                                    layoutId="mob-nav-dot"
                                    className="w-1 h-1 rounded-full bg-vedanta-blue mt-0.5"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                />
                            )}
                        </AnimatePresence>
                    </button>
                ))}
            </div>
        </PhoneFrame>
    )
}
