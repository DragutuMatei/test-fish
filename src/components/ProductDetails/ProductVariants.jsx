import React from 'react';
import './ProductVariants.scss';

const ProductVariants = ({ variants }) => {
    return (
        <div className="product-variants">
            <h3 className="section-title">Variante disponibile</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Model</th>
                            <th>Cod Produs</th>
                            <th>Disponibilitate</th>
                            <th>Preț</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {variants.map((variant) => (
                            <tr key={variant.id}>
                                <td className="font-medium">{variant.name}</td>
                                <td className="text-muted">{variant.sku}</td>
                                <td>
                                    {variant.stock ? (
                                        <span className="status-in-stock">In Stoc</span>
                                    ) : (
                                        <span className="status-out-stock">Stoc Epuizat</span>
                                    )}
                                </td>
                                <td className="price-cell">
                                    <div className="flex flex-col">
                                        <span className="current">{variant.price} RON</span>
                                        {variant.oldPrice && <span className="old">{variant.oldPrice} RON</span>}
                                    </div>
                                </td>
                                <td>
                                    <button
                                        className="add-btn"
                                        disabled={!variant.stock}
                                    >
                                        Adaugă
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductVariants;
