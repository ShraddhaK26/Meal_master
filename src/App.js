// // src/App.js
// import './index.css'; 
//  import Home from './Pages/Home'
//  import {ToastContainer} from 'react-toastify'

// function App() {
//   return (
//     <div>
//       <Home />
//       <ToastContainer />
//     </div>
//   );
// }

// export default App;

// src/App.js
// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signin from "./Pages/Signin";
import Footer from "./Pages/Footer";
import Signup from "./Pages/Signup";
import Home from "./Pages/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/signin" />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

