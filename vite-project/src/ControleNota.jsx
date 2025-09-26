import { useState } from "react";

function ControleNota() {
  const [nome, setNome] = useState("");
  const [nota, setNota] = useState("");

  const mensagem = () => {
    const n = Number(nota);
    if (n > 10 || n < 0) return "Nota inválida!";
    return n >= 7 ? "Aprovado" : "Reprovado";
  };

  return (
    <>
      <h2>Digite seu nome</h2>
      <input
        type="text"
        placeholder="Digite seu nome!"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <h2>Digite sua nota</h2>
      <input
        type="number"
        placeholder="Digite sua nota!"
        value={nota}
        onChange={(e) => setNota(e.target.value)}
      />
      {nome && nota && <p>{nome} está {mensagem()}</p>}
    </>
  );
}

export default ControleNota;
