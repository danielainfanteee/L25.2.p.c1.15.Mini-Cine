export default class Cl_Cine {
    constructor() {
        this.acDineroAladino = 0.0;
        this.acDineroDracula = 0.0;
        this.acDineroThor = 0.0;
        this.cntEntradasVendidas = 0;
        this.acMontoTotalVendido = 0.0;
        this.pelicula = 0.0;
    }
    procesarCinefilo(c) {
        /* Método necesario para el cálculo del requerimiero nro 2: Se acumulan los
        momontos vendidos por película */
        if (c.tipoPeli === "Aladino") {
            this.acDineroAladino += c.montoPorGrupo();
        }
        else if (c.tipoPeli === "Dracula") {
            this.acDineroDracula += c.montoPorGrupo();
        }
        else if (c.tipoPeli === "Thor") {
            this.acDineroThor += c.montoPorGrupo();
        }
        else {
            console.log("Película no reconocida");
        }
        // Cálculo para el requerimiento 3: Contar las entradas vendidas
        this.cntEntradasVendidas += c.cantAdulto + c.cantNiño;
        // Cálculo para el requerimiento 4: Acumular el monto total vendido
        this.acMontoTotalVendido += c.montoPorGrupo();
    }
    // Requerimiento 2: ¿Cuál película vendió más $?
    // PD: Se comparan los montos vendidos por película
    peliculaMejorPagada() {
        if (this.acDineroAladino > this.acDineroDracula && this.acDineroAladino > this.acDineroThor) {
            return "Aladino";
        }
        else if (this.acDineroDracula > this.acDineroAladino && this.acDineroDracula > this.acDineroThor) {
            return "Drácula";
        }
        else {
            return "Thor";
        }
    }
    // Requerimiento 3: Total de entradas vendidas
    totalEntradasVendidas() {
        return this.cntEntradasVendidas;
    }
    // Requerimiento 4: Monto total vendido
    montoTotalCobrado() {
        return this.acMontoTotalVendido;
    }
    // Esto es para que diga el monto recaudado de la película más pagada
    montoPorPelicula(pelicula) {
        switch (pelicula) {
            case "Aladino": return this.acDineroAladino;
            case "Drácula": return this.acDineroDracula;
            case "Thor": return this.acDineroThor;
            default: return 0.0;
        }
    }
}
