import { useContext, useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router";
import { options, url } from "../data";
import LanguageContext from "../contexts/LanguageContext";

const AllMovies = () => {
    const navigate = useNavigate();
    const { language } = useContext(LanguageContext);

    const [nowPlaying, setNowPlaying] = useState([]);
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [upcoming, setUpcoming] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const scrollRef = useRef(null);
    const nowRef = useRef(null);
    const popularRef = useRef(null);
    const topRef = useRef(null);
    const upcomingRef = useRef(null);
    const scrollLeft = (ref) => {
        ref.current.scrollBy({ left: -400, behavior: "smooth" });
    };

    const scrollRight = (ref) => {
        ref.current.scrollBy({ left: 400, behavior: "smooth" });
    };

    const fetchAllMovies = async () => {
        try {
            setLoading(true);
            setError('');
            const [nowPlayingRes, popularRes, topRatedRes, upcomingRes] =
                await Promise.all([
                    fetch(`${url}/now_playing`, options),
                    fetch(`${url}/popular`, options),
                    fetch(`${url}/top_rated`, options),
                    fetch(`${url}/upcoming`, options),
                ]);

            const nowPlayingData = await nowPlayingRes.json();
            const popularData = await popularRes.json();
            const topRatedData = await topRatedRes.json();
            const upcomingData = await upcomingRes.json();

            setNowPlaying(nowPlayingData.results);
            setPopular(popularData.results);
            setTopRated(topRatedData.results);
            setUpcoming(upcomingData.results);
        } catch (err) {
            setError('⚠️ Failed to load movies');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllMovies();
    }, []);

    const renderMovies = (movies) => {
        return movies?.map((movie) => (
            <div key={movie.id} className="row-card">
                <Link to={`/movie/${movie.id}`}>
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                    />
                </Link>
            </div>
        ));
    };

    return (
        <div className="all-movies-apge">

            {/* Top Bar */}
            <div className="top-bar">
                <h2 className="logo" onClick={() => navigate('/')}>Movie Box</h2>
                <button className="back-btn" onClick={() => navigate('/')}>
                    {language === 'Hindi' ? '← होम पर वापस जाएं' : '← Back To Home'}
                </button>
            </div>

            {/* Loading */}
            {loading && <p className="loader"></p>}
            {error && <p className="error-text">{error}</p>}

            {!loading && !error && (
                <>
                    <section>
                        <h2 className="section-title">
                            {language === 'Hindi' ? 'अब चल रही फिल्में' : 'Now Playing'}
                        </h2>

                        <div className="row-wrapper">
                            <button className="row-arrow left" onClick={() => scrollLeft(nowRef)}>❮</button>
                            <div className="row-container" ref={nowRef}>
                                {renderMovies(nowPlaying)}
                            </div>
                            <button className="row-arrow right" onClick={() => scrollRight(nowRef)}>❯</button>
                        </div>
                    </section>

                    <section>
                        <h2 className="section-title">
                            {language === 'Hindi' ? 'लोकप्रिय फिल्में' : 'Popular'}
                        </h2>
                        <div className="row-wrapper">
                            <button className="row-arrow left" onClick={() => scrollLeft(popularRef)}>❮</button>
                            <div className="row-container" ref={popularRef}>
                                {renderMovies(popular)}
                            </div>
                            <button className="row-arrow right" onClick={() => scrollRight(popularRef)}>❯</button>
                        </div>
                    </section>

                    <section>
                        <h2 className="section-title">
                            {language === 'Hindi' ? 'टॉप रेटेड' : 'Top Rated'}
                        </h2>
                        <div className="row-wrapper">
                            <button className="row-arrow left" onClick={() => scrollLeft(topRef)}>❮</button>
                            <div className="row-container" ref={topRef}>
                                {renderMovies(topRated)}
                            </div>
                            <button className="row-arrow right" onClick={() => scrollRight(topRef)}>❯</button>
                        </div>
                    </section>

                    <section>
                        <h2 className="section-title">
                            {language === 'Hindi' ? 'आने वाली फिल्में' : 'Upcoming'}
                        </h2>
                        <div className="row-wrapper">
                            <button className="row-arrow left" onClick={() => scrollLeft(upcomingRef)}>❮</button>
                            <div className="row-container" ref={upcomingRef}>
                                {renderMovies(upcoming)}
                            </div>
                            <button className="row-arrow right" onClick={() => scrollRight(upcomingRef)}>❯</button>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default AllMovies;