import React, { useMemo } from 'react';
import { products } from '../../data/mockData';
import ProductCard from '../Home/ProductSection/ProductCard';
import './RelatedProducts.scss';

const RelatedProducts = ({ currentProductId, category }) => {
    const relatedProducts = useMemo(() => {
        return products
            .filter(p => p.category === category && p.id !== currentProductId)
            .slice(0, 4);
    }, [category, currentProductId]);

    if (relatedProducts.length === 0) return null;

    return (
        <div className="related-products">
            <h3 className="section-title">Produse similare</h3>
            <div className="products-grid">
                {relatedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;
