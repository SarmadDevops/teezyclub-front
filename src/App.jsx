// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Shop from "./pages/Shop";
// import ProductDetail from "./pages/ProductDetail";
// import SizeGuide from "./pages/SizeGuide";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
// import Login from "./pages/Login";
// import PrivateRoute from "./components/PrivateRoute";
// // 1. CartProvider ko import karein
// import { CartProvider } from "./context/CartContext";
// import Detailinfo from "./pages/Detailinfo";
// import Order from "./pages/Order";
// import AdminDashboard from "./pages/AdminDashboard"
// function AppWrapper() {
//   const location = useLocation();
  
//   // Navbar show karo agar page login (/) nahi hai
//   const showNavbar = location.pathname !== "/" && location.pathname !== "/information" && location.pathname !== "/order-slip" && location.pathname !== "/dashboard";

//   return (
//     <>
//       {showNavbar && <Navbar />}
//       <Routes>
//         <Route
//           path="/Home"
//           element={
//             <PrivateRoute>
//               <Home />
//             </PrivateRoute>
//           }
//         />
//         <Route path="/" element={<Login />} />
//         <Route path="/shop" element={<Shop />} />
//         <Route path="/product/:id" element={<ProductDetail />} />
//         <Route path="/size-guide" element={<SizeGuide />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//          <Route path="/information" element={<Detailinfo/>} />
//           <Route path="/order-slip" element={<Order/>} />
//        <Route path="/dashboard" element={<AdminDashboard/>} />
       
//       </Routes>
//     </>
//   );
// }

// function App() {
//   return (
//     // 2. BrowserRouter ke andar CartProvider se wrap karein
//     <BrowserRouter>
//       <CartProvider>
//         <AppWrapper />
//       </CartProvider>
//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import SizeGuide from "./pages/SizeGuide";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import { CartProvider } from "./context/CartContext";
import Detailinfo from "./pages/Detailinfo";
import Order from "./pages/Order";
import AdminDashboard from "./pages/AdminDashboard";

function AppWrapper() {
  const location = useLocation();

  // Navbar show karo agar page login (/) ya special pages nahi hai
  const showNavbar =
    location.pathname !== "/" &&
    location.pathname !== "/information" &&
    location.pathname !== "/order-slip" &&
    location.pathname !== "/dashboard";

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route
          path="/Home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Login />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/information" element={<Detailinfo />} />
        <Route path="/order-slip" element={<Order />} />

        {/* Admin Panel */}
        <Route path="/dashboard" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppWrapper />
      </CartProvider>
    </BrowserRouter>
  );
}