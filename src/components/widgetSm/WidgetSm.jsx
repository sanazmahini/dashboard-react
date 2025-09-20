import React from 'react'
import VisibilityIcon from '@mui/icons-material/Visibility'
import './WidgetSm.css'
import { newMembers } from '../../Datas'
function WidgetSm () {
  return (
    <div className='widgetSm'>
      <span className='widgetSmTitle'>new join member</span>
      <ul className='widgetSmList'>
        {newMembers.map(user => (
          <li key={user.id} className='widgetSmListItem'>
            <img src={user.img} className='widgetSmImg' alt='widgetSmImg' />
            <div className='widgetAmUser'>
              <span className='widjetSmUserName'>{user.username}</span>
              <span className='widjetSmUserTitle'>{user.title}</span>
            </div>
            <button
              className='widjetSmButton'
              style={{ border: 0, borderRadius: 30, color: '#5f5d5d' }}
            >
              <VisibilityIcon className='widjetSmIcon' />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default WidgetSm
