import React from 'react';
import { Item } from '../types';

interface ItemCardProps {
    item: Item;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
    return (
        <div className="item-card glass">
            <div className="card-image">
                <img src={item.image} alt={item.title} />
                <span className={`status-badge ${item.status.toLowerCase()}`}>
                    {item.status}
                </span>
            </div>
            <div className="card-info">
                <span className="category-tag">{item.category}</span>
                <h3>{item.title}</h3>
                <p className="location">📍 {item.location}</p>
                <div className="card-footer">
                    <span className="date">{item.date}</span>
                    <button className="btn-details">Details →</button>
                </div>
            </div>
        </div>
    );
};

export default ItemCard;
