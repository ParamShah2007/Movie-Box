import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Movies from './componants/Movies';
import Error from './componants/Error';
import AllMovies from './componants/AllMovies';
import MovieDisplay from './componants/MoviesDisplay';
import LanguageContext from './contexts/LanguageContext.jsx';
import { LanguageContextProvider } from './contexts/LanguageContext';

const appRouter = createBrowserRouter([
  {
    path:"/",
    element: <App/>,
    errorElement: <Error/>
  },
  {
    path:"/movies/:movieCategory",
    element: <Movies/>,
  },
  {
    path:"/movies",
    element: <AllMovies/>,
  },
  {
    path:"/movie/:movieId",
    element: <MovieDisplay />,
  }
])

const Root = () => {
  const [language, setLanguage] = useState('English');
  
  return (
    <LanguageContextProvider>
      <RouterProvider router={appRouter} />
    </LanguageContextProvider>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root/>
  </StrictMode>,
)