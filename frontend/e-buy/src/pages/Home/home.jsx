import './home.css';
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import ProductCard from '../../Components/ProductCard/ProductCard';
const home = () => {
   const [products,setProducts]  = useState([]); 
   const [loading,setLoading]  = useState(true); 
   const [error,setError]  = useState(null); 
   useEffect (()=>{
    const fetchProducts = async () =>{
        try {
            const response = await axios.get('http://localhost:5000/api/products/') ;
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            setError('failed to fetch products');
            setLoading(false)
        }
    }
    fetchProducts();
   },[])
  return (
    <div className='home-container'>
   <h1 className='home-title'>Our Products</h1>
   <div className='products-grid'>
    {products.map(product =>(
        <ProductCard key={product._id} product={product} />
    ))}
   </div>
    </div>
  )
}

export default home
