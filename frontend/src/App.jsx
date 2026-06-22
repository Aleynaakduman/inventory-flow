import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Home from './pages/Home';
function App() {


  return (
    <>
      <BrowserRouter>
        <div className="app-container">
          <Sidebar />

          <div className="main">
            <Navbar />


            <Routes>
              <Route path='/home' element={<Home />} />
            </Routes>

          </div>

        </div>


      </BrowserRouter>



    </>
  )
}

export default App
