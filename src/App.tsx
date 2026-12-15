import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import Navbar from './components/Navbar'
import Placeholder from './pages/Placeholder'
import Movies from './pages/Movies'
import Login from './pages/Login'
import User from './pages/User'
import './App.css'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/" element={<Placeholder title="Home" />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/anime" element={<Placeholder title="Anime" />} />
            <Route path="/web-series" element={<Placeholder title="Web Series" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/user" element={<User />} />
            <Route path="*" element={<Placeholder title="Page not found" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}
