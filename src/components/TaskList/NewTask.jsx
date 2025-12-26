import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full w-[400px] bg-yellow-400 rounded-xl p-5'>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-600 px-3 py-1 rounded-sm text-sm'>{data.category}</h3>
          <h3 className='text-sm'>{data.taskDate}</h3>
        </div>
        <h2 className='mt-7 text-2xl font-bold'>{data.taskTitle}</h2>
        <p className='text-sm mt-2'>{data.taskDescription}</p>
        <div className='mt-10'>
          <button className='bg-green-700 py-1 px-2 text-sm rounded w-full active:scale-95'>Mark as Completed</button>
        </div>
      </div>
  )
}

export default NewTask