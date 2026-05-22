import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../firebase/authService';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiCalendar, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import './Profile.css';

export const Profile = () => {
  const { user, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await updateUserProfile(user.uid, formData);
    if (result.success) {
      setUser({ ...user, ...formData });
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } else {
      toast.error('Failed to update profile');
    }
    setLoading(false);
  };

  const getInitials = (name) => {
    return name?.charAt(0).toUpperCase() || 'U';
  };

  const joinedDate = user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : 'Recently';

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {getInitials(user?.name)}
            </div>
            <h2 className="profile-name">{user?.name}</h2>
            <p className="profile-email">{user?.email}</p>
          </div>
          
          <div className="profile-content">
            <div className="info-section">
              <h3 className="section-title">Personal Information</h3>
              
              {!isEditing ? (
                <div className="info-grid">
                  <div className="info-item">
                    <div className="info-label">Full Name</div>
                    <div className="info-value">{user?.name}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Email Address</div>
                    <div className="info-value">{user?.email}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Phone Number</div>
                    <div className="info-value">{user?.phone || 'Not provided'}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Member Since</div>
                    <div className="info-value">{joinedDate}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Role</div>
                    <div className="info-value capitalize">{user?.role || 'customer'}</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="edit-form">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="form-input"
                      rows="3"
                      placeholder="Enter your delivery address"
                    />
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="save-btn" disabled={loading}>
                      <FiSave /> {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>
                      <FiX /> Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
            
            {!isEditing && (
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                <FiEdit2 /> Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};