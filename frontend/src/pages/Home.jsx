import Dashboard from './Dashboard'
import './Home.css'
import { IoIosCloseCircleOutline } from "react-icons/io";
import { MdOutlineInventory } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import {useEffect, useState} from 'react'



const Home = ({dark}) => {

  const [data , setData] = useState([])
 useEffect(() => {
  fetch('http://localhost:3001/urunler')
  .then(ress => ress.json())
  .then(data => setData(data))
 }, [])
 

  return (
    <div className='home'>
        <div className="cards-home">
            <div className="card-home1">
                <div className="icon-home1">
                    <MdOutlineInventory/>
                </div>
                <div className="content-home">
                    <h5>Ürün</h5>
                    <h2>{data.length}</h2>
                    <p>Tüm Ürün Sayısı</p>
                </div>
            </div>
             <div className="card-home2">
                  <div className="icon-home2">
                    <AiOutlineExclamationCircle/>
                  </div>
                <div className="content-home">
                    <h5>Kritik Stok</h5>
                    <h2>{data.filter(item => item.durum === "Kritik Stok").length}</h2>
                    <p>Kritik stoktaki üürnler</p>
                </div>
             </div>
              <div className="card-home3">
                  <div className="icon-home3">
                    <IoIosCloseCircleOutline/>
                  </div>
                <div className="content-home">
                    <h5>Tükenenler</h5>
                    <h2>{data.filter(item => item.durum === "Tükendi").length}</h2>
                    <p>Stokta tükenen ürünler

                    </p>
                </div>
              </div>
        </div>
       <div className="dashboard-class">
         <Dashboard dark={dark} />
       </div>
    </div>
  )
}

export default Home