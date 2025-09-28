import React from 'react'

interface Props {
    title: string;
    children: React.ReactNode
}

const DetailsSection = ({title, children}: Props) => {
    
    
  return (
    <div className='flex flex-col gap-2 p-5 rounded-2xl shadow-md flex-1 min-w-fit text-sm sm:text-base'>
        <h2 className='font-bold text-base sm:text-xl'>{title}</h2>
        {children}
        {/* <div className='text-sm sm:text-base'>{children}</div> */}
    </div>
  )
}

export default DetailsSection