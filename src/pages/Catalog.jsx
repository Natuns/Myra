import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { Search, Eye, ShoppingCart, HelpCircle, Check, Info } from "lucide-react";

export default function Catalog() {
  const { products, addToCart } = useContext(AppContext);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null); // For detail modal
  const [quantities, setQuantities] = useState({}); // Local quantity state per product

  // Categories list
  const categoriesList = [
    { id: "all", label: "Todas las Partes" },
    { id: "radiadores", label: "Radiadores" },
    { id: "post-enfriadores", label: "Post-Enfriadores" },
    { id: "catalizadores", label: "Catalizadores" },
    { id: "aires-acondicionados", label: "Aires Acondicionados" }
  ];

  // Filtering products
  const filteredProducts = products.filter((prod) => {
    const matchesSearch = 
      prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prod.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || prod.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleQuantityChange = (prodId, val) => {
    const num = parseInt(val) || 1;
    if (num < 1) return;
    setQuantities((prev) => ({ ...prev, [prodId]: num }));
  };

  const handleAddToCart = (product) => {
    const qty = quantities[product.id] || 1;
    addToCart(product, qty);
    // Reset quantity
    setQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  return (
    <div className="container animate-fade-in" style={{ padding: "40px 24px 80px 24px", minHeight: "80vh" }}>
      
      {/* Page Header */}
      <div style={{ textAlign: "left", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.2rem", marginBottom: "10px" }}>Catálogo Profesional de Partes</h1>
        <p style={{ color: "hsl(var(--text-muted))" }}>
          Busca por nombre de autoparte, modelo de tractocamión o código SKU. Agrega piezas a tu carrito para cotización directa.
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="glass-panel" style={{
        padding: "20px",
        marginBottom: "40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px"
      }}>
        {/* Search */}
        <div style={{
          position: "relative",
          flexGrow: 1,
          maxWidth: "400px",
          width: "100%"
        }}>
          <span style={{
            position: "absolute",
            top: "50%",
            left: "14px",
            transform: "translateY(-50%)",
            color: "hsl(var(--text-muted))",
            pointerEvents: "none"
          }}>
            <Search size={18} />
          </span>
          <input 
            type="text" 
            placeholder="Buscar radiador, Kenworth, SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              paddingLeft: "42px",
              marginBottom: 0
            }}
            className="form-input"
          />
        </div>

        {/* Category buttons list */}
        <div style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap"
        }}>
          {categoriesList.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`btn btn-sm ${isActive ? 'btn-primary-fire' : 'btn-secondary'}`}
                style={{
                  textTransform: "capitalize",
                  borderRadius: "4px"
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{
          padding: "80px 20px",
          textAlign: "center",
          color: "hsl(var(--text-muted))",
          border: "1.5px dashed hsl(var(--border-color))",
          borderRadius: "12px",
          marginTop: "20px"
        }}>
          <h3 style={{ marginBottom: "10px", color: "#ffffff" }}>No se encontraron partes</h3>
          <p>Intenta cambiar los filtros de búsqueda o categoría.</p>
        </div>
      ) : (
        <div className="grid-cols-4">
          {filteredProducts.map((prod) => {
            const qty = quantities[prod.id] || 1;
            const isOutOfStock = prod.stock <= 0;
            const isFireAccent = prod.category === "radiadores" || prod.category === "catalizadores";
            
            return (
              <div key={prod.id} className="item-card">
                
                {/* Image */}
                <div className="item-card-image">
                  <img src={prod.image} alt={prod.name} />
                  <span className={`badge ${isFireAccent ? 'badge-fire' : 'badge-ice'}`} style={{
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    zIndex: 2
                  }}>
                    {prod.category}
                  </span>
                  
                  {/* Stock tag */}
                  <span style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    padding: "3px 8px",
                    borderRadius: "4px",
                    backgroundColor: isOutOfStock ? "rgba(239, 68, 68, 0.9)" : "rgba(16, 185, 129, 0.9)",
                    color: "#ffffff",
                    zIndex: 2
                  }}>
                    {isOutOfStock ? "Bajo pedido" : `Stock: ${prod.stock}`}
                  </span>
                </div>

                {/* Content */}
                <div className="item-card-content">
                  <span className="tabular-nums" style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))", fontWeight: "bold" }}>
                    SKU: {prod.sku}
                  </span>
                  <h3 className="item-card-title" style={{ marginTop: "4px" }}>{prod.name}</h3>
                  <p className="item-card-desc">{prod.description}</p>
                  
                  {/* Technical Specs button */}
                  <button 
                    onClick={() => setSelectedProduct(prod)}
                    className="clickable"
                    style={{
                      background: "none",
                      border: "none",
                      color: isFireAccent ? "hsl(var(--accent-fire))" : "hsl(var(--accent-ice))",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      marginBottom: "20px",
                      textAlign: "left"
                    }}
                    title="Ver ficha técnica"
                  >
                    <Eye size={14} />
                    <span>Ficha técnica completa</span>
                  </button>

                  {/* Actions footer */}
                  <div style={{
                    borderTop: "1px solid hsl(var(--border-color))",
                    paddingTop: "15px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    marginTop: "auto"
                  }}>
                    {/* Price display / Cotizar */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>Ref. de mercado</span>
                      <span className="item-card-price tabular-nums" style={{ color: "#ffffff" }}>
                        ${prod.price.toLocaleString("es-MX")}.00
                      </span>
                    </div>

                    {/* Qty and add button row */}
                    <div style={{ display: "flex", gap: "8px" }}>
                      <input 
                        type="number" 
                        min="1"
                        value={qty}
                        onChange={(e) => handleQuantityChange(prod.id, e.target.value)}
                        style={{
                          width: "60px",
                          minHeight: "40px",
                          textAlign: "center",
                          padding: "5px",
                          marginBottom: 0,
                          borderRadius: "4px"
                        }}
                        className="form-input tabular-nums"
                        title="Cantidad"
                      />
                      
                      <button
                        onClick={() => handleAddToCart(prod)}
                        className={`btn btn-sm ${isFireAccent ? 'btn-primary-fire' : 'btn-primary-ice'}`}
                        style={{
                          flexGrow: 1,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minHeight: "40px",
                          borderRadius: "4px"
                        }}
                        title="Añadir a Cotización"
                      >
                        <ShoppingCart size={16} />
                        <span>Añadir</span>
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          backdropFilter: "blur(6px)",
          zIndex: 1100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }} onClick={() => setSelectedProduct(null)}>
          <div 
            className="glass-panel" 
            style={{
              maxWidth: "680px",
              width: "100%",
              backgroundColor: "hsl(var(--bg-primary))",
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              animation: "scaleIn 250ms cubic-bezier(0.16, 1, 0.3, 1) forwards"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div style={{ position: "relative", height: "240px", width: "100%" }}>
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
                padding: "20px",
                background: "linear-gradient(to top, rgba(15, 23, 42, 1) 0%, rgba(15, 23, 42, 0) 100%)"
              }}>
                <span className={`badge ${selectedProduct.category === "radiadores" || selectedProduct.category === "catalizadores" ? 'badge-fire' : 'badge-ice'}`}>
                  {selectedProduct.category}
                </span>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginTop: "8px" }}>{selectedProduct.name}</h2>
              </div>
              <button 
                onClick={() => setSelectedProduct(null)}
                style={{
                  position: "absolute",
                  top: "15px",
                  right: "15px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(0,0,0,0.5)",
                  color: "#ffffff",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
                className="clickable"
                title="Cerrar modal"
              >
                X
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "24px" }}>
              <div style={{ marginBottom: "20px" }}>
                <span className="tabular-nums" style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))", fontWeight: "bold" }}>
                  CÓDIGO SKU DE REFACCIÓN: {selectedProduct.sku}
                </span>
                <p style={{ marginTop: "10px", fontSize: "0.95rem", lineHeight: 1.5, color: "hsl(var(--text-muted))" }}>
                  {selectedProduct.description}
                </p>
              </div>

              {/* Specs Table */}
              <div style={{ marginBottom: "25px" }}>
                <span style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#ffffff", display: "block", marginBottom: "12px" }}>
                  Especificaciones Técnicas
                </span>
                <div style={{ border: "1px solid hsl(var(--border-color))", borderRadius: "6px", overflow: "hidden" }}>
                  {Object.entries(selectedProduct.specs).map(([key, val], idx) => (
                    <div 
                      key={key} 
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1.5fr",
                        borderBottom: idx < Object.entries(selectedProduct.specs).length - 1 ? "1px solid hsl(var(--border-color))" : "none",
                        backgroundColor: idx % 2 === 0 ? "rgba(255,255,255,0.01)" : "rgba(255,255,255,0.03)",
                        padding: "10px 14px",
                        fontSize: "0.9rem"
                      }}
                    >
                      <strong style={{ color: "#ffffff" }}>{key}</strong>
                      <span className="tabular-nums" style={{ color: "hsl(var(--text-muted))" }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal footer CTA */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid hsl(var(--border-color))", paddingTop: "20px" }}>
                <div>
                  <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>Disponibilidad</span>
                  <strong style={{ display: "block", color: selectedProduct.stock > 0 ? "hsl(var(--accent-success))" : "hsl(var(--accent-warning))" }}>
                    {selectedProduct.stock > 0 ? `En Stock (${selectedProduct.stock} pzas)` : "Bajo Pedido"}
                  </strong>
                </div>
                
                <button
                  onClick={() => {
                    handleAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className={`btn ${selectedProduct.category === "radiadores" || selectedProduct.category === "catalizadores" ? 'btn-primary-fire' : 'btn-primary-ice'}`}
                  style={{ borderRadius: "4px" }}
                >
                  <ShoppingCart size={16} />
                  <span>Añadir a Cotización</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
