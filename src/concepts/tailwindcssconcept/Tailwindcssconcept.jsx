import React from 'react'

const Tailwindcssconcept = () => {
    const arr=[1,2,3,4,5,6,7,8,9,10]
  return (
    <div className='w-screen h-auto flex flex-wrap gap-15 justify-evenly p-5'>
        {/* <h1 className='bg-red-500'>Tailwindcssconcept</h1> */}
        {/* <h1 className='bg-[#3dad3d]'>Tailwindcssconcept</h1> */}
        {/* <h1 className='bg-[#11e911] text-red-500 text-[50px]'>Tailwindcssconcept</h1> */}
        {/* <h1 className='bg-[#11e911] text-blue-500 text-[100px] text-extrabold underline'>Tailwindcssconcept</h1> */}
        {/* <h1 className='bg-[#11e911] text-blue-500 text-[100px] text-extrabold line-through'>Tailwindcssconcept</h1> */}
        {/* <div className='w-screen h-screen bg-amber-300'></div> */}
        {/* <div className='w-[300px] h-[300px] bg-gray-400 border-2 border-red-500 rounded-[30px]'></div> */}
          {/* <div className='w-[300px] h-[300px] bg-gray-400 border-2 border-red-500 rounded-[50%]'></div> */}
        {/* <div className='w-[300px] h-[300px] bg-gray-400 border-2 border-red-500 rounded-[50%]'></div> */}
        {
            arr.map((ele,index)=>{
                return(
                     <div key={index} className='w-[300px] h-[300px] bg-gray-400 border-2 border-red-500 rounded-full flex items-center justify-center shadow-lg
                      shadow-amber-500 cursor-pointer hover:bg-purple-300 hover:scale-105 transition-all duration-2s animate-ping'>{ele}</div> 
                 )
            })
        }
  </div>
  )
}

export default Tailwindcssconcept