import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <h1>Home pública</h1>
      <nav>
        <Link to="/login">Ir a Login</Link>
        <br />
        <Link to="/dashboard">Ir a Dashboard</Link>
      </nav>
    </>
  )
}

