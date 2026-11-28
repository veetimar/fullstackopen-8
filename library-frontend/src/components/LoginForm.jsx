import { useState } from 'react'
import { useMutation } from '@apollo/client/react'
import { LOGIN, ME } from '../queries'

const LoginForm = (props) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [login] = useMutation(LOGIN, {
    onCompleted: (data) => {
      const token = data.login.value
      props.setToken(token)
      localStorage.setItem('token', token)
      props.setPage('authors')
    },
    onError: () => {
      setMessage('login failed')
      setTimeout(() => {
        setMessage('')
      }, 2000);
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
      <div>
        {message}
      </div>
      <form onSubmit={onLogin}>
        <div>
          <label>
            username
            <input value={username} onChange={(e) => setUsername(e.target.value)} />
          </label>
        </div>
        <div>
          <label>
            password
            <input value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </div>
        <button>login</button>
      </form>
    </div>
  )
}

export default LoginForm
