import React, { useState, useEffect } from 'react';
import './ProductFilters.scss';

const FilterSection = ({ title, children, isOpen = true }) => {
    const [open, setOpen] = useState(isOpen);

    return (
        <div className="w-full filter-section mb-2">
            <button
                type="button"
                className={`flex items-center justify-between w-full rounded-lg transition-colors filter-trigger ${open ? 'bg-muted' : 'hover:bg-muted'}`}
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <h4 className="font-medium text-foreground">{title}</h4>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`lucide lucide-chevron-down h-4 w-4 transition-transform text-muted-foreground ${open ? 'rotate-180' : ''}`}
                >
                    <path d="m6 9 6 6 6-6"></path>
                </svg>
            </button>
            <div
                className={`filter-content ${open ? 'is-open' : ''}`}
            >
                <div className="pt-3 px-2">
                    {children}
                </div>
            </div>
        </div>
    );
};

const ProductFilters = ({ filters, categories, brands, onFilterChange, onCategoryChange, onSubcategoryChange }) => {
    // Local state to track which categories are expanded
    // Initialize with the currently selected categories if they exist
    const [expandedCategories, setExpandedCategories] = useState(
        filters.category.length > 0 ? filters.category : []
    );

    // Sync expanded state if external filter changes
    useEffect(() => {
        if (filters.category.length > 0) {
            const newExpanded = filters.category.filter(id => !expandedCategories.includes(id));
            if (newExpanded.length > 0) {
                setExpandedCategories(prev => [...prev, ...newExpanded]);
            }
        }
    }, [filters.category]);

    const toggleCategory = (categoryId) => {
        setExpandedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(id => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const handleCategoryClick = (categoryId) => {
        onCategoryChange(categoryId);
        // Auto-expand when selecting
        if (!expandedCategories.includes(categoryId)) {
            setExpandedCategories(prev => [...prev, categoryId]);
        }
    };

    return (
        <div className="space-y-3 product-filters">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Filtre</h3>
            </div>

            <FilterSection title="Categorii">
                <div className="space-y-2">
                    {categories.map((cat) => {
                        const isExpanded = expandedCategories.includes(cat.id);
                        const isSelected = filters.category.includes(cat.id);

                        return (
                            <div key={cat.id} className="space-y-1">
                                <div className="flex items-center gap-1">
                                    <button
                                        className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all hover:bg-muted ${isSelected ? 'bg-muted font-medium text-primary' : 'text-foreground'}`}
                                        onClick={() => handleCategoryClick(cat.id)}
                                    >
                                        <span className="text-lg">{cat.icon}</span>
                                        <span className="flex-1 text-left">{cat.name}</span>
                                    </button>
                                    {cat.subcategories && (
                                        <button
                                            className={`inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all hover:bg-accent rounded-md h-8 w-8 p-0 flex-shrink-0 text-muted-foreground hover:text-foreground ${isExpanded ? 'rotate-180 text-primary' : ''}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleCategory(cat.id);
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-3 w-3 transition-transform">
                                                <path d="m6 9 6 6 6-6"></path>
                                            </svg>
                                        </button>
                                    )}
                                </div>

                                {/* Subcategories */}
                                <div className={`subcategory-list ${isExpanded ? 'expanded' : ''}`}>
                                    {cat.subcategories && cat.subcategories.map(sub => {
                                        const isSubSelected = filters.subcategory.includes(sub.id);
                                        return (
                                            <button
                                                key={sub.id}
                                                className={isSubSelected ? 'active' : ''}
                                                onClick={() => onSubcategoryChange(sub.id)}
                                            >
                                                {sub.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </FilterSection>

            <FilterSection title="Producători">
                <div className="space-y-1">
                    {brands.map((brand) => (
                        <button
                            key={brand}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all hover:bg-muted ${filters.brands.includes(brand) ? 'bg-muted font-medium text-primary' : 'text-foreground'}`}
                            onClick={() => {
                                const newBrands = filters.brands.includes(brand)
                                    ? filters.brands.filter(b => b !== brand)
                                    : [...filters.brands, brand];
                                onFilterChange('brands', newBrands);
                            }}
                        >
                            {brand}
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Preț (RON)">
                <div className="px-1">
                    <div className="price-slider-container">
                        <div className="slider-track-bg"></div>
                        <div
                            className="slider-track-active"
                            style={{
                                left: `${(filters.priceRange[0] / 2000) * 100}%`,
                                right: `${100 - (filters.priceRange[1] / 2000) * 100}%`
                            }}
                        ></div>
                        <input
                            type="range"
                            min="0"
                            max="2000"
                            step="50"
                            value={filters.priceRange[0]}
                            onChange={(e) => {
                                const val = Math.min(parseInt(e.target.value), filters.priceRange[1] - 50);
                                onFilterChange('priceRange', [val, filters.priceRange[1]]);
                            }}
                        />
                        <input
                            type="range"
                            min="0"
                            max="2000"
                            step="50"
                            value={filters.priceRange[1]}
                            onChange={(e) => {
                                const val = Math.max(parseInt(e.target.value), filters.priceRange[0] + 50);
                                onFilterChange('priceRange', [filters.priceRange[0], val]);
                            }}
                        />
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span className="text-foreground font-medium">{filters.priceRange[0]} RON</span>
                        <span className="text-foreground font-medium">{filters.priceRange[1]} RON</span>
                    </div>
                </div>
            </FilterSection>

            <FilterSection title="Disponibilitate">
                <button
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all hover:bg-muted ${filters.inStock ? 'bg-muted font-medium text-primary' : 'text-foreground'}`}
                    onClick={() => onFilterChange('inStock', !filters.inStock)}
                >
                    Doar produse în stoc
                </button>
            </FilterSection>

            <FilterSection title="Promoții">
                <button
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all hover:bg-muted ${filters.isPromo ? 'bg-muted font-medium text-primary' : 'text-foreground'}`}
                    onClick={() => onFilterChange('isPromo', !filters.isPromo)}
                >
                    Doar produse în promoție
                </button>
            </FilterSection>
        </div>
    );
};

export default ProductFilters;
