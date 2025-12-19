import { motion } from 'framer-motion'
import {
    TrendingUp,
    AlertCircle,
    CheckCircle2,
    Clock,
    MapPin,
    ArrowUpRight,
    Monitor,
    HardHat,
    Truck
} from 'lucide-react'

const stats = [
    { label: 'Total Assets', value: '14,250', icon: Monitor, trend: '+12%', color: 'blue' },
    { label: 'Physically Tagged', value: '8,420', icon: CheckCircle2, trend: '59%', color: 'green' },
    { label: 'QC Pending', value: '1,140', icon: Clock, trend: 'High Priority', color: 'orange' },
    { label: 'Discrepancies', value: '342', icon: AlertCircle, trend: 'Action Req', color: 'red' },
]

const locationProgress = [
    { name: 'Jharsuguda Smelter', progress: 78, total: 4500, tagged: 3510 },
    { name: 'Lanigarh Refinery', progress: 45, total: 3200, tagged: 1440 },
    { name: 'Kakinada Port', progress: 92, total: 1200, tagged: 1104 },
    { name: 'Mines Division', progress: 24, total: 5350, tagged: 1284 },
]

export default function Dashboard() {
    return (
        <div className="space-y-8 pb-10">
            {/* Welcome Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-end"
            >
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Executive Overview</h1>
                    <p className="text-slate-500 font-medium">Real-time asset tagging progress across all Vedanta sites.</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary text-sm">Download Report</button>
                    <button className="btn-primary text-sm">Schedule Audit</button>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="card group hover:border-vedanta-green transition-all"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl bg-${stat.color}-500/10 text-${stat.color}-600 group-hover:bg-vedanta-green group-hover:text-white transition-colors duration-300`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-bold bg-slate-100 px-2 py-1 rounded-full text-slate-500 uppercase tracking-wider">
                                {stat.trend}
                            </span>
                        </div>
                        <h3 className="text-slate-500 text-sm font-bold uppercase tracking-tight mb-1">{stat.label}</h3>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Progress by Location */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-2 card"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-vedanta-green" />
                            Tagging Completion by Site
                        </h2>
                        <button className="text-sm font-bold text-vedanta-green hover:underline">View All Locations</button>
                    </div>

                    <div className="space-y-6">
                        {locationProgress.map((site) => (
                            <div key={site.name} className="space-y-2">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <span className="text-sm font-bold text-slate-800">{site.name}</span>
                                        <span className="text-[11px] text-slate-400 ml-2 font-medium">({site.tagged} / {site.total} Assets)</span>
                                    </div>
                                    <span className="text-sm font-black text-vedanta-green">{site.progress}%</span>
                                </div>
                                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${site.progress}%` }}
                                        transition={{ duration: 1, ease: 'easeOut' }}
                                        className="h-full bg-vedanta-green rounded-full shadow-[0_0_10px_rgba(0,171,132,0.3)]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Actions / Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card bg-slate-900 text-white border-0"
                >
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-vedanta-green" />
                        Live Audit Stream
                    </h2>
                    <div className="space-y-6">
                        {[
                            { type: 'Tagging', asset: 'Heavy Drill #402', site: 'Mines', time: '2m ago', icon: HardHat, status: 'Success' },
                            { type: 'QC', asset: 'HV Transformer', site: 'Jharsuguda', time: '15m ago', icon: AlertCircle, status: 'Pending' },
                            { type: 'Tagging', asset: 'Logistics Van B2', site: 'Kakinada', time: '1h ago', icon: Truck, status: 'Success' },
                        ].map((activity, i) => (
                            <div key={i} className="flex gap-4 group">
                                <div className="shrink-0 w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-vedanta-green transition-colors">
                                    <activity.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1 border-b border-white/10 pb-4">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-sm">{activity.asset}</h4>
                                        <span className="text-[10px] text-zinc-500 font-medium">{activity.time}</span>
                                    </div>
                                    <p className="text-zinc-400 text-[11px]">{activity.type} completed at {activity.site}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors font-bold text-sm flex items-center justify-center gap-2">
                        View Activity Logs <ArrowUpRight className="w-4 h-4" />
                    </button>
                </motion.div>
            </div>
        </div>
    )
}
