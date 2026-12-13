import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

export default function LoginPage()
{
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (user)
  {
    return <Navigate to="/favorites" replace />;
  }

  function handleSubmit(event)
  {
    event.preventDefault();

    if (!name.trim())
    {
      setError('Пустое имя');
      return;
    }

    setError('');
    login(name.trim());
    navigate('/favorites', { replace: true });
  }

  return (
    <section>
      <h1>Вход</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Ваше имя
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        {error && <p className="status status-error">{error}</p>}

        <button type="submit">Войти</button>
      </form>
    </section>
  );
}
