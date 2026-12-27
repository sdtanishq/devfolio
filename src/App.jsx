import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import About from './pages/About';
import Notes from './pages/Notes';
import Gallery from './pages/Gallery';
import Cards from './pages/Cards';
import NotFound from './pages/NotFound';
import Welcome from './pages/Welcome';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 relative pb-20 flex flex-col">
      <Navbar />
      <div className="grow">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/projects" element={<Projects />}>
            <Route path="notes" element={<Notes />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="cards" element={<Cards />} />
          </Route>
          
          <Route path="/welcome/:user?" element={<Welcome />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;