function Genres({ onGenreClick }) {
  const genres = [
    {
      id: 28,
      name: "Action",
    },
    {
      id: 35,
      name: "Comedy",
    },
    {
      id: 27,
      name: "Horror",
    },
    {
      id: 18,
      name: "Drama",
    },
    {
      id: 16,
      name: "Animation",
    },
    {
      id: 878,
      name: "Science Fiction",
    },
    {
      id: 10749,
      name: "Romance",
    },
    {
      id: 53,
      name: "Thriller",
    },
  ];

  return (
    <section className="genres-section">

      <h2>Genres</h2>

      <div className="genres-list">

        {genres.map((genre) => (

          <button
            key={genre.id}
            className="genre-button"
            onClick={() => onGenreClick(genre)}
          >
            {genre.name}
          </button>

        ))}

      </div>

    </section>
  );
}

export default Genres;