import "./CSS/LoginSignup.css"

const LoginSignup = () => {
    return (
        <div className="loginsignup">
            <div className="login-signup-container">
                <h1>Sign Up</h1>
                <div className="login-signup-input">
                    <input type="text" placeholder="Your Name" />
                    <input type="email" placeholder="Email Adress" />
                    <input type="password" placeholder="Password" />
                </div>
                <button>Continue</button>
                <div className="login-signup-login">
                    <p>Already have an account ? <span>Login here</span></p>
                </div>
                <div className="login-signup-agree">
                    <input type="checkbox" />
                    <p>By Continueing i agree to the terms, and privacy.</p>
                </div>
            </div>

        </div>
    )
}

export default LoginSignup
