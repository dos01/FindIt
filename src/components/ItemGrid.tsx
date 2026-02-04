import React from 'react';
import ItemCard from './ItemCard';
import { Item } from '../types';

interface ItemGridProps {
    items: Item[];
}

const ItemGrid: React.FC<ItemGridProps> = ({ items }) => {
    return (
        <div className="item-grid">
            {items.length > 0 ? (
                items.map(item => <ItemCard key={item.id} item={item} />)
            ) : (
                <div className="no-items glass">
                    <h3>No items found</h3>
                    <p>Try adjusting your search or filters</p>
                </div>
            )}
        </div>
    );
};

export default ItemGrid;
