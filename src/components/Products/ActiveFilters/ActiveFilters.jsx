import React from 'react';
import './ActiveFilters.scss';

const ActiveFilters = ({ filters, categories, onRemoveFilter, onClearAll }) => {
    // Helper to find category name by id
    const getCategoryName = (id) => {
        const cat = categories.find(c => c.id === id);
        return cat ? cat.name : id;
    };

    // Helper to find subcategory name by id
    const getSubcategoryName = (id) => {
        for (const cat of categories) {
            if (cat.subcategories) {
                const sub = cat.subcategories.find(s => s.id === id);
                if (sub) return sub.name;
            }
        }
        return id;
    };

    const hasActiveFilters =
        filters.category.length > 0 ||
        filters.subcategory.length > 0 ||
        filters.brands.length > 0 ||
        filters.inStock ||
        filters.isPromo ||
        filters.priceRange[1] < 2000;

    if (!hasActiveFilters) return null;

    return (
        <div className="active-filters">
            <span className="active-filters-label">Filtre active:</span>

            <div className="chips-container">
                {/* Categories */}
                {filters.category.map(catId => (
                    <div key={`cat-${catId}`} className="filter-chip">
                        <span>Categorie: {getCategoryName(catId)}</span>
                        <button onClick={() => onRemoveFilter('category', catId)} aria-label="Remove filter">×</button>
                    </div>
                ))}

                {/* Subcategories */}
                {filters.subcategory.map(subId => (
                    <div key={`sub-${subId}`} className="filter-chip">
                        <span>Subcategorie: {getSubcategoryName(subId)}</span>
                        <button onClick={() => onRemoveFilter('subcategory', subId)} aria-label="Remove filter">×</button>
                    </div>
                ))}

                {/* Brands */}
                {filters.brands.map(brand => (
                    <div key={`brand-${brand}`} className="filter-chip">
                        <span>Brand: {brand}</span>
                        <button onClick={() => onRemoveFilter('brand', brand)} aria-label="Remove filter">×</button>
                    </div>
                ))}

                {/* Price */}
                {filters.priceRange[1] < 2000 && (
                    <div className="filter-chip">
                        <span>Preț: &lt; {filters.priceRange[1]} RON</span>
                        <button onClick={() => onRemoveFilter('priceRange')} aria-label="Remove filter">×</button>
                    </div>
                )}

                {/* Availability */}
                {filters.inStock && (
                    <div className="filter-chip">
                        <span>În stoc</span>
                        <button onClick={() => onRemoveFilter('inStock')} aria-label="Remove filter">×</button>
                    </div>
                )}

                {/* Promo */}
                {filters.isPromo && (
                    <div className="filter-chip">
                        <span>Promoții</span>
                        <button onClick={() => onRemoveFilter('isPromo')} aria-label="Remove filter">×</button>
                    </div>
                )}
            </div>

            <button className="clear-all-btn" onClick={onClearAll}>
                Șterge tot
            </button>
        </div>
    );
};

export default ActiveFilters;
