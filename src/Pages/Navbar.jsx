// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const isLoggedIn = localStorage.getItem("isLoggedIn");

//   const handleUserClick = () => {
//     if (isLoggedIn) {
//       navigate("/home");
//     } else {
//       navigate("/signup");
//     }
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">

//         <h2 className="logo">Meal Master</h2>

//         <ul className="nav-links">
//           <li><Link to="/">Template</Link></li>
//           <li><Link to="/login">Login</Link></li>
//           <li><Link to="/book-table">Book Table</Link></li>
//         </ul>

//         <div className="nav-icons">

//           <Link to="/" className="icon-link">
//             <i className="fa-solid fa-house"></i>
//           </Link>

//           <Link to="/manager/orders" className="icon-link">
//             <i className="fa-solid fa-user"></i>
//           </Link>

//           <i
//             className="fa-solid fa-hamburger icon-link cursor-pointer"
//             onClick={handleUserClick}
//             title={isLoggedIn ? "Go to Home" : "Signup/Login"}
//           ></i>

//           {/* CHEF → opens Kot.jsx */}
//      <Link to="/kot" className="icon-link">
//     <i class="fa-solid fa-kitchen-set"></i>
// </Link>

//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleUserClick = () => {
    if (isLoggedIn) {
      navigate("/home");
    } else {
      navigate("/signup");
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* LOGO */}
        <h2 className="logo">Meal Master</h2>

        {/* NAV LINKS */}
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About Us</Link>
          </li>

          <li>
            <Link to="/contact">Contact Us</Link>
          </li>

           <li><Link to="/book-table">Book Table</Link></li>

          <li>
            <i
              className="fa-solid fa-hamburger icon-link cursor-pointer"
              onClick={handleUserClick}
              title={isLoggedIn ? "Go to Home" : "Signup/Login"}
            ></i>
          </li>
          {/* LOGIN DROPDOWN (ADMIN + USER) */}
          <li
            className="dropdown"
            onMouseEnter={() => setOpenDropdown(true)}
            onMouseLeave={() => setOpenDropdown(false)}
          >
            <button className="login-btn">LOGIN ▼</button>

            {openDropdown && (
              <ul className="dropdown-menu">
                <li>
                  <Link to="/login" className="icon-link">
                    User Login
                  </Link>
                </li>
                <li>
                  <Link to="/manager/orders" className="icon-link">
                    Manager Login
                  </Link>
                </li>
                <li>
                  <Link to="/kot" className="icon-link">
                    KOT Login
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
