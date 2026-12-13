import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useFavoritesStore } from '../store/useFavoritesStore';

export default function Header()
{
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const count = useFavoritesStore((state) => state.ids.length);
  const navigate = useNavigate();

  function handleLogout()
  {
    logout();
    navigate('/movies');
  }

  return (
    <header className="header">
      <nav className="nav">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/movies">Каталог</NavLink>
        <NavLink to="/favorites">Избранное ({count})</NavLink>
      </nav>

      <div className="auth">
        {user ? (
          <>
            <span>{user.name}</span>
            <button type="button" onClick={handleLogout}>
              Выйти
            </button>
          </>
        ) : (
          <Link to="/login">Войти</Link>
        )}
      </div>
    </header>
  );
}
