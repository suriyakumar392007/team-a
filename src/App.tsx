import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import Navbar from './components/Navbar'
import Placeholder from './pages/Placeholder'
import Login from './pages/Login'
import User from './pages/User'
import WebSeries from './pages/WebSeries'
import './App.css'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/" element={<Placeholder title="Home" />} />
            <Route path="/movies" element={<Placeholder title="Movies" />} />
            <Route path="/anime" element={<Placeholder title="Anime" />} />
            <Route path="/web-series" element={<WebSeries />} />
            <Route path="/login" element={<Login />} />
            <Route path="/user" element={<User />} />
            <Route path="*" element={<Placeholder title="Page not found" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}
