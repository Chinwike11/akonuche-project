import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollUi from './components/ScrollUi.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import FindTutor from './pages/FindTutor.jsx'
import TutorProfile from './pages/TutorProfile.jsx'
import Subjects from './pages/Subjects.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import BecomeTutor from './pages/BecomeTutor.jsx'
import Policy from './pages/Policy.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import NotFound from './pages/NotFound.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AdminDash from './pages/dashboards/AdminDash.jsx'

function ScrollTop() {           // jump to the top whenever the page changes
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1500); return () => clearTimeout(t) }, [])
  const lock = (el, role) => <ProtectedRoute role={role}>{el}</ProtectedRoute>   // pages that need an account
  return (
    <>
      <Loader hide={!loading} />
      <ScrollTop />
      <ScrollUi />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tutors" element={lock(<FindTutor />)} />
          <Route path="/tutors/:id" element={lock(<TutorProfile />)} />
          <Route path="/dashboard" element={lock(<Dashboard />)} />
          <Route path="/admin" element={lock(<AdminDash />, 'admin')} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/become-a-tutor" element={<BecomeTutor />} />
          <Route path="/safeguarding" element={<Policy kind="safeguarding" />} />
          <Route path="/privacy" element={<Policy kind="privacy" />} />
          <Route path="/terms" element={<Policy kind="terms" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
