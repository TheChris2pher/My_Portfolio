import { person } from '../data/site'
export default function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: 'var(--line)' }}>
      <div className="wrap flex flex-col items-center justify-between gap-4 md:flex-row">
        <span className="label">© {new Date().getFullYear()} {person.display}</span>
        <span className="chrome" style={{ font: '700 1rem var(--h)', letterSpacing: '.02em' }}>{person.philosophy.toUpperCase()}</span>
        <a href="#home" className="label hover:opacity-100" style={{ color: 'var(--tx)' }}>Back to top ↑</a>
      </div>
    </footer>
  )
}
