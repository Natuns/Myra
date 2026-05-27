import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { ShoppingBag, Menu, X, Phone, Shield, ShieldAlert } from "lucide-react";

export default function Header() {
  const { currentPage, changePage, cart, setIsCartOpen, isAdminLoggedIn } = useContext(AppContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  const menuItems = [
    { id: "home", label: "Inicio" },
    { id: "catalog", label: "Catálogo de Partes" },
    { id: "about", label: "Nosotros y Taller" },
    { id: "contact", label: "Contacto" }
  ];

  const handleNavClick = (pageId) => {
    changePage(pageId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky-header" style={{ position: "sticky", top: 0, zIndex: 100, width: "100%" }}>
      {/* Top Contact Bar */}
      <div style={{
        backgroundColor: "hsl(var(--bg-secondary))",
        borderBottom: "1px solid hsl(var(--border-color))",
        fontSize: "0.8rem",
        padding: "6px 0",
        color: "hsl(var(--text-muted))"
      }}>
        <div className="container" style={{ display: "flex", justifyContent: "between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Phone size={12} style={{ color: "hsl(var(--accent-fire))" }} />
              Ventas: <a href="tel:3334948988" style={{ color: "inherit", textDecoration: "none" }} className="tabular-nums">(33) 3494 8988</a>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "hsl(var(--accent-success))", display: "inline-block" }}></span>
              WhatsApp: <a href="https://api.whatsapp.com/send?phone=5213317020809" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }} className="tabular-nums">(33) 1702 0809</a>
            </span>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <span>Lunes a Viernes: 9am - 6pm | Sábado: 9am - 2pm</span>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Navbar */}
      <nav className="glass-panel" style={{
        borderRadius: 0,
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        borderTop: "none",
        borderLeft: "none",
        borderRight: "none",
        padding: "12px 0"
      }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")} 
            className="clickable"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <img 
              src="https://www.myra.com.mx/contenido/ea159ac01_logo_configuracion.png" 
              alt="Myra Logo" 
              style={{ height: "45px", objectFit: "contain", filter: "drop-shadow(0 0 4px rgba(255,255,255,0.1))" }}
            />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
              <span style={{ fontFamily: "Saira Condensed", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "0.05em", color: "#ffffff" }}>MYRA</span>
              <span style={{ fontSize: "0.65rem", color: "hsl(var(--text-muted))", textTransform: "uppercase", letterSpacing: "0.2em" }}>Equipo Pesado</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="desktop-only" style={{ display: "flex", gap: "30px", alignItems: "center" }}>
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    background: "none",
                    border: "none",
                    fontFamily: "Saira Condensed",
                    fontWeight: 700,
                    fontSize: "1rem",
                    textTransform: "uppercase",
                    color: isActive ? "hsl(var(--accent-fire))" : "hsl(var(--text-primary))",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    transition: "var(--transition-fast)",
                    borderBottom: isActive ? "2px solid hsl(var(--accent-fire))" : "2px solid transparent",
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0
                  }}
                  className="clickable"
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Action Buttons (Cart, Admin Login, Mobile Menu) */}
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            
            {/* Admin Badge/Link */}
            <button
              onClick={() => handleNavClick("admin")}
              style={{
                background: "none",
                border: "none",
                color: currentPage === "admin" ? "hsl(var(--accent-fire))" : "hsl(var(--text-muted))",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.03)",
                minWidth: "44px",
                minHeight: "44px",
                justifyContent: "center",
                transition: "var(--transition-fast)"
              }}
              className="clickable"
              title="Panel de Administración"
            >
              {isAdminLoggedIn ? (
                <ShieldAlert size={20} style={{ color: "hsl(var(--accent-fire))" }} />
              ) : (
                <Shield size={20} />
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                color: "#ffffff",
                backgroundColor: "rgba(255,255,255,0.05)",
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "var(--transition-fast)"
              }}
              className="clickable"
              title="Carrito de Cotizaciones"
            >
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  backgroundColor: "hsl(var(--accent-fire))",
                  color: "#ffffff",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                  borderRadius: "50%",
                  minWidth: "20px",
                  height: "20px",
                  padding: "0 4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 6px rgba(0,0,0,0.5)",
                  fontVariantNumeric: "tabular-nums"
                }}>
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="clickable mobile-only"
              style={{
                background: "none",
                border: "none",
                color: "#ffffff",
                width: "44px",
                height: "44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "20px 24px 10px 24px",
            backgroundColor: "hsl(var(--bg-surface))",
            borderTop: "1px solid hsl(var(--border-color))",
            marginTop: "12px",
            animation: "fadeIn 200ms ease-out"
          }} className="mobile-only">
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    background: "none",
                    border: "none",
                    fontFamily: "Saira Condensed",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    textTransform: "uppercase",
                    color: isActive ? "hsl(var(--accent-fire))" : "hsl(var(--text-primary))",
                    textAlign: "left",
                    padding: "12px 8px",
                    borderRadius: "6px",
                    backgroundColor: isActive ? "rgba(249, 115, 22, 0.05)" : "transparent"
                  }}
                  className="clickable"
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => handleNavClick("admin")}
              style={{
                background: "none",
                border: "none",
                fontFamily: "Saira Condensed",
                fontWeight: 700,
                fontSize: "1.1rem",
                textTransform: "uppercase",
                color: currentPage === "admin" ? "hsl(var(--accent-fire))" : "hsl(var(--text-muted))",
                textAlign: "left",
                padding: "12px 8px",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: currentPage === "admin" ? "rgba(249, 115, 22, 0.05)" : "transparent"
              }}
              className="clickable"
            >
              <Shield size={18} />
              {isAdminLoggedIn ? "Panel Administrador" : "Acceso Administrativo"}
            </button>
          </div>
        )}
      </nav>
      
      {/* Hide desktop/mobile display helper styles inline */}
      <style>{`
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
      `}</style>
    </header>
  );
}
