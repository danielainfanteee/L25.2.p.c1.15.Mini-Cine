import Cl_Cinefilo from "./Cl_Cinefilo.js";

export default class Cl_Cine {
    private acDineroAladino: number;
    private acDineroDracula: number;
    private acDineroThor: number;
    private cntEntradasVendidas: number;
    private acMontoTotalVendido: number;
    private pelicula: number;

    constructor(){
        this.acDineroAladino = 0.0;
        this.acDineroDracula = 0.0;
        this.acDineroThor = 0.0;
        this.cntEntradasVendidas = 0;
        this.acMontoTotalVendido = 0.0;
        this.pelicula = 0.0;
    }

    procesarCinefilo(c: Cl_Cinefilo): void {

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
            console.log ("Película no reconocida");
        }

    // Cálculo para el requerimiento 3: Contar las entradas vendidas

        this.cntEntradasVendidas += c.cantAdulto + c.cantNiño;

    // Cálculo para el requerimiento 4: Acumular el monto total vendido
    
        this.acMontoTotalVendido += c.montoPorGrupo();
    }
    
    // Requerimiento 2: ¿Cuál película vendió más $?
    // PD: Se comparan los montos vendidos por película
    peliculaMejorPagada(): string {
         if (this.acDineroAladino > this.acDineroDracula && this.acDineroAladino > this.acDineroThor){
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
    totalEntradasVendidas(): number {
        return this.cntEntradasVendidas;
    }

    // Requerimiento 4: Monto total vendido
    montoTotalCobrado(): number {
        return this.acMontoTotalVendido;
    }

    // Esto es para que diga el monto recaudado de la película más pagada
    montoPorPelicula(pelicula: string): number {
        switch (pelicula) {
            case "Aladino": return this.acDineroAladino;
            case "Drácula": return this.acDineroDracula;
            case "Thor": return this.acDineroThor;
            default: return 0.0;
        }
    }
}
