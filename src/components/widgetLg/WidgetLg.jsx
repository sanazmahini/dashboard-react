import React from 'react'
import { transactions } from './../../Datas'
import './WidgetLg.css'
import { statusClasses } from './../../Datas'
function WidgetLg () {
  return (
    <div className='WidgetLg'>
      <h3 className='WidgetLgTitle'>Latest TransActions</h3>
      <table className='WidgetLgTable'>
        <tr className='WidgetLgTr'>
          <th className='WidgetLgTh'>Customer</th>
          <th className='WidgetLgTh'>Date</th>
          <th className='WidgetLgTh'>Amout</th>
          <th className='WidgetLgTh'>Status</th>
        </tr>

        {transactions.map(transaction => (
          <tr key={transaction.id} className='WidgetLgTr'>
            <td className='WidgetLgUser'>
              <img src={transaction.img} className='WidgetLgImg' />
              <span className='WidgetLgName'>{transaction.customer}</span>
            </td>
            <td className='WidgetLgDate'>{transaction.date}</td>

            <td className='WidgetLgAmount'>${transaction.amount}</td>

            <td className='WidgetLgStatus'>
              <button
                className={`WidgetLgButton ${
                  statusClasses[transaction.status]
                }`}
              >
                {transaction.status}
              </button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  )
}

export default WidgetLg
