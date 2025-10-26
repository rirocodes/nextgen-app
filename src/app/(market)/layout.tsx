import React, { ReactNode } from 'react'
import Navbar from './_components/Navbar';

const MarketLayout = ({children}: {children: ReactNode}) => {
  return (
    <div className='selection:bg-amber-900s'>
        {/* navbar */}
        <Navbar/>
      {children}
    </div>
  )
}

export default MarketLayout;
