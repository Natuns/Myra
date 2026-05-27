export const initialProducts = [
  {
    id: 1,
    name: "Radiador Kenworth T660 / T800",
    description: "Radiador de alta eficiencia para tractocamión Kenworth con motor Cummins/ISX. Diseñado para servicio pesado con panal de aluminio reforzado y tanques de plástico de alta densidad. Excelente rendimiento de disipación térmica.",
    category: "radiadores",
    sku: "RAD-KW-T660",
    price: 18500,
    stock: 8,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Compatibilidad": "Kenworth T660, T800, W900",
      "Material": "Aluminio / Tanques de Plástico",
      "Medidas del Panal": "36\" x 36\" x 2.25\"",
      "Garantía": "1 Año contra defectos de fábrica",
      "Flujo": "Descendente"
    }
  },
  {
    id: 2,
    name: "Radiador Freightliner Cascadia DD15",
    description: "Radiador premium diseñado específicamente para Freightliner Cascadia con motor Detroit Diesel DD15. Construido con tubos soldados de alta frecuencia y costillas de refuerzo para resistir las vibraciones del camino.",
    category: "radiadores",
    sku: "RAD-FL-CAS15",
    price: 19800,
    stock: 5,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Compatibilidad": "Freightliner Cascadia 2008-2018",
      "Motor": "Detroit Diesel DD13 / DD15",
      "Material": "Panal de Aluminio / Tanques de Plástico",
      "Medidas del Panal": "42.75\" x 38.5\" x 2.25\"",
      "Tomas": "Entrada 2.5\" / Salida 2.5\""
    }
  },
  {
    id: 3,
    name: "Post-Enfriador (Intercooler) International Prostar",
    description: "Post-enfriador (Charge Air Cooler) para motor MaxxForce. Optimiza la densidad del aire de admisión para lograr una combustión completa, reduciendo el consumo de combustible y aumentando la potencia del motor.",
    category: "post-enfriadores",
    sku: "CAC-INT-PRO",
    price: 24500,
    stock: 3,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Compatibilidad": "International Prostar 2010-2020",
      "Tipo": "Aire a Aire (Charge Air Cooler)",
      "Material": "Aluminio Total Soldado (TIG)",
      "Presión de Prueba": "30 PSI",
      "Garantía": "2 Años de garantía"
    }
  },
  {
    id: 4,
    name: "Post-Enfriador Kenworth T800 / W900",
    description: "Cargador de aire enfriado por aire (CAC) para Kenworth con motores Cummins o Caterpillar. Reemplazo directo diseñado para resistir altas presiones y cambios extremos de temperatura sin fugas.",
    category: "post-enfriadores",
    sku: "CAC-KW-T800",
    price: 26000,
    stock: 4,
    image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Compatibilidad": "Kenworth T800, W900, C500",
      "Material": "Aluminio Estructurado de Alta Resistencia",
      "Ubicación de Tomas": "Tomas opuestas de 4\"",
      "Tipo de Junta": "Soldada para cero fugas"
    }
  },
  {
    id: 5,
    name: "Aire Acondicionado Eléctrico de Cabina 24V",
    description: "Sistema de aire acondicionado eléctrico autónomo e inteligente de 24V. Funciona con el motor apagado utilizando el banco de baterías, ideal para pernoctar en camarote sin consumir diesel. Incluye control remoto y panel digital.",
    category: "aires-acondicionados",
    sku: "AC-ELEC-24V",
    price: 32000,
    stock: 6,
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Voltaje": "24 V CC",
      "Capacidad de Enfriamiento": "9,000 BTU / 2600W",
      "Consumo Eléctrico": "30-50 A en modo ECO",
      "Refrigerante": "R134a (Precargado)",
      "Tipo de Unidad": "Split (Evaporador interno y condensador externo)"
    }
  },
  {
    id: 6,
    name: "Aire Acondicionado Eléctrico Compacto 12V",
    description: "Aire acondicionado eléctrico autónomo de 12V diseñado para camionetas, cabinas de trailers pequeños o maquinaria agrícola. Consumo ultra-eficiente y enfriamiento rápido.",
    category: "aires-acondicionados",
    sku: "AC-ELEC-12V",
    price: 29500,
    stock: 2,
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Voltaje": "12 V CC",
      "Capacidad de Enfriamiento": "7,500 BTU",
      "Consumo de Batería": "40-60 A",
      "Dimensiones Internas": "45cm x 32cm x 15cm",
      "Control de Temperatura": "Digital / Control Remoto"
    }
  },
  {
    id: 7,
    name: "Catalizador Diesel SCR Euro V Universal",
    description: "Convertidor catalítico industrial para motores Diesel de servicio pesado. Construcción robusta en acero inoxidable con sustrato cerámico cargado con metales preciosos (Platino/Paladio) para reducir emisiones de NOx y CO.",
    category: "catalizadores",
    sku: "CAT-DSL-EURO5",
    price: 15500,
    stock: 12,
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Tipo": "SCR (Reducción Catalítica Selectiva)",
      "Material Exterior": "Acero Inoxidable 409",
      "Diámetro de Entrada": "4\" Interior",
      "Normativa": "Cumple norma ambiental Euro V y EPA",
      "Sustrato": "Metálico de alto flujo"
    }
  },
  {
    id: 8,
    name: "Catalizador OBDII de Alto Flujo 3\"",
    description: "Catalizador universal OBDII con sustrato cerámico de alto rendimiento. Diseñado para soportar altas temperaturas y reducir la restricción del escape en motores a gasolina pesados o vehículos de transporte mediano.",
    category: "catalizadores",
    sku: "CAT-OBD2-3IN",
    price: 7200,
    stock: 15,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600",
    specs: {
      "Norma": "OBDII / EPA Compliant",
      "Diámetro de Tomas": "3\" de entrada y salida",
      "Largo Total": "11 pulgadas",
      "Capacidad de Motor": "Hasta 6.2L",
      "Material del Sustrato": "Cerámico panal de 400 celdas"
    }
  }
];
