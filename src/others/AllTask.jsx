import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {

    const [userData,setUserData] = useContext(AuthContext)



    return (
        <div className='bg-[#1c1c1c] p-5 mt-5 rounded h-64 '>

            <div className='bg-red-400 mb-2 px-4 py-2 flex justify-between rounded text-white font-bold'>
                <h2 className='w-1/5'>Employee Name</h2>
                <h3 className='w-1/5 '>New Task</h3>
                <h3 className='w-1/5 '>Active Task</h3>
                <h5 className='w-1/5 '>Completed</h5>
                <h5 className='w-1/5 '>Failed</h5>
            </div>

           <div className='h-[80%] overflow-auto '>
             {userData.map(function (elem, idx) {

                return <div key={idx} className='border-2 border-emerald-500 mb-2 px-4 py-2 flex justify-between rounded '>
                    <h2 className='w-1/5 text-white  '>{elem.firstName}</h2>
                    <h3 className='w-1/5 font-bold text-yellow-500 ml-10'>{elem.taskCounts.newTask}</h3>
                    <h5 className='w-1/5 font-bold text-blue-500 ml-10'>{elem.taskCounts.active}</h5>
                    <h5 className='w-1/5 font-bold text-green-500 ml-10'>{elem.taskCounts.completed}</h5>
                    <h5 className='w-1/5 font-bold text-red-500 ml-10'>{elem.taskCounts.failed}</h5>
                </div>
            })}
           </div>

        </div>
    )
}

export default AllTask