import { Link } from 'react-router-dom';

export default function HomePage()
{
  return (
    <section className="main">
      <p className="main-subtitle">Каталог фильмов</p>
      <Link to="/movies">
        Открыть каталог
      </Link>
    </section>
  );
}
