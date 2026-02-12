import { useState, FormEvent } from "react";
import { MIN_USERNAME_LENGTH, MAX_USERNAME_LENGTH } from "../constants";

type Props = {
  onJoin: (username: string) => void;
};

export const LoginScreen = ({ onJoin }: Props) => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const trimmed = username.trim();
  const isValid =
    trimmed.length >= MIN_USERNAME_LENGTH && trimmed.length <= MAX_USERNAME_LENGTH;

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    setError("");
    if (!isValid) {
      if (trimmed.length < MIN_USERNAME_LENGTH) {
        setError(`En az ${MIN_USERNAME_LENGTH} karakter girin.`);
      } else {
        setError(`En fazla ${MAX_USERNAME_LENGTH} karakter girebilirsiniz.`);
      }
      return;
    }
    onJoin(trimmed);
  };

  const handleChange = (value: string): void => {
    if (value.length <= MAX_USERNAME_LENGTH) setUsername(value);
    setError("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-4">
      <div className="w-full max-w-sm bg-surface-elevated rounded-xl shadow-lg border border-border p-6">
        <h1 className="text-xl font-semibold text-text-primary mb-4 text-center">
          Sohbete katıl
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <label htmlFor="login-username" className="sr-only">
            Kullanıcı adı
          </label>
          <input
            id="login-username"
            type="text"
            value={username}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Kullanıcı adı"
            maxLength={MAX_USERNAME_LENGTH}
            autoComplete="username"
            aria-invalid={!!error}
            aria-describedby={error ? "login-error" : "login-hint"}
            className="w-full px-4 py-2 rounded-lg border border-border text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
            autoFocus
          />
          {error && (
            <p id="login-error" className="text-sm text-warning" role="alert">
              {error}
            </p>
          )}
          <p id="login-hint" className="text-xs text-muted" aria-live="polite">
            {MIN_USERNAME_LENGTH}–{MAX_USERNAME_LENGTH} karakter
          </p>
          <button
            type="submit"
            disabled={!isValid}
            className="w-full py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-disabled={!isValid}
          >
            Sohbete gir
          </button>
        </form>
      </div>
    </div>
  );
};
