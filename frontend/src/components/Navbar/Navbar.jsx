
import '../Navbar/Navbar.css'
import { MdOutlineInventory  } from 'react-icons/md';
const Navbar = () => {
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
        </div>
    </div>
  )
}

export default Navbar