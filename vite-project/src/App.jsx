import Likes from "./Likes.jsx";
import ControleNota from "./ControleNota.jsx";
import Votacao from "./Votacao.jsx";
import Carrinho from "./Carrinho.jsx";
import ConversorTemperatura from "./ConversorTemperatura.jsx";
import Progresso from "./Progresso.jsx";

export default function App() {
  return (
    <>
      <h1>Atividades React - useState</h1>
      
      <h2>Atividade 1 - Like/Deslike</h2>
      <Likes />

      <h2>Atividade 2 - Controle de Nota</h2>
      <ControleNota />

      <h2>Atividade 3 - Votação</h2>
      <Votacao />

      <h2>Atividade 4 - Carrinho</h2>
      <Carrinho />

      <h2>Atividade 5 - Conversor de Temperatura</h2>
      <ConversorTemperatura />

      <h2>Atividade 6 - Barra de Progresso</h2>
      <Progresso />
    </>
  );
}
