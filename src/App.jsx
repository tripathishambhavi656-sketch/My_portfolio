import './App.css'

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content" className="shell-main">
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Design Foundation</span>
              <h1>Shambhavi Tripathi</h1>
              <p className="section-subtitle">
                Full Stack Developer &amp; Software Engineer — dark-theme design
                system, typography scale, and responsive layout foundation ready
                for upcoming modules.
              </p>
            </div>

            <div className="card shell-card">
              <div className="shell-card-content">
                <span className="badge badge-accent">Module 2 Active</span>
                <p>
                  Reusable CSS tokens, semantic surfaces, accessible focus states,
                  and responsive grid primitives are configured.
                </p>
              </div>
              <ul className="tag-list" aria-label="Core foundation tokens">
                <li className="badge">Dark Theme</li>
                <li className="badge">Fluid Typography</li>
                <li className="badge">Responsive Grid</li>
                <li className="badge">Reduced Motion</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
