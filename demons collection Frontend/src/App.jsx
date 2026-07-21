import NavBar from './components/NavBar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'

function App() {

  return (
    <div className='app'>
      <NavBar />
      <AppRoutes />
      <Footer />
    </div>
  )
}

export default App
