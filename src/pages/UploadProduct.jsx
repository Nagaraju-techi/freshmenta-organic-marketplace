import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { addProduct } from '../firebase/firestoreService';
import { uploadMultipleImages } from '../firebase/storageService';
import toast from 'react-hot-toast';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import './UploadProduct.css';

export const UploadProduct = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    certifications: '',
    benefits: '',
    unit: 'kg'
  });
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const categories = ['Fruits', 'Vegetables', 'Grains', 'Spices', 'Dairy', 'Honey'];
  const units = ['kg', 'dozen', 'bundle', 'piece', 'packet'];

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }
    
    setImages([...images, ...files]);
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews([...imagePreviews, ...previews]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    URL.revokeObjectURL(imagePreviews[index]);
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (images.length === 0) {
      toast.error('Please upload at least one product image');
      return;
    }
    
    setLoading(true);
    
    try {
      const imageUrls = await uploadMultipleImages(images, `products/${user.uid}`);
      
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        certifications: formData.certifications.split(',').map(c => c.trim()),
        benefits: formData.benefits.split(',').map(b => b.trim()),
        images: imageUrls,
        farmerUid: user.uid,
        farmerName: user.name,
        brandName: user.farmerProfile?.brandName || user.name,
        isVerified: false,
        rating: 0,
        reviews: 0,
        createdAt: new Date().toISOString()
      };
      
      const result = await addProduct(productData);
      if (result.success) {
        toast.success('Product uploaded successfully!');
        navigate('/farmer/products');
      } else {
        toast.error('Failed to upload product');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-product">
      <div className="upload-card">
        <h2 className="upload-title">Add New Product</h2>
        <p className="upload-subtitle">Fill in the details to list your organic product</p>
        
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Product Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
                placeholder="e.g., Organic Red Apples"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} className="form-input" required>
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="form-input"
                required
                min="0"
                step="0.01"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Stock Quantity *</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="form-input"
                required
                min="0"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Unit *</label>
              <select name="unit" value={formData.unit} onChange={handleChange} className="form-input">
                {units.map(unit => <option key={unit}>{unit}</option>)}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Certifications</label>
              <input
                type="text"
                name="certifications"
                value={formData.certifications}
                onChange={handleChange}
                className="form-input"
                placeholder="USDA Organic, India Organic (comma separated)"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Benefits</label>
            <input
              type="text"
              name="benefits"
              value={formData.benefits}
              onChange={handleChange}
              className="form-input"
              placeholder="Rich in Vitamin C, Good for heart (comma separated)"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input"
              rows="4"
              required
              placeholder="Describe your product, farming methods, quality, etc."
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Product Images * (Max 5)</label>
            <div className="image-upload-area" onClick={() => document.getElementById('imageInput').click()}>
              <FiImage size={32} />
              <p>Click or drag to upload images</p>
              <small>Supported formats: JPG, PNG, WebP</small>
            </div>
            <input
              type="file"
              id="imageInput"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            {imagePreviews.length > 0 && (
              <div className="image-preview">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="preview-image">
                    <img src={preview} alt={`Preview ${index + 1}`} />
                    <button type="button" className="remove-image" onClick={() => removeImage(index)}>
                      <FiX />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Uploading...' : <><FiUpload /> Upload Product</>}
          </button>
        </form>
      </div>
    </div>
  );
};