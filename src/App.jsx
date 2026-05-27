import React, { useContext } from "react";
import { AppContext } from "./context/AppContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import QuoteCartDrawer from "./components/QuoteCartDrawer";

// Pages
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import AboutServices from "./pages/AboutServices";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const { currentPage } = useContext(AppContext);

  // Render the current page dynamically
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "catalog":
        return <Catalog />;
      case "about":
        return <AboutServices />;
      case "contact":
        return <Contact />;
      case "admin":
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh",
      backgroundColor: "hsl(var(--bg-primary))",
      color: "hsl(var(--text-primary))",
      width: "100%",
      position: "relative"
    }}>
      {/* Navigation Header */}
      <Header />

      {/* Main Page Content */}
      <main style={{ flexGrow: 1, width: "100%" }}>
        {renderPage()}
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Slide-out Quotation Drawer */}
      <QuoteCartDrawer />
    </div>
  );
}

export default App;
