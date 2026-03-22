import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Blog from './components/Blog'
import Hobbies from './components/Hobbies'
import NotFound from './components/NotFound.jsx'

export default function App() {
  return (
    <div className="site">
      <Navbar />
      <main>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/about"   element={<About />} />
          <Route path="/blog"    element={<Blog />} />
          <Route path="/hobbies" element={<Hobbies />} />
          <Route path="*"        element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}