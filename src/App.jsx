import { Route, Routes } from 'react-router-dom';
import { Box } from '@mui/material';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { ScrollEffects, ScrollToTop } from './components/ScrollEffects.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Projects from './pages/Projects.jsx';
import Products from './pages/Products.jsx';
import Contact from './pages/Contact.jsx';

function NotFound() {
  return <Box className="not-found"><h1>Page not found</h1><p>The page you are looking for may have moved.</p><a href="/">Return to home</a></Box>;
}

export default function App() {
  return <>
    <ScrollToTop />
    <ScrollEffects />
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>;
}
