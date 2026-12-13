const BASE = 'https://api.sampleapis.com/movies';

export const genres = 
[
  { value: 'action-adventure', label: 'Приключения' },
  { value: 'animation', label: 'Анимация' },
  { value: 'classic', label: 'Классика' },
  { value: 'comedy', label: 'Комедия' },
  { value: 'drama', label: 'Драма' },
  { value: 'family', label: 'Семейное' },
  { value: 'horror', label: 'Ужасы' },
  { value: 'mystery', label: 'Детектив' },
  { value: 'western', label: 'Вестерн' },
];

export async function fetchMovies(genre, search)
{
  const resp = await fetch(`${BASE}/${genre}`);

  if (!resp.ok)
  {
    throw new Error('API response fault');
  }

  const data = await resp.json();

  const list = data.map((item) => (
    {
      id: `${genre}.${item.id}`,
      genre,
      title: item.title,
      poster: item.posterURL,
    }
  ));

  const query = search.trim().toLowerCase();

  if (!query)
  {
    return list;
  }

  return list.filter((item) => item.title.toLowerCase().includes(query));
}

export async function fetchMovieById(id)
{
  const genre = id.split('.')[0];
  const list = await fetchMovies(genre, '');
  const movie = list.find((item) => item.id === id);

  if (!movie)
  {
    throw new Error('Not found');
  }

  return movie;
}
