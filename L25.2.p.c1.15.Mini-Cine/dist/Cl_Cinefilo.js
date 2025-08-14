export default class Cl_Cinefilo {
    constructor(nombre, cantAdulto, cantNiño, tipoPeli) {
        this._nombre = nombre;
        this._cantNiño = cantNiño;
        this._cantAdulto = cantAdulto;
        this._tipoPeli = tipoPeli;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set cantAdulto(cantAdulto) {
        this._cantAdulto = +cantAdulto;
    }
    get cantAdulto() {
        return this._cantAdulto;
    }
    set cantNiño(cantNiño) {
        this._cantNiño = +cantNiño;
    }
    get cantNiño() {
        return this._cantNiño;
    }
    set tipoPeli(tipoPeli) {
        this._tipoPeli = tipoPeli;
    }
    get tipoPeli() {
        return this._tipoPeli;
    }
    // Métodos necesarios para el cálculo del requerimiento nro 1:
    entradaNiño() {
        return this._cantNiño * 1; // La entrada de niño es 1$
    }
    entradaAdulto() {
        return this._cantAdulto * 2; // La entrada de adulto son 2$
    }
    // Método para el requerimiento nro 1: Monto a pagar por grupo
    montoPorGrupo() {
        return this.entradaNiño() + this.entradaAdulto();
    }
}
