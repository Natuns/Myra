import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Cotización de Refacciones",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setErrorMsg("Por favor, completa todos los campos marcados con asterisco (*).");
      return;
    }

    setIsSubmitting(true);

    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Cotización de Refacciones",
        message: ""
      });
    }, 1500);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: "40px 24px 80px 24px" }}>
      
      {/* Page Header */}
      <div style={{ textAlign: "left", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.2rem", marginBottom: "10px" }}>Contacto y Sucursal</h1>
        <p style={{ color: "hsl(var(--text-muted))" }}>
          ¿Tienes una emergencia de sobrecalentamiento o necesitas cotizar una flotilla completa? Contáctanos por el medio de tu preferencia.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "40px" }}>
        
        {/* Left: Contact Info and Map */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", textAlign: "left" }}>
          
          {/* Quick contact cards */}
          <div className="glass-panel" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, borderBottom: "1px solid hsl(var(--border-color))", paddingBottom: "12px" }}>
              Distribuidora Myra Guadalajara
            </h3>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "18px", fontSize: "0.95rem" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <MapPin size={20} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0, marginTop: "3px" }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Dirección:</strong>
                  <p style={{ color: "hsl(var(--text-muted))", marginTop: "4px" }}>
                    Av. Prolongación Colón No. 750, Col. Parques de Santa María,<br />
                    Tlaquepaque, Jalisco, México. C.P. 45609
                  </p>
                </div>
              </li>

              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Phone size={20} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Teléfonos de Sucursal:</strong>
                  <p style={{ color: "hsl(var(--text-muted))", marginTop: "4px" }} className="tabular-nums">
                    (33) 3494 8988<br />
                    (33) 3858 1481
                  </p>
                </div>
              </li>

              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <MessageSquare size={20} style={{ color: "hsl(var(--accent-success))", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>WhatsApp Directo Ventas:</strong>
                  <p style={{ color: "hsl(var(--text-muted))", marginTop: "4px" }}>
                    <a 
                      href="https://api.whatsapp.com/send?phone=5213317020809" 
                      target="_blank" 
                      rel="noreferrer" 
                      style={{ color: "hsl(var(--accent-success))", textDecoration: "underline", fontWeight: "bold" }}
                      className="tabular-nums"
                    >
                      (33) 1702 0809
                    </a>
                  </p>
                </div>
              </li>

              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Mail size={20} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Correo Electrónico:</strong>
                  <p style={{ color: "hsl(var(--text-muted))", marginTop: "4px" }}>
                    <a href="mailto:distribuidoramyra@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>
                      distribuidoramyra@gmail.com
                    </a>
                  </p>
                </div>
              </li>

              <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <Clock size={20} style={{ color: "hsl(var(--accent-fire))", flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong style={{ color: "#ffffff" }}>Horario de Atención:</strong>
                  <p style={{ color: "hsl(var(--text-muted))", marginTop: "4px" }}>
                    Lunes a Viernes: 9:00 AM - 6:00 PM<br />
                    Sábados: 9:00 AM - 2:00 PM
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Interactive Google Map Mockup / Embed */}
          <div className="glass-panel" style={{ height: "280px", overflow: "hidden", position: "relative" }}>
            <iframe 
              title="Myra Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3735.158309995543!2d-103.4005886241031!3d20.59178220297072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ad80f2dfffff%3A0xea848c4cf33fbdb5!2sAv%20Prolongacion%20Colon%20750%2C%20Parques%20de%20Santa%20Mar%C3%ADa%2C%2045609%20San%20Pedro%20Tlaquepaque%2C%20Jal.!5e0!3m2!1ses-419!2smx!4v1716768392000!5m2!1ses-419!2smx"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

        {/* Right: Contact Form */}
        <div className="glass-panel" style={{ padding: "40px" }}>
          <h3 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "10px", textAlign: "left" }}>
            Envíanos un Mensaje
          </h3>
          <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.9rem", marginBottom: "30px", textAlign: "left" }}>
            Completa este formulario y un asesor técnico se comunicará contigo en menos de 2 horas hábiles.
          </p>

          {isSent ? (
            <div style={{
              padding: "40px 20px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "15px"
            }}>
              <CheckCircle size={48} style={{ color: "hsl(var(--accent-success))" }} />
              <h4 style={{ fontSize: "1.25rem", color: "#ffffff" }}>¡Mensaje enviado con éxito!</h4>
              <p style={{ fontSize: "0.95rem", color: "hsl(var(--text-muted))", maxWidth: "340px" }}>
                Hemos recibido tus datos de contacto. Un asesor comercial especializado se pondrá en contacto contigo a la brevedad.
              </p>
              <button 
                onClick={() => setIsSent(false)} 
                className="btn btn-secondary btn-sm"
                style={{ marginTop: "15px" }}
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              
              {errorMsg && (
                <div style={{
                  backgroundColor: "rgba(239, 68, 68, 0.15)",
                  border: "1px solid hsl(var(--accent-danger))",
                  borderRadius: "6px",
                  color: "#f87171",
                  padding: "12px",
                  fontSize: "0.9rem",
                  textAlign: "left"
                }}>
                  {errorMsg}
                </div>
              )}

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="form-name" className="form-label">Nombre Completo *</label>
                <input 
                  type="text" 
                  id="form-name" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ej. Ing. Mario Gómez"
                  className="form-input"
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="form-phone" className="form-label">Teléfono de Contacto *</label>
                  <input 
                    type="tel" 
                    id="form-phone" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Ej. 3334948988"
                    className="form-input"
                    maxLength={10}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label htmlFor="form-email" className="form-label">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    id="form-email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Ej. m.gomez@transportes.com"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="form-subject" className="form-label">Asunto</label>
                <select 
                  id="form-subject" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="Cotización de Refacciones">Cotización de Refacciones</option>
                  <option value="Servicio de Taller / Reparación">Servicio de Taller / Reparación</option>
                  <option value="Distribución de Mayoreo / Altas">Distribución de Mayoreo / Altas</option>
                  <option value="Soporte Técnico / Compatibilidades">Soporte Técnico / Compatibilidades</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="form-message" className="form-label">Mensaje o Detalles de tu Camión *</label>
                <textarea 
                  id="form-message" 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Por favor dinos qué parte necesitas, modelo del camión, motor, o qué falla presenta..."
                  className="form-textarea"
                  rows={4}
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn btn-primary-fire"
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  marginTop: "10px",
                  backgroundColor: isSubmitting ? "hsl(var(--border-color))" : undefined
                }}
              >
                <Send size={18} />
                {isSubmitting ? "Enviando..." : "Enviar Mensaje de Contacto"}
              </button>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
