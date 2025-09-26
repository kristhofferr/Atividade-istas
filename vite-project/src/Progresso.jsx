import { useState } from "react";

function Progresso() {
  const [progresso, setProgresso] = useState(0);

  const aumentar = () => setProgresso(progresso + 10 > 100 ? 100 : progresso + 10);
  const diminuir = () => setProgresso(progresso - 10 < 0 ? 0 : progresso - 10);

  return (
    <>
      <div style={{
        width: "100%",
        height: "30px",
        border: "1px solid black",
        marginBottom: "10px"
      }}>
        <div style={{
          height: "100%",
          width: `${progresso}%`,
          backgroundColor: "green",
          transition: "width 0.3s"
        }}></div>
      </div>
      <p>Progresso: {progresso}%</p>
      <button onClick={aumentar}>+10%</button>
      <button onClick={diminuir}>-10%</button>
    </>
  );
}

export default Progresso;
