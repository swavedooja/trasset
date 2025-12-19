import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Search,
    Filter,
    Download,
    Tag,
    CheckCircle2,
    AlertCircle,
    Clock,
    MoreVertical,
    ChevronDown,
    MapPin
} from 'lucide-react'
import { cn } from '../../utils/cn'

const assets = [
    { id: 'VED/JHS/MECH/101', description: 'Rotary Kiln #1 Drive Motor', category: 'Machinery', location: 'Jharsuguda', date: '12-Oct-2018', value: '₹4,500,000', status: 'Tagged', condition: 'Operational' },
    { id: 'VED/LAN/REFI/502', description: 'Bauxite Crusher - Unit B', category: 'Plant Equipment', location: 'Lanigarh', date: '05-Jan-2020', value: '₹12,800,000', status: 'Pending', condition: 'Idle' },
    { id: 'VED/KKN/LOG/204', description: 'Reach Stacker Forklift', category: 'Vehicles', location: 'Kakinada', date: '22-Aug-2021', value: '₹8,200,000', status: 'Tagged', condition: 'Operational' },
    { id: 'VED/JHS/IT/088', description: 'Server Rack - Data Center 1', category: 'IT Assets', location: 'Jharsuguda', date: '15-Mar-2022', value: '₹1,200,000', status: 'QC Pending', condition: 'Operational' },
    { id: 'VED/MIN/EQUIP/99', description: 'Dragline Excavator #7', category: 'Heavy Machinery', location: 'Mines', date: '30-Nov-2017', value: '₹85,000,000', status: 'Exception', condition: 'Maintenance Req' },
    { id: 'VED/BBS/OFF/012', description: 'Smart Board Unit - Conf Room', category: 'Office Equip', location: 'Bhubaneswar', date: '10-Jul-2023', value: '₹250,000', status: 'Tagged', condition: 'Operational' },
]

const statusStyles = {
    'Tagged': 'bg-green-50 text-green-700 border-green-100',
    'Pending': 'bg-slate-50 text-slate-500 border-slate-100',
    'QC Pending': 'bg-orange-50 text-orange-600 border-orange-100',
    'Exception': 'bg-red-50 text-red-600 border-red-100',
}

export default function AssetRegister() {
    const [searchTerm, setSearchTerm] = useState('')

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Fixed Asset Register</h1>
                    <p className="text-sm text-slate-500 font-medium">Manage and verify capitalized assets across multiple units.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl bg-white text-slate-600 hover:bg-slate-50 transition-colors font-bold text-sm">
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                    <button className="btn-secondary text-sm">
                        <Download className="w-4 h-4" /> Export FAR
                    </button>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by Asset ID, Description or Tag..."
                        className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-transparent focus:bg-white focus:border-vedanta-green rounded-xl transition-all text-sm outline-none font-medium"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                    {['All Sites', 'Machinery', 'IT Assets', 'Vehicles'].map((f) => (
                        <button key={f} className="whitespace-nowrap px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                            {f} <ChevronDown className="w-3 h-3" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden anim-fade-in">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Asset Details</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Category & Site</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Capitalization</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Tag Status</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase tracking-widest">Condition</th>
                                <th className="px-1 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {assets.map((asset) => (
                                <motion.tr
                                    key={asset.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate-900 leading-tight">{asset.description}</span>
                                            <span className="text-[11px] text-slate-400 font-bold font-mono tracking-tighter mt-1">{asset.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-slate-700">{asset.category}</span>
                                            <div className="flex items-center gap-1 mt-1 text-slate-400">
                                                <MapPin className="w-3 h-3" />
                                                <span className="text-[11px] font-medium">{asset.location}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-slate-700">{asset.value}</span>
                                            <span className="text-[11px] text-slate-400 font-medium mt-1">{asset.date}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={cn(
                                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight border",
                                            statusStyles[asset.status]
                                        )}>
                                            {asset.status === 'Tagged' && <CheckCircle2 className="w-3 h-3" />}
                                            {asset.status === 'QC Pending' && <Clock className="w-3 h-3" />}
                                            {asset.status === 'Exception' && <AlertCircle className="w-3 h-3" />}
                                            {asset.status === 'Pending' && <Tag className="w-3 h-3" />}
                                            {asset.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={cn(
                                            "text-xs font-bold",
                                            asset.condition === 'Operational' ? "text-slate-600" : "text-amber-600"
                                        )}>
                                            {asset.condition}
                                        </span>
                                    </td>
                                    <td className="px-1 py-5">
                                        <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Mock */}
                <div className="px-6 py-4 bg-slate-50/30 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">Showing 1 to 6 of 14,250 assets</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-400 bg-white" disabled>Prev</button>
                        <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
