import { useNavigate} from "react-router-dom";
import "./login.css"
import { Icon } from '@iconify/react'
import { useState } from 'react';
export default function Login() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false)
    return (
            <div className="login">
                <div className="logo">
                    <Icon icon="logos:pinterest" />
                </div>
                <h1>Welcome to Pinterest</h1>
                <label>Email</label>
                <input type="text" placeholder="Email" />
                <label>Password</label>
                <div className="password-box">
                    <input type={showPassword ? 'text' : 'password'} placeholder="Password" />
                    <Icon icon={showPassword ? "mdi:eye" : "mdi:eye-off"}
                    className="password-icon"
                    onClick={() => setShowPassword(!showPassword)}
                    />
                </div>
                <a href="#" className="forgot-link">Forgot your password?</a>
                <button type="button" className="login-button" onClick={()=>navigate('/home')}>Login</button>
                <p className="or-text">OR</p>
                <button className="social-btn google-btn">
                    <div className="social-left">
                        <Icon icon="logos:google-icon" className="google-icon"/>
                        <span className="google-text">Continue with Google</span>
                    </div>
                </button>
                <br></br>
                <button className="social-btn qr-btn">
                    <div className="social-left">
                        <Icon icon="mdi:qrcode" className="qr-icon"/>
                        <span className="qr-text">Use QR code</span>
                    </div>
                </button>
                <p className="facebook-text">Facebook is no longer available</p>
                <p className="link-line"><a href="#">Update login method </a></p>
                <p className="signup-line">Not on Pinterest yet? <a href="#">Sign up</a></p>
                <p className="business-link">Are you a business? <a href="#">Get started here!</a></p>
                <p className="term-text">
                    By continuing, you agree to Pinterest&apos;s{' '}
                    <a href="#">Terms of Service</a> and acknowledge you&apos;ve{' '}read out{' '}
                    <a href="#">Privacy Policy</a>.{' '}
                    <a href="#">Notice at collection</a>.
                </p>

            </div>
    );

}