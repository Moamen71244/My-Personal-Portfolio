import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from './components/ThemeProvider'
import App from './App'
import './index.css'
import { HeroUIProvider } from '@heroui/react'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <HeroUIProvider>
        <App />
      </HeroUIProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
