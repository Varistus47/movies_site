import '../css/movie_card.css'

function MovieCard({ movie }) {

    function onFavouirte() {
        alert("clicked bro");
    }
    return (
        <>
            <div className="movie-card">
                <div className="movie-poster">
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                    <div className="movie-overlay">
                        <button className="favourite-btn" onClick={onFavouirte}>❤</button>
                    </div>
                </div>
                <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
            </div>

            
        </>
    )
}


export default MovieCard;