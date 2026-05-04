// App.jsx
// ==========================================
// THE ROOT COMPONENT — the top of the component tree.
//
// React apps are like a tree:
// App → Navbar, Hero, Skills, Projects, Experience, Contact, Footer
//
// Every component that renders in your app
// is a child of App (directly or indirectly).
//
// React Router is set up here even though we're
// using a single page — it's good practice and
// lets you add separate pages later (like a /blog).
// ==========================================

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SplashScreen from './components/SplashScreen'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './pages/Hero'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Contact from './pages/Contact'

// The main layout component
// All sections are wrapped in one scrollable page
function HomePage() {
  
  return (
    <>
      {/*
        <> </> is a React Fragment — it groups elements without
        adding an extra DOM node. Use it instead of <div> when
        you just need a wrapper.
      */}
      <SplashScreen/>
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}

// App — sets up routing
export default function App() {
  return (
    /*
      BrowserRouter — wraps the entire app to enable routing
      It tracks the URL and tells React which component to show

      Routes — container for all route definitions
      Route — maps a URL path to a component
      path="/" means the root URL (yourdomain.com)
      element={...} is what renders at that path
    */
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/*
            Add more routes as your portfolio grows:
            <Route path="/case-study/1visiionkart" element={<CaseStudy />} />
          */}
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
