// import UserCard  from "./components/UserCard";
// // import MovieList from './components/MovieList'
// import Counter from './components/Counter';
// import UserProfile from './components/UserProfile'
// import TodoList from './components/TodoList';
// import UserForm from "./components/UserForm";
// import Calculator from "./components/Calculator";
// import ShoppingCart from "./components/ShoppingCart";
// import UserList from "./components/UserList";
// import PostViewer from "./components/PostViewer";
// import Users from './components/Users';
// import WeatherApp from "./components/WeatherApp";
// import { UserProvider } from "./context/UserContext";
// import Profile from "./components/Profile";
// // import Login from "./components/Login";
// import { ThemeProvider } from "./context/ThemeContext";
// import ThemedComponent from './components/ThemedComponent';
// import { CartProvider } from "./context/CartContext";
// import ProductList from './components/Cart';
// import Cart from './components/Cart'
// import { useState } from "react";
// import { AuthProvider, useAuth } from "./context/AuthContext";
// import Login from "./components/Login";
// import Register from "./components/Register";
// import Dashboard from "./components/Dashboard";
// import './App.css';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// // import Home from './pages/Home';
// // import About from './pages/About';
// // import Contact from './pages/Contact';
// import NotFound from './pages/NotFound';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserProfile from "./pages/UserProfile";
import UserPosts from './pages/UserPosts';

function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/users/:userId" element="{<UserProfile/>"></Route>
                <Route path="/users/:userid/posts" element={<UserPosts/>}></Route>
            </Routes>
        
        </BrowserRouter>
    )
}







// function App() {
//     return (
//         <BrowserRouter>
//             <div>
//                 {/* Navigation Links */}
//                 <nav>
//                     <Link to="/">Home</Link>
//                     <Link to="/about">About</Link>
//                     <Link to="/contact">Contact</Link>
//                 </nav>

//                 {/* Routes */}
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/about" element={<About />} />
//                     <Route path="/contact" element={<Contact />} />
//                     <Route path="*" element={<NotFound />} />  {/* 404 */}
//                 </Routes>
//             </div>
//         </BrowserRouter>
//     );
// }








// 5.2 Excercie - useReducer, context APi
// function AppContent() {

//     const { user, loading } = useAuth();
//     const [showLogin, setShowLogin] = useState(true);

//     // Show loading state
//     if (loading) {
//         return (
//             <div className="app-loading">
//                 <div className="spinner"></div>
//                 <p>Loading...</p>
//             </div>
//         );
//     }

//     // If user is authenticated, show dashboard
//     if (user) {
//         return <Dashboard />;
//     }

//     // If not authenticated, show login/register
//     return (
//         <div className="app-auth">
//             {showLogin ? (
//                 <Login onSwitchToRegister={() => setShowLogin(false)} />
//             ) : (
//                 <Register onSwitchToLogin={() => setShowLogin(true)} />
//             )}
//         </div>
//     );
// }

// function App() {
//     return (
//         <AuthProvider>
//             <AppContent />
//         </AuthProvider>
//     );
// }

    // return (
    //     <CartProvider>
    //         <div>
    //             <h1>🛍️ Store</h1>
    //             <Cart/>
    //             <ProductList/>
    //         </div>
    //     </CartProvider>
    // );

    // return (
    //     <UserProvider>
    //         <ThemeProvider>
    //             <ThemedComponent/>
    //         </ThemeProvider>
    //     </UserProvider>
    // )

    // return (
    //     <UserProvider>
    //         <div>
    //             <h1>My App</h1>
    //             <Login/>
    //             <Profile/>
    //         </div>
    //     </UserProvider>
    // );


    // return (
    //     <div>
    //         {/* <UserProfile/> */}
    //         {/* <TodoList/> */}
    //         {/* <UserForm/> */}
    //         {/* <Calculator/> */}
    //     </div>
    // )


    // return (
    //     <div>
    //         {/* <Counter/> */}
    //         {/* <UserForm/> */}
    //         <div className="App">
    //             {/* <ShoppingCart/> */}
    //             {/* <UserList/> */}
    //             {/* <PostViewer/> */}
    //             {/* <Users/> */}
    //             <WeatherApp/>
    //         </div>
    //     </div>
    // )

    // return (
    //     <div>
    //         <h1>user Profiles</h1>

    //         <UserCard
    //             name="Jpphn Doe"
    //             age={25}
    //             city="New York"
    //             isStudent="{false}"
    //         />
    //         <UserCard 
    //             name="Jane Smith" 
    //             age={22} 
    //             city="Los Angeles" 
    //             isStudent={true} 
    //         />
            
    //         <UserCard 
    //             name="Bob Johnson" 
    //             age={30} 
    //             city="Chicago" 
    //             isStudent={false} 
    //         />
    //     </div>
    // )








    // const appName = "My First React App";
    // const developer = "Your Name";
    // const year = "2026";

    // return (
    //     <div className="app-container">
    //         <h1>Welcome to {appName}</h1>
    //         <p>Built by {developer} in {year}</p>
    //         <p>2+2 = {2+2}</p>
    //     </div>
    // )
// }

export default App;