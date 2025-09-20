import Sidebar from './components/sidebar/Sidebar'
import Topbar from './components/topbar/Topbar'
import routes from './routes'
import { useRoutes } from 'react-router-dom'
import './App.css'

function App () {
  let router = useRoutes(routes)
  return (
    <>
      <Topbar />
      <div className='containers'>
        <Sidebar />
        {router}
      </div>
    </>
  )
}

export default App
