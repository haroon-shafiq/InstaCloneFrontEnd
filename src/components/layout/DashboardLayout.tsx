import React from 'react'
import Sidebar from '../Sidebar'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex h-screen overflow-hidden'>
      <div className='flex-shrink-0 h-full overflow-y-auto'>
        <Sidebar />
      </div>
      <div className='flex-1 h-full overflow-y-auto'>
        {children}
      </div>

    </div>
  )
}

export default DashboardLayout