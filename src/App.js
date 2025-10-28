// // import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// // import Home from './Pages/Home';
// // import OrderPage from './Components/orderPage'; 
// // import LoginPage from './Pages/LoginPage';
// // import SignUp from './Pages/Signup';

// // // Protected Route component: Checks if the user is logged in
// // const ProtectedRoute = ({ children }) => {
// //   const isLoggedIn = localStorage.getItem('isLoggedIn');
// //   // If logged in, show the requested page. If not, redirect to the login page.
// //   return isLoggedIn ? children : <Navigate to="/login" />;
// // };

// // function App() {
// //   return (
// //     <Router>
// //       <Routes>
// //         {/* Public Routes */}
// //         <Route path='/signup' element={<SignUp />} />
// //         <Route path='/login' element={<LoginPage />} />
        
// //         {/* Protected Routes */}
// //         <Route 
// //           path='/' 
// //           element={
// //             <ProtectedRoute>
// //               <Home />
// //             </ProtectedRoute>
// //           } 
// //         />
// //         <Route 
// //           path='/order' 
// //           element={
// //             <ProtectedRoute>
// //               <OrderPage />
// //             </ProtectedRoute>
// //           } 
// //         />

// //         {/* Fallback route: Redirects any unknown URL to the main page */}
// //         <Route path='*' element={<Navigate to="/" />} />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Home from './Pages/Home';
// import OrderPage from './Components/orderPage'; 
// import LoginPage from './Pages/LoginPage';
// import SignUp from './Pages/Signup';

// // ✅ Navbar & Footer from Pages folder
// import Navbar from './Pages/Navbar';
// import Footer from './Pages/Footer';

// // ✅ Protected Route component
// const ProtectedRoute = ({ children }) => {
//   const isLoggedIn = localStorage.getItem('isLoggedIn');
//   return isLoggedIn ? children : <Navigate to="/login" replace />;
// };

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignUp />} />

//         {/* Protected Routes */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <>
//                 <Navbar />
//                 <Home />
//                 <Footer />
//               </>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/order"
//           element={
//             <ProtectedRoute>
//               <>
//                 <Navbar />
//                 <OrderPage />
//                 <Footer />
//               </>
//             </ProtectedRoute>
//           }
//         />

//         {/* Redirect any unknown route to home */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import OrderPage from './Components/orderPage';
import OrderSuccess from './Components/orderSuccess';
import LoginPage from './Pages/LoginPage';
import SignUp from './Pages/Signup';
import Navbar from './Pages/Navbar';
import Footer from './Pages/Footer';
import Template from './Pages/Template';
import BookTable from './Pages/BookTable';

// ✅ Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Template />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected Pages */}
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

        {/* Unknown routes redirect to Template */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;


