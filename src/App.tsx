import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Home from './pages/Home'
import Properties from './pages/Properties'
import Villas from './pages/Villas'
import Apartments from './pages/Apartments'
import Commercial from './pages/Commercial'
import PropertyDetail from './pages/PropertyDetail'
import LocationPage from './pages/LocationPage'
import Services from './pages/Services'
import About from './pages/About'
import Investment from './pages/Investment'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'

// ADD THIS IMPORT
import AreaGuide from './pages/AreaGuide' 

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/villas" element={<Villas />} />
          <Route path="/properties/apartments" element={<Apartments />} />
          <Route path="/properties/commercial" element={<Commercial />} />
          <Route path="/properties/:slug" element={<PropertyDetail />} />
          <Route path="/properties-for-sale-in-:location" element={<LocationPage />} />
          
          {/* ADD THIS ROUTE */}
          <Route path="/guides/:slug" element={<AreaGuide />} />
          
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  )
}