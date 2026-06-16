
import { useState } from "react";
import Encabezado from "./components/Encabezado";
import TarjetaPelicula from "./components/TarjetaPelicula";

function App() {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <Encabezado />

      <label htmlFor="numero">Ingresa numero de entradas:</label>
      <input
        type="number"
        id="numero"
        onChange={(e) => setNumero(Number(e.target.value))}
      />

      <TarjetaPelicula numero={numero} />
    </div>
  );
}

export default App;