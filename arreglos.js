let arregloIzquierda = [];
let arregloDerecha = [];
 
// 2. Función agregarEdad
function agregarEdad() {
    let edadInput = document.getElementById("edad");
    let valor = edadInput.value;
 
    if (valor !== "") {
        arregloIzquierda.push(parseInt(valor));  
        edadInput.value = "";
        pintarArregloIzquierda();  
    }
}
 
// 3. Función pintarArregloIzquierda
function pintarArregloIzquierda() {
    let tabla = document.getElementById("tablaIzquierda");
    tabla.innerHTML = "";
 
    for (let i = 0; i < arregloIzquierda.length; i++) {
        tabla.innerHTML += `
            <tr>
                <td>${arregloIzquierda[i]}</td>
                <td><button class="btn-eliminar" onclick="eliminarIzquierdo(${i})">Eliminar</button></td>
                <td><button class="btn-mover" onclick="moverHaciaDerecha(${i})">➜</button></td>
            </tr>`;
    }
    let suma = sumarEdadesIzquierda();
    let html = " ";
    html += "<tr>";
    html += "<td>" + suma + "</td>";
    html += "<td>" + "Total Suma" + "</td>";
    html += "<td>" + "" + "</td>";
    html += "</tr>";
    document.getElementById("tablaIzquierda").innerHTML += html;
}
 
// 5. Función pintarArregloDerecha
function pintarArregloDerecha() {
    let tabla = document.getElementById("tablaDerecha");
    tabla.innerHTML = "";
 
    for (let i = 0; i < arregloDerecha.length; i++) {
        tabla.innerHTML += `
            <tr>
                <td><button class="btn-mover" onclick="moverHaciaIzquierda(${i})">⬅</button></td>
                <td>${arregloDerecha[i]}</td>
                <td><button class="btn-eliminar" onclick="eliminarDerecho(${i})">Eliminar</button></td>
            </tr>`;
    }
}
 
function eliminarIzquierdo(indice) {
    arregloIzquierda.splice(indice, 1);
    pintarArregloIzquierda();
}
 
function eliminarDerecho(indice) {
    arregloDerecha.splice(indice, 1);
    pintarArregloDerecha();
}
 
// 7. Función moverHaciaDerecha
function moverHaciaDerecha(indice) {
    let valor = arregloIzquierda[indice];
    arregloDerecha.push(valor);
    arregloIzquierda.splice(indice, 1);
 
    pintarArregloIzquierda();
    pintarArregloDerecha();
}
 
// 8. Función moverHaciaIzquierda
function moverHaciaIzquierda(indice) {
    let valor = arregloDerecha[indice];
    arregloIzquierda.push(valor);
    arregloDerecha.splice(indice, 1);
   
    pintarArregloIzquierda();
    pintarArregloDerecha();
}
 
function limpiarTablas(){
    // No funciona con variables constantes.
    arregloIzquierda = [];
    // No reasigna la variable, solo modifica su contenido.
    arregloDerecha.splice(0);
    pintarArregloIzquierda();
    pintarArregloDerecha();
 
}

function moverTodoHaciaDerecha() {
    for (let indice = 0; indice < arregloIzquierda.length; indice++) {
        let valor = arregloIzquierda[indice];
        arregloDerecha.push(valor);
    }
    arregloIzquierda.splice(0);
    pintarArregloIzquierda();
    pintarArregloDerecha();
}

function moverTodoHaciaIzquierda(){
     for (let indice = 0; indice < arregloDerecha.length; indice++) {
        let valor = arregloDerecha[indice];
        arregloIzquierda.push(valor);
    }
    arregloDerecha.splice(0);
    pintarArregloDerecha();
    pintarArregloIzquierda();

}

function sumarEdadesIzquierda() {
    let suma=0;
    for (let i = 0; i < arregloIzquierda.length; i++) {
        suma += arregloIzquierda[i];
    }
    return suma;
}
//agregar resta y promedio izquierda
//agredar suma resta y promedio
