import logo from './logo.svg';
import './App.css';
import Welcome from './Welcome.jsx';
import Header from './Header.jsx';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Blog from './Blog.jsx';
import Home from './Home.jsx';
import Service from './Service.jsx';
import Login from './Login.jsx';
// import Section from './Section.jsx';
import CreateEnquiry from './CreateEnquiry.jsx';
import ProductDetails from './ProductDetails.jsx';
import TodoApp from './TodoApp.jsx';
import Cartitems from './Cartitems.jsx';


function App() {
  const RequireAuth = ({ children }) => {
    const token = localStorage.getItem('token') || localStorage.getItem('user');
    return token ? children : <Navigate to="/login" replace />;
  };
  return (
    <div>
      <Header></Header>


      <BrowserRouter>

        <Routes>

          <Route path='/welcome' element={<Welcome />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/' element={<Navigate to="/login" replace />} />
          <Route path='/home' element={<RequireAuth><Home /></RequireAuth>} />
          <Route path='/service' element={<RequireAuth><Service /></RequireAuth>} />
          <Route path='*' element={<h1>404 Not Found</h1>} />
          <Route path='/login' element={<Login />} />
          <Route path='/welcome' element={<RequireAuth><Welcome /></RequireAuth>} />
          <Route path='/blog' element={<RequireAuth><Blog /></RequireAuth>} />
          <Route path='/create-enquiry' element={<CreateEnquiry />} />
          <Route path='/product-details' element={<RequireAuth><ProductDetails /></RequireAuth>} />
          <Route path='/todo' element={<RequireAuth><TodoApp /></RequireAuth>} />
          <Route path='/cart' element={<RequireAuth><Cartitems /></RequireAuth>} />



        </Routes>

      </BrowserRouter>


    </div>
  );
}

export default App;
