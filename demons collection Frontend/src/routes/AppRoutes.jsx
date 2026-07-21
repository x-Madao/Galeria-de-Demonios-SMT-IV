import { Route,Routes } from 'react-router'
import Home from '../pages/Home'
import Formulario from '../pages/Formulario'
import InfoUser from '../pages/InfoUser'
import NotFound from '../components/NotFound'
import ProtectedRoute from '../components/ProtectedRoute'

function AppRoutes(){
  
  return (
    <Routes>
         
      <Route path='/' element={<Home/>} />
    
      <Route path='/register' element={<Formulario key="register" tipo="register"/>} /> 
    
      <Route path='/login' element={<Formulario key="login" tipo="login"/>} />
    
      <Route path='/user' element={
        <ProtectedRoute>
          <InfoUser/>
        </ProtectedRoute>
      } /> 

      <Route path='*' element={<NotFound/>} />
          
    </Routes>
  )
}

export default AppRoutes