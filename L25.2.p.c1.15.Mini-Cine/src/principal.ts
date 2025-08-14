/* Se tienen 3 salas de proyección con una capacidad de 1:30, 2:20 y 3:10 personas,
y se registra el nombre de cada película. las entradas cuestan $2 adultos y $1 niños.
A la taquilla se acercan los cinéfilos y solicitan sala, indican cantidad adultos y
cantidad niños. Se desea conocer:

  POR CADA CINÉFILO:
a) El monto a pagar.

  POR EL CINE: 
a) Cuál película vendió más $.
b) Cantidad de entradas vendidas.
c) Monto total cobrado.

  EJEMPLO: 
El administrador de la sala señala que el domingo se exhibían: Drácula, Thor y Aladino,
en salas 1, 2 y 3 respectivamente.

  CINÉFILOS:
a) Félix con 2 adultos y 1 niño para Aladino.
b) José sólo con su novia para Thor.
c) Carmen con 3 niños para Aladino.
d) Rafael con 3 compañeros de trabajo para Drácula.*/

import Cl_Cinefilo from "./Cl_Cinefilo.js";
import Cl_Cine from "./Cl_Cine.js";

let cinefilo1: Cl_Cinefilo = new Cl_Cinefilo("Felix", 3, 1, "Aladino");
let cinefilo2: Cl_Cinefilo = new Cl_Cinefilo("José", 2, 0, "Thor");
let cinefilo3: Cl_Cinefilo = new Cl_Cinefilo("Carmen", 1, 3, "Aladino");
let cinefilo4: Cl_Cinefilo = new Cl_Cinefilo("Rafael", 4, 0, "Drácula");

let cine = new Cl_Cine();
cine.procesarCinefilo(cinefilo1);
cine.procesarCinefilo(cinefilo2);
cine.procesarCinefilo(cinefilo3);
cine.procesarCinefilo(cinefilo4);

let salida: HTMLElement | null = document.getElementById("salida");
if (salida) {
  salida.innerHTML += `<h1> CINÉFILOS </h1>`;
  salida.innerHTML += `<p> Félix debe pagar: $${cinefilo1.montoPorGrupo().toFixed(2)} </p>`;
  salida.innerHTML += `<p> José debe pagar: $${cinefilo2.montoPorGrupo().toFixed(2)} </p>`;
  salida.innerHTML += `<p> Carmen debe pagar: $${cinefilo3.montoPorGrupo().toFixed(2)} </p>`;
  salida.innerHTML += `<p> Rafael debe pagar: $${cinefilo4.montoPorGrupo().toFixed(2)} </p>`;
  salida.innerHTML += `<h1> CINE </h1>`;
  salida.innerHTML += `<p> La película que más vendió $ fue ${cine.peliculaMejorPagada()}, con $${cine.montoPorPelicula(cine.peliculaMejorPagada()).toFixed(2)} </p>`;
  salida.innerHTML += `<p> Se vendieron ${cine.totalEntradasVendidas()} entradas </p>`;
  salida.innerHTML += `<p> Se cobró un total de $${cine.montoTotalCobrado().toFixed(2)} </p>`;
}
else {
  console.log("Elemento no encontrado");
}