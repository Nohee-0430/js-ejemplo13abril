const btnGenerar = document.querySelector("#btnGenerar");
const txtTexto = document.querySelector("#txtTexto");
const txtPalabra = document.querySelector("#txtPalabra");
let miTexto = "";

function realizarAccion(e) {
    e.preventDefault();
    miTexto = txtTexto.value;
    console.log("La primer letra es: " + miTexto[0]);
    console.log("La segunda letra es: " + miTexto[1]);
    let largo = miTexto.length;
    console.log("El texto tiene: " + miTexto.length + " caracteres");
    console.log("EL último caracter es: " + miTexto[largo-1]);
}

function generarCaracteres(e){
    e.preventDefault();
    miTexto=txtTexto.value;
    console.log("Los caracteres del texto: " + miTexto + " son: ");
    for (let i = 0; i < miTexto.length; i++) {
      console.log(miTexto[i])
      
    }
}

function extraerDosLetras(e) {
    e.preventDefault();
    miTexto = txtTexto.value;
    console.log(miTexto.slice(0,2));
    console.log(miTexto.slice(1,3));
    console.log(miTexto.slice(2,4));
    console.log(miTexto.slice(3,5));
}

//**function contarPalabras (e) {
    //**e.preventDefault();
   //** miTexto=txtTexto.value;
    //**let palabraBuscar = "la";
    //**let letras = "";
    //**let contar = 0;
    //**for (let i = 0; i < miTexto.length; i++) {
      //**letras = miTexto.slice(i,i+2);
      //**if (letras == palabraBuscar) {
        //**contar++
     //** }
    //**}
    //**console.log("La aparece " + contar + " veces.");
//**}

function contarPalabras (e) {
    e.preventDefault();
    miTexto=txtTexto.value;
    let palabraBuscar = txtPalabra.value;
    let letras = "";
    let contar = 0;
    for (let i = 0; i < miTexto.length; i++) {
      letras = miTexto.slice(i,palabraBuscar.length);
      if (letras == palabraBuscar) {
        contar++;
      }
    }
    console.log("La aparece " + contar + " veces.");
}
btnGenerar.addEventListener("click", extraerDosLetras);
