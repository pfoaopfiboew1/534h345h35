import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useFavoritesStore } from '../store/useFavoritesStore';

function MovieCard({ movie })
{
  const favorite = useFavoritesStore((state) => state.ids.includes(movie.id));
  const toggle = useFavoritesStore((state) => state.toggle);

  return (
    <article className="card">
      <Link to={`/movies/${movie.id}`}>
        <img src={movie.poster} alt={movie.title} />
      </Link>

      <h3>
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </h3>

      <button type="button" onClick={() => toggle(movie.id)}>
        {favorite ? 'Убрать' : 'В избранное'}
      </button>
    </article>
  );
}

export default memo(MovieCard);
