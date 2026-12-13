import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchMovies, genres } from '../api/moviesApi';
import useDebounce from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function MoviesPage()
{
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState(genres[0].value);
  const searchText = useDebounce(search, 500);

  const moviesQuery = useQuery(
    {
      queryKey: ['movies', genre, searchText],
      queryFn: () => fetchMovies(genre, searchText),
    }
  );

  return (
    <section>
      <h1>Каталог</h1>

      <div className="filters">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск"
        />

        <select value={genre} onChange={(event) => setGenre(event.target.value)}>
          {genres.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {moviesQuery.isLoading && <Loader />}

      {moviesQuery.isError && (
        <ErrorMessage onRetry={moviesQuery.refetch} />
      )}

      {moviesQuery.isSuccess && moviesQuery.data.length === 0 && (
        <p className="status">Ничего нет</p>
      )}

      {moviesQuery.isSuccess && moviesQuery.data.length > 0 && (
        <div className="list">
          {moviesQuery.data.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
