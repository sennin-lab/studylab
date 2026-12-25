import { useState, type FormEvent } from 'react';

export function Login({ onLogin }: { onLogin: () => void }) {
  const [id, setId] = useState('2a18@studyhub.edu.jp');
  const [pw, setPw] = useState('password');
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!id.trim() || !pw) {
      setError('学籍番号・パスワードを入力してください');
      return;
    }
    onLogin();
  };

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="login-head">
          <span className="logo-mark">S</span>
          <h1>StudyHub</h1>
          <p>学習支援ポータルにログイン</p>
        </div>
        <label className="field">
          <span>学籍番号 / メールアドレス</span>
          <input value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" />
        </label>
        <label className="field">
          <span>パスワード</span>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
        </label>
        <p className="login-error">{error}</p>
        <button type="submit" className="btn btn-filled wide">ログイン</button>
        <p className="muted small center">モックアップのため、どの値でもログインできます</p>
      </form>
    </div>
  );
}
