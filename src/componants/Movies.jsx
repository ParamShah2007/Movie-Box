import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { options, url } from "../data";
import LanguageContext from '../contexts/LanguageContext';

const Movies = () => {
    const { movieCategory } = useParams();
    const navigate = useNavigate();

    const [movies, setMovies] = useState([]);
    const [filteredMovies, setFilteredMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [rating, setRating] = useState(0);
    const { language } = useContext(LanguageContext);

    const fetchMovies = async () => {
        try {
            setLoading(true);
            setError('');

            const res = await fetch(`${url}${movieCategory}`, options);
            const data = await res.json();
            setMovies(data.results);
            setFilteredMovies(data.results);
        } catch (err) {
            setError("⚠️ Oops! We couldn't load the movies.");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (movieCategory) {
            fetchMovies();
        }
    }, [movieCategory]);

    const handleFilter = (value) => {
        setRating(value);

        if (value === 0) {
            setFilteredMovies(movies);
        } else {
            const updated = movies.filter((movie) => movie.vote_average >= value);
            setFilteredMovies(updated);
        }
    };

    const searchMovie = (event) => {
        const value = event.target.value;
        const result = movies.filter(movie => {
            return movie.title?.toLowerCase().includes(value.toLowerCase());
        })
        setFilteredMovies(result);
    };
    return (
        <div>
            <div className="top-bar">
                <h2 className="logo" onClick={() => navigate('/')}>Movie Box</h2>
                <input type="text" placeholder={language === 'Hindi' ? 'खोज' : 'Search'} onChange={searchMovie} className="search-input" />
                <div className="filter-container">
                    <select value={rating} onChange={(e) => handleFilter(Number(e.target.value))}>
                        <option value="0">{language === 'Hindi' ? 'सभी रेटिंग' : 'All Ratings'}</option>
                        <option value="5">5+</option>
                        <option value="6">6+</option>
                        <option value="7">7+</option>
                        <option value="8">8+</option>
                    </select>
                </div>
                <button className="back-btn" onClick={() => navigate('/')}>{language === 'Hindi' ? '← होम पर वापस जाएं' : '← Back To Home'}</button>
            </div>

            <div className="movies-page">
                {loading && (
                    <div className="movies-container">
                        <div className="loader"></div>
                    </div>
                )}

                {error && <p className="error-text">{error}</p>}
                <h2 className="left-side-panel">
                    {language === "Hindi"
                        ? movieCategory === "popular"
                            ? "लोकप्रिय फिल्में"
                            : movieCategory === "top_rated"
                                ? "टॉप रेटेड फिल्में"
                                : movieCategory === "upcoming"
                                    ? "आने वाली फिल्में"
                                    : movieCategory === "now_playing"
                                        ? "अभी चल रही फिल्में"
                                        : movieCategory
                        : movieCategory.replace("_", " ").toUpperCase()}
                </h2>
                {!loading && filteredMovies?.length > 0 && (
                    <div className="movies-container">
                        {filteredMovies?.map((movie) => (
                            <div key={movie?.id} className="movie-card">
                                <Link to={`/movie/${movie.id}`}>
                                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="{movie.title}" />
                                </Link>
                            </div>
                        ))}
                    </div>
                )}

                {/* No Result Found */}
                {!loading && !error && filteredMovies?.length === 0 && (<p className="no-results">No Results found</p>)}
            </div>
        </div>
    );
};
export default Movies;

