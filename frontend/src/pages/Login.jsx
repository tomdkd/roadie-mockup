import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Login.css';

export default function Login({ onLoginSuccess }) {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [shadowStyle, setShadowStyle] = useState({
    boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.1)',
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      // Distance between cursor and card center
      const deltaX = event.clientX - cardCenterX;
      const deltaY = event.clientY - cardCenterY;

      // Invert vectors to project shadow opposite to the light source (cursor)
      // Tweak divisors (30, 20) to adjust sensitivity and length
      const shadowX = -(deltaX / 25);
      const shadowY = -(deltaY / 25);

      // Calculate distance to dynamically scale blur and opacity
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const blur = Math.min(15 + distance / 15, 40); // Soften as it stretches
      const intensity = Math.max(0.1, Math.min(0.12 + distance / 2000, 0.22));

      setShadowStyle({
        boxShadow: `${shadowX}px ${shadowY}px ${blur}px rgba(0, 0, 0, ${intensity})`,
        transform: `perspective(1000px) rotateX(${-shadowY / 2}deg) rotateY(${shadowX / 2}deg)`,
        transition: 'box-shadow 0.05s ease-out, transform 0.05s ease-out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      toast.success('Successfully logged in!');
      if (onLoginSuccess) onLoginSuccess();
      navigate('/dashboard');
    } else {
      toast.error('Invalid username or password.');
    }
  };

  return (
    <div className="login-container">
      <div ref={cardRef} className="login-card" style={shadowStyle}>
        <h1 className="login-title">
          Roadie
        </h1>
        <p className="login-subtitle">
          Welcome back! Please sign in to manage your band.
        </p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Username or Email</label>
            <input 
              type="text" 
              required 
              className="form-input" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              required 
              className="form-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="remember-me-group">
            <input type="checkbox" id="remember" className="remember-checkbox" />
            <label htmlFor="remember" className="remember-label">Remember me</label>
          </div>

          <button type="submit" className="submit-button">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
