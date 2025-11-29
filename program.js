let nota = prompt("Ingrese nota:");

function evaluarNota(nota){
    // let numero = number(nota);
    if(isNaN(nota)){
        alert("Error:el dato ingresado no es numero");
        return;
    }
    if(nota >= 90){
        alert("Muy bueno(MB)");
    }else if(nota>=  89){
        alert("Bueno(B)");
    }else if(nota>= 74){
        alert("Regular(R)");
    }else if(nota<= 0){
        alert("Deficiente(D)");
    }else{
        alert("Nota fuera de rango");
    }
}

evaluarNota(nota);