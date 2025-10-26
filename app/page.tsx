
'use client'


import TabsWidget from '../components/Tabs'
import GalleryWidget from '../components/Gallery'
import Utils from '@/components/Utils'
import { useRef, useState } from 'react'


export default function Page() {

    const [glow, setGlow] = useState(false)
    const tabHeaderRef = useRef<any>(null)
    const arrowRef = useRef<any>(null)
    const imageRef = useRef<any>(null)

  const handleGlow = (e:React.MouseEvent<HTMLDivElement>) => {
       if (tabHeaderRef.current && tabHeaderRef.current.contains(e.target as Node) || arrowRef.current && arrowRef.current.contains(e.target as Node) || imageRef.current && imageRef.current.contains(e.target as Node)) {
        return
      }

    setGlow(true)
    setTimeout(() => setGlow(false), 500)
  }

return (
    <main className="min-h-screen flex items-start justify-center p-8">
    <div className="w-1/2 pr-6">
    </div>

    {/* Right half - contains stacked widgets */}
    <div className="w-1/2 flex flex-col gap-8">

    <div onClick={handleGlow} className="figmashadow bg-[#2f3437] rounded-2xl p-6 relative">
        <div className="w-2 h-15 bg-[#808080] absolute right-2 top-30 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.4),inset_0_0_10px_rgba(0,0,0,0.4)]"></div>

    <TabsWidget glow={glow} tabHeaderRef={tabHeaderRef} />
        <Utils/>

    </div>

    <div className='w-full h-1 rounded-full bg-gray-600 shadow-[0_0_20px_rgba(0,0,0,0.1)]'></div>

    <div onClick={handleGlow} className="figmashadow bg-[#2f3437] rounded-2xl p-6 relative">
    <GalleryWidget imageRef={imageRef} arrowRef={arrowRef} glow={glow} />
    <Utils/>
    </div>
    <div className='w-full h-1 rounded-full bg-gray-600 shadow-[0_0_20px_rgba(0,0,0,0.1)]'></div>

    </div>
    </main>
 )
}
