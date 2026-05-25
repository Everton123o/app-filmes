import '../styles/MovieCard.css';

const FALLBACK_IMG =
  'https://via.placeholder.com/300x440/1a1a1a/555?text=Sem+Poster';

const ratingColor = (rating) => {
  const n = parseFloat(rating);
  if (isNaN(n)) return '#888';
  if (n >= 7.5) return '#21d07a';
  if (n >= 6) return '#d2d531';
  return '#db2360';
};

export default function MovieCard({ movie, style }) {
  const {
    Title,
    Year,
    Poster,
    imdbRating,
    Plot,
    Genre,
    Runtime,
    Director,
  } = movie;

  const poster = Poster && Poster !== 'N/A' ? Poster : FALLBACK_IMG;
  const rating = imdbRating && imdbRating !== 'N/A' ? imdbRating : null;
  const plot = Plot && Plot !== 'N/A' ? Plot : null;
  const genres = Genre && Genre !== 'N/A' ? Genre.split(', ').slice(0, 3) : [];
  const runtime = Runtime && Runtime !== 'N/A' ? Runtime : null;

  return (
    <article className="movie-card" style={style}>
      <div className="movie-card__poster-wrap">
        <img
          className="movie-card__poster"
          src={poster}
          alt={`Poster de ${Title}`}
          loading="lazy"
        />
        <div className="movie-card__overlay">
          {genres.length > 0 && (
            <div className="movie-card__genres">
              {genres.map((g) => (
                <span key={g} className="movie-card__genre-tag">
                  {g}
                </span>
              ))}
            </div>
          )}
          {plot && <p className="movie-card__plot">{plot}</p>}
          {Director && Director !== 'N/A' && (
            <p className="movie-card__director">
              <span>Diretor</span> {Director}
            </p>
          )}
        </div>
        {rating && (
          <div
            className="movie-card__rating"
            style={{ '--rating-color': ratingColor(rating) }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            {rating}
          </div>
        )}
      </div>

      <div className="movie-card__info">
        <h3 className="movie-card__title" title={Title}>
          {Title}
        </h3>
        <div className="movie-card__meta">
          <span className="movie-card__year">{Year}</span>
          {runtime && <span className="movie-card__runtime">{runtime}</span>}
        </div>
      </div>
    </article>
  );
}
