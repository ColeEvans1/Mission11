import './App.css';
import { CartProvider } from './context/CartContext';
import AdminBooksPage from './pages/AdminBooksPage';
import CartPage from './pages/CartPage';
import ProjectsPage from './pages/ProjectsPage';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {


  return (
    <>
    <CartProvider>
      <Router>
      <Routes>
        <Route path='/' element={<ProjectsPage/>} />
        <Route path='/cart' element={<CartPage/>} />
        <Route path='/adminbooks' element={<AdminBooksPage/>}/>
      </Routes>
    </Router>
    </CartProvider>
    
    </>
  )
}

export default App
