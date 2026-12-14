import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="shell-main">
        <Hero />
      </main>
    </div>
  )
}

export default App
