import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { X, Trash2, Plus, Minus, Send, MessageSquare } from "lucide-react";

export default function QuoteCartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, updateCartQuantity, removeFromCart, submitQuoteRequest } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    truckInfo: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isCartOpen) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    // Form validations
    if (!formData.name.trim()) {
      setErrorMsg("Por favor ingresa tu nombre completo.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMsg("Por favor ingresa un teléfono válido a 10 dígitos.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Por favor ingresa un correo electrónico válido.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = submitQuoteRequest(formData);
      
      // Open WhatsApp link
      window.open(result.whatsappUrl, "_blank");

      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        truckInfo: "",
        notes: ""
      });

      alert(`¡Solicitud registrada con éxito! Folio: ${result.quoteId}. Se abrirá WhatsApp para enviar los detalles directamente.`);
    } catch (e) {
      console.error(e);
      setErrorMsg("Ocurrió un error al procesar tu cotización. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      backdropFilter: "blur(4px)",
      zIndex: 1000,
      display: "flex",
      justifyContent: "flex-end"
    }} onClick={() => setIsCartOpen(false)}>
      
      {/* Drawer Panel */}
      <div 
        style={{
          width: "100%",
          maxWidth: "480px",
          height: "100%",
          backgroundColor: "hsl(var(--bg-primary))",
          borderLeft: "1px solid hsl(var(--border-color))",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-10px 0 30px rgba(0,0,0,0.5)",
          animation: "slideLeft 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: "20px 24px",
          borderBottom: "1px solid hsl(var(--border-color))",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              backgroundColor: "rgba(249, 115, 22, 0.1)",
              color: "hsl(var(--accent-fire))"
            }}>
              <MessageSquare size={16} />
            </span>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Mi Cotización</h3>
            <span style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              padding: "2px 8px",
              borderRadius: "12px",
              fontSize: "0.8rem",
              fontWeight: 600,
              fontVariantNumeric: "tabular-nums"
            }}>{totalItems} piezas</span>
          </div>
          
          <button 
            onClick={() => setIsCartOpen(false)}
            style={{
              background: "none",
              border: "none",
              color: "hsl(var(--text-muted))",
              width: "44px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.03)"
            }}
            className="clickable"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Area */}
        <div style={{ flexGrow: 1, overflowY: "auto", padding: "24px" }} className="custom-scroll">
          {cart.length === 0 ? (
            <div style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              color: "hsl(var(--text-muted))",
              gap: "15px",
              padding: "40px 0"
            }}>
              <div style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.02)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1.5px dashed hsl(var(--border-color))",
                color: "hsl(var(--text-muted))",
                marginBottom: "10px"
              }}>
                <Trash2 size={32} />
              </div>
              <h4 style={{ color: "#ffffff" }}>Tu carrito de cotizaciones está vacío</h4>
              <p style={{ fontSize: "0.9rem", maxWidth: "280px" }}>
                Explora nuestro catálogo de radiadores, post-enfriadores y aires acondicionados para añadir piezas.
              </p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="btn btn-primary-fire btn-sm"
                style={{ marginTop: "10px" }}
              >
                Volver al Catálogo
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
              
              {/* Cart Items List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "hsl(var(--text-muted))", textTransform: "uppercase", letterSpacing: "0.05em" }}>Artículos Seleccionados</span>
                {cart.map((item) => (
                  <div 
                    key={item.product.id}
                    style={{
                      display: "flex",
                      gap: "12px",
                      padding: "16px",
                      backgroundColor: "rgba(255,255,255,0.02)",
                      border: "1px solid hsl(var(--border-color))",
                      borderRadius: "8px",
                      position: "relative"
                    }}
                  >
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: "6px", backgroundColor: "#000000" }}
                    />
                    
                    <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 600, paddingRight: "30px", lineHeight: 1.3 }}>{item.product.name}</h4>
                      <span className="tabular-nums" style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>SKU: {item.product.sku}</span>
                      
                      {/* Quantity Selector */}
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px" }}>
                        <div style={{
                          display: "inline-flex",
                          alignItems: "center",
                          backgroundColor: "hsl(var(--bg-secondary))",
                          border: "1px solid hsl(var(--border-color))",
                          borderRadius: "4px",
                          overflow: "hidden"
                        }}>
                          <button 
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            style={{
                              background: "none",
                              border: "none",
                              color: "#ffffff",
                              padding: "4px 8px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              minHeight: "30px"
                            }}
                            className="clickable"
                            title="Restar cantidad"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="tabular-nums" style={{
                            padding: "0 10px",
                            fontSize: "0.85rem",
                            fontWeight: "bold",
                            color: "#ffffff",
                            minWidth: "24px",
                            textAlign: "center"
                          }}>{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            style={{
                              background: "none",
                              border: "none",
                              color: "#ffffff",
                              padding: "4px 8px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              minHeight: "30px"
                            }}
                            className="clickable"
                            title="Sumar cantidad"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      style={{
                        position: "absolute",
                        top: "12px",
                        right: "12px",
                        background: "none",
                        border: "none",
                        color: "rgba(255,255,255,0.3)",
                        padding: "6px",
                        borderRadius: "50%",
                        transition: "var(--transition-fast)"
                      }}
                      className="clickable remove-item-btn"
                      title="Eliminar artículo"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} style={{
                borderTop: "1px solid hsl(var(--border-color))",
                paddingTop: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "15px"
              }}>
                <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "hsl(var(--text-muted))", textTransform: "uppercase", letterSpacing: "0.05em" }}>Datos de Cotización</span>
                
                {errorMsg && (
                  <div style={{
                    backgroundColor: "rgba(239, 68, 68, 0.15)",
                    border: "1px solid hsl(var(--accent-danger))",
                    borderRadius: "6px",
                    color: "#f87171",
                    padding: "10px 12px",
                    fontSize: "0.85rem"
                  }}>
                    {errorMsg}
                  </div>
                )}

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="name" className="form-label">Nombre Completo *</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ej. Juan Pérez"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="phone" className="form-label">Teléfono WhatsApp (10 dígitos) *</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Ej. 3312345678"
                    className="form-input"
                    maxLength={10}
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="email" className="form-label">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Ej. juan@transporte.com"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="truckInfo" className="form-label">Marca/Modelo de Tractocamión</label>
                  <input 
                    type="text" 
                    id="truckInfo"
                    name="truckInfo"
                    value={formData.truckInfo}
                    onChange={handleInputChange}
                    placeholder="Ej. Kenworth T680 2018 (Motor Cummins)"
                    className="form-input"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="notes" className="form-label">Notas Adicionales</label>
                  <textarea 
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Ej. ¿Tienen entrega inmediata? ¿Hacen envíos a Manzanillo?"
                    className="form-textarea"
                    rows={3}
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn btn-primary-fire"
                  style={{
                    marginTop: "10px",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                    fontWeight: "bold",
                    backgroundColor: isSubmitting ? "hsl(var(--border-color))" : undefined
                  }}
                >
                  <Send size={18} />
                  {isSubmitting ? "Procesando..." : "Cotizar vía WhatsApp Directo"}
                </button>
              </form>

            </div>
          )}
        </div>

      </div>

      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .remove-item-btn:hover {
          color: hsl(var(--accent-danger)) !important;
          background-color: rgba(239, 68, 68, 0.08) !important;
        }
        .custom-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background-color: hsl(var(--border-color));
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}
