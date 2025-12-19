import { motion } from 'framer-motion'
import {
    UserPlus,
    Shield,
    MapPin,
    Building2,
    Search,
    Key,
    MoreVertical,
    CheckCircle,
    ToggleLeft as Toggle
} from 'lucide-react'
import { cn } from '../../utils/cn'

const users = [
    { name: 'S. K. Shrivastava', role: 'Finance Controller', dept: 'Finance & Accounts', locations: ['All Sites'], status: 'Active', email: 'sk.shrivastava@vedanta.co.in' },
    { name: 'Rahul Deshmukh', role: 'Audit Manager', dept: 'Internal Audit', locations: ['Jharsuguda', 'Lanigarh'], status: 'Active', email: 'rahul.d@vedanta.co.in' },
    { name: 'Megha Singh', role: 'Admin', dept: 'IT Infrastructure', locations: ['All Sites'], status: 'Active', email: 'megha.s@vedanta.co.in' },
    { name: 'Rajesh Kumar', role: 'Field Supervisor', dept: 'Operations', locations: ['Mines', 'Lanigarh'], status: 'Active', email: 'rajesh.k@vedanta.co.in' },
    { name: 'Vikram Seth', role: 'QC Auditor', dept: 'Quality Assurance', locations: ['Jharsuguda'], status: 'Inactive', email: 'vikram.s@vedanta.co.in' },
]

const roleBadge = {
    'Finance Controller': 'bg-blue-50 text-blue-700 border-blue-100',
    'Audit Manager': 'bg-purple-50 text-purple-700 border-purple-100',
    'Admin': 'bg-slate-900 text-white border-slate-900',
    'Field Supervisor': 'bg-orange-50 text-orange-700 border-orange-100',
    'QC Auditor': 'bg-green-50 text-green-700 border-green-100',
}

export default function UserManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">IAM & Access Control</h1>
                    <p className="text-sm text-slate-500 font-medium">Manage user identities, organizational mapping, and role-based permissions.</p>
                </div>
                <button className="btn-primary">
                    <UserPlus className="w-4 h-4" /> Add New User
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { icon: Shield, label: 'Total Users', value: '1,240', color: 'blue' },
                    { icon: Building2, label: 'Departments', value: '18', color: 'green' },
                    { icon: MapPin, label: 'Linked Sites', value: '5', color: 'orange' },
                    { icon: Key, label: 'Access Roles', value: '6', color: 'purple' },
                ].map((item, i) => (
                    <div key={i} className="card p-4 flex flex-col gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${item.color}-50 text-${item.color}-600`}>
                            <item.icon className="w-4 h-4" />
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{item.label}</p>
                        <p className="text-xl font-black text-slate-800 tracking-tight leading-none">{item.value}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search users, roles or departments..."
                            className="w-full pl-11 pr-4 py-2 bg-slate-50 border-transparent focus:bg-white focus:border-vedanta-green rounded-xl transition-all text-sm outline-none font-medium"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Manage Roles</button>
                        <button className="px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Org Structure</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role & Dept</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location Binding</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Security Status</th>
                                <th className="px-2 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {users.map((user, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 overflow-hidden">
                                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-900 leading-tight">{user.name}</span>
                                                <span className="text-[11px] text-slate-400 font-medium">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1.5">
                                            <span className={cn(
                                                "inline-flex w-fit px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tight",
                                                roleBadge[user.role]
                                            )}>
                                                {user.role}
                                            </span>
                                            <span className="text-[11px] font-bold text-slate-500">{user.dept}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                                            {user.locations.map(loc => (
                                                <span key={loc} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[9px] font-black uppercase tracking-tighter">
                                                    {loc}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className={cn(
                                                "w-1.5 h-1.5 rounded-full",
                                                user.status === 'Active' ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-slate-300"
                                            )} />
                                            <span className="text-xs font-bold text-slate-600">{user.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-2 py-4 text-right">
                                        <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
