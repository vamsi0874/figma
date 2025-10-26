'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const tabs = ['About Me', 'Experiences', 'Recommended']

export default function TabsWidget({glow, tabHeaderRef}:{glow:boolean, tabHeaderRef:React.RefObject<HTMLDivElement>}) {
  const [active, setActive] = useState(0)

  const shimmerVariants = {
    rest: { x: '-100%', backgroundColor: 'transparent' },
    hover: { x: '0%', backgroundColor: 'rgba(148,163,184,0.15)' },
  }

  return (
    <div className="backdrop-blur-2xl rounded-3xl p-6">
      {glow && (
        <>
       {active !== 0 && <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-6 left-10 right-6 h-11 w-49 z-20 pointer-events-none border-2 border-blue-300 shadow-[inset_0_0_0_40px_rgba(56,189,248,0.4)]"
        />}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-6 left-60 right-6 h-11 w-48 border-2 border-blue-300 shadow-[inset_0_0_0_40px_rgba(56,189,248,0.4)] z-20 pointer-events-none"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-6 left-109 right-13 h-11 w-51 border-2 border-blue-300 shadow-[inset_0_0_0_40px_rgba(56,189,248,0.4)] z-20 pointer-events-none"
        />
        </>
      )}

      <div ref = {tabHeaderRef} className="relative flex bg-[#0E1012]/80 rounded-3xl p-1 mb-6 shadow-inner">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="absolute inset-0 flex pointer-events-none"
        >
          <motion.div
            layoutId="activeTab"
            className="absolute top-0 bottom-0 rounded-3xl bg-[#1C1E21] 
                      shadow-[0_0_20px_rgba(255,255,255,0.05),inset_0_0_10px_rgba(0,0,0,0.4)]
          "
            style={{
              left: `${(100 / tabs.length) * active}%`,
              width: `${100 / tabs.length}%`,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
          />

        </motion.div>

        {/* Tabs */}
        {tabs.map((t, i) => {
          const isActive = active === i
          return (
            <motion.button
              key={t}
              onClick={() => setActive(i)}
              initial="rest"
              whileHover={!isActive ? 'hover' : 'rest'}
              className={`relative z-10 flex-1 px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 overflow-hidden ${
                isActive
                  ? 'text-white cursor-default shadow-xl/70'
                  : 'text-gray-300 hover:text-white cursor-pointer'
              }`}
              type="button"
            >
              <span className="relative z-20">{t}</span>

              {!isActive && (
                <motion.span
                  variants={shimmerVariants}
                  className="absolute inset-0 rounded-2xl"
                  style={{ zIndex: 10, pointerEvents: 'none' }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* STATIC CONTENT */}
      <div className="h-40 rounded-md p-4 text-[#D1D5DB] overflow-hidden relative">
        <p className="text-sm leading-6">
          Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this
          awesome company for 3 years now.
        </p>
        <p className="text-sm leading-6 mt-2">
          I was born and raised in Albany, NY & have been living in Santa Carla for the past
          10 years with my wife Tiffany and my 4-year-old twin daughters — Emma and Ella.
          Both of them are just starting school, so my calendar is usually blocked between
          9–10 AM. This is a bit about me.
        </p>
      </div>
    </div>
  )
}
