import './Sidebar.css'
import {Link} from 'react-router-dom'
import { FaRegLightbulb } from "react-icons/fa";
const Sidebar = () => {
  return (
    <div className="sidebar">
        <div className="flex">
                    <div className="sidebar-text">
            <h3>Envanter Takip Paneli</h3>
            <div className="solid"></div>
        </div>


        <div className="sidebar-content">
          <ul className='menu'>
            <li>
                <Link to="/home" >Dashboard</Link>
            </li>

            <li>
                <Link to="/product">Ürünler</Link>
            </li>


            <li>
                <Link>Kategoriler</Link>
            </li>

            <li>
                <Link>Raporlar</Link>
            </li>

            <li>
                <Link>Ayarlar</Link>
            </li>
          </ul>
        </div>
        </div>


        <div className="sidebar-end">
                <div className="card">
                    <div className="icon-end">
                        <FaRegLightbulb/>
                        <p>İpucu</p>
                    </div>

                    <div className="text">
                        Açık tema kullanabileceğinizi biliyor muydunuz?
                    </div>
                </div>
        </div>
    </div>
  )
}

export default Sidebar