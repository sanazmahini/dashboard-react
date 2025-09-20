import React from 'react'
import { useState } from 'react'
import { userRows } from '../../Datas'
import './UserList.css'
import { DataGrid } from '@mui/x-data-grid'
import { Link } from 'react-router-dom'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
function UserList () {
  const [userDatas, setUserDatas] = useState(userRows)
  const columns = [
    {
      field: 'id',
      headerName: 'ID',
      width: 90
    },
    {
      field: 'user',
      headerName: 'username',
      width: 200,
      renderCell: params => {
        console.log(params)
        return (
          <>
            <Link to=''>
              {/* <button className='userListEdit'>Edit</button> */}
              <div className='userListUser'>
                <img src={params.row.avatar} alt='' className='userListImg' />
                {params.row.username}
              </div>
            </Link>
          </>
        )
      }
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 200
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120
    },
    {
      field: 'transaction',
      headerName: 'Transaction',
      width: 160
    },
    {
      field: 'action',
      headerName: 'Action',
      width: 150,
      renderCell: params => {
        return (
          <div className='actionIcon'>
            <Link to={`/user/${params.row.id}`} className='link'>
              <button className='userListEdit'>Edit</button>
            </Link>
            <DeleteOutlineIcon
              className='userListDelete'
              onClick={() => userDelete(params.row.id)}
            />
          </div>
        )
      }
    }
  ]
  const userDelete = userID => {
    setUserDatas(userDatas.filter(user => user.id != userID))
  }
  return (
    <div className='userList'>
      <DataGrid rows={userDatas} columns={columns} />
    </div>
  )
}

export default UserList
