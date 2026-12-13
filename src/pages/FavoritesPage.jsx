import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchMovies } from '../api/moviesApi';
import { useFavoritesStore } from '../store/useFavoritesStore';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function FavoritesPage()
{
  const ids = useFavoritesStore((state) => state.ids);
  const remove = useFavoritesStore((state) => state.remove);
  const clear = useFavoritesStore((state) => state.clear);

  const list = useMemo(
    () => [...new Set(ids.map((id) => id.split('.')[0]))],
    [ids]
  );

  const favoritesQuery = useQuery(
    {
      queryKey: ['favorites', ids],
      queryFn: async () =>
      {
        const parts = await Promise.all(list.map((genre) => fetchMovies(genre, '')));
        return parts.flat().filter((movie) => ids.includes(movie.id));
      },
      enabled: ids.length > 0,
    }
  );

  if (ids.length === 0)
  {
    return (
      <section>
        <h1>Избранное</h1>
        <p className="status">Пусто</p>
        <Link to="/movies">В каталог</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Избранное</h1>

      <button type="button" onClick={clear}>
        Очистить
      </button>

      {favoritesQuery.isLoading && <Loader />}

      {favoritesQuery.isError && (
        <ErrorMessage onRetry={favoritesQuery.refetch} />
      )}

      {favoritesQuery.isSuccess && (
        <ul className="list-favorites">
          {favoritesQuery.data.map((movie) => (
            <li key={movie.id}>
              <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
              <button type="button" onClick={() => remove(movie.id)}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
