import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

export const ComplaintModal = ({ product, onClose, onSubmit }) => {
  const [complaint, setComplaint] = useState({
    subject: '',
    description: '',
    type: 'authenticity'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...complaint,
      productId: product.id,
      productName: product.name,
      date: new Date().toISOString()
    });
    toast.success('Complaint submitted successfully');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Raise Complaint</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX />
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">
          Product: <span className="font-semibold">{product.name}</span>
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Complaint Type</label>
            <select
              required
              className="input-field"
              value={complaint.type}
              onChange={(e) => setComplaint({...complaint, type: e.target.value})}
            >
              <option value="authenticity">Product Authenticity</option>
              <option value="quality">Quality Issue</option>
              <option value="delivery">Delivery Issue</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <input
              type="text"
              required
              className="input-field"
              value={complaint.subject}
              onChange={(e) => setComplaint({...complaint, subject: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              required
              rows="4"
              className="input-field"
              value={complaint.description}
              onChange={(e) => setComplaint({...complaint, description: e.target.value})}
              placeholder="Please provide detailed information about your complaint..."
            />
          </div>
          
          <button type="submit" className="w-full btn-primary">
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
};