import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { AuthProvider } from './contexts/AuthProvider'
import OAuthCallback from './pages/OAuthCallback'
import Profile from './pages/Profile'

function App() {
  return (
    <>
      {/* 중요!!! : AuthProvider가 모든 컴포넌트에 인증 정보를 제공해야 하므로 전체를 감싸준다. */}
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/signup' element={<Signup />}></Route>
            <Route path='/oauth/kakao/callback' element={<OAuthCallback />}></Route>
            <Route path='/profile' element={<Profile />}></Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
