function TrailerModal({
  trailer,
  movie,
  onClose
}) {

  if (!trailer) {
    return null;
  }


  const movieName =
    movie?.title ||
    movie?.name ||
    "Trailer";


  return (

    <div
      className="trailer-modal"
      onClick={onClose}
    >

      <div
        className="trailer-content"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        {/* CLOSE */}

        <button
          className="trailer-close"
          onClick={onClose}
        >
          ✕
        </button>


        {/* TITLE */}

        <h2>
          {movieName}
        </h2>


        {/* VIDEO */}

        <div className="trailer-video">

          <iframe
            src={
              `https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`
            }
            title={movieName}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />

        </div>

      </div>

    </div>

  );

}


export default TrailerModal;