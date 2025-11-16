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
import Kot from "./Pages/Kot"; // ✅ FIXED IMPORT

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

        {/* Manager */}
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

        {/* KOT PAGE */}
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

        {/* Redirect any unknown page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
