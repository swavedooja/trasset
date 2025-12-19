import { motion } from 'framer-motion'
import {
    History,
    CheckCircle2,
    XCircle,
    Eye,
    FileText,
    UserCheck,
    Building,
    MoreHorizontal,
    Clock
} from 'lucide-react'
import { cn } from '../../utils/cn'

const qcRequests = [
    { id: 'QC-2025-001', asset: 'Primary Crusher #4', site: 'Jharsuguda', fieldUser: 'M. Ramesh', date: '18-Dec-2025', stage: 'Finance Approval', status: 'Pending', type: 'Machinery' },
    { id: 'QC-2025-002', asset: 'IT UPS System - B3', site: 'Bhubaneswar', fieldUser: 'Anjali P.', date: '19-Dec-2025', stage: 'Manager Review', status: 'In Review', type: 'IT Assets' },
    { id: 'QC-2025-003', asset: 'Heavy Drill #90', site: 'Mines', fieldUser: 'Rajesh K.', date: '17-Dec-2025', stage: 'Site Inspection', status: 'Rejected', type: 'Heavy Machinery' },
]

export default function QCWorkflow() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">QC Approval Workflow</h1>
                    <p className="text-sm text-slate-500 font-medium">Multi-stage verification and approval for physical tagging findings.</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-secondary text-sm">
                        <History className="w-4 h-4" /> Audit History
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Pending My Review', count: 12, color: 'blue' },
                    { label: 'Approved this Week', count: 145, color: 'green' },
                    { label: 'Exceptions Raised', count: 8, color: 'red' },
                ].map((c) => (
                    <div key={c.label} className="card py-4 px-6 flex items-center justify-between border-slate-200">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{c.label}</p>
                            <p className="text-2xl font-black text-slate-800 tracking-tighter">{c.count}</p>
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-${c.color}-500/10 text-${c.color}-600`}>
                            {c.color === 'blue' && <Clock className="w-5 h-5" />}
                            {c.color === 'green' && <CheckCircle2 className="w-5 h-5" />}
                            {c.color === 'red' && <XCircle className="w-5 h-5" />}
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden anim-slide-up">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Active Approval Queue</h3>
                    <div className="flex gap-4">
                        <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Manager Level
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                            <span className="w-2 h-2 rounded-full bg-orange-500"></span> Finance Level
                        </span>
                    </div>
                </div>
                <div className="divide-y divide-slate-50">
                    {qcRequests.map((req) => (
                        <div key={req.id} className="p-6 hover:bg-slate-50/50 transition-colors flex items-center gap-6">
                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-1">
                                    <h4 className="font-bold text-slate-900 truncate">{req.asset}</h4>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500 uppercase">{req.id}</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                                    <span className="flex items-center gap-1"><Building className="w-3 h-3" /> {req.site}</span>
                                    <span className="flex items-center gap-1"><UserCheck className="w-3 h-3" /> Submitted by {req.fieldUser}</span>
                                    <span>{req.date}</span>
                                </div>
                            </div>
                            <div className="text-right shrink-0">
                                <div className="mb-2">
                                    <span className={cn(
                                        "text-[10px] font-black uppercase tracking-tight px-3 py-1 rounded-full border",
                                        req.status === 'Pending' ? "bg-blue-50 text-blue-700 border-blue-100" :
                                            req.status === 'In Review' ? "bg-orange-50 text-orange-600 border-orange-100" :
                                                "bg-red-50 text-red-600 border-red-100"
                                    )}>
                                        {req.stage}
                                    </span>
                                </div>
                                <div className="flex gap-2 justify-end">
                                    <button className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
                                        <Eye className="w-4 h-4" />
                                    </button>
                                    <button className="px-4 py-1.5 bg-vedanta-green hover:bg-vedanta-green-dark text-white rounded-lg text-xs font-bold transition-all">
                                        Approve
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-4 bg-slate-50/30 text-center">
                    <button className="text-xs font-bold text-vedanta-green hover:underline">View All Approval Requests</button>
                </div>
            </div>
        </div>
    )
}
