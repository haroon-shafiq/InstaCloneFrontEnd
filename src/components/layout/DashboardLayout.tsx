import React from 'react'
import Sidebar from '../Sidebar'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
        <div className='flex'>
            <Sidebar />
        </div>
        <div className='flex-1'>
            {children}
        </div>
    </div>
  )
}

export default DashboardLayout