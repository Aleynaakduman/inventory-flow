import './Product.css'
import {useEffect , useState} from 'react'
import './Product.css'
import { MdDeleteForever } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
const Product = () => {
    const [data , setData] = useState([])

    useEffect(() => {
     fetch('http://localhost:3001/urunler')
     .then(ress => ress.json())
     .then(data => setData(data))
    },[])
    
    const [visibleCount , SetVisibleCount] = useState(8)
   
  return (
    <div className='products'>
   <div className="cards">
    
     
      
        {data.slice(0, visibleCount).map((item) =>(
            <div className="card-product" key={item.id}>
             <img loading='lazy' src={item.gorsel} alt={item.ad} />
           <div className="product-content">
             <h3>{item.ad}</h3>
            <p className='kategori' >{item.kategori}</p>
            <p>{item.durum} : {item.adet}</p>
           <div className="product-btn">
      
               
                <button className="edit-btn">  <FaRegEdit/> Düzenle</button>
           
            
                 
                 <button  className="delete-btn"> <MdDeleteForever/>Sil</button>
            
            
           </div>
           </div>
    
        </div>
      
        
        ))}
                <button className='more-btn' onClick={() => SetVisibleCount(prev => prev + 8)} >
      Daha Fazla Göster
    </button>
 

  
   </div>

  

    </div>
  )
}

export default Product