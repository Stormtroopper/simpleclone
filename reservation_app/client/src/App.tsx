import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import NotFound from './pages/NotFound'
import { useCrossTabLayout } from './hooks/useCrossTabLogout'
import { ProtectedRoute } from './components/ui/ProtectedRoute'
import RestaurantCard from './components/restaurants/RestaurantCard'
import { RestaurantList } from './components/restaurants/RestaurantList'
import { useAuth } from './hooks/useAuth'

function App() {
  const { isAuthenticated } = useAuth()
  useCrossTabLayout()

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />
        <Route path="/login" element={<Login isAuthenticated={isAuthenticated} />} />
        <Route path="/register" element={<Register isAuthenticated={isAuthenticated} />} />
        <Route
          path="/restaurants"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <RestaurantCard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/restaurants-list"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <RestaurantList />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App