import './FilmCard.css';

function FilmCard({ film }) {
  return (
    <article className="film-card">
      <img
        src={film.image}
        alt={`Pôster do filme ${film.title}`}
        className="film-card-poster"
      />

      <div className="film-card-content">
        <h2 className="film-card-title">{film.title}</h2>
        <p className="film-card-info">
          <strong>Diretor:</strong> {film.director}
        </p>
        <p className="film-card-info">
          <strong>Ano:</strong> {film.release_date}
        </p>
      </div>
    </article>
  );
}

export default FilmCard;
