import React from 'react'
import Features from '../../components/features/Features'
import Chart from '../../components/chart/Chart'
import { xAxisData } from '../../Datas'
import WidgetSm from '../../components/widgetSm/widgetSm'
import WidgetLg from '../../components/widgetLg/WidgetLg'
import './Home.css'
function Home () {
  return (
    <>
      <div className='home'>
        <Features />
        <Chart grid title='Month Sale' data={xAxisData} dataKey='Sale' />
        <div className='homeWidgets'>
         <WidgetSm />
         <WidgetLg />
        </div>
      </div>
    </>
  )
}

export default Home
