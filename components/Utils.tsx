import { AiOutlineQuestionCircle } from "react-icons/ai"


const Utils = ()=>{

    return (
        <>
               {/* Question Mark Icon */}
                <div className='text-gray-400 absolute top-9 left-2 hover:text-white cursor-pointer'>
                  <AiOutlineQuestionCircle
                   size={24} /> 
                </div>
            
                {/* Three Dots Icon */}
                <div className='text-gray-400 hover:text-white cursor-pointer'>
                  <div className="grid grid-cols-2 gap-0.5 w-4 h-5 absolute left-2 top-42">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div
                        key={i}
                        className="w-full h-full bg-[#D1D5DB]"
                        />
                    ))}
                   </div>
                </div>
        </>
    )
}

export default Utils