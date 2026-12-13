import { Link } from 'react-router-dom';

export default function NotFoundPage()
{
  return (
    <section className="main">
      <h1>404</h1>
      <Link to="/movies">
        В каталог
      </Link>
    </section>
  );
}
