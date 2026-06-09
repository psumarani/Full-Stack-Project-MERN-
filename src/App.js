import logo from './logo.svg';
import './App.css';
import Welcome from './Welcome.jsx';
import Header from './Header.jsx';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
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
  return (
    <div>
        <Header></Header>
         

        <BrowserRouter>
        
          <Routes>
            
            <Route path='/welcome' element={<Welcome/>} />
            <Route path='/blog' element={<Blog/>} />
            <Route path='/' element={<Home/>} />
            <Route path='/service' element={<Service/>} />
            <Route path='*' element={<h1>404 Not Found</h1>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/create-enquiry' element={<CreateEnquiry/>} />
            <Route path='/product-details' element={<ProductDetails/>} />
            <Route path='/todo' element={<TodoApp/>}/>  
            <Route path='/cart' element={<Cartitems/>}/>
            
            

          </Routes>

        </BrowserRouter>
        

    </div>
  );
}

export default App;
