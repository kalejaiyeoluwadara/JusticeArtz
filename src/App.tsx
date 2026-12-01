import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Art from './pages/Art'
import Films from './pages/Films'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'

function NotFound() {
  return (
    <header className="page-head page-head--404">
      <p className="eyebrow">404</p>
      <h1 className="headline-hero">This wall is empty.</h1>
      <p className="subhead">The page you're looking for doesn't exist.</p>
      <div className="ctas">
        <Link to="/" className="btn">
          Back to home
        </Link>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="art" element={<Art />} />
          <Route path="films" element={<Films />} />
          <Route path="services" element={<Services />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
