// import Sakshi from "./components/Sakshi"
// import Suman from "./components/Suman";


// function App() {
//   return (
//     <>
//       <h1>My First React App</h1>
//       <Sakshi/>
//       <Suman/>
//       <p>I am learning React.</p>
//     </>
//   );
// }

// export default App;


//Day 1st practical
// function App(){
//   return(
//     <h1>Hello From Navgurukul</h1>
//   );
// }
// export default App;

// const { useEffect } = require("react");

// function App() {
//   return (
//     <>
//       <h1>My First React App</h1>
//       <p>I am learning React.</p>
//     </>
//   );
// }

// export default App;

//Day 2nd practical
// function App() {
//   const name = "Sakshi";
//   const age = 20;

//   return (
//     <>
//       <h2>Name: {name}</h2>
//       <h3>Age: {age}</h3>
//     </>
//   );
// }

// export default App;



// function App() {
//   const num1 = 10;
//   const num2 = 20;

//   return (
//     <>
//       <h1>Sum = {num1 + num2}</h1>
//     </>
//   );
// }

// export default App;



// function App() {
//   const isLoggedIn = true;

//   return (
//     <>
//       <h1>
//         {isLoggedIn ? "Welcome Back!" : "Please Login"}
//       </h1>
//     </>
//   );
// }

// export default App;


//Profile Card UI (name, age, image)

// import "./App.css";

// function App(){
//   const name = "Sakshi Chaurashiya";
//   const age = 17;
//   const image = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300";
//   return(
//     <div className="card">
//       <img src={image} alt="profile"/>
//       <h2>{name}</h2>
//       <p>Age: {age}</p>
//     </div>
//   );
// }
// export default App;

//productcard component Day 3rd practical//
///Multiple cards rendered from same component

// import ProductCard from "./ProductCard";
// function Card() {
//   return ( 
//     <div>
//       <ProductCard 
//         name="Laptop"
//         price="₹50000"
//         company="Dell"
//     />

//     <ProductCard
//         name="Mobile"
//         price="₹25000"
//         company="Samsung"
//       />

//     <ProductCard
//         name="Headphones"
//         price="₹3000"
//         company="Boat"
//       />  

//   </div>
//   );
// }
// export default Card;


//Day  4th practical
//Button click handling


// function App(){
//   function handleClick(){
//     alert("Button Clicked!");
//   }
//   return(
//     <div>
//       <button onClick={handleClick}>
//         Click Me
//       </button>
//     </div>
//   );
// }

// export default App;

// function App(){
//   function sayHello(){
//     alert("Hello");
//   }

//   return(
//     <button onClick={sayHello}>
//       Say Hello
//     </button>
//   );
// }
// export default App;

//Live input preview + click counter

// import { useState } from "react";
// function App(){
//   const[count, setCount] = useState(0);
//   const [name, setName] = useState("");

//   return(
//     <div>
//       <h1>Click Counter</h1>
//       <h2>{count}</h2>

//       <button onClick={() => setCount(count + 1)}>
//         Click
//       </button>

//       <hr />
//       <h1>Live Preview</h1>

//       <input 
//       type="text"
//       placeholder="Enter your name"
//       onChange={(event) => setName(event.target.value)}
//       />

//       <h2>{name}</h2>
//     </div>

//   );
// }
// export default App;


//Day 5th practical
//Counter app

// import { useState } from "react";
// function App(){
//   const [count, setCount] = useState(0);
//   return(
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//       <button onClick={() => setCount(count - 1)}>
//         Decrement
//       </button>
//       <button onClick={() => setCount(0)}>
//         Reset
//       </button>
//     </div>
//   );
// }
// export default App;

//Toggle UI
// import { useState } from "react";
// function App(){
//   const [show, setShow] = useState(true);

//   return(
//     <div>
//      <button 
//        onClick={() => setShow(!show)}
//        >
//         Toggle
//      </button>

//      {show && <h2>Welcome to React!</h2>}
//     </div>
//   );
// }
// export default App;


//day 6th practical

//Toggle Component
// import { useState } from "react";
// function App() {
//   const [show, setShow] = useState(true);

//   return(
//     <div>
//       <button onClick={() => setShow(!show)}>
//         Toggle
//       </button>
//       {show && <h2>Hello Student</h2>}
//     </div>
//   );
// }
// export default App;


//Auth-based UI
// function App(){
//   const isLoggedIn = true;

//   return(
//     <div>
//       {isLoggedIn ? (
//         <button>Logout</button>
//       ) : (
//         <button>Login</button>
//       )}
//     </div>
//   );
// }
// export default App;


//Todo List (add/remove items)

// import {  useState } from "react";

// function App(){
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState([]);

//   //Add todo
//   function addTodo(){
//    if (input.trim() === "") return;

//    setTodos([...todos, input]);
//    setInput("");
//   }

//   //delete Todo
//   function deleteTodo(index){
//     const newTodos = todos.filter((todo, i) => i !== index);
//     setTodos(newTodos);
//   }

//   return(
//     <div>
//       <h1>Todo List</h1>
//       <input
//       type="text"
//       placeholder="Enter Todo"
//       value={input}
//       onChange={(e) => setInput(e.target.value)}
//       />

//       <button onClick={addTodo}>Add</button>

//       <hr />

//       {todos.length === 0 ? (
//         <p>No Todo Found</p>
//       ) : (
//         todos.map((todo, index) => (
//           <div key={index}>
//             <span>{todo}</span>

//             <button onClick={() => deleteTodo(index)}>
//               Delete
//             </button>
//             </div>
//         ))
//       )}
//     </div>
//   );
// }
// export default App;


//Day 7th & 8th practical
//Signup Form

// import{ useState } from "react";

// function App(){
//   const[name, setName] =  useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   function handleSubmit(e){
//     e.preventDefault();

//     if(!name || !email || !password){
//       alert("please fill all fields");
//       return;
//     }
//     alert("Signup Successful!");

//     console.log(name);
//     console.log(email);
//     console.log(password);

//     setName("");
//     setEmail("");
//     setPassword("");
//   }

//   return(
//     <form onSubmit={handleSubmit}>
//       <h1>Signup Form</h1>

//       <input
//         type="text"
//         placeholder="Name" 
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <br /><br />

//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <br /><br />

//       <input 
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <br /><br />
//       <button type="submit">
//         Sign Up
//       </button>
//     </form>
//   );
// }
// export default App;



//Day 9th practical
//Log on Mount/Update

// import { useState, useEffect } from "react";
// function App(){
//     const [count, setCount] = useState(0);

//     useEffect(() => {
//         console.log("Component Mounted or Count Updated");    
//     }, [count]);
//     return(
//       <div>
//         <h1>{count}</h1>
//         <button onClick={() => setCount(count + 1)}>
//           Increment
//         </button>
//       </div>
//     );
// }
// export default App;


//Timer or API call
// import { useState, useEffect } from "react";
// function App(){
//   const [time, setTime] = useState(0);
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTime((prevTime) => prevTime + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);
//   return(
//     <div>
//       <h1>Timer</h1>
//       <h2>{time} second</h2>
//     </div>
//   );

// }
// export default App;



//Data fetch on Load 
// import { useState, useEffect} from "react";
// function App(){
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((data) => setUsers(data));
//   }, []);

//   return(
//     <div>
//       <h1>User list</h1>
//       {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//         ))}
//   </div>
//   );
// }
// export default App;


//dat 10th practical


// import { useState } from "react";
// import axios from "axios";

// function App(){
//     const [message, setMessage] = useState("");

//     const getData = async () => {
//         const response = await axios.get(
//            "https://jsonplaceholder.typicode.com/users/1"
//         );
//         setMessage(response.data.name);
//     };
//     return(
//         <div>
//             <h1>Axios Example</h1>
//             <button onClick={getData}>Get User</button>
//             <h2>{message}</h2>
//         </div>
//     );
// }
// export default App;


// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [user, setUser] = useState(null);

//   const getUser = async () => {
//     const response = await axios.get(
//       "https://jsonplaceholder.typicode.com/users/1"
//     );

//     setUser(response.data);
//   };

//   return (
//     <div>
//       <h1>Axios Demo</h1>

//       <button onClick={getUser}>Load User</button>

//       {user && (
//         <div>
//           <h2>{user.name}</h2>
//           <p>{user.email}</p>
//           <p>{user.phone}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


//Day 11th practical
// import UserList from "./components/UserList";

// function App(){
//     return (
//         <UserList/>
//     )
// }
// export default App;



//Day 12th practical

// import SearchUser from "./components/SearchUser";
// function App(){
//     return(
//         <SearchUser/>
//     );
// }
// export default App;

//day 13th practical

// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import Products from "./components/Products";
// import {Route, Routes} from "react-router-dom"
// import Home from "./pages/Home"
// import About from "./pages/About"


// function App(){
//     const [cart, setCart] = useState(0);

//     return (
//         <div>
//             <Navbar cart={cart} />

//             <Products
//             cart={cart}
//             setCart={setCart}
           
//             />
//         </div>
//     );
// }
// export default App;


//day 14-15 practical
//Simple multiple pages website
// import { useState } from "react";
// import Products from "./components/Products";

// import Navbar from "./components/Navbar";
// import {Route, Routes} from "react-router-dom"
// import Home from "./pages/Home"
// import About from "./pages/About"
// import Contact from "./pages/Contact";
// import Products from "./pages/Products";

// function App(){
//     return(
//         <>
//         <h1>This is testing</h1>
//         <Navbar/>
//         <Routes>
//             <Route path="/home" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/products" element={<Products />} />
//         </Routes>
//         </>
//     )
// }
// export default App;


//Movies Website
// import Navbar from "./components/Navbar";
// import { Routes, Route } from "react-router-dom";

// import Home1 from "./Page1/Home1";
// import Movies from "./Page1/Movies";
// import Reviews from "./Page1/Reviews";
// import Contact from "./Page1/Contact";

// function App() {
//   return (
//     <>
//       <h1>🎬 Movie Website</h1>

//       <Navbar />

//     <Routes>
//       <Route path="/" element={<Home1 />} />
//       <Route path="/movies" element={<Movies />} />
//       <Route path="/reviews" element={<Reviews />} />
//       <Route path="/contact" element={<Contact />} />
//     </Routes>
//     </>
//   );
// }

// export default App;


//###########################################################

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import Home from "./pages2/Home";
// import Menu from "./pages2/Menu";
// import Gallery from "./pages2/Gallery";
// import Contact from "./pages2/Contact";

// function App() {
//   return (
//     <BrowserRouter>

//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/menu" element={<Menu />} />
//         <Route path="/gallery" element={<Gallery />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//       <Footer />

//     </BrowserRouter>
//   );
// }


// export default App;

//###############################################################################


