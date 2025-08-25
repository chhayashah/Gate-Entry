import React from 'react';

const Login = () => {
  return (
    <div className="login-container">
      <h2>Login</h2>
      <form>
        <label>Email:</label>
        <input type="email" placeholder="Enter email" required />
        <label>Password:</label>
        <input type="password" placeholder="Enter password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
