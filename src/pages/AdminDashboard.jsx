import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { Plus, Edit2, Trash2, Eye, LogOut, Lock, Package, MessageSquare, AlertTriangle, CheckCircle, Clock } from "lucide-react";

export default function AdminDashboard() {
  const {
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    products,
    quotes,
    addProduct,
    updateProduct,
    deleteProduct,
    updateQuoteStatus
  } = useContext(AppContext);

  // Auth local state
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Tab state
  const [activeTab, setActiveTab] = useState("inventory"); // 'inventory' | 'quotes'

  // Search local states
  const [searchInv, setSearchInv] = useState("");
  const [searchQuote, setSearchQuote] = useState("");

  // Modal forms states
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null means adding new product
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    category: "radiadores",
    sku: "",
    price: "",
    stock: "",
    image: "",
    specsInput: "Compatibilidad: Universal\nMaterial: Aluminio\nGarantía: 1 Año"
  });

  // Quote detail modal state
  const [selectedQuote, setSelectedQuote] = useState(null);

  // Authenticate Admin
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError("");
    const success = loginAdmin(password);
    if (!success) {
      setAuthError("Contraseña incorrecta. Pista: usa 'admin123' o 'myra2026' para la demo.");
    }
  };

  // Prepare form for editing
  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    // Convert specs object to string format "key: value"
    const specsString = Object.entries(product.specs)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    setProductForm({
      name: product.name,
      description: product.description,
      category: product.category,
      sku: product.sku,
      price: product.price,
      stock: product.stock,
      image: product.image,
      specsInput: specsString
    });
    setIsProductModalOpen(true);
  };

  // Prepare form for adding
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: "",
      description: "",
      category: "radiadores",
      sku: "",
      price: "",
      stock: "",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
      specsInput: "Compatibilidad: Universal\nMaterial: Aluminio\nGarantía: 1 Año"
    });
    setIsProductModalOpen(true);
  };

  // Handle product save (Add or Edit)
  const handleProductSubmit = (e) => {
    e.preventDefault();

    // Parse specsInput from string to object
    const specs = {};
    productForm.specsInput.split("\n").forEach((line) => {
      const parts = line.split(":");
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const val = parts.slice(1).join(":").trim();
        if (key && val) specs[key] = val;
      }
    });

    const productPayload = {
      name: productForm.name,
      description: productForm.description,
      category: productForm.category,
      sku: productForm.sku,
      price: Number(productForm.price) || 0,
      stock: Number(productForm.stock) || 0,
      image: productForm.image || "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
      specs
    };

    if (editingProduct) {
      updateProduct({ ...productPayload, id: editingProduct.id });
      alert("¡Producto actualizado correctamente!");
    } else {
      addProduct(productPayload);
      alert("¡Producto agregado correctamente al catálogo!");
    }

    setIsProductModalOpen(false);
  };

  // Delete handler
  const handleDeleteProductClick = (id, name) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el producto "${name}" del catálogo?`)) {
      deleteProduct(id);
      alert("Producto eliminado.");
    }
  };

  // Status handler for quote requests
  const handleStatusChange = (quoteId, status) => {
    updateQuoteStatus(quoteId, status);
  };

  // Filter lists
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchInv.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchInv.toLowerCase()) ||
    p.category.toLowerCase().includes(searchInv.toLowerCase())
  );

  const filteredQuotes = quotes.filter((q) =>
    q.name.toLowerCase().includes(searchQuote.toLowerCase()) ||
    q.id.toLowerCase().includes(searchQuote.toLowerCase()) ||
    q.phone.includes(searchQuote)
  );

  // Metric computations
  const totalProducts = products.length;
  const lowStockCount = products.filter((p) => p.stock <= 3).length;
  const pendingQuotesCount = quotes.filter((q) => q.status === "pendiente").length;

  // Render Login state
  if (!isAdminLoggedIn) {
    return (
      <div className="container animate-fade-in" style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px"
      }}>
        <div className="glass-panel" style={{
          maxWidth: "400px",
          width: "100%",
          padding: "40px",
          textAlign: "center",
          border: "1px solid rgba(249, 115, 22, 0.15)",
          boxShadow: "var(--shadow-glow-fire)"
        }}>
          <div style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            backgroundColor: "rgba(249, 115, 22, 0.1)",
            color: "hsl(var(--accent-fire))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px auto"
          }}>
            <Lock size={28} />
          </div>
          
          <h2 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>Acceso Administrativo</h2>
          <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.9rem", marginBottom: "30px" }}>
            Ingresa la clave de administrador para gestionar inventario y cotizaciones.
          </p>

          <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {authError && (
              <div style={{
                backgroundColor: "rgba(239, 68, 68, 0.15)",
                border: "1px solid hsl(var(--accent-danger))",
                borderRadius: "6px",
                color: "#f87171",
                padding: "10px",
                fontSize: "0.85rem",
                textAlign: "left"
              }}>
                {authError}
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="admin-pass" className="form-label">Contraseña</label>
              <input 
                type="password" 
                id="admin-pass"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa clave de demo (admin123)"
                className="form-input"
                required
                autoFocus
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary-fire"
              style={{ width: "100%", fontWeight: "bold" }}
            >
              Iniciar Sesión
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: "40px 24px 80px 24px", minHeight: "85vh", textAlign: "left" }}>
      
      {/* Dashboard Top bar */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
        borderBottom: "1px solid hsl(var(--border-color))",
        paddingBottom: "25px",
        marginBottom: "35px"
      }}>
        <div>
          <span style={{ fontSize: "0.8rem", color: "hsl(var(--accent-fire))", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Consola Administrativa
          </span>
          <h1 style={{ fontSize: "2rem", marginTop: "4px" }}>Control de Plataforma</h1>
        </div>
        
        <button 
          onClick={logoutAdmin}
          className="btn btn-secondary btn-sm"
          style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
          title="Cerrar sesión"
        >
          <LogOut size={16} />
          <span>Cerrar Panel</span>
        </button>
      </div>

      {/* KPI Stats Widgets Row */}
      <div className="grid-cols-3" style={{ marginBottom: "35px" }}>
        {/* KPI 1 */}
        <div className="glass-panel" style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{
            width: "50px",
            height: "50px",
            borderRadius: "12px",
            backgroundColor: "rgba(249, 115, 22, 0.1)",
            color: "hsl(var(--accent-fire))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Package size={24} />
          </div>
          <div>
            <span style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))" }}>Piezas en Catálogo</span>
            <h3 className="tabular-nums" style={{ fontSize: "1.75rem", fontWeight: 800 }}>{totalProducts}</h3>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="glass-panel" style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{
            width: "50px",
            height: "50px",
            borderRadius: "12px",
            backgroundColor: "rgba(14, 165, 233, 0.1)",
            color: "hsl(var(--accent-ice))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <MessageSquare size={24} />
          </div>
          <div>
            <span style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))" }}>Cotizaciones Pendientes</span>
            <h3 className="tabular-nums" style={{ fontSize: "1.75rem", fontWeight: 800, color: pendingQuotesCount > 0 ? "hsl(var(--accent-fire))" : undefined }}>
              {pendingQuotesCount}
            </h3>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="glass-panel" style={{ 
          padding: "20px 24px", 
          display: "flex", 
          alignItems: "center", 
          gap: "20px",
          border: lowStockCount > 0 ? "1px solid rgba(239, 68, 68, 0.2)" : undefined
        }}>
          <div style={{
            width: "50px",
            height: "50px",
            borderRadius: "12px",
            backgroundColor: lowStockCount > 0 ? "rgba(239, 68, 68, 0.1)" : "rgba(255,255,255,0.03)",
            color: lowStockCount > 0 ? "hsl(var(--accent-danger))" : "hsl(var(--text-muted))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <span style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))" }}>Alertas de Stock Bajo (≤3)</span>
            <h3 className="tabular-nums" style={{ fontSize: "1.75rem", fontWeight: 800, color: lowStockCount > 0 ? "hsl(var(--accent-danger))" : undefined }}>
              {lowStockCount}
            </h3>
          </div>
        </div>
      </div>

      {/* Tab Selectors Row */}
      <div style={{
        display: "flex",
        gap: "10px",
        borderBottom: "1.5px solid hsl(var(--border-color))",
        paddingBottom: "1px",
        marginBottom: "30px"
      }}>
        <button
          onClick={() => setActiveTab("inventory")}
          style={{
            background: "none",
            border: "none",
            color: activeTab === "inventory" ? "#ffffff" : "hsl(var(--text-muted))",
            fontFamily: "Saira Condensed",
            fontWeight: 700,
            fontSize: "1.1rem",
            textTransform: "uppercase",
            padding: "12px 20px",
            borderBottom: activeTab === "inventory" ? "3px solid hsl(var(--accent-fire))" : "3px solid transparent",
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            transition: "var(--transition-fast)"
          }}
          className="clickable"
        >
          Gestión de Inventario
        </button>

        <button
          onClick={() => setActiveTab("quotes")}
          style={{
            background: "none",
            border: "none",
            color: activeTab === "quotes" ? "#ffffff" : "hsl(var(--text-muted))",
            fontFamily: "Saira Condensed",
            fontWeight: 700,
            fontSize: "1.1rem",
            textTransform: "uppercase",
            padding: "12px 20px",
            borderBottom: activeTab === "quotes" ? "3px solid hsl(var(--accent-fire))" : "3px solid transparent",
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            transition: "var(--transition-fast)"
          }}
          className="clickable"
        >
          Solicitudes de Cotización ({quotes.length})
        </button>
      </div>

      {/* Inventory Management Tab content */}
      {activeTab === "inventory" && (
        <div style={{ animation: "fadeIn 250ms ease-out" }}>
          {/* Inventory Controls */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "25px"
          }}>
            <div style={{ position: "relative", maxWidth: "320px", width: "100%" }}>
              <input 
                type="text" 
                placeholder="Filtrar inventario por SKU o nombre..."
                value={searchInv}
                onChange={(e) => setSearchInv(e.target.value)}
                style={{
                  padding: "10px 16px",
                  fontSize: "0.9rem",
                  minHeight: "40px",
                  marginBottom: 0
                }}
                className="form-input"
              />
            </div>
            
            <button 
              onClick={handleOpenAddModal}
              className="btn btn-primary-fire btn-sm"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", borderRadius: "4px" }}
            >
              <Plus size={16} />
              <span>Agregar Refacción</span>
            </button>
          </div>

          {/* Inventory Table Container */}
          <div className="glass-panel" style={{ overflowX: "auto", border: "1px solid hsl(var(--border-color))" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              fontSize: "0.9rem"
            }}>
              <thead>
                <tr style={{
                  borderBottom: "1.5px solid hsl(var(--border-color))",
                  backgroundColor: "rgba(255,255,255,0.02)"
                }}>
                  <th style={{ padding: "14px 20px" }}>Imagen</th>
                  <th style={{ padding: "14px 20px" }}>SKU</th>
                  <th style={{ padding: "14px 20px" }}>Nombre del Componente</th>
                  <th style={{ padding: "14px 20px" }}>Categoría</th>
                  <th style={{ padding: "14px 20px" }}>Precio Ref.</th>
                  <th style={{ padding: "14px 20px" }}>Stock</th>
                  <th style={{ padding: "14px 20px", textAlign: "right" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((prod) => (
                  <tr 
                    key={prod.id} 
                    style={{
                      borderBottom: "1px solid hsl(var(--border-color))",
                      transition: "var(--transition-fast)",
                      backgroundColor: prod.stock <= 3 ? "rgba(239, 68, 68, 0.02)" : "transparent"
                    }}
                    className="table-row-hover"
                  >
                    <td style={{ padding: "12px 20px" }}>
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "4px", backgroundColor: "#000000" }}
                      />
                    </td>
                    <td style={{ padding: "12px 20px", fontWeight: "bold" }} className="tabular-nums">{prod.sku}</td>
                    <td style={{ padding: "12px 20px", fontWeight: 500 }}>{prod.name}</td>
                    <td style={{ padding: "12px 20px", textTransform: "capitalize" }}>
                      <span className={`badge ${prod.category === 'radiadores' || prod.category === 'catalizadores' ? 'badge-fire' : 'badge-ice'}`} style={{ fontSize: "0.7rem", padding: "2px 8px" }}>
                        {prod.category}
                      </span>
                    </td>
                    <td style={{ padding: "12px 20px" }} className="tabular-nums">${prod.price.toLocaleString("es-MX")}.00</td>
                    <td style={{ padding: "12px 20px" }}>
                      <span className="tabular-nums" style={{
                        fontWeight: "bold",
                        color: prod.stock <= 3 ? "hsl(var(--accent-danger))" : "hsl(var(--accent-success))"
                      }}>
                        {prod.stock}
                      </span>
                    </td>
                    <td style={{ padding: "12px 20px", textAlign: "right" }}>
                      <div style={{ display: "inline-flex", gap: "8px", justifyContent: "flex-end" }}>
                        <button
                          onClick={() => handleOpenEditModal(prod)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "hsl(var(--text-primary))",
                            backgroundColor: "rgba(255,255,255,0.05)",
                            padding: "8px",
                            borderRadius: "4px"
                          }}
                          className="clickable"
                          title="Editar"
                        >
                          <Edit2 size={14} />
                        </button>
                        
                        <button
                          onClick={() => handleDeleteProductClick(prod.id, prod.name)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "hsl(var(--accent-danger))",
                            backgroundColor: "rgba(239, 68, 68, 0.08)",
                            padding: "8px",
                            borderRadius: "4px"
                          }}
                          className="clickable"
                          title="Eliminar"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Quotes Management Tab content */}
      {activeTab === "quotes" && (
        <div style={{ animation: "fadeIn 250ms ease-out" }}>
          {/* Search bar */}
          <div style={{ marginBottom: "25px", maxWidth: "320px", width: "100%" }}>
            <input 
              type="text" 
              placeholder="Filtrar por cliente, folio o teléfono..."
              value={searchQuote}
              onChange={(e) => setSearchQuote(e.target.value)}
              style={{
                padding: "10px 16px",
                fontSize: "0.9rem",
                minHeight: "40px",
                marginBottom: 0
              }}
              className="form-input"
            />
          </div>

          {/* Quotes Table */}
          <div className="glass-panel" style={{ overflowX: "auto", border: "1px solid hsl(var(--border-color))" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
              fontSize: "0.9rem"
            }}>
              <thead>
                <tr style={{
                  borderBottom: "1.5px solid hsl(var(--border-color))",
                  backgroundColor: "rgba(255,255,255,0.02)"
                }}>
                  <th style={{ padding: "14px 20px" }}>Folio</th>
                  <th style={{ padding: "14px 20px" }}>Fecha</th>
                  <th style={{ padding: "14px 20px" }}>Cliente</th>
                  <th style={{ padding: "14px 20px" }}>Teléfono</th>
                  <th style={{ padding: "14px 20px" }}>Vehículo</th>
                  <th style={{ padding: "14px 20px" }}>Estado</th>
                  <th style={{ padding: "14px 20px" }}>Cant. Partes</th>
                  <th style={{ padding: "14px 20px", textAlign: "right" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuotes.map((q) => {
                  const dateStr = new Date(q.date).toLocaleDateString("es-MX", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  });

                  return (
                    <tr 
                      key={q.id} 
                      style={{
                        borderBottom: "1px solid hsl(var(--border-color))"
                      }}
                      className="table-row-hover"
                    >
                      <td style={{ padding: "14px 20px", fontWeight: "bold" }} className="tabular-nums">{q.id}</td>
                      <td style={{ padding: "14px 20px" }} className="tabular-nums">{dateStr}</td>
                      <td style={{ padding: "14px 20px", fontWeight: 500 }}>{q.name}</td>
                      <td style={{ padding: "14px 20px" }} className="tabular-nums">{q.phone}</td>
                      <td style={{ padding: "14px 20px" }}>{q.truckInfo}</td>
                      
                      {/* Quote Status Badges */}
                      <td style={{ padding: "14px 20px" }}>
                        <select
                          value={q.status}
                          onChange={(e) => handleStatusChange(q.id, e.target.value)}
                          style={{
                            padding: "4px 8px",
                            backgroundColor: q.status === 'pendiente' ? 'rgba(249, 115, 22, 0.1)' : q.status === 'contacto' ? 'rgba(14, 165, 233, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                            border: "1px solid",
                            borderColor: q.status === 'pendiente' ? 'hsl(var(--accent-fire))' : q.status === 'contacto' ? 'hsl(var(--accent-ice))' : 'hsl(var(--accent-success))',
                            color: q.status === 'pendiente' ? '#fdba74' : q.status === 'contacto' ? '#7dd3fc' : '#34d399',
                            borderRadius: "4px",
                            fontSize: "0.75rem",
                            fontWeight: "bold",
                            cursor: "pointer",
                            minHeight: "28px"
                          }}
                        >
                          <option value="pendiente" style={{ backgroundColor: "#1e293b", color: "#fdba74" }}>Pendiente</option>
                          <option value="contacto" style={{ backgroundColor: "#1e293b", color: "#7dd3fc" }}>En Contacto</option>
                          <option value="enviada" style={{ backgroundColor: "#1e293b", color: "#34d399" }}>Enviada</option>
                          <option value="finalizada" style={{ backgroundColor: "#1e293b", color: "#10b981" }}>Completada</option>
                        </select>
                      </td>
                      
                      <td style={{ padding: "14px 20px", textAlign: "center" }} className="tabular-nums">
                        {q.items.reduce((sum, item) => sum + item.quantity, 0)}
                      </td>
                      
                      {/* Action buttons */}
                      <td style={{ padding: "14px 20px", textAlign: "right" }}>
                        <button
                          onClick={() => setSelectedQuote(q)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "hsl(var(--text-primary))",
                            backgroundColor: "rgba(255,255,255,0.05)",
                            padding: "8px",
                            borderRadius: "4px",
                            display: "inline-flex"
                          }}
                          className="clickable"
                          title="Ver detalle"
                        >
                          <Eye size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT PRODUCT */}
      {isProductModalOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          backdropFilter: "blur(5px)",
          zIndex: 1100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }} onClick={() => setIsProductModalOpen(false)}>
          <div 
            className="glass-panel" 
            style={{
              maxWidth: "600px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "30px",
              backgroundColor: "hsl(var(--bg-primary))",
              animation: "scaleIn 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "25px", borderBottom: "1px solid hsl(var(--border-color))", paddingBottom: "10px" }}>
              {editingProduct ? "Editar Componente" : "Agregar Nuevo Componente"}
            </h3>

            <form onSubmit={handleProductSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-name">Nombre Comercial *</label>
                <input 
                  type="text" 
                  id="prod-name"
                  value={productForm.name}
                  onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                  placeholder="Ej. Radiador Kenworth T680 2024"
                  className="form-input"
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="prod-sku">Código SKU *</label>
                  <input 
                    type="text" 
                    id="prod-sku"
                    value={productForm.sku}
                    onChange={(e) => setProductForm({...productForm, sku: e.target.value})}
                    placeholder="Ej. RAD-KW-T680"
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="prod-category">Línea / Categoría</label>
                  <select 
                    id="prod-category"
                    value={productForm.category}
                    onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                    className="form-select"
                  >
                    <option value="radiadores">Radiadores</option>
                    <option value="post-enfriadores">Post-Enfriadores</option>
                    <option value="catalizadores">Catalizadores</option>
                    <option value="aires-acondicionados">Aires Acondicionados</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="prod-price">Precio Referencia ($) *</label>
                  <input 
                    type="number" 
                    id="prod-price"
                    value={productForm.price}
                    onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                    placeholder="Ej. 19500"
                    className="form-input tabular-nums"
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="prod-stock">Piezas en Existencia (Stock) *</label>
                  <input 
                    type="number" 
                    id="prod-stock"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
                    placeholder="Ej. 5"
                    className="form-input tabular-nums"
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-image">URL de la Foto</label>
                <input 
                  type="text" 
                  id="prod-image"
                  value={productForm.image}
                  onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                  placeholder="Pegar enlace de imagen"
                  className="form-input"
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-description">Descripción del Artículo *</label>
                <textarea 
                  id="prod-description"
                  value={productForm.description}
                  onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                  placeholder="Detalles sobre el panal de enfriamiento, juntas, tomas, etc."
                  className="form-textarea"
                  rows={3}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="prod-specs">Especificaciones Ficha Técnica (Un parámetro por línea 'Clave: Valor')</label>
                <textarea 
                  id="prod-specs"
                  value={productForm.specsInput}
                  onChange={(e) => setProductForm({...productForm, specsInput: e.target.value})}
                  placeholder="Compatibilidad: Kenworth T680&#10;Material: Cobre-Latón&#10;Tomas: 3 pulgadas"
                  className="form-textarea"
                  rows={4}
                />
              </div>

              {/* Actions row */}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", borderTop: "1px solid hsl(var(--border-color))", paddingTop: "20px", marginTop: "10px" }}>
                <button 
                  type="button" 
                  onClick={() => setIsProductModalOpen(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary-fire btn-sm"
                >
                  Guardar Cambios
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL: QUOTE DETAIL VIEW */}
      {selectedQuote && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          backdropFilter: "blur(5px)",
          zIndex: 1100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }} onClick={() => setSelectedQuote(null)}>
          <div 
            className="glass-panel" 
            style={{
              maxWidth: "640px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "30px",
              backgroundColor: "hsl(var(--bg-primary))",
              animation: "scaleIn 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid hsl(var(--border-color))",
              paddingBottom: "15px",
              marginBottom: "20px"
            }}>
              <div>
                <span className="tabular-nums" style={{ fontSize: "0.85rem", color: "hsl(var(--accent-fire))", fontWeight: "bold" }}>
                  DETALLE DE SOLICITUD #{selectedQuote.id}
                </span>
                <h3 style={{ fontSize: "1.4rem", marginTop: "4px" }}>Información del Cliente</h3>
              </div>
              <button 
                onClick={() => setSelectedQuote(null)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#ffffff",
                  fontSize: "1.1rem",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.03)"
                }}
                className="clickable"
                title="Cerrar modal"
              >
                X
              </button>
            </div>

            {/* Client Metadata block */}
            <div className="glass-panel" style={{
              padding: "20px",
              backgroundColor: "rgba(0,0,0,0.15)",
              border: "1px solid rgba(255,255,255,0.03)",
              marginBottom: "25px",
              fontSize: "0.95rem"
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                <div>
                  <strong style={{ display: "block", color: "hsl(var(--text-muted))", fontSize: "0.75rem", textTransform: "uppercase" }}>Nombre de contacto</strong>
                  <span style={{ color: "#ffffff", fontWeight: 600 }}>{selectedQuote.name}</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "hsl(var(--text-muted))", fontSize: "0.75rem", textTransform: "uppercase" }}>Fecha Recibida</strong>
                  <span className="tabular-nums" style={{ color: "#ffffff" }}>
                    {new Date(selectedQuote.date).toLocaleString("es-MX")}
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                <div>
                  <strong style={{ display: "block", color: "hsl(var(--text-muted))", fontSize: "0.75rem", textTransform: "uppercase" }}>Teléfono Celular</strong>
                  <a 
                    href={`https://api.whatsapp.com/send?phone=52${selectedQuote.phone}&text=Hola%20${encodeURIComponent(selectedQuote.name)}%20de%20Myra%20refacciones%20sobre%20tu%20cotización%20${selectedQuote.id}`}
                    target="_blank" 
                    rel="noreferrer"
                    style={{ color: "hsl(var(--accent-success))", fontWeight: "bold", textDecoration: "underline" }}
                    className="tabular-nums"
                  >
                    {selectedQuote.phone} (Abrir Chat)
                  </a>
                </div>
                <div>
                  <strong style={{ display: "block", color: "hsl(var(--text-muted))", fontSize: "0.75rem", textTransform: "uppercase" }}>Correo Electrónico</strong>
                  <a href={`mailto:${selectedQuote.email}`} style={{ color: "inherit", textDecoration: "underline" }}>{selectedQuote.email}</a>
                </div>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <strong style={{ display: "block", color: "hsl(var(--text-muted))", fontSize: "0.75rem", textTransform: "uppercase" }}>Especificación del Tractocamión</strong>
                <span style={{ color: "#ffffff" }}>{selectedQuote.truckInfo}</span>
              </div>

              <div style={{ borderTop: "1px solid hsl(var(--border-color))", paddingTop: "15px" }}>
                <strong style={{ display: "block", color: "hsl(var(--text-muted))", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: "4px" }}>Notas o Comentarios</strong>
                <p style={{ color: "#ffffff", fontStyle: "italic", fontSize: "0.9rem" }}>"{selectedQuote.notes}"</p>
              </div>
            </div>

            {/* List of requested items */}
            <div style={{ marginBottom: "25px" }}>
              <span style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", color: "#ffffff", display: "block", marginBottom: "12px", letterSpacing: "0.05em" }}>
                Partes Solicitadas para Cotización
              </span>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {selectedQuote.items.map((item) => (
                  <div 
                    key={item.product.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      padding: "12px 16px",
                      border: "1px solid hsl(var(--border-color))",
                      borderRadius: "6px",
                      backgroundColor: "rgba(255,255,255,0.01)"
                    }}
                  >
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      style={{ width: "45px", height: "45px", objectFit: "cover", borderRadius: "4px", backgroundColor: "#000000" }}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <h4 style={{ fontSize: "0.9rem", fontWeight: 600 }}>{item.product.name}</h4>
                      <span className="tabular-nums" style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>SKU: {item.product.sku}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", display: "block" }}>Cantidad</span>
                      <strong className="tabular-nums" style={{ color: "#ffffff", fontSize: "1rem" }}>{item.quantity} pzas</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer action - change status or close */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid hsl(var(--border-color))", paddingTop: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))" }}>Cambiar Estado:</span>
                <select
                  value={selectedQuote.status}
                  onChange={(e) => {
                    handleStatusChange(selectedQuote.id, e.target.value);
                    // Update local modal state as well
                    setSelectedQuote({...selectedQuote, status: e.target.value});
                  }}
                  style={{
                    padding: "6px 12px",
                    backgroundColor: "hsl(var(--bg-secondary))",
                    border: "1px solid hsl(var(--border-color))",
                    color: "#ffffff",
                    borderRadius: "4px",
                    fontSize: "0.85rem"
                  }}
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="contacto">En Contacto</option>
                  <option value="enviada">Enviada (Propuesta de Precio)</option>
                  <option value="finalizada">Completada (Venta cerrada)</option>
                </select>
              </div>
              
              <button 
                onClick={() => setSelectedQuote(null)}
                className="btn btn-secondary btn-sm"
              >
                Cerrar Detalles
              </button>
            </div>

          </div>
        </div>
      )}

      <style>{`
        .table-row-hover:hover {
          background-color: rgba(255, 255, 255, 0.02) !important;
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
