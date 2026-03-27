import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { options, url } from "../data";
import '../MovieDisplay.css';
import useOnlineStatus from '../hooks/useOnlineStatus';
import LanguageContext from "../contexts/LanguageContext";

const MovieDisplay = () => {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const onlineStatus = useOnlineStatus();

    const [movie, setMovie] = useState(null);
    const [trailerKey, setTrailerKey] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [play, setPlay] = useState(false);
    const { language } = useContext(LanguageContext);

    const fetchMovieDitail = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${url}/${movieId}`, options);
            const data = await res.json();
            setMovie(data);
        } catch {
            setError('Failed to load movie');
        } finally {
            setLoading(false);
        }
    };

    const fetchTrailer = async () => {
        try {
            const res = await fetch(`${url}/${movieId}/videos`, options);
            const data = await res.json();
            console.log(data);
            const trailer = data.results?.find((vid) => vid.type === 'Trailer' && vid.site === 'YouTube');
            if (trailer) setTrailerKey(trailer.key);
        } catch {
            console.log("Trailer not Found.");
        }
    }

    useEffect(() => {
        fetchMovieDitail();
        fetchTrailer();
    }, [movieId]);

    if (loading) {
        return (
            <div className="loader"></div>
        );
    }
    if (error) return <p className="md-error">{error}</p>
    if (onlineStatus === false) return <h1>Uhh! You are offline</h1>;
    
    return (
        <>
            <div className="md-page">
                <div className="md-head">
                    <button className="md-back-btn" onClick={() => navigate(-1)}>{language === 'Hindi' ? '← वापस जाएं' : '← Back'}</button>
                </div>

                <div
                    className="md-hero"
                    style={{
                        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie?.backdrop_path})`,
                    }}
                >
                    <div className="md-hero-content">
                        <h1 className="md-title">{movie?.title}</h1>
                        <p className="md-overview">{movie?.overview}</p>

                        {trailerKey && (
                            <button className="md-play-btn" onClick={() => setPlay(true)}>
                                ▶ {language === 'Hindi' ? 'चलाएँ"' : 'Play'}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* ✅ Trailer Overlay */}
            {play && (
                <div
                    className="md-trailer-overlay"
                    onClick={() => setPlay(false)}
                >
                    <iframe
                        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                        allow="autoplay; fullscreen"
                        title="Trailer"
                    />
                </div>
            )}
        </>
    );
};
export default MovieDisplay;