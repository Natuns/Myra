import React, { createContext, useState, useEffect } from "react";
import { initialProducts } from "../data/initialProducts";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Page Routing
  const [currentPage, setCurrentPage] = useState("home");

  // Cart Drawer open/close state
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Products Database
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("myra_products");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error reading products from localStorage", e);
      }
    }
    localStorage.setItem("myra_products", JSON.stringify(initialProducts));
    return initialProducts;
  });

  // Quote Cart
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("myra_cart");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error reading cart from localStorage", e);
      }
    }
    return [];
  });

  // Submitted Quote Requests (Admin Panel)
  const [quotes, setQuotes] = useState(() => {
    const saved = localStorage.getItem("myra_quotes");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error reading quotes from localStorage", e);
      }
    }
    // Set some demo quotes initially
    const demoQuotes = [
      {
        id: "Q-1001",
        date: "2026-05-25T14:32:00.000Z",
        name: "José Luis Martínez",
        phone: "3318992345",
        email: "jl.martinez@translogistica.com",
        truckInfo: "Kenworth T660 2012 (Cummins ISX)",
        notes: "Me urge cotización formal y tiempos de entrega para Guadalajara. Necesito 2 radiadores.",
        items: [
          {
            product: initialProducts[0],
            quantity: 2
          }
        ],
        status: "pendiente"
      },
      {
        id: "Q-1002",
        date: "2026-05-26T10:15:00.000Z",
        name: "Alejandra Orozco (Flotillas)",
        phone: "5543210987",
        email: "compras@expresomexico.mx",
        truckInfo: "Freightliner Cascadia 2016",
        notes: "Cotización de aire acondicionado eléctrico 24V para camarote. ¿Tiene descuento por volumen?",
        items: [
          {
            product: initialProducts[4],
            quantity: 4
          }
        ],
        status: "contacto"
      }
    ];
    localStorage.setItem("myra_quotes", JSON.stringify(demoQuotes));
    return demoQuotes;
  });

  // Admin Session
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem("myra_admin_auth") === "true";
  });

  // Sync Products to LocalStorage
  useEffect(() => {
    localStorage.setItem("myra_products", JSON.stringify(products));
  }, [products]);

  // Sync Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem("myra_cart", JSON.stringify(cart));
  }, [cart]);

  // Sync Quotes to LocalStorage
  useEffect(() => {
    localStorage.setItem("myra_quotes", JSON.stringify(quotes));
  }, [quotes]);

  // Navigation action with smooth scroll
  const changePage = (pageName) => {
    setCurrentPage(pageName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cart Operations
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += qty;
        return updated;
      } else {
        return [...prev, { product, quantity: qty }];
      }
    });
    // Auto-open cart on add to give clear feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Submit Quotation Request
  const submitQuoteRequest = (clientInfo) => {
    const newQuoteId = `Q-${Math.floor(1000 + Math.random() * 9000)}`;
    const newQuote = {
      id: newQuoteId,
      date: new Date().toISOString(),
      name: clientInfo.name,
      phone: clientInfo.phone,
      email: clientInfo.email,
      truckInfo: clientInfo.truckInfo || "No especificado",
      notes: clientInfo.notes || "Sin comentarios adicionales",
      items: [...cart],
      status: "pendiente"
    };

    setQuotes((prev) => [newQuote, ...prev]);

    // Build WhatsApp Message Link
    const whatsappPhone = "523317020809"; 
    let messageText = `*SOLICITUD DE COTIZACIÓN - MYRA*\n`;
    messageText += `*Folio:* ${newQuoteId}\n`;
    messageText += `*Cliente:* ${clientInfo.name}\n`;
    messageText += `*Teléfono:* ${clientInfo.phone}\n`;
    messageText += `*Correo:* ${clientInfo.email}\n`;
    messageText += `*Vehículo:* ${clientInfo.truckInfo || "No especificado"}\n`;
    messageText += `*Mensaje:* ${clientInfo.notes || "Sin notas"}\n\n`;
    messageText += `*PARTES SOLICITADAS:*\n`;

    cart.forEach((item, index) => {
      messageText += `${index + 1}. [${item.product.sku}] ${item.product.name} - *Cant:* ${item.quantity}\n`;
    });

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodedText}`;

    clearCart();
    setIsCartOpen(false);

    return {
      quoteId: newQuoteId,
      whatsappUrl
    };
  };

  // Inventory Management CRUD Operations
  const addProduct = (newProduct) => {
    const productWithId = {
      ...newProduct,
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      price: Number(newProduct.price) || 0,
      stock: Number(newProduct.stock) || 0,
    };
    setProducts((prev) => [productWithId, ...prev]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? {
        ...updatedProduct,
        price: Number(updatedProduct.price) || 0,
        stock: Number(updatedProduct.stock) || 0,
      } : p))
    );

    // Sync in cart as well if any quantity matches
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === updatedProduct.id
          ? { ...item, product: updatedProduct }
          : item
      )
    );
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    removeFromCart(productId);
  };

  const updateQuoteStatus = (quoteId, newStatus) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status: newStatus } : q))
    );
  };

  // Admin Auth simulation
  const loginAdmin = (password) => {
    if (password === "admin123" || password === "myra2026") {
      setIsAdminLoggedIn(true);
      localStorage.setItem("myra_admin_auth", "true");
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("myra_admin_auth");
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        changePage,
        isCartOpen,
        setIsCartOpen,
        products,
        cart,
        quotes,
        isAdminLoggedIn,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        submitQuoteRequest,
        addProduct,
        updateProduct,
        deleteProduct,
        updateQuoteStatus,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
