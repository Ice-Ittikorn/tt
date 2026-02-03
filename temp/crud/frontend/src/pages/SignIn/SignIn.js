import { Button, TextField, Typography } from '@mui/material'
import Page from '../../containers/Page/Page'
import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../providers/Auth'
import { useIntl } from 'react-intl'
import { useMenu } from '../../providers/Menu'
import { useTheme } from '@mui/material/styles'
import CustomPaper from '../../components/CustomPaper'

const allowedUsers = [
  '67030118',
  '67030261',
  '67030314',
  '67030195',
]

const SignIn = ({ redirectTo = '/' }) => {
  const intl = useIntl()
  const theme = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const { toggleThis } = useMenu()
  const { setAuth } = useAuth()

  const authenticate = (user) => {
    setAuth({ isAuthenticated: true, ...user })
    toggleThis('isAuthMenuOpen', false)

    const from = new URLSearchParams(location.search).get('from')
    navigate(from || redirectTo, { replace: true })
  }

  function handleSubmit(event) {
    event.preventDefault()

    // ✅ เช็ก user + password
    if (allowedUsers.includes(username) && password === '123456') {
      authenticate({
        displayName: 'Student',
        email: username,
      })
    } else {
      alert('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
    }
  }

  return (
    <Page pageTitle={intl.formatMessage({ id: 'sign_in' })}>
      <CustomPaper elevation={6}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
          }}
        >
          <Typography component="h1" variant="h5">
            {intl.formatMessage({ id: 'sign_in' })}
          </Typography>

          <form
            style={{ marginTop: theme.spacing(1), width: '100%' }}
            onSubmit={handleSubmit}
            noValidate
          >
            <TextField
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              variant="outlined"
              margin="normal"
              required
              fullWidth
              label="Username"
              autoFocus
            />

            <TextField
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              variant="outlined"
              margin="normal"
              required
              fullWidth
              label="Password"
              type="password"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              style={{ margin: theme.spacing(3, 0, 2) }}
            >
              Login
            </Button>
          </form>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <Link to="/password_reset">Forgot password?</Link>
            <Link to="/signup">Register</Link>
          </div>
        </div>
      </CustomPaper>
    </Page>
  )
}

export default SignIn