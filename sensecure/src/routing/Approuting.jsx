import { Routes, Route } from 'react-router-dom';
import Home     from '../pages/Home';
import About    from '../pages/About';
import Services from '../pages/Services';
import Projects from '../pages/Projects';
import Products from '../pages/Products';
import Contact  from '../pages/Contact';

export default function AppRouting() {
  return (
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/about"    element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/products" element={<Products />} />
      <Route path="/contact"  element={<Contact />} />
      {/* fallback */}
      <Route path="*"         element={<Home />} />
    </Routes>
  );
}
