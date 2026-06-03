let data = Storage.get("ganado") || [];

function calcular() {
  const tipo = document.getElementById("tipoProducto").value;
  const animal = document.getElementById("animal").value.trim();
  const cantidad = +document.getElementById("cantidad").value;
  const precioUnitario = +document.getElementById("precioUnitario").value;

  // ✅ MEJORA 1: Validación avanzada
  if (!animal || cantidad <= 0 || precioUnitario <= 0) {
    alert("Error: La cantidad y el precio unitario deben ser mayores que cero.");
    return;
  }

  const ingreso = (cantidad * precioUnitario).toFixed(2);
  const ganancia = ingreso;

  data.push({
    id: Date.now(),
    numero: data.length + 1,
    animal,
    tipo,
    cantidad,
    precioUnitario: precioUnitario.toFixed(2),
    ingreso,
    ganancia
  });

  Storage.save("ganado", data);

  // ✅ MEJORA 2: Contador automático
  const totalCalculos = data.length;

  // ✅ MEJORA 3: Promedio automático del precio unitario
  const sumaPrecios = data.reduce((acc, item) => acc + parseFloat(item.precioUnitario), 0);
  const precioPromedio = (sumaPrecios / totalCalculos).toFixed(2);

  // ✅ MEJORA 4: Generación automática de reporte en archivo de texto
  const reporte = `
  === REPORTE CALCULADORA GANADERA ===
  Animal: ${animal}
  Producto: ${tipo}
  Cantidad: ${cantidad}
  Precio unitario: $${precioUnitario.toFixed(2)}
  Ingreso: $${ingreso}
  Ganancia: $${ganancia}
  ------------------------------
  Total de cálculos realizados: ${totalCalculos}
  Precio unitario promedio: $${precioPromedio}
  ==============================
  `;
  Storage.save("reporteGanadero", reporte);

  resultadoBox.innerHTML = `
    <h3>Resultado</h3>
    <p><b>Animal:</b> ${animal}</p>
    <p><b>Producto:</b> ${tipo}</p>
    <p><b>Cantidad:</b> ${cantidad}</p>
    <p><b>Precio unitario:</b> $${precioUnitario.toFixed(2)}</p>
    <p><b>Ingreso:</b> $${ingreso}</p>
    <p><b>Ganancia:</b> $${ganancia}</p>
    <hr>
    <p><b>Total de cálculos realizados:</b> ${totalCalculos}</p>
    <p><b>Precio unitario promedio:</b> $${precioPromedio}</p>
  `;

  UI.render(data);
}

function eliminar(id) {
  data = data.filter(i => i.id !== id);
  data.forEach((i, index) => i.numero = index + 1);
  Storage.save("ganado", data);
  UI.render(data);
}

function limpiar() {
  if (!confirm("¿Eliminar todo el historial?")) return;

  data = [];
  Storage.save("ganado", data);
  UI.render(data);
  resultadoBox.innerHTML = "";
}

UI.render(data);
