import { useState } from "react";

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState(0);
  const fahrenheit = (celsius * 9) / 5 + 32;

  return (
    <>
      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(Number(e.target.value))}
        placeholder="Digite a temperatura em Celsius"
      />
      <p>Temperatura em Fahrenheit: {fahrenheit}</p>
    </>
  );
}

export default ConversorTemperatura;
