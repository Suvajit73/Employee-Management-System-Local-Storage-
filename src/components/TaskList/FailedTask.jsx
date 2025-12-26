import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full w-[400px] bg-red-400 rounded-xl p-5'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 px-3 py-1 rounded-sm text-sm'>{data.category}</h3>
        <h3 className='text-sm'>{data.taskDate}</h3>
      </div>
      <h2 className='mt-7 text-2xl font-bold'>{data.taskTitle}</h2>
      <p className='text-sm mt-2'>{data.taskDescription}</p>
      <div className='mt-10'>
        <button className='w-full bg-cyan-500 py-1 rounded active:scale-95'>Failed</button>
      </div>
    </div>
  )
}

export default FailedTask