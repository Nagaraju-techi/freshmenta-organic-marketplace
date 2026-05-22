import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { FiHeart, FiShoppingCart, FiStar, FiTruck, FiShield, FiRefreshCw, FiMinus, FiPlus, FiCheck } from 'react-icons/fi';
import { formatPrice } from '../utils/currencyFormatter';
import toast from 'react-hot-toast';
import './ProductDetails.css';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    const data = await getProduct(id);
    setProduct(data);
    setLoading(false);
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart({ ...product, quantity });
    toast.success(`${quantity} × ${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (!user) {
      toast.error('Please login to continue');
      navigate('/login');
      return;
    }
    addToCart({ ...product, quantity });
    navigate('/cart');
  };

  const handleWishlist = () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      navigate('/login');
      return;
    }
    addToWishlist(product);
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="loading-state">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="not-found">
          <h2>Product not found</h2>
          <button onClick={() => navigate('/products')} className="btn-primary">Back to Products</button>
        </div>
      </div>
    );
  }

  const images = product.images || [product.image];
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <div className="product-details-card">
          <div className="product-details-grid">
            {/* Image Gallery */}
            <div className="product-gallery">
              <div className="main-image">
                <img src={images[selectedImage]} alt={product.name} />
                {product.isVerified && (
                  <div className="verified-badge">
                    <FiCheck /> Verified Organic
                  </div>
                )}
                {discount > 0 && (
                  <div className="discount-badge">
                    {discount}% OFF
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="thumbnail-gallery">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Product Info */}
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h1 className="product-title">{product.name}</h1>
              <p className="product-brand">by {product.brand}</p>
              
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`} />
                  ))}
                </div>
                <span className="rating-text">{product.rating} · {product.reviews} reviews</span>
              </div>
              
              <div className="price-section">
                <span className="current-price">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="original-price">{formatPrice(product.originalPrice)}</span>
                )}
                <div className="tax-info">Inclusive of all taxes</div>
              </div>
              
              <div className="product-meta">
                <div className="meta-item">
                  <FiTruck className="meta-icon" />
                  <div>
                    <div className="meta-label">Delivery</div>
                    <div className="meta-value">Free on orders ₹500+</div>
                  </div>
                </div>
                <div className="meta-item">
                  <FiShield className="meta-icon" />
                  <div>
                    <div className="meta-label">Returns</div>
                    <div className="meta-value">7 days easy returns</div>
                  </div>
                </div>
                <div className="meta-item">
                  <FiRefreshCw className="meta-icon" />
                  <div>
                    <div className="meta-label">Freshness</div>
                    <div className="meta-value">Guaranteed fresh</div>
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-icon">🌱</div>
                  <div>
                    <div className="meta-label">Organic</div>
                    <div className="meta-value">Certified organic</div>
                  </div>
                </div>
              </div>
              
              <div className="quantity-selector">
                <span className="quantity-label">Quantity:</span>
                <div className="quantity-controls">
                  <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <FiMinus />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>
                    <FiPlus />
                  </button>
                </div>
                <span className="stock-info">
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </span>
              </div>
              
              <div className="action-buttons">
                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                  <FiShoppingCart /> Add to Cart
                </button>
                <button
                  className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                  onClick={handleWishlist}
                >
                  <FiHeart /> {isInWishlist(product.id) ? 'Added' : 'Wishlist'}
                </button>
              </div>
              
              <button className="buy-now-btn" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>
          </div>
          
          {/* Tabs Section */}
          <div className="product-tabs">
            <div className="tab-header">
              <button className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>
                Description
              </button>
              <button className={`tab-btn ${activeTab === 'benefits' ? 'active' : ''}`} onClick={() => setActiveTab('benefits')}>
                Benefits
              </button>
              <button className={`tab-btn ${activeTab === 'certifications' ? 'active' : ''}`} onClick={() => setActiveTab('certifications')}>
                Certifications
              </button>
            </div>
            <div className="tab-content">
              {activeTab === 'description' && (
                <div className="description-content">
                  <p>{product.description}</p>
                  {product.farmerNote && (
                    <div className="farmer-note">
                      <strong>Note from the farmer:</strong>
                      <p>{product.farmerNote}</p>
                    </div>
                  )}
                </div>
              )}
              {activeTab === 'benefits' && (
                <ul className="benefits-list">
                  {product.benefits?.map((benefit, index) => (
                    <li key={index}>
                      <FiCheck /> {benefit}
                    </li>
                  ))}
                  <li><FiCheck /> 100% Chemical-free farming</li>
                  <li><FiCheck /> No artificial preservatives</li>
                  <li><FiCheck /> Harvested at peak freshness</li>
                </ul>
              )}
              {activeTab === 'certifications' && (
                <div className="certifications-content">
                  {product.certifications?.map((cert, index) => (
                    <div key={index} className="cert-badge">
                      <FiCheck /> {cert}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};