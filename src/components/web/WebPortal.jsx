import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import AssetRegister from './AssetRegister'
import QCWorkflow from './QCWorkflow'
import UserManagement from './UserManagement'
import { Bell, Search, Settings, HelpCircle, User } from 'lucide-react'

export default function WebPortal() {
    const [activeTab, setActiveTab] = useState('dashboard')

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard />
            case 'inventory': return <AssetRegister />
            case 'approvals': return <QCWorkflow />
            case 'teams': return <UserManagement />
            default: return <Dashboard />
        }
    }

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0 z-10">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative max-w-md w-full hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Unified Search (Asset ID, User, Report...)"
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-transparent focus:bg-white focus:border-vedanta-green rounded-xl text-sm transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
                        </button>
                        <button className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                            <HelpCircle className="w-5 h-5" />
                        </button>
                        <div className="h-8 w-px bg-slate-200 mx-2"></div>
                        <button className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-slate-50 rounded-2xl transition-colors">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-black text-slate-900 leading-none">Admin Terminal</p>
                                <p className="text-[10px] font-bold text-vedanta-green uppercase tracking-tighter">Finance Hub 01</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-vedanta-blue text-white flex items-center justify-center font-bold text-sm shadow-sm">
                                SJ
                            </div>
                        </button>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    )
}
