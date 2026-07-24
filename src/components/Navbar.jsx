// import {Link} from 'react-router-dom';
// function Navbar({ cart }){
//     return(
//         <div>
            {/* <h1>🛒 Cart: {cart}</h1> */}
           {/* <Link to="/home">Home</Link> |{" "}
            <Link to="/about">About</Link> |{" "}
            <Link to="/contact">Contact</Link>  |{" "}
            <Link to="/products">Products</Link> |{" "} */}
        {/* </div>
    );
}
export default Navbar; */}

// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav>

//       <Link to="/">Home1</Link> |{" "}
//       <Link to="/movies">Movies</Link> |{" "}
//       <Link to="/reviews">Reviews</Link> |{" "}
//       <Link to="/contact">Contact</Link>
//     </nav>
//   );
// }                 

// export default Navbar;




import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |
      <Link to="/menu"> Menu</Link> |
      <Link to="/gallery"> Gallery</Link> |
      <Link to="/contact"> Contact</Link>
    </nav>
  );
}

export default Navbar;