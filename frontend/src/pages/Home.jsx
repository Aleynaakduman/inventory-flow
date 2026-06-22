import Dashboard from './Dashboard'
import './Home.css'
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdOutlineInventory } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai";




const Home = () => {
  return (
    <div className='home'>
        <div className="cards-home">
            <div className="card-home1">
                <div className="icon-home1">
                    <MdOutlineInventory/>
                </div>
                <div className="content-home">
                    <h5>Ürün</h5>
                    <h2>92</h2>
                    <p>Tüm Ürün Sayısı</p>
                </div>
            </div>
             <div className="card-home2">
                  <div className="icon-home2">
                    <AiOutlineExclamationCircle/>
                  </div>
                <div className="content-home">
                    <h5>Kritik Stok</h5>
                    <h2>17</h2>
                    <p>Kritik stokta olan ürün sayısı</p>
                </div>
             </div>
              <div className="card-home3">
                  <div className="icon-home3">
                    <IoIosCloseCircleOutline/>
                  </div>
                <div className="content-home">
                    <h5>Tükenenler</h5>
                    <h2>15</h2>
                    <p>Stokta tükenen ürünler

                    </p>
                </div>
              </div>
        </div>
        <Dashboard/>
    </div>
  )
}

export default Home