import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Home from './pages/Home';
import {useState} from 'react'
import Product from './pages/Product';
function App() {

  const [dark , setDark] = useState(true)

  return (
    <>
      <BrowserRouter>
        <div className={`app-container  ${dark ? "dark" : "light"}`}>
          <Sidebar />

          <div className="main">
            <Navbar dark={dark} setDark={setDark} />


            <Routes>
              <Route path='/home' element={<Home dark={dark} />} />
              <Route path='/product' element={<Product/>} />
            </Routes>

          </div>

        </div>


      </BrowserRouter>



    </>
  )
}

export default App
