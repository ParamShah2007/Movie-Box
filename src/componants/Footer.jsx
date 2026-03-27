import { useContext } from 'react';
import LanguageContext from '../contexts/LanguageContext';

const Footer = () => {
    const { language, setLanguage } = useContext(LanguageContext);
    return (
        <>
            <footer className="footer">
                <div className="footer-content">
                    <h2>{language === 'Hindi' ? 'हमारे साथ देखें' : 'Watch With Us'}</h2>
                    <p>{language === 'Hindi' ? 'कभी भी और कहीं भी असीमित फिल्में और शो स्ट्रीम करें।' : 'Stream unlimited movies & shows anytime, anywhere.'}</p>

                    <div className="footer-links">
                        <a href="#">{language === 'Hindi' ? 'होम' : 'Home'}</a>
                        <a href="#">{language === 'Hindi' ? 'फिल्में' : 'Movies'}</a>
                        <a href="#">{language === 'Hindi' ? 'टीवी शो' : 'TV Shows'}</a>
                        <a href="#">{language === 'Hindi' ? 'संपर्क' : 'Contact'}</a>
                    </div>

                    <p className="copyright">
                        &copy; {new Date().getFullYear()} {language === 'Hindi' ? 'हमारे साथ देखें। सर्वाधिकार सुरक्षित।' : 'Watch With Us. All Rights Reserved.'}
                    </p>
                </div>
            </footer>
        </>
    )
}
export default Footer;