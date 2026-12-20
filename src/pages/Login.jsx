
import { useState } from 'react'

function Login({ onLogin, onRegister }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()

        if (email.trim() === '' || password.trim() === '') {
            alert('Please fill in all fields')
            return
        }

        if (!email.includes('@') || !email.includes('.')) {
            alert('Please enter a valid email address')
            return
        }

        if (password.length < 6) {
            alert('Password must contain at least 6 characters')
            return
        }

        onLogin(email.trim(), password)
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Habit Tracker</h1>
                <p>Welcome back! Please login to continue.</p>

                <form onSubmit={handleSubmit}>
                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <div className="password-field">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="show-password"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>

                    <button type="submit">Login</button>
                </form>

                <p className="auth-switch">
                    Don't have an account?
                    <button type="button" onClick={onRegister}>
                        Register
                    </button>
                </p>
            </div>
        </div>
    )
}

export default Login
