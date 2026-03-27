import { useContext } from "react";
import LanguageContext from '../contexts/LanguageContext';

const Header = () => {
  const { language, setLanguage } = useContext(LanguageContext);
  
  return (
    <header>
      <div className='header'>
        <h2>Movie Box</h2>
        <nav className="nav">
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="English">English</option>
            <option value="Hindi">हिंदी</option>
          </select>
        </nav>
      </div>
    </header>
  );
}
export default Header;