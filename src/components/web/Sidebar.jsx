import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    LayoutDashboard,
    ClipboardList,
    CheckSquare,
    Users,
    BarChart3,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    ShieldCheck,
    Building2,
    MapPin
} from 'lucide-react'
import { cn } from '../../utils/cn'

const menuItems = [
    { id: 'dashboard', label: 'Home Dashboard', icon: LayoutDashboard, color: 'text-blue-500' },
    { id: 'inventory', label: 'Asset Register', icon: ClipboardList, color: 'text-green-500' },
    { id: 'approvals', label: 'QC Approvals', icon: CheckSquare, color: 'text-orange-500' },
    { id: 'teams', label: 'User Management', icon: Users, color: 'text-purple-500' },
    { id: 'analytics', label: 'Reports & Audit', icon: BarChart3, color: 'text-vedanta-green' },
    { id: 'settings', label: 'System Config', icon: Settings, color: 'text-slate-500' },
]

export default function Sidebar({ activeTab, setActiveTab }) {
    const [isCollapsed, setIsCollapsed] = useState(false)

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={cn(
                "h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out relative",
                isCollapsed ? "w-20" : "w-72"
            )}
        >
            {/* Branding */}
            <div className="p-6 flex items-center gap-3 border-b border-slate-50 overflow-hidden shrink-0">
                <div className="bg-vedanta-green p-2 rounded-xl shrink-0 shadow-lg shadow-vedanta-green/20">
                    <ShieldCheck className="w-8 h-8 text-white" />
                </div>
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col"
                    >
                        <span className="font-extrabold text-xl text-slate-800 leading-tight">AssetTrace</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vedanta Limited</span>
                    </motion.div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2 custom-scrollbar">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative",
                            activeTab === item.id
                                ? "bg-vedanta-green/5 text-vedanta-green"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        )}
                    >
                        <item.icon className={cn(
                            "w-5 h-5 transition-transform duration-200",
                            activeTab === item.id ? "scale-110" : "group-hover:scale-110"
                        )} />
                        {!isCollapsed && (
                            <span className="font-semibold text-[15px]">{item.label}</span>
                        )}
                        {activeTab === item.id && (
                            <motion.div
                                layoutId="active-pill"
                                className="absolute left-0 w-1.5 h-6 bg-vedanta-green rounded-r-full"
                            />
                        )}
                    </button>
                ))}
            </nav>

            {/* Context info (User location bound) */}
            {!isCollapsed && (
                <div className="mx-4 mb-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-100">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-vedanta-blue/10 flex items-center justify-center">
                            <Building2 className="w-4 h-4 text-vedanta-blue" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight leading-none">Primary Hub</p>
                            <p className="text-sm font-bold text-slate-700">Jharsuguda Smelter</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                        <MapPin className="w-3 h-3" />
                        <span>Kakinada & Mines Attached</span>
                    </div>
                </div>
            )}

            {/* Footer / User Profile */}
            <div className="p-4 border-t border-slate-100">
                <div className={cn(
                    "flex items-center gap-3 p-2 rounded-2xl",
                    !isCollapsed && "hover:bg-slate-50 transition-colors"
                )}>
                    <div className="w-10 h-10 rounded-xl bg-slate-200 shrink-0 overflow-hidden">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-800 truncate">S. K. Shrivastava</p>
                            <p className="text-[11px] font-medium text-slate-500">Finance Controller</p>
                        </div>
                    )}
                    {!isCollapsed && (
                        <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                            <LogOut className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Collapse Toggle */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-24 bg-white border border-slate-200 p-1 rounded-full shadow-md text-slate-400 hover:text-vedanta-green transition-colors"
            >
                {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
        </motion.div>
    )
}
