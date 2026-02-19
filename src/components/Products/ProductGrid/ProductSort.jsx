import React, { useState, useRef, useEffect } from 'react';
import './ProductSort.scss';

const ProductSort = ({ productCount, onToggleFilters, sortOption, onSortChange, viewMode, onViewModeChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const options = [
        { value: 'popularity', label: 'Popularitate' },
        { value: 'price-asc', label: 'Preț crescător' },
        { value: 'price-desc', label: 'Preț descrescător' },
        { value: 'newest', label: 'Cele mai noi' }
    ];

    const selectedLabel = options.find(opt => opt.value === sortOption)?.label || 'Popularitate';

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleOptionClick = (value) => {
        onSortChange(value);
        setIsOpen(false);
    };

    return (
        <div className="product-sort-bar">
            {/* Mobile Filter Toggle */}
            <div className="mobile-filter-toggle lg:hidden">
                <button className="btn-outline" onClick={onToggleFilters}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sliders-horizontal mr-2 h-4 w-4">
                        <line x1="21" x2="14" y1="4" y2="4"></line>
                        <line x1="10" x2="3" y1="4" y2="4"></line>
                        <line x1="21" x2="12" y1="12" y2="12"></line>
                        <line x1="8" x2="3" y1="12" y2="12"></line>
                        <line x1="21" x2="16" y1="20" y2="20"></line>
                        <line x1="12" x2="3" y1="20" y2="20"></line>
                        <line x1="14" x2="14" y1="2" y2="6"></line>
                        <line x1="8" x2="8" y1="10" y2="14"></line>
                        <line x1="16" x2="16" y1="18" y2="22"></line>
                    </svg>
                    Filtre
                </button>
                <span className="product-count text-muted-foreground">
                    <span className="font-semibold text-foreground">{productCount}</span> produse găsite
                </span>
            </div>

            {/* Desktop Sort & View */}
            <div className="desktop-sort-actions">
                <div className="sort-dropdown-container" ref={dropdownRef}>
                    <button
                        type="button"
                        className={`sort-trigger ${isOpen ? 'active' : ''}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span>{selectedLabel}</span>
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
                            className={`chevron-icon ${isOpen ? 'rotate' : ''}`}
                        >
                            <path d="m6 9 6 6 6-6"></path>
                        </svg>
                    </button>

                    {isOpen && (
                        <div className="sort-dropdown-menu">
                            <div className="options-list">
                                {options.map((option) => (
                                    <button
                                        key={option.value}
                                        className={`option-item ${sortOption === option.value ? 'selected' : ''}`}
                                        onClick={() => handleOptionClick(option.value)}
                                    >
                                        <span>{option.label}</span>
                                        {sortOption === option.value && (
                                            <span className="check-icon">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M20 6 9 17l-5-5"></path>
                                                </svg>
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="view-toggles hidden sm:flex">
                    <button
                        className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                        onClick={() => onViewModeChange('grid')}
                        aria-label="Grid view"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-grid3x3 h-4 w-4">
                            <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                            <path d="M3 9h18"></path>
                            <path d="M3 15h18"></path>
                            <path d="M9 3v18"></path>
                            <path d="M15 3v18"></path>
                        </svg>
                    </button>
                    <button
                        className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                        onClick={() => onViewModeChange('list')}
                        aria-label="List view"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list h-4 w-4">
                            <path d="M3 12h.01"></path>
                            <path d="M3 18h.01"></path>
                            <path d="M3 6h.01"></path>
                            <path d="M8 12h13"></path>
                            <path d="M8 18h13"></path>
                            <path d="M8 6h13"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductSort;
