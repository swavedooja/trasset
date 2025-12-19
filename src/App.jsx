import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Smartphone, Globe } from 'lucide-react'
import WebPortal from './components/web/WebPortal'
import MobileApp from './components/mobile/MobileApp'

// Portal Selection Screen
const PortalSelector = ({ onSelect }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.02 }}
    className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 overflow-hidden relative"
  >
    {/* Background Accents */}
    <div className="absolute top--20 left--20 w-80 h-80 bg-vedanta-green/5 rounded-full blur-3xl" />
    <div className="absolute bottom--20 right--20 w-80 h-80 bg-vedanta-blue/5 rounded-full blur-3xl" />

    <div className="text-center mb-12 relative z-10">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center mb-6"
      >
        <div className="bg-vedanta-green p-4 rounded-[2rem] shadow-2xl shadow-vedanta-green/20">
          <ShieldCheck className="w-16 h-16 text-white" />
        </div>
      </motion.div>
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-5xl font-black text-slate-900 mb-3 tracking-tighter"
      >
        Vedanta <span className="text-vedanta-green">AssetTrace</span>
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-slate-500 font-bold text-lg"
      >
        Enterprise Fixed Asset Tagging & Tracking System
      </motion.p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full relative z-10">
      <motion.button
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ y: -5, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect('web')}
        className="group relative bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100 hover:border-vedanta-green/30 transition-all duration-500 text-left overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-vedanta-green/5 rounded-bl-full translate-x-8 -translate-y-8 group-hover:bg-vedanta-green/10 transition-colors" />
        <div className="bg-vedanta-green/10 p-5 rounded-2xl w-fit mb-8 group-hover:bg-vedanta-green group-hover:text-white transition-all duration-300 text-vedanta-green group-hover:shadow-lg group-hover:shadow-vedanta-green/30">
          <Globe className="w-12 h-12" />
        </div>
        <h3 className="text-3xl font-black mb-3 group-hover:text-vedanta-green transition-colors tracking-tight">Web Admin Portal</h3>
        <p className="text-slate-500 text-lg font-medium leading-relaxed">Management dashboard, FAR verification, QC approvals, and User access management.</p>
        <div className="mt-10 flex items-center text-vedanta-green font-black text-sm uppercase tracking-widest">
          Enter Portal <span className="ml-2 group-hover:translate-x-3 transition-transform">→</span>
        </div>
      </motion.button>

      <motion.button
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ y: -5, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect('mobile')}
        className="group relative bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100 hover:border-vedanta-blue/30 transition-all duration-500 text-left overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-vedanta-blue/5 rounded-bl-full translate-x-8 -translate-y-8 group-hover:bg-vedanta-blue/10 transition-colors" />
        <div className="bg-vedanta-blue/10 p-5 rounded-2xl w-fit mb-8 group-hover:bg-vedanta-blue group-hover:text-white transition-all duration-300 text-vedanta-blue group-hover:shadow-lg group-hover:shadow-vedanta-blue/30">
          <Smartphone className="w-12 h-12" />
        </div>
        <h3 className="text-3xl font-black mb-3 group-hover:text-vedanta-blue transition-colors tracking-tight">Mobile Field App</h3>
        <p className="text-slate-500 text-lg font-medium leading-relaxed">Field tagging, RFID/Barcode scanning, physical verification, and asset-wise QC.</p>
        <div className="mt-10 flex items-center text-vedanta-blue font-black text-sm uppercase tracking-widest">
          Launch App <span className="ml-2 group-hover:translate-x-3 transition-transform">→</span>
        </div>
      </motion.button>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-16 text-slate-400 text-sm font-bold uppercase tracking-widest flex items-center gap-4"
    >
      <span>Secure Terminal</span>
      <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
      <span>Vedanta Limited v2.0</span>
    </motion.div>
  </motion.div>
)

function App() {
  const [portal, setPortal] = useState(null)

  return (
    <div className="min-h-screen bg-slate-50 font-['Inter',sans-serif]">
      <AnimatePresence mode="wait">
        {!portal ? (
          <PortalSelector key="selector" onSelect={setPortal} />
        ) : portal === 'web' ? (
          <motion.div key="web" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <WebPortal />
          </motion.div>
        ) : (
          <motion.div
            key="mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col"
          >
            <div className="absolute top-8 left-8 z-50">
              <button
                onClick={() => setPortal(null)}
                className="text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-2 font-bold text-sm uppercase tracking-wider"
              >
                ← Exit App
              </button>
            </div>
            <MobileApp />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
