import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const goToLogin = (e) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <RegisterFormStyled onSubmit={goToLogin}>
      <h1>Welcome to Expense Tracker</h1>
      <h2>Register</h2>
      <p style={{ textAlign: 'center' }}>
        Registration is now handled by IBM Cloud App ID.
        <br />
        Click the button below and use the &quot;Sign up&quot; option in the login
        screen.
      </p>
      <div className="submit-btn">
        <button type="submit">
          Go to Login
        </button>
      </div>
      <p>Already a user? <a href="/login">Click here to login</a></p>
    </RegisterFormStyled>
  );
}

const RegisterFormStyled = styled.form`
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

.input-control {
  width: 100%;
  input {
    width: 100%;
    padding: 1rem;
    font-size: 1.2rem;
    border-radius: 5px;
    border: 2px solid #fff;
    background: transparent;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    color: rgba(34, 34, 96, 0.9);
    &::placeholder {
      color: rgba(34, 34, 96, 0.4);
    }
  }
}

.submit-btn {
  button {
    padding: 0.8rem 1.6rem;
    font-size: 1.2rem;
    border-radius: 30px;
    border: none;
    background: var(--color-accent);
    color: #fff;
    cursor: pointer;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    transition: background 0.4s ease-in-out;
    &:hover {
      background: var(--color-green);
    }
  }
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
    &:hover {
      text-decoration: underline;
    }
  }
}
`;

export default Register;
