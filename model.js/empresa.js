class Empresa {
    constructor(nombre, num_empleados, convenios){
        this.nombre = nombre;
        this.num_empleados = num_empleados;
        this.convenios = convenios;
    }

    getListaAlumno(){
        
    }

    getNotaMedia(){

    }

    getTotalHoras(){
        return this.convenios.reduce((total, convenio) => total + convenio.num_horas, 0);
    }
}