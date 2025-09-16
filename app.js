let nombres = [];

//Tomamos del html los elementos que vamos a usar y los guardamos en variables
let nombreInput = document.getElementById('nombreInput');
let botonAgregar = document.getElementById('botonAgregar');
let listaNombres = document.getElementById('listaNombres');
let cuerpoTabla = document.getElementById('cuerpoTabla');
let botonSortear = document.getElementById('botonSortear');
let amigoSorteado = document.getElementById('amigoSorteado');
let repetido = document.getElementById('repetido');
let adicionarNombre = document.getElementById('adicionarNombre');
let subtitulo = document.getElementById('subtitulo');


//Convierte la primer letra en Mayus y lo demás en Minus
function capitalizar(nombre) {
    return nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
}



function agregarNombre(){
    
    //Guardamos el valor del input en una nueva variable (trim quita los espacios al inicio y final si es que hay)
    let nombreAmigo = nombreInput.value.trim();
    const alfabetico = /^[a-zA-Z]+$/; //Se guarda una variable alfabética (solo letras)

    //Capitalizamos el nombre
    nombreAmigo = capitalizar(nombreAmigo);

    if(nombreAmigo !== ""){ //Si no está vacio, entra
	if(!alfabetico.test(nombreAmigo)){ //Si tiene símbolos o números no te deja
            alert('El nombre no puede incluir símbolos y números');
            nombreInput.value = ""; //Limpiamos la caja
            return; //Salimos de la función
        }

        if(!nombres.includes(nombreAmigo)){ //Controlamos que no se repita el nombre

	    //Agregamos el nombre al array
            nombres.push(nombreAmigo);

            //Creamos td, tr e img en estas variables
            let nombreAgregadoTabla = document.createElement('td');
            let saltoTabla = document.createElement('tr');
            let imagenEliminar = document.createElement('img');


            //Le agregamos propiedades al img
            imagenEliminar.src = './assets/cruz.jpg';
            imagenEliminar.alt = 'x';
            imagenEliminar.className = 'cierreEliminar';
            imagenEliminar.title = 'Eliminar nombre';

            //Si hace click a la cruz, elimina amigo
            imagenEliminar.addEventListener('click', function() {
                eliminarAmigo(nombreAmigo, saltoTabla);
            });

	    //Agregamos el nombre ingresado al td
            nombreAgregadoTabla.textContent = nombreAmigo;

            //Lo agregamos al elemento padre del HTML
            cuerpoTabla.appendChild(saltoTabla);
            saltoTabla.appendChild(imagenEliminar);
            saltoTabla.appendChild(nombreAgregadoTabla);
            
            
            nombreInput.value = ""; //Vaciamos la caja input
            repetido.textContent = ""; //No mostramos el 'Ya existe ese nombre'
        } else {
	nombreInput.value = ""; //Vaciamos la caja input
        repetido.textContent = 'Ya existe ese nombre'; //Mostramos con p que el nombre ya está en el array
        }
    } else {
        alert ('Por favor, ingrese un nombre'); //No se puede agregar input vacio
    }
}



function eliminarAmigo(nombreAEliminar, filaAEliminar) {

    // Eliminamos del array
    const index = nombres.indexOf(nombreAEliminar); //Busca la posición del nombre dentro del array
    if (index > -1) {
        nombres.splice(index, 1); //Lo elimina del array
    }
    
    filaAEliminar.remove(); // Eliminamos la fila de la tabla
}


//Evento para ingresar nombre al hacer click llamando a una funcion
botonAgregar.addEventListener('click', agregarNombre);

//Evento para ingresar nombre al presionar enter con función incluida
nombreInput.addEventListener('keypress', function(event){
    if(event.key === 'Enter'){
        agregarNombre();
    }
});


let sorteado = false; //Sin sortear aún
function sorteo (){
    if(!sorteado){ //Si sorteado es false (no se sorteó), entra y sortea
        if(nombres.length === 0){ //Si no hay nombres en el array
            alert('No hay nombres agregados para sortear');
        } else {  //
	
            let indiceAleatorio = Math.floor(Math.random()*nombres.length); //Capturamos una posición aleatoria del array
	    let amigoAleatorio = nombres[indiceAleatorio]; //Guardamos el valor de la posición capturada (o sea el nombre)
		
	    amigoSorteado.textContent = `El amigx sorteado es: ${amigoAleatorio}`; //Mostramos el sorteado

	    limpiar();
	    sorteado = true; //La variamos a true para que no vuelva a sortear
        }
    } else { //Si sorteado es true (ya se sorteó), se reinicia
        reestablecer();
        sorteado = false; //La variamos a false para que se vuelva a sortear
    }
}


//Cuando se sortea no mostramos esto
function limpiar(){
    nombreInput.value = ""; //Vaciamos la caja input
    subtitulo.style.display = "none"; //Ocultamos 'Digite el nombre de sus amigos'
    adicionarNombre.style.display = "none"; //Ocultamos caja input
    repetido.style.display = "none"; //Ocultamos 'Ya existe ese nombre'
    cuerpoTabla.innerHTML= ""; //Vaciamos el tbody de los nombres
    botonSortear.textContent = "Empezar de nuevo"; //Cambiamos el botón para que vuelva a jugar
}


//Cuando se intenta de nuevo se reestablece
function reestablecer(){
    nombres= []; //Limpiamos el array
    subtitulo.style.display = "flex"; //Mostramos 'Digite el nombre de sus amigos'
    adicionarNombre.style.display = "flex"; //Mostramos la caja input
    repetido.style.display = "flex"; //Volvemos a mostrar 'Ya existe ese nombre' en caso que se repita
    amigoSorteado.textContent = ""; //Dejamos vacio donde nos mostraba al sorteado
    cuerpoTabla.innerHTML= ""; //Vaciamos el tbody de los nombres

    let imgPlay = document.createElement('img'); //Creamos un img
    imgPlay.src = './assets/play.png'; //Le asignamos la ruta
    botonSortear.innerHTML = `<img src="${imgPlay.src}" alt="Play"> Sortear amigo`; //Cambiamos el botón para volver a sortear
}



botonSortear.addEventListener('click', sorteo);

