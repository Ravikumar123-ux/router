
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 
import Home from './components/Home';
import About from './components/About';
import Dashboard from './components/Dashboard';
import Notfound from './components/Notfound';
import Navbar from './components/Navbar';


import './App.css'

function App() {
  

  return (     
    <BrowserRouter>
    <Navbar/>
    <Routes>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Dashboard" element={<Dashboard/>}/>
      <Route path="*" element={<Notfound/>}/>
    </Routes>

    </BrowserRouter>
  
  );
}

export default App
