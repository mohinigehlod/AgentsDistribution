import React, { useState } from 'react';
import { login, setToken } from '../api';
import { useNavigate } from 'react-router-dom';
import styles from '../CSS/PageStyles.module.css';

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [err,setErr] = useState('');
  const nav = useNavigate();

  async function submit(e){
    console.log("Login Clicked")
    e.preventDefault();
    setErr('');
    const data = await login(email,password);
    if(data.token){
      setToken(data.token);
      nav('/dashboard');
    } else {
      setErr(data.message || 'Login failed');
    }
    console.log(data + "2nd");
  }

  return (
    <div className="container">
      <h2 className={styles.pageTitle}>Login</h2>
  <form onSubmit={submit}>
    <div>
      <label>Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} />
    </div>
    <div>
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
    </div>
    <button type="submit">Login</button>
    {err && <div style={{color:'red'}}>{err}</div>}
  </form>
</div>

  );
}
