import React, { useState } from "react";
import api, { setAuthToken } from "../api";
import { useNavigate } from "react-router-dom";

/*
  Комментарии на русском: логин — первый экран.
  Use: Initial / 231125
*/
export default function Login() {
  const [username, setUsername] = useState("Initial");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/login", { username, password });
      const token = res.data.token;
      localStorage.setItem("jwt", token);
      setAuthToken(token);
      nav("/home");
    } catch (e) {
      setErr(e?.response?.data?.message || "Ошибка входа");
    }
  };

  return (
    <div style={{ padding:20, maxWidth:420, margin:"0 auto" }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div><label>Username</label><br/>
          <input value={username} onChange={e=>setUsername(e.target.value)} /></div>
        <div><label>Password</label><br/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button type="submit">Login</button>
      </form>
      {err && <p style={{color:"red"}}>{err}</p>}
      <p>Use <b>Initial</b> / <b>231125</b></p>
    </div>
  );
}
