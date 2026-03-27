import { useState, useContext } from 'react';
import Header from './componants/Header';
import Footer from './componants/Footer';
import MovieCard from './componants/MoviesCard';
import LanguageContext from './contexts/LanguageContext';
import './App.css';
import { Link } from 'react-router-dom';
import { movies } from './data.js';

function App() {
  const { language } = useContext(LanguageContext);
  
  return (
    <>
      <div className='page'>
        <Header />
        <div className="hero-content">
          <h1>
            {language === 'Hindi'
              ? 'अनलिमिटेड फिल्में और शो'
              : 'Unlimited Movies, TV Shows & More'}
          </h1>
          <p>
            {language === 'Hindi'
              ? 'कहीं भी देखें। कभी भी रद्द करें।'
              : 'Watch anywhere. Cancel anytime.'}
          </p>
          <Link to={`/movies`} className="primary-btn">
            {language === 'Hindi' ? 'अभी देखें' : 'Explore Now'}
          </Link>
        </div>
      </div>
      <div className='movie-section'>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            image={movie.image}
            title={movie.title[language]}
            category={movie.category}
          />
        ))}
      </div>
      <Footer />
    </>
  )
}

export default App;