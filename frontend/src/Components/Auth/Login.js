// frontend/src/Components/Auth/Login.js
import React, { useState } from 'react';
import styled from 'styled-components';

function Login() {
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    // 🔥 Redirect to backend App ID login
    window.location.href = 'http://localhost:5000/appid/login';
  };

  return (
    <LoginFormStyled onSubmit={handleLogin}>
      <h1>Login</h1>
      {error && <p className="error">{error}</p>}

      <div className="submit-btn">
        <button type="submit">Login with IBM App ID</button>
      </div>

      <p>
        Don&apos;t have an account? Use the &quot;Sign up&quot; option in the IBM App ID login screen.
      </p>
    </LoginFormStyled>
  );
}

const LoginFormStyled = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  justify-content: center;
  height: 75vh;
  padding: 2rem;
  background: rgba(252, 246, 249, 0.78);
  border: 3px solid #fff;
  backdrop-filter: blur(4.5px);
  border-radius: 32px;
  box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
  margin: 0 auto;
  max-width: 500px;

  h1 {
    font-size: 3rem;
    color: rgba(34, 34, 96, 1);
    margin-bottom: 1rem;
  }

  .submit-btn button {
    padding: 0.8rem 1.6rem;
    font-size: 1.2rem;
    border-radius: 30px;
    border: none;
    background: var(--color-accent);
    color: #fff;
    cursor: pointer;
    transition: background 0.4s ease-in-out;
  }

  .error {
    color: red;
    font-size: 0.8rem;
  }

  p {
    margin-top: 1rem;
    a {
      color: var(--color-accent);
      text-decoration: none;
    }
  }
`;

export default Login;
