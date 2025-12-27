import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./Pages/Home";
import OrderPage from "./Components/orderPage";
import OrderSuccess from "./Components/orderSuccess";
import LoginPage from "./Pages/LoginPage";
import SignUp from "./Pages/Signup";
import Navbar from "./Pages/Navbar";
import Footer from "./Pages/Footer";
import Template from "./Pages/Template";
import BookTable from "./Pages/BookTable";
import ManagerOrderList from "./Components/ManagerOrderList";
import AboutUs from "./Pages/Aboutus";
import Contactus from './Pages/Contactus'
import Kot from "./Pages/Kot";
import RevenueChart from "./Pages/RevenueChart";   // <-- NEW PAGE

// Protected Route
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Template />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Home />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/order"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <OrderPage />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/book-table"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <BookTable />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />
         <Route
          path="/about"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <AboutUs />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />
        
         <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Contactus />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        <Route
          path="/order-success"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <OrderSuccess />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        {/* Manager Orders */}
        <Route
          path="/manager/orders"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <ManagerOrderList />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        {/* KOT */}
        <Route
          path="/kot"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Kot />
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        {/* ⭐ NEW REVENUE REPORT PAGE */}
        <Route
          path="/revenue"
          element={
            <ProtectedRoute>
              <>
                <Navbar />
                <RevenueChart />  
                <Footer />
              </>
            </ProtectedRoute>
          }
        />

        {/* Redirect unknown pages */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;
