import { useDispatch } from "react-redux";
import { clearCart } from "../redux/action";
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const state = useSelector((state) => state.handleCart);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check login status from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const isRegistered = localStorage.getItem("isRegistered") === "true";

   //const dispatch = useDispatch();

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("isRegistered");

    //dispatch(clearCart());

    navigate("/");
  };

  return (
    <nav className="bg-gray-100 sticky top-0 shadow-md z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        {/* Logo */}
        <NavLink className="text-3xl font-bold" to="/">
          ebazaar
        </NavLink>

        {/* Hamburger button for mobile */}
        <button
          className="sm:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className="fa fa-bars text-xl"></i>
        </button>

        {/* Menu */}
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } sm:flex flex-1 justify-between items-center w-full`}
        >
          <ul className="flex justify-center flex-1 space-x-6 text-center">
            <li>
              <NavLink className="hover:text-blue-600" to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className="hover:text-blue-600" to="/product">
                Products
              </NavLink>
            </li>
            <li>
              <NavLink className="hover:text-blue-600" to="/about">
                About
              </NavLink>
            </li>
            <li>
              <NavLink className="hover:text-blue-600" to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center mt-4 sm:mt-0 sm:ml-4 space-y-2 sm:space-y-0 sm:space-x-2">
            {/* Cart */}
            <NavLink
              to="/cart"
              className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
            >
              <i className="fa fa-cart-shopping mr-1"></i> Cart ({state.length})
            </NavLink>

            {/* Show before login */}
            {!isLoggedIn && (
              <>
                <NavLink
                  to="/login"
                  className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
                >
                  <i className="fa fa-sign-in-alt mr-1"></i> Login
                </NavLink>

                {!isRegistered && (
                  <NavLink
                    to="/register"
                    className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
                  >
                    <i className="fa fa-user-plus mr-1"></i> Register
                  </NavLink>
                )}
              </>
            )}

            {/* Show after login */}
            {isLoggedIn && (
              <>
                <NavLink
                  to="/profile"
                  className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
                >
                  <i className="fa fa-user mr-1"></i> Profile
                </NavLink>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded flex items-center hover:bg-red-600"
                  onClick={handleLogout}
                >
                  <i className="fa fa-sign-out-alt mr-1"></i> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;














// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const Navbar = () => {
//   const state = useSelector((state) => state.handleCart);
//   const navigate = useNavigate();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Check login status from localStorage
//   const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
//   const isRegistered = localStorage.getItem("isRegistered") === "true";

//   // Logout handler
//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userEmail");
//     localStorage.removeItem("isRegistered");
//     navigate("/");
//   };

//   return (
//     <nav className="bg-gray-100 sticky top-0 shadow-md z-50">
//       <div className="container mx-auto flex items-center justify-between py-3 px-4">
//         {/* Logo */}
//         <NavLink className="text-3xl font-bold" to="/">
//           ebazaar
//         </NavLink>

//         {/* Hamburger button for mobile */}
//         <button
//           className="sm:hidden text-gray-700 focus:outline-none"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           <i className="fa fa-bars text-xl"></i>
//         </button>

//         {/* Menu */}
//         <div
//           className={`flex-1 justify-between items-center w-full sm:flex ${
//             isMenuOpen ? "block" : "hidden"
//           } sm:block`}
//         >
//           <ul className="flex justify-center flex-1 space-x-6 text-center">
//             <li>
//               <NavLink className="hover:text-blue-600" to="/">
//                 Home
//               </NavLink>
//             </li>
//             <li>
//               <NavLink className="hover:text-blue-600" to="/product">
//                 Products
//               </NavLink>
//             </li>
//             <li>
//               <NavLink className="hover:text-blue-600" to="/about">
//                 About
//               </NavLink>
//             </li>
//             <li>
//               <NavLink className="hover:text-blue-600" to="/contact">
//                 Contact
//               </NavLink>
//             </li>
//           </ul>

//           {/* Buttons */}
//           <div className="flex flex-col sm:flex-row items-center justify-center mt-4 sm:mt-0 sm:ml-4 space-y-2 sm:space-y-0 sm:space-x-2">
//             {/* Cart */}
//             <NavLink
//               to="/cart"
//               className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//             >
//               <i className="fa fa-cart-shopping mr-1"></i> Cart ({state.length})
//             </NavLink>

//             {/* Show before login */}
//             {!isLoggedIn && (
//               <>
//                 <NavLink
//                   to="/login"
//                   className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//                 >
//                   <i className="fa fa-sign-in-alt mr-1"></i> Login
//                 </NavLink>

//                 {!isRegistered && (
//                   <NavLink
//                     to="/register"
//                     className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//                   >
//                     <i className="fa fa-user-plus mr-1"></i> Register
//                   </NavLink>
//                 )}
//               </>
//             )}

//             {/* Show after login */}
//             {isLoggedIn && (
//               <>
//                 <NavLink
//                   to="/profile"
//                   className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//                 >
//                   <i className="fa fa-user mr-1"></i> Profile
//                 </NavLink>

//                 <button
//                   className="bg-red-500 text-white px-3 py-1 rounded flex items-center hover:bg-red-600"
//                   onClick={handleLogout}
//                 >
//                   <i className="fa fa-sign-out-alt mr-1"></i> Logout
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;









// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const Navbar = () => {
//   const state = useSelector((state) => state.handleCart);
//   const navigate = useNavigate();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
//   const isRegistered = localStorage.getItem("isRegistered") === "true";

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userEmail");
//     localStorage.removeItem("isRegistered");
//     navigate("/");
//   };

//   return (
//     <nav className="bg-gray-100 sticky top-0 shadow-md z-50">
//       <div className="container mx-auto flex items-center justify-between py-3 px-4">
//         {/* Logo on the left */}
//         <NavLink className="text-3xl font-bold " to="/">
//           ebazaar
//         </NavLink>

//         {/* Hamburger button for mobile */}
//         <button
//           className="sm:hidden text-gray-700 focus:outline-none"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           <i className="fa fa-bars text-xl"></i>
//         </button>

//         {/* Center Nav + Right Buttons */}
//         <div
//           className={`flex-1 items-center w-full sm:flex ${
//             isMenuOpen ? "block" : "hidden"
//           } sm:flex`}
//         >
//           {/* Centered Nav */}
//           <ul className="flex justify-center flex-1 space-x-6 text-center">
//             <li>
//               <NavLink
//                 to="/"
//                 className={({ isActive }) =>
//                   `hover:text-blue-600 ${
//                     isActive ? "text-blue-600 font-semibold underline" : ""
//                   }`
//                 }
//               >
//                 Home
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/product"
//                 className={({ isActive }) =>
//                   `hover:text-blue-600 ${
//                     isActive ? "text-blue-600 font-semibold underline" : ""
//                   }`
//                 }
//               >
//                 Products
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/about"
//                 className={({ isActive }) =>
//                   `hover:text-blue-600 ${
//                     isActive ? "text-blue-600 font-semibold underline" : ""
//                   }`
//                 }
//               >
//                 About
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/contact"
//                 className={({ isActive }) =>
//                   `hover:text-blue-600 ${
//                     isActive ? "text-blue-600 font-semibold underline" : ""
//                   }`
//                 }
//               >
//                 Contact
//               </NavLink>
//             </li>
//           </ul>

//           {/* Buttons on the right */}
//           <div className="flex flex-col sm:flex-row items-center justify-end mt-4 sm:mt-0 sm:ml-4 space-y-2 sm:space-y-0 sm:space-x-2">
//             <NavLink
//               to="/cart"
//               className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//             >
//               <i className="fa fa-cart-shopping mr-1"></i> Cart ({state.length})
//             </NavLink>

//             {!isLoggedIn && (
//               <>
//                 <NavLink
//                   to="/login"
//                   className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//                 >
//                   <i className="fa fa-sign-in-alt mr-1"></i> Login
//                 </NavLink>

//                 {!isRegistered && (
//                   <NavLink
//                     to="/register"
//                     className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//                   >
//                     <i className="fa fa-user-plus mr-1"></i> Register
//                   </NavLink>
//                 )}
//               </>
//             )}

//             {isLoggedIn && (
//               <>
//                 <NavLink
//                   to="/profile"
//                   className="border border-gray-700 px-3 py-1 rounded hover:bg-gray-200 flex items-center"
//                 >
//                   <i className="fa fa-user mr-1"></i> Profile
//                 </NavLink>

//                 <button
//                   className="bg-red-500 text-white px-3 py-1 rounded flex items-center hover:bg-red-600"
//                   onClick={handleLogout}
//                 >
//                   <i className="fa fa-sign-out-alt mr-1"></i> Logout
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;