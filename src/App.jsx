import React from 'react'
import { Route  , Routes } from 'react-router-dom'
import SingupPage from './pages/SingupPage'
import SinginPage from './pages/SinginPage'

const App = () => {
  return (
    <div>

        <Routes>
          <Route path='/singup' element={<SingupPage/>}/>
          <Route path='/singin' element={<SinginPage/>}/>
        </Routes>

    </div>
  )
}

export default App