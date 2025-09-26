import { useState } from "react";

function Votacao() {
  const [opcaoA, setOpcaoA] = useState(0);
  const [opcaoB, setOpcaoB] = useState(0);
  const [opcaoC, setOpcaoC] = useState(0);

  return (
    <>
      <p>Opção A: {opcaoA}</p>
      <p>Opção B: {opcaoB}</p>
      <p>Opção C: {opcaoC}</p>
      <button onClick={() => setOpcaoA(opcaoA + 1)}>Votar na opção A</button>
      <button onClick={() => setOpcaoB(opcaoB + 1)}>Votar na opção B</button>
      <button onClick={() => setOpcaoC(opcaoC + 1)}>Votar na opção C</button>
    </>
  );
}

export default Votacao;
