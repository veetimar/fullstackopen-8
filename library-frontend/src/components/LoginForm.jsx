import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { LOGIN } from '../queries'

const LoginForm = (props) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [login] = useMutation(LOGIN, {
    onCompleted: (data) => {
      const token = data.login.value
      props.setToken(token)
      localStorage.setItem('token', token)
      props.setPage('authors')
    }
  })

  if (!props.show) {
    return null
  }

  const onLogin = (e) => {
    e.preventDefault()
    login({ variables: { username, password } })
    setUsername('')
    setPassword('')
  }

  return (
    <div>
      <form onSubmit={onLogin}>
        <div>
          name
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
          password
          <input value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button>login</button>
      </form>
    </div>
  )
}

export default LoginForm
