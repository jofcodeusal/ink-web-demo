import './LandingPage.css'
import { useAuth } from '../auth/AuthContext'

export function LandingPage() {
  const { signInWithGoogle } = useAuth()

  const handleSignIn = () => {
    void signInWithGoogle()
  }

  return (
    <div className="landing-root">
      <header className="landing-header">
        <div className="landing-header-capsule">
          <button className="landing-login-button" onClick={handleSignIn}>
            Sign in with Google
          </button>
        </div>
      </header>
      <main className="landing-main" />
    </div>
  )
}


