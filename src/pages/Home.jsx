import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Shield, Truck, Zap, Wrench, ChevronRight } from "lucide-react";

// Import custom generated assets
import acSleeper from "../assets/ac_sleeper.png";
import cacIntercooler from "../assets/cac_intercooler.png";
import heroTruckReal from "../assets/hero_truck_real.png";

export default function Home() {
  const { changePage } = useContext(AppContext);

  const categories = [
    {
      id: "radiadores",
      title: "Radiadores de Equipo Pesado",
      desc: "Panales de alta resistencia y disipación térmica optimizados para Kenworth, Freightliner, Volvo y más.",
      badge: "Térmico",
      theme: "fire",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "post-enfriadores",
      title: "Post-Enfriadores (CAC)",
      desc: "Aumenta la potencia y ahorra combustible con intercoolers diseñados para soportar altas presiones.",
      badge: "Rendimiento",
      theme: "ice",
      image: cacIntercooler
    },
    {
      id: "catalizadores",
      title: "Convertidores Catalíticos",
      desc: "Catalizadores universales y especializados SCR Euro V para cumplir con las normas ambientales vigentes.",
      badge: "Ecológico",
      theme: "fire",
      image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "aires-acondicionados",
      title: "Aire Acondicionado Eléctrico",
      desc: "Climatización 12V y 24V independiente. Ahorra diesel pernoctando en cabina con el motor apagado.",
      badge: "Tecnología",
      theme: "ice",
      image: acSleeper
    }
  ];

  const handleCategoryClick = (catId) => {
    // In catalog page, we will implement filter preset. For now, navigate to catalog
    changePage("catalog");
    // We will save to session/state if needed, but going to catalog is great
  };

  const clientLogos = [
    { name: "alipec", logoUrl: "https://www.myra.com.mx/contenido/a0223a178_clientes_.png" },
    { name: "Bimbo", logoUrl: "https://www.myra.com.mx/contenido/09956de6b_clientes_.png" },
    { name: "Global gas", logoUrl: "https://www.myra.com.mx/contenido/0c3090221_clientes_.png" },
    { name: "la colina", logoUrl: "https://www.myra.com.mx/contenido/748fd026b_clientes_.png" },
    { name: "Peñafiel", logoUrl: "https://www.myra.com.mx/contenido/ba887dd58_clientes_.png" },
    { name: "Pollo feliz", logoUrl: "https://www.myra.com.mx/contenido/7d212466f_clientes_.png" },
    { name: "Sabritas", logoUrl: "https://www.myra.com.mx/contenido/d7e7bfc81_clientes_.png" },
    { name: "Zeta gas", logoUrl: "https://www.myra.com.mx/contenido/7ee861a8f_clientes_.png" }
  ];

  return (
    <div className="animate-fade-in" style={{ display: "flex", flexDirection: "column", gap: "80px", paddingBottom: "80px" }}>
      
      {/* Hero Section */}
      <section style={{
        position: "relative",
        padding: "100px 0 120px 0",
        background: "radial-gradient(circle at 80% 20%, rgba(249, 115, 22, 0.08) 0%, rgba(14, 165, 233, 0.05) 50%, rgba(15, 23, 42, 1) 100%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
        overflow: "hidden"
      }}>
        {/* Background grid visual */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none"
        }}></div>

        <div className="container hero-grid" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "left" }} className="animate-slide-up">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 12px", borderRadius: "20px", backgroundColor: "rgba(249, 115, 22, 0.08)", border: "1px solid rgba(249, 115, 22, 0.2)", marginBottom: "20px" }}>
              <Zap size={14} style={{ color: "hsl(var(--accent-fire))" }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "#fdba74" }}>Líderes en Enfriamiento de Servicio Pesado</span>
            </div>
            
            <h1 style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", lineHeight: 1.1, marginBottom: "20px", fontWeight: 900 }}>
              Mantenemos tu <span className="title-gradient-fire">Tractocamión</span> en la <span className="title-gradient-ice">Ruta</span>
            </h1>
            
            <p style={{ fontSize: "1.1rem", color: "hsl(var(--text-muted))", marginBottom: "35px", lineHeight: 1.5 }}>
              Venta y reparación de Radiadores, Catalizadores, Post-Enfriadores y Climas Eléctricos en Guadalajara con envíos express a todo México. Llevamos soluciones térmicas de alta durabilidad directo a tu flotilla.
            </p>
            
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button 
                onClick={() => changePage("catalog")} 
                className="btn btn-primary-fire"
                style={{ fontSize: "1rem", padding: "14px 28px" }}
              >
                Explorar Catálogo
              </button>
              <button 
                onClick={() => changePage("about")} 
                className="btn btn-secondary"
                style={{ fontSize: "1rem", padding: "14px 28px" }}
              >
                Servicios de Taller
              </button>
            </div>
          </div>

          {/* Right column: Realistic trailer on the road (Hiperrealista, sin texto, no IA) */}
          <div className="desktop-only animate-fade-in" style={{
            position: "relative",
            width: "100%",
            height: "360px",
            borderRadius: "var(--border-radius-lg)",
            overflow: "hidden",
            border: "1.5px solid rgba(255, 255, 255, 0.05)",
            boxShadow: "var(--shadow-lg), var(--shadow-glow-fire)"
          }}>
            <img 
              src={heroTruckReal} 
              alt="Tractocamión con remolque de carga pesada en carretera" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {/* Dark glassmorphic color overlay */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "linear-gradient(to top, rgba(15, 23, 42, 0.5) 0%, transparent 100%)"
            }}></div>
          </div>
        </div>
      </section>

      {/* Exclusivity and Alliances Banner Section */}
      <section className="container">
        <div className="brand-exclusivity-grid">
          <div className="brand-exclusivity-card fire-border animate-slide-up">
            <div className="brand-badge-exclusivo">Distribuidor Exclusivo en México</div>
            <h2 className="brand-title">AMERICAN RADIATOR</h2>
            <p className="brand-desc">
              En <strong>Myra</strong> somos los <strong>distribuidores exclusivos en México</strong> de <strong>AMERICAN RADIATOR</strong>. 
              Suministramos radiadores de alta resistencia con diseño de equipo original (OEM), optimizados para soportar las exigencias operativas más severas en el territorio nacional.
            </p>
            <div className="brand-sectors">
              <div className="brand-sector-item">
                <div className="dot fire-dot"></div>
                <span>Equipo de carga pesada</span>
              </div>
              <div className="brand-sector-item">
                <div className="dot fire-dot"></div>
                <span>Industria automotriz</span>
              </div>
              <div className="brand-sector-item">
                <div className="dot fire-dot"></div>
                <span>Sector agrícola</span>
              </div>
              <div className="brand-sector-item">
                <div className="dot fire-dot"></div>
                <span>Sector industrial</span>
              </div>
            </div>
          </div>

          <div className="brand-exclusivity-card ice-border animate-slide-up" style={{ animationDelay: "150ms" }}>
            <div className="brand-badge-premium">Líneas Especializadas</div>
            <h2 className="brand-title">DINAMEX, CAC & CLIMAS</h2>
            <p className="brand-desc">
              Complementamos nuestra oferta térmica de alto rendimiento con la distribución autorizada de <strong>CATALIZADORES DINAMEX</strong>, post-enfriadores (CAC) y aires acondicionados eléctricos autónomos. 
              Sistemas de última generación para mejorar la eficiencia del motor y reducir costos operativos.
            </p>
            <div className="brand-sectors">
              <div className="brand-sector-item">
                <div className="dot ice-dot"></div>
                <span>Catalizadores Dinamex</span>
              </div>
              <div className="brand-sector-item">
                <div className="dot ice-dot"></div>
                <span>Post-enfriadores (CAC)</span>
              </div>
              <div className="brand-sector-item">
                <div className="dot ice-dot"></div>
                <span>Aires acondicionados 12V/24V</span>
              </div>
              <div className="brand-sector-item">
                <div className="dot ice-dot"></div>
                <span>Aplicación multimotor y cabinas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Categories Section */}
      <section className="container">
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "15px" }}>Catálogo Especializado</h2>
          <p style={{ color: "hsl(var(--text-muted))", maxWidth: "600px", margin: "0 auto" }}>
            Selecciona una línea de producto para explorar especificaciones, compatibilidades y solicitar cotizaciones al instante.
          </p>
        </div>

        <div className="grid-cols-4">
          {categories.map((cat) => {
            const isFire = cat.theme === "fire";
            return (
              <div 
                key={cat.id} 
                className={`item-card clickable ${isFire ? 'glow-pulse-fire' : 'glow-pulse-ice'}`}
                onClick={() => handleCategoryClick(cat.id)}
                style={{ 
                  animationDuration: "6s",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: isFire ? "rgba(249, 115, 22, 0.15)" : "rgba(14, 165, 233, 0.15)"
                }}
              >
                <div className="item-card-image" style={{ height: "160px" }}>
                  <img src={cat.image} alt={cat.title} />
                  <span 
                    className={`badge ${isFire ? 'badge-fire' : 'badge-ice'}`}
                    style={{ position: "absolute", top: "12px", left: "12px", zIndex: 2 }}
                  >
                    {cat.badge}
                  </span>
                </div>
                
                <div className="item-card-content" style={{ padding: "20px" }}>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "10px" }}>{cat.title}</h3>
                  <p style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))", marginBottom: "15px", flexGrow: 1 }}>{cat.desc}</p>
                  
                  <div style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "5px", 
                    fontSize: "0.85rem", 
                    fontWeight: "bold",
                    color: isFire ? "hsl(var(--accent-fire))" : "hsl(var(--accent-ice))",
                    marginTop: "auto"
                  }}>
                    <span>Ver modelos</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand Guarantee Banner */}
      <section style={{ backgroundColor: "rgba(255,255,255,0.01)", borderTop: "1px solid rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.03)", padding: "80px 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "50px", alignItems: "center" }}>
          
          <div style={{ textAlign: "left" }}>
            <h2 style={{ fontSize: "2.2rem", marginBottom: "20px", lineHeight: 1.2 }}>
              Garantía de Alto Rendimiento en Enfriamiento: <span className="title-gradient-fire">Myra</span>
            </h2>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "20px", fontSize: "1.05rem" }}>
              En <strong>Myra</strong> nos dedicamos a ofrecer soluciones integrales de refrigeración pesada, convirtiéndonos en el socio comercial estratégico para flotillas de transporte, constructoras e industrias en todo México.
            </p>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "30px", fontSize: "1.05rem" }}>
              Nuestra infraestructura de distribución y taller especializado en Guadalajara nos permite proveer radiadores de aluminio de alto impacto, aires acondicionados eléctricos 100% autónomos y post-enfriadores con los más altos estándares de calidad OEM.
            </p>
            <button 
              onClick={() => changePage("about")}
              className="btn btn-outline-fire"
            >
              Conoce Más de Nosotros
            </button>
          </div>

          {/* Visual Showcase (Titanium Steel look) */}
          <div className="glass-panel" style={{
            padding: "40px",
            background: "linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)",
            border: "1px solid rgba(255,255,255,0.05)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}>
            <h3 style={{ fontFamily: "Saira Condensed", fontSize: "1.4rem", color: "#ffffff" }}>Garantía de Operación</h3>
            <div style={{ display: "flex", justifyContent: "space-around", gap: "20px", flexWrap: "wrap", marginTop: "10px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className="tabular-nums" style={{ fontSize: "2.5rem", fontWeight: 800, color: "hsl(var(--accent-fire))" }}>+25</span>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "hsl(var(--text-muted))" }}>Años de Confianza</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className="tabular-nums" style={{ fontSize: "2.5rem", fontWeight: 800, color: "hsl(var(--accent-ice))" }}>100%</span>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "hsl(var(--text-muted))" }}>Aluminio Virgen</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className="tabular-nums" style={{ fontSize: "2.5rem", fontWeight: 800, color: "hsl(var(--accent-fire))" }}>24H</span>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "hsl(var(--text-muted))" }}>Envío Nacional</span>
              </div>
            </div>
            
            <div style={{
              borderTop: "1px solid hsl(var(--border-color))",
              paddingTop: "20px",
              marginTop: "10px",
              fontSize: "0.9rem",
              color: "hsl(var(--text-muted))",
              textAlign: "left"
            }}>
              <strong>¿Sabías que?</strong> Un post-enfriador agrietado puede aumentar tu consumo de diesel hasta un 15% debido a la pérdida de presión del turbo. Nosotros probamos cada pieza a 30 PSI antes de entregar.
            </div>
          </div>

        </div>
      </section>

      {/* Benefits and Trust signals */}
      <section className="container">
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "10px" }}>¿Por qué Transportistas y Flotillas Eligen Myra?</h2>
          <p style={{ color: "hsl(var(--text-muted))" }}>Garantizamos la máxima vida útil de cada componente térmico en tu flota.</p>
        </div>

        <div className="grid-cols-4">
          <div className="glass-panel" style={{ padding: "30px", textAlign: "left", display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(249, 115, 22, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "hsl(var(--accent-fire))" }}>
              <Shield size={24} />
            </div>
            <h4 style={{ fontSize: "1.1rem" }}>Calidad de Equipo Original</h4>
            <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>
              Nuestros radiadores y post-enfriadores cumplen con especificaciones OEM exactas, garantizando el ensamble perfecto en tu camión.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: "30px", textAlign: "left", display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(14, 165, 233, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "hsl(var(--accent-ice))" }}>
              <Wrench size={24} />
            </div>
            <h4 style={{ fontSize: "1.1rem" }}>Taller Especializado</h4>
            <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>
              Contamos con taller propio para cambio de panal, soldadura de aluminio/latón, limpiezas químicas y diagnóstico técnico de sistemas de refrigeración.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: "30px", textAlign: "left", display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(249, 115, 22, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "hsl(var(--accent-fire))" }}>
              <Truck size={24} />
            </div>
            <h4 style={{ fontSize: "1.1rem" }}>Envíos Express a Todo México</h4>
            <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>
              Trabajamos con las principales fleteras del país (Tres Guerras, Castores, Estafeta) para hacer llegar tus refacciones de inmediato.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: "30px", textAlign: "left", display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "12px", backgroundColor: "rgba(14, 165, 233, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "hsl(var(--accent-ice))" }}>
              <Zap size={24} />
            </div>
            <h4 style={{ fontSize: "1.1rem" }}>Ahorro de Combustible</h4>
            <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>
              Nuestros aires acondicionados eléctricos 12V/24V permiten climatizar la cabina toda la noche sin encender el motor del trailer, ahorrando hasta 8 galones de diesel por noche.
            </p>
          </div>
        </div>
      </section>

      {/* Clients Logos / Trust */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.03)", paddingTop: "60px", overflow: "hidden", position: "relative" }}>
        <h3 style={{ fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "hsl(var(--text-muted))", textAlign: "center", marginBottom: "35px" }}>
          Clientes y Flotas de Gran Escala que Confían en Nosotros
        </h3>
        
        <div className="marquee-container">
          <div className="marquee-fade"></div>
          <div className="marquee-content">
            <div className="marquee-slide">
              {clientLogos.map((client, idx) => (
                <div 
                  key={`${client.name}-1-${idx}`} 
                  className="marquee-item"
                  title={`Cliente: ${client.name}`}
                >
                  <img src={client.logoUrl} alt={client.name} />
                </div>
              ))}
            </div>
            <div className="marquee-slide">
              {clientLogos.map((client, idx) => (
                <div 
                  key={`${client.name}-2-${idx}`} 
                  className="marquee-item"
                  title={`Cliente: ${client.name}`}
                >
                  <img src={client.logoUrl} alt={client.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
