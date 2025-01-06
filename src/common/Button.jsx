// import React from "react";
// import PropTypes from "prop-types";
// import { createRipples } from "react-ripples";

// const MyRipples = createRipples({
//     color: "rgba(0, 0, 0, 0.1)",
//     during: 1000,
// });

// const Button = ({ children, onClick, className, variant, size, ...rest }) => {
//     const baseClass =
//         "rounded-lg focus:outline-none transition-all duration-300";
//     const sizeClass = {
//         small: "px-4 py-2 text-sm",
//         medium: "px-6 py-3 text-base",
//         large: "px-8 py-4 text-lg",
//     };
//     const variantClass = {
//         primary: "bg-blue-500 text-white hover:bg-blue-600",
//         secondary: "bg-gray-500 text-white hover:bg-gray-600",
//         outline:
//             "border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white",
//     };

//     const combinedClass = `${baseClass} ${sizeClass[size]} ${variantClass[variant]} ${className}`;

//     return (
//         <MyRipples>
//             <button className={combinedClass} onClick={onClick} {...rest}>
//                 {children}
//             </button>
//         </MyRipples>
//     );
// };

// Button.propTypes = {
//     children: PropTypes.node.isRequired,
//     onClick: PropTypes.func.isRequired,
//     className: PropTypes.string,
//     variant: PropTypes.oneOf(["primary", "secondary", "outline"]),
//     size: PropTypes.oneOf(["small", "medium", "large"]),
// };

// Button.defaultProps = {
//     className: "",
//     variant: "primary",
//     size: "medium",
// };

// export default Button;
