import React from "react";
import { Wrench, CheckCircle, Award, Compass, ShieldCheck, HardHat } from "lucide-react";

export default function AboutServices() {
  const services = [
    {
      title: "Cambio de Panales (Core Replacement)",
      desc: "Reemplazamos panales dañados o desgastados por núcleos nuevos de cobre-latón o aluminio virgen de alta densidad. Aumenta la vida útil de tu radiador a una fracción del costo de un equipo nuevo.",
      features: ["Soldadura certificada", "Panales reforzados", "Pruebas de vibración"]
    },
    {
      title: "Limpieza Química y Desincrustación",
      desc: "Eliminamos incrustaciones de sarro, óxido y sedimentos minerales de las tuberías internas utilizando soluciones químicas biodegradables especializadas. Restaura el flujo de refrigeración al 100%.",
      features: ["Desincrustado profundo", "Neutralización ácida", "Protección anticorrosiva"]
    },
    {
      title: "Soldadura Especializada TIG / Micropulso",
      desc: "Reparación de grietas en tanques, conexiones y tubos de radiadores y post-enfriadores de aluminio. Soldadura especializada que soporta altas presiones mecánicas y fatiga térmica.",
      features: ["Apto para aluminio y cobre", "Técnicos certificados", "Hermeticidad garantizada"]
    },
    {
      title: "Pruebas Hidrostáticas y Diagnóstico",
      desc: "Sometemos los intercoolers (post-enfriadores) y radiadores a pruebas de presión controladas hasta 30 PSI sumergidos en agua para detectar fugas microscópicas que afecten el empuje del turbo.",
      features: ["Simulación de presión de trabajo", "Certificado de cero fugas", "Ficha de diagnóstico"]
    },
    {
      title: "Instalación y Carga de Climas Eléctricos",
      desc: "Montaje estructural y conexión eléctrica autónoma para aires acondicionados de cabina de 12V y 24V. Integramos sistemas split y de domo en tractocamiones, camiones torton y maquinaria pesada.",
      features: ["Conexión a banco de baterías", "Configuración de sistema ECO", "Precarga de refrigerante R134a"]
    }
  ];

  return (
    <div className="animate-fade-in" style={{ paddingBottom: "80px" }}>
      
      {/* Title Header Section */}
      <section style={{
        padding: "80px 0 60px 0",
        background: "linear-gradient(to bottom, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 1) 100%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
        textAlign: "center"
      }}>
        <div className="container">
          <h1 style={{ fontSize: "2.5rem", marginBottom: "15px" }}>Nosotros y Taller Especializado</h1>
          <p style={{ color: "hsl(var(--text-muted))", maxWidth: "600px", margin: "0 auto" }}>
            Conoce la trayectoria de nuestra marca y la gama completa de servicios técnicos para el sistema de enfriamiento de tu flota.
          </p>
        </div>
      </section>

      {/* History & Engineering Trayectory (Myra) */}
      <section className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center", marginTop: "40px" }}>
        {/* Left: Image/Graphic simulation */}
        <div className="glass-panel" style={{
          padding: "40px",
          background: "linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%)",
          border: "1.5px solid rgba(249, 115, 22, 0.1)",
          boxShadow: "var(--shadow-glow-fire)",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Award size={32} style={{ color: "hsl(var(--accent-fire))" }} />
            <h3 style={{ fontSize: "1.3rem" }}>Trayectoria y Calidad</h3>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "15px", fontSize: "0.95rem", lineHeight: 1.6 }}>
            <p>
              <strong>Myra</strong> nació en Guadalajara con la firme misión de liderar el mercado nacional de enfriamiento pesado, ofreciendo soluciones de alta durabilidad en radiadores y post-enfriadores (CAC) para tractocamiones.
            </p>
            <p>
              Con el paso de los años, expandimos nuestras fronteras especializándonos en aires acondicionados eléctricos 100% autónomos y convertidores catalíticos, satisfaciendo las demandas de la industria del transporte y agrícola.
            </p>
            <p style={{ color: "hsl(var(--text-muted))" }}>
              Hoy en día, consolidamos toda nuestra operación como una empresa de alta ingeniería térmica, llevando honestidad, garantía certificada y precios de fábrica directa a todas las flotillas de la República Mexicana.
            </p>
          </div>
        </div>

        {/* Right: Text info */}
        <div style={{ textAlign: "left" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase", color: "hsl(var(--accent-fire))", letterSpacing: "0.05em" }}>Nuestra Misión</span>
          <h2 style={{ fontSize: "2rem", marginTop: "8px", marginBottom: "20px" }}>
            Cero Tiempos Muertos por <span className="title-gradient-fire">Sobrecalentamiento</span>
          </h2>
          <p style={{ color: "hsl(var(--text-muted))", marginBottom: "25px", fontSize: "1.05rem" }}>
            Entendemos que cada hora que un tractocamión pasa detenido en el taller representa pérdidas económicas significativas para tu empresa de transportes.
          </p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <CheckCircle size={20} style={{ color: "hsl(var(--accent-success))", marginTop: "2px", flexShrink: 0 }} />
              <div>
                <strong style={{ color: "#ffffff" }}>Estándares ISO de Ensamble</strong>
                <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>Cada pieza se fabrica y ensambla respetando dimensiones de equipo original.</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <CheckCircle size={20} style={{ color: "hsl(var(--accent-success))", marginTop: "2px", flexShrink: 0 }} />
              <div>
                <strong style={{ color: "#ffffff" }}>Tiempos de Respuesta Récord</strong>
                <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>Servicios de cambio de panal express en menos de 24 horas en nuestra sucursal.</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <CheckCircle size={20} style={{ color: "hsl(var(--accent-success))", marginTop: "2px", flexShrink: 0 }} />
              <div>
                <strong style={{ color: "#ffffff" }}>Pruebas Físicas de Rendimiento</strong>
                <p style={{ fontSize: "0.9rem", color: "hsl(var(--text-muted))" }}>Ningún radiador sale de nuestro taller sin pasar por la tina de pruebas hidrostáticas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid (Specialized Repair Workshop) */}
      <section className="container" style={{ marginTop: "80px" }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 12px", borderRadius: "20px", backgroundColor: "rgba(14, 165, 233, 0.08)", border: "1px solid rgba(14, 165, 233, 0.2)", marginBottom: "20px" }}>
            <Wrench size={14} style={{ color: "hsl(var(--accent-ice))" }} />
            <span style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "#7dd3fc" }}>Capacidad Operativa</span>
          </div>
          <h2 style={{ fontSize: "2.2rem", marginBottom: "15px" }}>Servicios Técnicos Especializados de Taller</h2>
          <p style={{ color: "hsl(var(--text-muted))", maxWidth: "600px", margin: "0 auto" }}>
            Contamos con personal altamente calificado y maquinaria industrial de punta en la ciudad de Guadalajara para dar mantenimiento a tus componentes.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {services.map((srv, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={srv.title}
                className="glass-panel"
                style={{
                  padding: "35px",
                  display: "grid",
                  gridTemplateColumns: "1.2fr 1fr",
                  gap: "40px",
                  alignItems: "center",
                  borderColor: isEven ? "rgba(249, 115, 22, 0.1)" : "rgba(14, 165, 233, 0.1)"
                }}
              >
                <div style={{ textAlign: "left" }}>
                  <h3 style={{ fontSize: "1.4rem", marginBottom: "15px", color: isEven ? "hsl(var(--accent-fire))" : "hsl(var(--accent-ice))" }}>
                    {srv.title}
                  </h3>
                  <p style={{ color: "hsl(var(--text-muted))", marginBottom: "20px", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    {srv.desc}
                  </p>
                  
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    {srv.features.map((feat) => (
                      <span 
                        key={feat}
                        style={{
                          fontSize: "0.75rem",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          backgroundColor: "rgba(255,255,255,0.03)",
                          border: "1px solid hsl(var(--border-color))",
                          color: "#ffffff",
                          fontWeight: 500
                        }}
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right block: Graphic box */}
                <div className="glass-panel" style={{
                  padding: "30px",
                  backgroundColor: "rgba(0,0,0,0.15)",
                  border: "1px solid rgba(255,255,255,0.03)",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "12px",
                  minHeight: "160px"
                }}>
                  {isEven ? (
                    <HardHat size={36} style={{ color: "hsl(var(--accent-fire))", opacity: 0.8 }} />
                  ) : (
                    <ShieldCheck size={36} style={{ color: "hsl(var(--accent-ice))", opacity: 0.8 }} />
                  )}
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "hsl(var(--text-muted))" }}>
                    Control de Calidad Myra
                  </span>
                  <span style={{ fontSize: "0.85rem", color: "#ffffff", fontWeight: 500 }}>
                    {isEven ? "Trabajo garantizado por escrito" : "Certificación de hermeticidad y flujo"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
