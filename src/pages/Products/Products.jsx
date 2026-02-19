import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductsHero from '../../components/Products/ProductsHero/ProductsHero';
import ProductFilters from '../../components/Products/ProductFilters/ProductFilters';
import ProductGrid from '../../components/Products/ProductGrid/ProductGrid';
import ActiveFilters from '../../components/Products/ActiveFilters/ActiveFilters';
import { products as initialProducts, categories, brands } from '../../data/mockData';
import './Products.scss';

const Products = () => {
    const [searchParams] = useSearchParams();

    // Initial state from URL
    const initialCategory = searchParams.get('category');
    const initialSubcategory = searchParams.get('subcategory');

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [filteredProducts, setFilteredProducts] = useState(initialProducts);

    // Filter State - Changed category and subcategory to arrays for multi-select
    const [filters, setFilters] = useState({
        category: initialCategory ? [initialCategory] : [],
        subcategory: initialSubcategory ? [initialSubcategory] : [],
        brands: [],
        priceRange: [0, 2000],
        inStock: false,
        isPromo: false
    });

    // View Mode State
    const [viewMode, setViewMode] = useState('grid');
    // Sort State
    const [sortOption, setSortOption] = useState('popularity');

    // Sync filters with URL params
    // Sync filters with URL params
    useEffect(() => {
        const categoryParam = searchParams.get('category');
        const subcategoryParam = searchParams.get('subcategory');

        setFilters(prev => {
            // Check if we need to update to avoid infinite loops or unnecessary re-renders
            const currentCat = prev.category[0];
            const currentSub = prev.subcategory[0];

            // If URL params are different from current state, update state
            if (categoryParam !== currentCat || subcategoryParam !== currentSub) {
                return {
                    ...prev,
                    category: categoryParam ? [categoryParam] : [],
                    subcategory: subcategoryParam ? [subcategoryParam] : [],
                    // Optional: Reset other filters on main navigation change?
                    // For now, let's keep other filters to be less disruptive, 
                    // or reset them if that's standard behavior. 
                    // Let's reset purely to ensure "fresh" navigation feel from Navbar.
                    brands: [],
                    inStock: false,
                    isPromo: false
                };
            }
            return prev;
        });
    }, [searchParams]);


    // Filtering Logic
    useEffect(() => {
        let result = [...initialProducts];

        // 1. Category
        if (filters.category.length > 0) {
            result = result.filter(p => filters.category.includes(p.category));
        }

        // 2. Subcategory
        if (filters.subcategory.length > 0) {
            result = result.filter(p => filters.subcategory.includes(p.subcategory));
        }

        // 3. Brands
        if (filters.brands.length > 0) {
            result = result.filter(p => filters.brands.includes(p.brand));
        }

        // 4. Price Range
        result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

        // 5. In Stock
        if (filters.inStock) {
            result = result.filter(p => p.inStock);
        }

        // 6. Promo
        if (filters.isPromo) {
            result = result.filter(p => p.isPromo);
        }

        // Sorting Logic
        switch (sortOption) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                result.sort((a, b) => b.id - a.id);
                break;
            case 'popularity':
            default:
                result.sort((a, b) => b.rating - a.rating);
                break;
        }

        setFilteredProducts(result);
    }, [filters, sortOption]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleCategoryChange = (categoryId) => {
        setFilters(prev => {
            const isSelected = prev.category.includes(categoryId);
            let newCategories;

            if (isSelected) {
                newCategories = prev.category.filter(id => id !== categoryId);
            } else {
                newCategories = [...prev.category, categoryId];
            }

            return {
                ...prev,
                category: newCategories,
                // Optional: clear subcategories if parent is removed? 
                // For multi-select, it's safer to keep them or filter them out.
                // Let's keep them for now to allow mixed filtering.
            };
        });
    };

    const handleSubcategoryChange = (subcategoryId) => {
        setFilters(prev => {
            const isSelected = prev.subcategory.includes(subcategoryId);
            let newSubcategories;

            if (isSelected) {
                newSubcategories = prev.subcategory.filter(id => id !== subcategoryId);
            } else {
                newSubcategories = [...prev.subcategory, subcategoryId];
            }

            // Auto-select parent category if not selected
            const parentCategory = categories.find(cat =>
                cat.subcategories?.some(sub => sub.id === subcategoryId)
            );

            let newCategories = [...prev.category];
            if (parentCategory && !newCategories.includes(parentCategory.id)) {
                newCategories.push(parentCategory.id);
            }

            return {
                ...prev,
                subcategory: newSubcategories,
                category: newCategories
            };
        });
    };

    const handleRemoveFilter = (type, value) => {
        // Helper to remove specific item from array
        const removeFromArray = (arr, val) => arr.filter(item => item !== val);

        if (type === 'category') {
            setFilters(prev => ({ ...prev, category: removeFromArray(prev.category, value) }));
        } else if (type === 'subcategory') {
            setFilters(prev => ({ ...prev, subcategory: removeFromArray(prev.subcategory, value) }));
        } else if (type === 'brand') {
            setFilters(prev => ({ ...prev, brands: removeFromArray(prev.brands, value) }));
        } else if (type === 'priceRange') {
            setFilters(prev => ({ ...prev, priceRange: [0, 2000] }));
        } else if (type === 'inStock') {
            setFilters(prev => ({ ...prev, inStock: false }));
        } else if (type === 'isPromo') {
            setFilters(prev => ({ ...prev, isPromo: false }));
        }
    };

    const handleClearAll = () => {
        setFilters({
            category: [],
            subcategory: [],
            brands: [],
            priceRange: [0, 2000],
            inStock: false,
            isPromo: false
        });
    };

    return (
        <div className="products-page">
            <ProductsHero />
            <div className="container products-content">
                <aside className={`filters-sidebar ${isSidebarOpen ? 'open' : ''}`}>

                    <ProductFilters
                        filters={filters}
                        categories={categories}
                        brands={brands}
                        onFilterChange={handleFilterChange}
                        onCategoryChange={handleCategoryChange}
                        onSubcategoryChange={handleSubcategoryChange}
                    />
                </aside>
                {/* Mobile overlay */}
                {isSidebarOpen && (
                    <div className="sidebar-overlay lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
                )}
                <main className="products-grid-area">
                    <ActiveFilters
                        filters={filters}
                        categories={categories}
                        onRemoveFilter={handleRemoveFilter}
                        onClearAll={handleClearAll}
                    />
                    <ProductGrid
                        products={filteredProducts}
                        sortOption={sortOption}
                        onSortChange={setSortOption}
                        onToggleFilters={() => setIsSidebarOpen(true)}
                        viewMode={viewMode}
                        onViewModeChange={setViewMode}
                    />
                </main>
            </div>
        </div >
    );
};

export default Products;
