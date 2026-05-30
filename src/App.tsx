import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

/* ── Floating vaporwave particles ── */
function Particles() {
  const colors = ['#ff71ce', '#01cdfe', '#b967ff', '#fffb96', '#05ffa1']
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 14}s`,
    duration: `${9 + Math.random() * 11}s`,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: `${1.5 + Math.random() * 3}px`,
  }))

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            animationDelay: p.delay,
            animationDuration: p.duration,
            background: p.color,
            boxShadow: `0 0 8px ${p.color}`,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  )
}

/* ── Corner decorations ── */
function Corners() {
  return (
    <>
      <div className="corner-tl" aria-hidden="true" />
      <div className="corner-tr" aria-hidden="true" />
      <div className="corner-bl" aria-hidden="true" />
      <div className="corner-br" aria-hidden="true" />
    </>
  )
}

/* ── Animated counter number ── */
function CounterNum({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'scale(1.5)'
    el.style.color = '#fffb96'
    el.style.textShadow = '0 0 24px #fffb96, 0 0 48px #ff71ce'
    const t = setTimeout(() => {
      el.style.transform = 'scale(1)'
      el.style.color = ''
      el.style.textShadow = ''
    }, 220)
    return () => clearTimeout(t)
  }, [value])

  return (
    <span
      ref={ref}
      className="counter-num"
      style={{ transition: 'all 0.22s ease' }}
    >
      {value}
    </span>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Particles />
      <Corners />

      {/* ── Hero section ── */}
      <header>
        <section id="center" aria-label="Hero">
          <div className="hero-badge animate-in-1">
            <span className="dot" />
            ONLINE — 1989
          </div>

          <div className="hero animate-in-2">
            <img src={heroImg} className="base" width="160" height="168" alt="Vaporwave hero illustration" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={viteLogo} className="vite" alt="Vite logo" />
          </div>

          <div className="animate-in-3">
            <h1 className="glitch" data-text="AESTHETIC">
              AESTHETIC
            </h1>
            <div className="neon-line" />
          </div>

          <p className="subtitle animate-in-4">
            A E S T H E T I C &nbsp; V I B E S
          </p>

          <button
            type="button"
            className="counter animate-in-5"
            onClick={() => setCount((c) => c + 1)}
            aria-label={`Feel counter, current value ${count}`}
          >
            FEEL_
            <CounterNum value={count} />
          </button>
        </section>
      </header>

      <div className="ticks" role="separator" />

      {/* ── Documentation & Social ── */}
      <main>
        <section id="next-steps" aria-label="Resources and community">
          <div id="docs">
            <div className="section-icon-wrap">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#documentation-icon" />
              </svg>
            </div>
            <h2>Documentation</h2>
            <p>Your questions, answered</p>
            <ul>
              <li>
                <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                  <img className="logo" src={viteLogo} alt="" />
                  Explore Vite
                </a>
              </li>
              <li>
                <a href="https://react.dev/" target="_blank" rel="noreferrer">
                  <img className="button-icon" src={reactLogo} alt="" />
                  Learn More
                </a>
              </li>
            </ul>
          </div>

          <div id="social">
            <div className="section-icon-wrap">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#social-icon" />
              </svg>
            </div>
            <h2>Connect With Us</h2>
            <p>Join the Vite X-Template Community</p>
            <ul>
              <li>
                <a href="https://github.com/Ex2-Axon/x-template" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#github-icon" />
                  </svg>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://discord.gg/8Zeq8VCU" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#discord-icon" />
                  </svg>
                  Discord
                </a>
              </li>
              <li>
                <a href="https://x.com/Microtronic2" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#x-icon" />
                  </svg>
                  X.com
                </a>
              </li>
              <li>
                <a href="https://bsky.app/profile/microtronic.bsky.social" target="_blank" rel="noreferrer">
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="/icons.svg#bluesky-icon" />
                  </svg>
                  Bluesky
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <div className="ticks" role="separator" />

      <section id="spacer" aria-hidden="true">
        <span className="footer-text">// SYSTEM v1.27.0 — VAPORWAVE ONLINE</span>
      </section>

      {/* ── Footer ── */}
      <footer>
        <p className="footer-copy">© 2026 Microtronic. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
