"use client";

import { useState, type FormEvent } from "react";

type Tab = "login" | "register";

// Solo visual: el formulario no envía nada ni valida.
export default function AuthPage() {
  const [tab, setTab] = useState<Tab>("login");
  const isLogin = tab === "login";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <div className="av-auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark"></div>
          <h2 className="neon-cyan">{isLogin ? "INICIAR SESIÓN" : "NUEVA CUENTA"}</h2>
        </div>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={isLogin}
            className={isLogin ? "on" : ""}
            onClick={() => setTab("login")}
          >
            INICIAR SESIÓN
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isLogin}
            className={!isLogin ? "on" : ""}
            onClick={() => setTab("register")}
          >
            REGISTRARSE
          </button>
        </div>

        <form onSubmit={onSubmit} noValidate>
          {!isLogin && (
            <div className="field">
              <label htmlFor="auth-name">Nombre de jugador</label>
              <input id="auth-name" type="text" placeholder="PX_KAI" autoComplete="off" />
            </div>
          )}
          <div className="field">
            <label htmlFor="auth-email">Correo electrónico</label>
            <input id="auth-email" type="email" placeholder="tu@correo.com" autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="auth-pass">Contraseña</label>
            <input id="auth-pass" type="password" placeholder="••••••••" autoComplete="off" />
          </div>
          <button type="submit" className="btn lg" style={{ width: "100%", marginTop: 8 }}>
            {isLogin ? "ENTRAR" : "CREAR CUENTA"}
          </button>
        </form>

        <div className="auth-divider">O CONTINÚA CON</div>

        <div className="social">
          <button type="button" className="btn ghost">
            GOOGLE
          </button>
          <button type="button" className="btn ghost">
            GITHUB
          </button>
        </div>
      </div>
    </div>
  );
}
