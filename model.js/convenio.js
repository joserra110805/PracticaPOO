class Convenio {
    constructor(fecha_inicio, fecha_fin, alumnos, num_horas){
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.alumnos = alumnos;
        this.num_horas = num_horas;
    }

    getNumSessiones(){
        return this.num_horas;
    }

    getEsFinde(){
        let es_finde =new Date();
        return es_finde.getDay() === 0 || es_finde.getDay() === 6;
    }
}