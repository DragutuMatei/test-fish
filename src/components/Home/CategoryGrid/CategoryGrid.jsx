import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryGrid.scss';

const categories = [
    { name: "Lansete", image: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800" },
    { name: "Mulinete", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800" },
    { name: "Momeli", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800" },
    { name: "Accesorii", image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=800" },
    { name: "Îmbrăcăminte", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800" },
    { name: "Reduceri", image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800" }
];

const CategoryGrid = () => {
    return (
        <section className="category-section container">
            <div className="section-header text-center">
                <h2>Explorează Categoriile</h2>
                <p>Găsește exact ce ai nevoie pentru pasiunea ta</p>
            </div>
            <div className="category-grid">
                {categories.map((cat, index) => (
                    <Link to={`/products?category=${cat.name}`} key={index} className="category-card">
                        <div className="image-wrapper">
                            <img src={cat.image} alt={cat.name} />
                            <div className="overlay"></div>
                            <div className="content">
                                <h3>{cat.name}</h3>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default CategoryGrid;
