
import '../Navbar/Navbar.css'
import { MdOutlineInventory  } from 'react-icons/md';
import { CiLight } from "react-icons/ci";
import { IoMoonSharp } from "react-icons/io5";

const Navbar = ({dark , setDark}) => {

 



  return (
    <div className='navbar'>

        <div className="left-nav">
          <div className="icon">  <MdOutlineInventory /></div>
            <div className="nav-content">
             <h3>Ürün Takip</h3>
            <p>Envanter Yönetimi</p>
            </div>
            
        </div>


        <div className="right-nav">
                <input type="text" placeholder='Ürün Ara...'/>
                <div onClick={() => setDark(!dark)}  className="nav-icon">
                      {dark ? <CiLight/> : <IoMoonSharp/>}

                </div>

                  
                  
        </div>
    </div>
  )
}

export default Navbar