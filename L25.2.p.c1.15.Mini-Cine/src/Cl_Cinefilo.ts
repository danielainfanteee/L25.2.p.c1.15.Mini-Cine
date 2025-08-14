export default class Cl_Cinefilo {
    private _nombre: string;
    private _cantAdulto: number;
    private _cantNiño: number;
    private _tipoPeli: string;
    
    constructor(nombre: string, cantAdulto: number, cantNiño: number, tipoPeli: string) {
        this._nombre = nombre;
        this._cantNiño = cantNiño;
        this._cantAdulto = cantAdulto;
        this._tipoPeli = tipoPeli; 
    }

    set nombre (nombre: string) {
        this._nombre = nombre;
    }

    get nombre(): string {
        return this._nombre;
    }

    set cantAdulto (cantAdulto: number) {
        this._cantAdulto = +cantAdulto;
    }

    get cantAdulto(): number {
        return this._cantAdulto;
    }

    set cantNiño(cantNiño: number) {
        this._cantNiño = +cantNiño;
    }

    get cantNiño(): number {
        return this._cantNiño;
    }

    set tipoPeli(tipoPeli:string) {
        this._tipoPeli = tipoPeli;
    }

    get tipoPeli(): string {
        return this._tipoPeli;
    }

    // Métodos necesarios para el cálculo del requerimiento nro 1:
    entradaNiño(): number {
        return this._cantNiño * 1; // La entrada de niño es 1$
    }

    entradaAdulto(): number {
        return this._cantAdulto * 2; // La entrada de adulto son 2$
    }

    // Método para el requerimiento nro 1: Monto a pagar por grupo
    montoPorGrupo():number {
        return this.entradaNiño() + this.entradaAdulto();
    }
}