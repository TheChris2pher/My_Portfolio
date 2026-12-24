import { person } from '../data/site'
export default function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--line)' }}>
      <div className="wrap flex flex-col items-center justify-between gap-4 md:flex-row">
        <span className="label">© {new Date().getFullYear()} {person.display}</span>
        <span className="chrome" style={{ font: '700 1rem var(--h)', letterSpacing: '.02em' }}>{person.philosophy.toUpperCase()}</span>
        <span className="flex flex-wrap items-center justify-center gap-5">
          <a href="https://chris2pr.com/fun-games-with-friends/" target="_blank" rel="noopener" className="label hover:opacity-100" style={{ color: 'var(--tx)' }}>Play Games ↗</a>
          <a href="privacy.html" className="label hover:opacity-100" style={{ color: 'var(--tx)' }}>Privacy Policy</a>
          <a href="#home" className="label hover:opacity-100" style={{ color: 'var(--tx)' }}>Back to top ↑</a>
        </span>
      </div>
    </footer>
  )
}
