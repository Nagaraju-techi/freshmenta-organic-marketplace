import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../firebase/authService';
import { uploadMultipleImages } from '../firebase/storageService';
import toast from 'react-hot-toast';
import { FiUpload, FiCheck, FiX } from 'react-icons/fi';
import './BrandRegistration.css';

export const BrandRegistration = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    brandName: user?.farmerProfile?.brandName || '',
    description: '',
    registrationNumber: '',
    website: ''
  });
  const [certificates, setCertificates] = useState([]);
  const [certificatePreviews, setCertificatePreviews] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCertificateChange = (e) => {
    const files = Array.from(e.target.files);
    if (certificates.length + files.length > 5) {
      toast.error('Maximum 5 certificates allowed');
      return;
    }
    
    setCertificates([...certificates, ...files]);
    const previews = files.map(file => URL.createObjectURL(file));
    setCertificatePreviews([...certificatePreviews, ...previews]);
  };

  const removeCertificate = (index) => {
    setCertificates(certificates.filter((_, i) => i !== index));
    URL.revokeObjectURL(certificatePreviews[index]);
    setCertificatePreviews(certificatePreviews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      let certificateUrls = [];
      if (certificates.length > 0) {
        certificateUrls = await uploadMultipleImages(certificates, `certificates/${user.uid}`);
      }
      
      const updatedProfile = {
        farmerProfile: {
          ...user.farmerProfile,
          ...formData,
          certificates: certificateUrls,
          isVerified: false,
          submittedAt: new Date().toISOString()
        }
      };
      
      const result = await updateUserProfile(user.uid, updatedProfile);
      if (result.success) {
        setUser({ ...user, ...updatedProfile });
        toast.success('Brand registration submitted for verification');
      } else {
        toast.error('Failed to submit registration');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="brand-registration">
      <div className="brand-card">
        <h2>Register Your Brand</h2>
        <p>Get verified and build trust with customers</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Brand Name *</label>
            <input
              type="text"
              name="brandName"
              value={formData.brandName}
              onChange={handleChange}
              required
              placeholder="Enter your brand name"
            />
          </div>
          
          <div className="form-group">
            <label>Brand Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Tell customers about your brand and farming practices"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Registration Number</label>
              <input
                type="text"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="FSSAI / Organic certification number"
              />
            </div>
            
            <div className="form-group">
              <label>Website</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://yourbrand.com"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Upload Certificates (Organic/FSSAI)</label>
            <div className="upload-area" onClick={() => document.getElementById('certInput').click()}>
              <FiUpload size={24} />
              <p>Upload your organic certification documents</p>
              <small>JPG, PNG, PDF (Max 5 files)</small>
            </div>
            <input
              type="file"
              id="certInput"
              multiple
              accept="image/*,.pdf"
              onChange={handleCertificateChange}
              style={{ display: 'none' }}
            />
            {certificatePreviews.length > 0 && (
              <div className="preview-grid">
                {certificatePreviews.map((preview, index) => (
                  <div key={index} className="preview-item">
                    <img src={preview} alt={`Certificate ${index + 1}`} />
                    <button type="button" onClick={() => removeCertificate(index)}>
                      <FiX />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="info-box">
            <FiCheck />
            <div>
              <strong>Why get verified?</strong>
              <p>Verified brands get a trust badge, better visibility, and increased customer confidence.</p>
            </div>
          </div>
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit for Verification'}
          </button>
        </form>
      </div>
    </div>
  );
};