import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ProjectsApp from './ProjectsApp'
import './index.css'
createRoot(document.getElementById('root')!).render(<StrictMode><ProjectsApp /></StrictMode>)
