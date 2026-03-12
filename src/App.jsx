import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { CartProvider } from "./context/CartContext";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import SizeGuide from "./pages/SizeGuide";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import Detailinfo from "./pages/Detailinfo";
import Order from "./pages/Order";
import AdminDashboard from "./pages/AdminDashboard";
import ShippingReturns from "./pages/Shipping";

import Privacy from "./pages/Privacy";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
   
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        {/* Scroll to top on every route change */}
        <ScrollToTop />

        <Routes>
          {/* Login page (No Navbar) */}
          <Route path="/" element={<Login />} />

          {/* Public pages with Navbar */}
          <Route element={<PublicLayout />}>
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/size-guide" element={<SizeGuide />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/shipping-return" element={<ShippingReturns/>} />
               <Route path="/privacy-policy" element={<Privacy/>} />
          </Route>

          {/* Pages without Navbar */}
          <Route element={<AdminLayout />}>
            <Route path="/information" element={<Detailinfo />} />
            <Route path="/order-slip" element={<Order />} />
            <Route path="/dashboard" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;

// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import { useEffect } from "react";
// import { CartProvider } from "./context/CartContext";

// import PublicLayout from "./layouts/PublicLayout";
// import AdminLayout from "./layouts/AdminLayout";

// import Home from "./pages/Home";
// import Shop from "./pages/Shop";
// import ProductDetail from "./pages/ProductDetail";
// import SizeGuide from "./pages/SizeGuide";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Login from "./pages/Login";
// import PrivateRoute from "./components/PrivateRoute";
// import AdminRoute from "./components/AdminRoute";

// import Detailinfo from "./pages/Detailinfo";
// import Order from "./pages/Order";
// import AdminDashboard from "./pages/AdminDashboard";
// import ShippingReturns from "./pages/Shipping";
// import Privacy from "./pages/Privacy";

// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [pathname]);

//   return null;
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <CartProvider>
//         <ScrollToTop />

//         <Routes>

//           {/* Login */}
//           <Route path="/" element={<Login />} />

//           {/* Protected User Routes */}
//           <Route
//             element={
//               <PrivateRoute>
//                 <PublicLayout />
//               </PrivateRoute>
//             }
//           >
//             <Route path="/home" element={<Home />} />
//             <Route path="/shop" element={<Shop />} />
//             <Route path="/product/:id" element={<ProductDetail />} />
//             <Route path="/size-guide" element={<SizeGuide />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/shipping-return" element={<ShippingReturns />} />
//             <Route path="/privacy-policy" element={<Privacy />} />
//           </Route>

//           {/* Protected Admin Routes */}
//           <Route
//             element={
//               <AdminRoute>
//                 <AdminLayout />
//               </AdminRoute>
//             }
//           >
//             <Route path="/information" element={<Detailinfo />} />
//             <Route path="/order-slip" element={<Order />} />
//             <Route path="/dashboard" element={<AdminDashboard />} />
//           </Route>

//         </Routes>
//       </CartProvider>
//     </BrowserRouter>
//   );
// }

// export default App;