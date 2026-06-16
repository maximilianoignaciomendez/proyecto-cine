function TarjetaPelicula( {numero} ) {
  const total = 4500 * numero;

  return (
    <div className="tarjeta">
      <h2>Toy Story</h2>

      <img
        src="toy.jpg"
        alt="Toy Story"
        width="200"
      />

      <p>Precio por entrada: $4.500</p>
      <p>Cantidad de entradas: {numero}</p>
      <p>
        <strong>Total a pagar: ${total}</strong>
      </p>
    </div>
  );
}

export default TarjetaPelicula;