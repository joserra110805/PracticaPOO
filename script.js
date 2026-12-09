let alumno = new Alumno("Paco", "Muñoz", "11/08/2000", "futbolistajoseramon@gmail.com", 7);
console.log(alumno);
let convenio = new Convenio("19/09/2001", "27/10/2005", alumno, 200);
console.log(convenio);
let empresa  = new Empresa("Planify", 13, convenio);

console.log(JSON.stringify(empresa));