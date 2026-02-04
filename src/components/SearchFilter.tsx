import React from 'react';
import { Category } from '../types';

interface SearchFilterProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    filterCategory: Category;
    setFilterCategory: (category: Category) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ searchQuery, setSearchQuery, filterCategory, setFilterCategory }) => {
    const categories: Category[] = ['All', 'Electronics', 'Pets', 'Keys', 'Wallets', 'Clothing', 'Other'];

    return (
        <div className="search-filter-container">
            <div className="search-bar glass">
                <input
                    type="text"
                    placeholder="Search for lost or found items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <span className="search-icon">🔍</span>
            </div>
            <div className="filter-chips">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`chip ${filterCategory === cat ? 'active' : ''}`}
                        onClick={() => setFilterCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SearchFilter;
