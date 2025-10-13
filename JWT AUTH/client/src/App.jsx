import Button from 'react-bootstrap/Button';
import Header from './Pages/header/Header';
import { Routes,Route } from 'react-router';
import Signup from './Pages/auth/signup/Signup';
import Login from './Pages/auth/login/Login';
import Dashboard from './Pages/dashboard/Dashboard';
function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
    </Routes>
    </>
  )
}

export default App
