import { useParams } from 'react-router-dom'
import './ProductDetails.css'
import React, { useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext'
import axios from 'axios'

const ProductDetails = () => {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/products/${id}`)
        setProduct(response.data)
        setLoading(false)
      } catch (err) {
        setError('Failed to fetch product details')
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return <div className='loading'>Loading product...</div>
  if (error) return <div className='error'>{error}</div>
  if (!product) return <div className='error'>Product not found</div>

  return (
    <div className="product-details-container">
      <div className="product-details">
        <div className="product-image-large">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info-detailed">
          <h1 className="product-title">{product.name}</h1>
          <p className="product-price-large">${product.price.toFixed(2)}</p>
          <p className="product-description">{product.description}</p>

          <div className="product-meta">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>In Stock:</strong> {product.stock} units</p>
          </div>

          <button
            onClick={handleAddToCart}
            className={`btn-add-cart ${added ? 'added' : ''}`}
            disabled={product.stock === 0}
          >
            {added ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
