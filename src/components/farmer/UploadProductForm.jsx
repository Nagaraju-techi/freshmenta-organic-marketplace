import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addProduct } from '../../firebase/firestoreService';
import { uploadMultipleImages } from '../../firebase/storageService';
import toast from 'react-hot-toast';

export const UploadProductForm = ({ onSuccess }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    certifications: ''
  });
  const [images, setImages] = useState([]);
  const [proofImages, setProofImages] = useState([]);

  const categories = ['Vegetables', 'Fruits', 'Grains', 'Spices', 'Dairy', 'Honey', 'Herbs', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (images.length === 0) {
      toast.error('Please upload at least one product image');
      return;
    }
    
    setLoading(true);
    
    try {
      // Upload product images
      const imageUrls = await uploadMultipleImages(images, `products/${user.uid}`);
      
      // Upload proof images if any
      const proofUrls = proofImages.length > 0 
        ? await uploadMultipleImages(proofImages, `proofs/${user.uid}`)
        : [];
      
      // Prepare product data
      const productData = {
        name: formData.name,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        category: formData.category,
        description: formData.description,
        certifications: formData.certifications.split(',').map(c => c.trim()).filter(c => c),
        images: imageUrls,
        organicProofImages: proofUrls,
        farmerUid: user.uid,
        farmerName: user.displayName,
        brandName: user.farmerProfile?.brandName || user.displayName,
        isVerified: false,
        createdAt: new Date().toISOString(),
        rating: 0,
        reviewCount: 0
      };
      
      await addProduct(productData);
      toast.success('Product uploaded successfully!');
      
      // Reset form
      setFormData({
        name: '',
        price: '',
        stock: '',
        category: '',
        description: '',
        certifications: ''
      });
      setImages([]);
      setProofImages([]);
      
      if (onSuccess) {
        onSuccess();
      }
      
    } catch (error) {
      console.error('Error uploading product:', error);
      toast.error('Failed to upload product: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Name *
          </label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="e.g., Organic Red Apples"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price (₹) *
          </label>
          <input
            type="number"
            required
            min="0"
            step="0.01"
            className="input-field"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
            placeholder="e.g., 199"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Stock Quantity *
          </label>
          <input
            type="number"
            required
            min="0"
            className="input-field"
            value={formData.stock}
            onChange={(e) => setFormData({...formData, stock: e.target.value})}
            placeholder="e.g., 100"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            required
            className="input-field"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description *
        </label>
        <textarea
          required
          rows="4"
          className="input-field"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          placeholder="Describe your product, farming methods, benefits, etc."
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Certifications (comma-separated)
        </label>
        <input
          type="text"
          className="input-field"
          placeholder="USDA Organic, India Organic, Non-GMO, etc."
          value={formData.certifications}
          onChange={(e) => setFormData({...formData, certifications: e.target.value})}
        />
        <p className="text-xs text-gray-500 mt-1">Separate multiple certifications with commas</p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Product Images *
        </label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => setImages(Array.from(e.target.files))}
          className="input-field"
        />
        {images.length > 0 && (
          <p className="text-sm text-green-600 mt-1">
            {images.length} image(s) selected
          </p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          Upload at least one product image (JPG, PNG, WebP)
        </p>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Organic Proof Images (Optional)
        </label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => setProofImages(Array.from(e.target.files))}
          className="input-field"
        />
        {proofImages.length > 0 && (
          <p className="text-sm text-green-600 mt-1">
            {proofImages.length} proof image(s) selected
          </p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          Upload certificates, farm photos, or other proof of organic practices
        </p>
      </div>
      
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Uploading...
          </span>
        ) : (
          'Upload Product'
        )}
      </button>
    </form>
  );
};