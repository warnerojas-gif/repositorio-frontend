import { useEffect } from 'react'
import api from '../api/axios'

export default function Dashboard() {
  useEffect(() => {
    api.get('/auth/me')
      .then(res => console.log(res.data))
      .catch(err => console.error(err))
  }, [])

  return <h1>Dashboard</h1>
}

