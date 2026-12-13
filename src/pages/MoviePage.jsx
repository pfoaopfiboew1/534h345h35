import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchMovieById, genres } from '../api/moviesApi';
import { useFavoritesStore } from '../store/useFavoritesStore';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function MoviePage()
{
  const { id } = useParams();
  const favorite = useFavoritesStore((state) => state.ids.includes(id));
  const toggle = useFavoritesStore((state) => state.toggle);

  const movieQuery = useQuery(
    {
      queryKey: ['movie', id],
      queryFn: () => fetchMovieById(id),
      retry: false,
    }
  );

  if (movieQuery.isLoading)
  {
    return <Loader />;
  }

  if (movieQuery.isError)
  {
    return (
      <section>
        <ErrorMessage />
        <Link to="/movies">В каталог</Link>
      </section>
    );
  }

  const movie = movieQuery.data;
  const genre = genres.find((item) => item.value === movie.genre);

  return (
    <section className="details">
      <Link to="/movies">В каталог</Link>

      <h1>{movie.title}</h1>
      <img src={movie.poster} alt={movie.title} />

      <p>{genre ? genre.label : ''}</p>

      <button type="button" onClick={() => toggle(movie.id)}>
        {favorite ? 'Убрать' : 'В избранное'}
      </button>
    </section>
  );
}
