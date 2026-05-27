import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Phone, Mail, MapPin, Clock, ChevronRight } from "lucide-react";

export default function Footer() {
  const { changePage } = useContext(AppContext);

  const handleNavClick = (pageId) => {
    changePage(pageId);
  };

  return (
    <footer style={{
      backgroundColor: "hsl(var(--bg-secondary))",
      borderTop: "1px solid hsl(var(--border-color))",
      padding: "60px 0 20px 0",
      marginTop: "auto",
      color: "hsl(var(--text-muted))"
    }}>
      <div className="container">
        <div className="grid-cols-4" style={{ marginBottom: "40px" }}>
          
          {/* Brand Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img 
                src="https://www.myra.com.mx/contenido/ea159ac01_logo_configuracion.png" 
                alt="Myra Logo" 
                style={{ height: "45px", objectFit: "contain" }}
              />
              <span style={{ fontFamily: "Saira Condensed", fontWeight: 800, fontSize: "1.4rem", color: "#ffffff", letterSpacing: "0.05em" }}>MYRA</span>
            </div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.5 }}>
              Expertos en disipación térmica y aire acondicionado para camiones de carga pesada, maquinaria agrícola e industrial.
            </p>
            <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
              <a 
                href="https://www.facebook.com/RadiadoresMYRA/" 
                target="_blank" 
                rel="noreferrer" 
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  color: "#ffffff",
                  transition: "var(--transition-fast)"
                }}
                className="clickable"
                title="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a 
                href="https://www.youtube.com/channel/UC8LXnDfY24HrGQfgorDPzrQ" 
                target="_blank" 
                rel="noreferrer" 
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  color: "#ffffff",
                  transition: "var(--transition-fast)"
                }}
                className="clickable"
                title="YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <h4 style={{ color: "#ffffff", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Secciones</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { id: "home", label: "Inicio" },
                { id: "catalog", label: "Catálogo de Partes" },
                { id: "about", label: "Nosotros y Taller" },
                { id: "contact", label: "Contacto" },
                { id: "admin", label: "Panel Administrador" }
              ].map((link) => (
                <li key={link.id} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <ChevronRight size={14} style={{ color: "hsl(var(--accent-fire))" }} />
                  <span 
                    onClick={() => handleNavClick(link.id)} 
                    style={{ fontSize: "0.9rem", color: "inherit", textDecoration: "none", transition: "var(--transition-fast)" }}
                    className="clickable"
                  >
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Lines */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <h4 style={{ color: "#ffffff", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Líneas de Producto</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "hsl(var(--accent-fire))" }}></span>
                <span>Radiadores Pesados</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "hsl(var(--accent-ice))" }}></span>
                <span>Post-Enfriadores (CAC)</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "hsl(var(--accent-fire))" }}></span>
                <span>Convertidores Catalíticos</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "hsl(var(--accent-ice))" }}></span>
                <span>Climatización Eléctrica</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "hsl(var(--accent-warning))" }}></span>
                <span>Taller de Reparación Especializado</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <h4 style={{ color: "#ffffff", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Contacto</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.9rem" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <MapPin size={18} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0, marginTop: "2px" }} />
                <span>Av. Prolongación Colón No. 750, Col. Parques de Santa María, Tlaquepaque, Jal., C.P. 45609</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Phone size={18} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0 }} />
                <span className="tabular-nums">(33) 3494 8988 / (33) 3858 1481</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Mail size={18} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0 }} />
                <a href="mailto:distribuidoramyra@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>distribuidoramyra@gmail.com</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Clock size={18} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0 }} />
                <span>Lun - Vie: 9am - 6pm<br />Sáb: 9am - 2pm</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom */}
        <div style={{
          borderTop: "1px solid hsl(var(--border-color))",
          paddingTop: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          fontSize: "0.8rem"
        }}>
          <span>© {new Date().getFullYear()} Myra. Todos los derechos reservados. Rediseño Profesional e Integración de Marca.</span>
          <div style={{ display: "flex", gap: "15px" }}>
            <a href="https://www.myra.com.mx/aviso-de-privacidad" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "underline" }}>Aviso de Privacidad</a>
            <span>•</span>
            <span>Hecho con estándares UI/UX Pro Max</span>
          </div>
        </div>
      </div>
      
      <style>{`
        footer a:hover {
          color: hsl(var(--accent-fire)) !important;
        }
        footer span.clickable:hover {
          color: hsl(var(--accent-fire)) !important;
          padding-left: 2px;
        }
      `}</style>
    </footer>
  );
}
