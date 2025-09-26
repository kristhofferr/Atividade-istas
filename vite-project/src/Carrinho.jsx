import { useState } from "react";

function Carrinho() {
  const [quantidade, setQuantidade] = useState(1);
  const valorUnitario = 50;

  const aumentar = () => setQuantidade(quantidade + 1);
  const diminuir = () => setQuantidade(quantidade > 1 ? quantidade - 1 : 1);

  return (
    <>
      <p>Quantidade: {quantidade}</p>
      <p>Valor total: R$ {quantidade * valorUnitario},00</p>
      <button onClick={aumentar}>+</button>
      <button onClick={diminuir}>-</button>
    </>
  );
}

export default Carrinho;
