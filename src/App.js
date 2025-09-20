import './App.css';
import Navbar from './components/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import Home from './components/Home';
import { Navigate } from 'react-router-dom';
import Altlogin from './components/Altlogin';
import ALTregister from './components/ALTregister';
import AltForgotPassword from './components/AltForgotPassword';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Forgot" element={<ForgotPassword />} />
        <Route path="/Home" element={<Home />} />
          <Route path="*" element={<Navigate to="/" />} /> 
           <Route path="/Altlogin" element={<Altlogin />} />
            <Route path="/Altregister" element={<ALTregister />} />
            <Route path="/Altforgot" element={<AltForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}



export default App;
