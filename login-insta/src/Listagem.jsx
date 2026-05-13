import { useNavigate } from 'react-router-dom';
import "./Listagem.css";

function Listagem() {
const navigate = useNavigate()
  return (
    <main>

      <table>

        <tbody>

          <tr>
            <td>Nome</td>
            <td>Email</td>
            <td>Senha</td>
            <td>Editar</td>
            <td>Excluir</td>
          </tr>

          <tr>
            <td>Helena</td>
            <td>helena@gmail.com</td>
            <td>1234</td>
            <td>📝</td>
            <td>🗑️</td>
          </tr>

          <tr>
            <td>Maria</td>
            <td>maria@gmail.com</td>
            <td>abcd</td>
            <td>📝</td>
            <td>🗑️</td>
          </tr>

          <tr>
            <td>João</td>
            <td>joao@gmail.com</td>
            <td>5678</td>
            <td>📝</td>
            <td>🗑️</td>
          </tr>

        </tbody>

      </table>

    </main>
  );
}

export default Listagem;