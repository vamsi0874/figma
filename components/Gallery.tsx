'use client'
import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

const PLACEHOLDER =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80&auto=format&fit=crop'

export default function GalleryWidget({glow, arrowRef, imageRef}:{glow:boolean, arrowRef:any, imageRef:any}) {
  const [images, setImages] = useState<string[]>([
    PLACEHOLDER,
    PLACEHOLDER,
    PLACEHOLDER,
    PLACEHOLDER,
  ])
  const [index, setIndex] = useState(0)
  const innerRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)


  useEffect(() => {
    const updateOffset = () => {
      const inner = innerRef.current
      if (inner && inner.children.length > 0) {
        const style = getComputedStyle(inner)
        const gapStr = style.gap
        const gap = parseFloat(gapStr) || 0
        const firstItem = inner.children[0] as HTMLElement
        const itemWidth = firstItem ? firstItem.offsetWidth : 0
        setOffset(itemWidth + gap)
      }
    }

    const timeoutId = setTimeout(updateOffset, 0)

    window.addEventListener('resize', updateOffset)

    return () => {
      clearTimeout(timeoutId)
      window.removeEventListener('resize', updateOffset)
    }
  }, [images.length])

  const addImage = () => {
    setImages((s) => [...s, PLACEHOLDER + '&r=' + Math.random()])
  }
const canGoPrev = index > 0
const canGoNext = index < images.length - 3

const disabledTextClass = 'text-gray-500' 
const enabledTextClass = 'text-white'

  const prev = () => {
   if (canGoPrev) {
      setIndex((i) => i - 1)
    }
  }

  const next = () => {
    if (canGoNext) {
      setIndex((i) => i + 1)
    }
  }

  const translateX = -index * offset

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
         
         {glow && canGoNext && (
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-9 right-6.5 h-9 w-9 border-2 border-blue-300 shadow-[inset_0_0_0_40px_rgba(56,189,248,0.4)] z-20 pointer-events-none"
        />
        )}

         {glow && canGoPrev && (
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-9 right-19.5 h-9 w-9 border-2 border-blue-300 shadow-[inset_0_0_0_40px_rgba(56,189,248,0.4)] z-20 pointer-events-none"
        />
        )}

         <div className="px-6 py-4 rounded-2xl bg-black text-sm ml-4 mt-2">Gallery</div>
    
        <div ref={imageRef} className="flex items-center gap-3">
         
          <button
              
            onClick={addImage}
            className="px-4 py-2 rounded-full bg-linear-to-b from-rgba(255, 255, 255, 0.1) to-rgba(255, 255, 255, 0.05) text-sm figmashadow"
          >
            + Add Image
          </button>

         <button
            onClick={prev}
            disabled={!canGoPrev} 
            className={`
              w-10 h-10 rounded-full figmashadow flex items-center justify-center 
              bg-[#1E2022] transition-colors duration-200 text-white
              ${canGoPrev 
                ? `hover:bg-[rgba(255, 255, 255, 0.05)] hover:cursor-pointer ${enabledTextClass}` 
                : `${disabledTextClass}`
              }
            `}
          >
            &#8592;
          </button>

   <button
      ref={arrowRef}
      onClick={next}
      disabled={!canGoNext} 
      className={`
        w-10 h-10 rounded-full figmashadow flex items-center justify-center 
        bg-[#1E2022] transition-colors duration-200 text-white
        shadow-[0_0_20px_rgba(255,140,147,0.2)]
        ${glow ? 'shadow-[0_0_12px_2px_rgba(59,130,246,0.5)]' : ''}
        ${canGoNext
          ? `hover:bg-[rgba(255,255,255,0.05)] hover:cursor-pointer ${enabledTextClass}` 
          : `bg-blue-300/50 ${disabledTextClass}` 
        }
      `}
    >
      &#8594;
    </button>

        </div>
      </div>
      
      <div className="overflow-hidden relative w-full h-60 p-3">
        <motion.div
          ref={innerRef}
          className="flex gap-4 h-full items-center"
          animate={{ x: translateX }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
          }}
        >
          {images.map((src, i) => (
            <motion.div
              key={i}
              className="shrink-0 w-[calc(33.333%-0.666rem)] h-36 rounded-2xl overflow-hidden bg-[#202324] flex items-center justify-center"
              initial={{ filter: 'grayscale(100%)' }}
              whileHover={{
                scale: 1.1,
                rotate: -1,
                y:-8,
                filter: 'grayscale(0%)',
                transition: { duration: 0.2, ease: 'easeInOut' },
              }}
            >
              <img
                src={src}
                alt={`img-${i}`}
                className="object-cover w-full h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
