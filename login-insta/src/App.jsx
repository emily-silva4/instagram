import { useNavigate } from 'react-router-dom';
import './App.css';
import imagemLogin from './assets/wallpaper.png';

export default function App(){
  const navigate = useNavigate()
  return (
    <div className="login-container">
      <div className="image-section">
        <img src={imagemLogin} alt="Banner de Login" />
      </div>

      <div className="login-form-container">
        <form className="login-form">
          <h2>Entrar no Instagram</h2>
          
          <input type="text" placeholder="Digite seu nome ou email" required />
          <input type="password" placeholder="Digite sua senha" required />
          
          <button className="login-button" onClick={() => navigate('/Listagem')}>Entrar</button>
            <a href="#" className="footer-links" onClick={() => navigate('/Cadastro')}>Não tem uma conta? Cadastre-se</a>
        </form>
      </div>

    </div>
  );
};