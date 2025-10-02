import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'

import './index.css'

const Practice = () => {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home/>} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default Practice