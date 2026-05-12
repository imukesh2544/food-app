import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      {/* Global toast notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          style: { background: '#1C1C1C', color: '#fff', border: '1px solid #2E2E2E' },
          success: { iconTheme: { primary: '#E8572A', secondary: '#fff' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
