import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import RegisterPage from './components/RegisterPage.jsx'
import LoginPage from './components/LoginPage.jsx'

const App = () => {
  return (
    <div className="app">
      <Navbar />

      {/* === Escoge qué mostrar según el hito que estés probando === */}
      {/* Recomendación del enunciado: comentar Home y mostrar RegisterPage o LoginPage según corresponda */}
      
      {/* Ejemplo para Hito 2 - Registro: */}
      {/* <Home /> */}
      <RegisterPage />

      {/* Ejemplo para Hito 2 - Login (comenta arriba y descomenta abajo): */}
      {/* <Home /> */}
      {/* <LoginPage /> */}

      <Footer />
    </div>
  )
}

export default App
