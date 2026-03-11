// import logo from './logo.svg';
// import './components/App.css';
import React,{useState} from "react";
import ResponsiveAppBar from "./ResponsiveAppBar";
import Main from "./Main";
import {TOKEN_KEY} from "../constants";
// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }
function App(props){
  const [isLoggedIn, setIsLoggedIn]=useState(
    localStorage.getItem(TOKEN_KEY) ? true : false,//potential security risk
  );
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setIsLoggedIn(false);
  };
  const loggedIn = (token) => {
    if(token){
      localStorage.setItem(TOKEN_KEY,token);
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="App">
      <ResponsiveAppBar isLoggedIn={isLoggedIn} handleLogout={logout} />
      <Main isLoggedIn={isLoggedIn} handleLoggedIn={loggedIn}/>
    </div>
  );
}

export default App;
