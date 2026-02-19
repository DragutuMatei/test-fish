import React from 'react';
import ProductCard from '../../Home/ProductSection/ProductCard';
import ProductSort from './ProductSort';
import './ProductGrid.scss';

const ProductGrid = ({ products, sortOption, onSortChange, onToggleFilters, viewMode, onViewModeChange }) => {
    return (
        <div className="products-grid-container">
            <ProductSort
                productCount={products.length}
                onToggleFilters={onToggleFilters}
                sortOption={sortOption}
                onSortChange={onSortChange}
                viewMode={viewMode}
                onViewModeChange={onViewModeChange}
            />

            <div className={`product-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
                {products.length > 0 ? (
                    products.map(product => (
                        <ProductCard key={product.id} product={product} viewMode={viewMode} />
                    ))
                ) : (
                    <div className="no-results">
                        <p>Nu am găsit produse conform filtrelor selectate.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductGrid;
