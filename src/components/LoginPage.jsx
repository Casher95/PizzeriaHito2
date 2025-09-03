import { useState } from 'react'
import Message from './Message.jsx'

const MIN_PASSWORD = 6

const LoginPage = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [feedback, setFeedback] = useState({ type: 'info', text: 'Ingresa tus credenciales para iniciar sesión.' })
  const [errors, setErrors] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const list = []

    // Validaciones del hito: ambos campos obligatorios
    if (!form.email.trim()) list.push('El email es obligatorio.')
    if (!form.password.trim()) list.push('La contraseña es obligatoria.')

    // Password mínimo 6 caracteres
    if (form.password && form.password.length < MIN_PASSWORD) {
      list.push(`La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`)
    }

    // (Opcional) Validación simple de formato de email
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      list.push('El email no parece válido.')
    }

    return list
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate()
    setErrors(v)

    if (v.length === 0) {
      setFeedback({ type: 'success', text: '¡Login exitoso! 👏' })
    } else {
      setFeedback({ type: 'error', text: 'Hay errores en el formulario. Revisa los campos.' })
    }
  }

  return (
    <main className="container">
      <div className="card" style={{maxWidth: 520, margin: '0 auto'}}>
        <h2>Login</h2>
        <p className="helper">Todos los campos son obligatorios.</p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email" name="email" type="email"
              placeholder="tu@correo.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password" name="password" type="password"
              placeholder="Mínimo 6 caracteres"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              minLength={MIN_PASSWORD}
              required
            />
          </div>

          <button className="btn btn-primary" type="submit">Iniciar sesión</button>
        </form>

        <div style={{marginTop: '1rem'}}>
          <Message type={feedback.type}>{feedback.text}</Message>
          {errors.length > 0 && (
            <div className="errors" role="alert" aria-live="assertive">
              {errors.map((err, i) => (
                <div className="error-item" key={i}>• {err}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default LoginPage
