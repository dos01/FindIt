import React, { useState } from 'react';
import { Item, Category } from '../types';

interface ReportModalProps {
    type: 'Lost' | 'Found';
    onClose: () => void;
    onSubmit: (item: Item) => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ type, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        title: '',
        category: 'Electronics' as Category,
        location: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem: Item = {
            ...formData,
            id: Date.now(),
            status: type,
            image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=400&auto=format' // Mock image
        };
        onSubmit(newItem);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Report {type} Item</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Item Name</label>
                        <input type="text" name="title" required onChange={handleChange} placeholder="e.g. Blue Wallet" />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select name="category" value={formData.category} onChange={handleChange}>
                                <option value="Electronics">Electronics</option>
                                <option value="Pets">Pets</option>
                                <option value="Keys">Keys</option>
                                <option value="Wallets">Wallets</option>
                                <option value="Clothing">Clothing</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Date</label>
                            <input type="date" name="date" value={formData.date} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Location</label>
                        <input type="text" name="location" required onChange={handleChange} placeholder="e.g. Central Station" />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" rows={3} onChange={handleChange} placeholder="Provide any identifying details..."></textarea>
                    </div>
                    <button type="submit" className="btn-primary w-full">Submit Report</button>
                </form>
            </div>
        </div>
    );
};

export default ReportModal;
