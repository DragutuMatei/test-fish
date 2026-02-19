import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../../data/mockData';
import ProductGallery from '../../components/ProductDetails/ProductGallery';
import ProductInfo from '../../components/ProductDetails/ProductInfo';
import ProductVariants from '../../components/ProductDetails/ProductVariants';
import ProductTabs from '../../components/ProductDetails/ProductTabs';
import RelatedProducts from '../../components/ProductDetails/RelatedProducts';
import './ProductDetails.scss';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API fetch
        setLoading(true);
        const foundProduct = products.find(p => p.id === parseInt(id));

        // If not found, fall back to the detailed product (id: 1) for demo purposes if the user clicks another one
        // In a real app, this would handle 404
        if (foundProduct) {
            // Check if it has detailed info (variants etc), if not merge with dummy details from id 1 for demo
            if (!foundProduct.variants) {
                const dummyDetails = products.find(p => p.id === 1);
                setProduct({ ...foundProduct, variants: dummyDetails.variants, specs: dummyDetails.specs, reviews: dummyDetails.reviews, benefits: dummyDetails.benefits, description: dummyDetails.description, images: [foundProduct.image, ...dummyDetails.images.slice(1)] });
            } else {
                setProduct(foundProduct);
            }
        } else {
            setProduct(null);
        }
        setLoading(false);
        window.scrollTo(0, 0);

    }, [id]);

    if (loading) return <div className="loading-container">Loading...</div>;
    if (!product) return <div className="error-container">Product not found</div>;

    return (
        <div className="product-details-page">
            <div className="breadcrumb-container">
                <div className="container">
                    <Link to="/">Acasă</Link> / <Link to="/products">Produse</Link> / <span>{product.title}</span>
                </div>
            </div>

            <div className="container product-main-content">
                <Link to="/products" className="back-button">
                    ← Înapoi la produse
                </Link>

                <div className="product-grid">
                    <div className="product-gallery-wrapper">
                        <ProductGallery images={product.images || [product.image]} badges={product.badges} />
                    </div>
                    <div className="product-info-wrapper">
                        <ProductInfo product={product} />
                    </div>
                </div>

                {product.variants && (
                    <div className="product-variants-wrapper">
                        <ProductVariants variants={product.variants} />
                    </div>
                )}

                <div className="product-tabs-wrapper">
                    <ProductTabs product={product} />
                </div>

                <div className="related-products-wrapper">
                    <RelatedProducts currentProductId={product.id} category={product.category} />
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
