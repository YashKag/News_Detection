import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import NewsChecker from './components/NewsChecker';
import About from './components/About';
import HowItWorks from './components/Howitworks';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <div className="min-h-screen bg-cover bg-center"  >
              <div className="container mx-auto max-w-3xl px-4 py-12 md:py-20">
                <div className="text-center mb-12">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
                    Truth in an Instant
                  </h1>
                  <p className="mt-4 text-lg text-gray-600">
                    Our advanced AI analyzes news text to help you distinguish fact from fiction. Paste a headline or article below to get started.
                  </p>
                </div>
              <div className='flex justify-center'>
                <Link to="/check" className="inline-block justify-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">News Checker</Link>
              </div>
              </div>
            </div>

          } />\
          <Route path='howitworks' element={<HowItWorks />} />
          <Route path="about" element={<About />} />
          <Route path="check" element={<NewsChecker />} />
        </Route>
      </Routes>
    </Router>
  );
}
