import './App.css'
import ProjectsPage from './pages/ProjectsPage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PurchasePage from './pages/PurchasePage'
import CartPage from './pages/CartPage'
import { CartProvider } from './context/CartContext'
import AdminBooksPage from './pages/AdminBooksPage'
import Navbar from './components/Navbar'

function App() {
  return (
    <>
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProjectsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/purchase/:title/:bookId" element={<PurchasePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/adminbooks" element={<AdminBooksPage />} />
        </Routes>
      </Router>
    </CartProvider>
    </>
  )
}

export default App
