import { useNavigate } from 'react-router-dom';
import './Cadastro.css';
import imagemLogin from './assets/Wallpaper.png'

export default function Cadastro(){
    const navigate = useNavigate()
  return (
    <div className="usuarios-container">
        <div className="image-section">
            <img src={imagemLogin} alt="Banner de Login" />
        </div>
      <div className="usuarios-form-container">
        <form className="usuarios-form">
          <h2>Cadastre-se</h2>
          
          <input type="text" placeholder="Digite seu nome" required />
          <input type="email" placeholder="Digite seu email" required />
          <input type="password" placeholder="Digite sua senha" required />
          <input type="password" placeholder="Confirmar senha" required />
          
          <button type="submit" className="usuarios-button">Cadastrar</button>
            <span><a href="#" className="footer-links" onClick={() => navigate('/ ')}>Tem uma conta? Conecte-se</a></span>
        </form>
      </div>

    </div>
  );
};