//-------BOTONES “AÑADIR TARJETA”----------
// Activamos los botones “Añadir tarjeta” de todas las columnas
document.querySelectorAll(".agregar").forEach((boton) =>{
    boton.addEventListener("click", () =>mostrarFormulario(boton));
});


//--------FUNCIONES FORMULARIO-------------

function mostrarFormulario(botonAgregar) {
    
    //Crear contenedor del formulario
    const form = document.createElement("div");
    form.className = "formulario";
    form.innerHTML = `
    <textarea placeholder="Nueva tarea..."></textarea>
    <div class="form-buttons">
      <button class="confirmar">Añadir</button>
      <button class="cancelar">✖</button>
    </div>
  `;

    //Colocar el formulario antes del botón agregar
    botonAgregar.before(form);

    // Seleccionar elementos internos
    const textarea = form.querySelector("textarea");
    const btnConfirmar = form.querySelector(".confirmar");
    const btnCancelar = form.querySelector(".cancelar");

    // Botón confirmar → crear tarjeta
    btnConfirmar.addEventListener("click", ()=>{
        const texto = textarea.value.trim();
        if(texto !== "") crearTarjeta(texto, botonAgregar.closest(".columna"), form);
         
    });

    // Botón cancelar → cerrar formulario sin crear tarjeta
    btnCancelar.addEventListener("click", () => cerrarFormulario(form, botonAgregar));

}


function cerrarFormulario(form, botonAgregar){
    form.remove();
}

//-------- FUNCIONES TARJETA-------------

// Crear tarjeta en la columna correspondiente
function crearTarjeta(texto, columna, form){
    //Crear elemento
    const tarjeta = document.createElement("article");
    tarjeta.className= "tarjeta";
    tarjeta.draggable= true; // Permitir que se arrastre
    tarjeta.innerHTML= `${texto} <button class="eliminar">X</button>`;

    //Activar botón eliminar
    tarjeta.querySelector(".eliminar").addEventListener("click", ()=> {
        tarjeta.remove();
    });

    //Activar drag & drop
    añadirDragEvents(tarjeta);


    //Insertar tarjeta antes del botón agregar
    const botonAgregar = columna.querySelector(".agregar");
    columna.insertBefore(tarjeta, botonAgregar);

    //Cerrar el formulario
    cerrarFormulario(form, botonAgregar);
}

//-------- DRAG & DROP-------------

// Variable global para la tarjeta que se está arrastrando
let tarjetaArrastrada = null;

// Función que agrega eventos de arrastre a cada tarjeta
function añadirDragEvents(tarjeta){
    // Cuando empezamos a arrastrar
    tarjeta.addEventListener("dragstart", () => {
        tarjetaArrastrada = tarjeta; // Guardamos qué tarjeta arrastramos
        tarjeta.classList.add("dragging"); // Clase para estilo visual
    });

    // Cuando soltamos la tarjeta
    tarjeta.addEventListener("dragend", () => {
        tarjeta.classList.remove("dragging");
        tarjetaArrastrada = null;
    });
}

//-------- Activar drag & drop en las columnas-------------

// Permitir arrastrar tarjetas dentro de cada columna
document.querySelectorAll(".columna").forEach((columna) => {
    columna.addEventListener("dragover", (e) => {
        e.preventDefault(); // para permitir soltar

        // Todas las tarjetas menos la que se está arrastrando
        const tarjetas = [...columna.querySelectorAll(".tarjeta:not(.dragging)")];
        // Obtener posición vertical del ratón
        const mouseY = e.clientY;

        // Buscar tarjeta delante de la cual debe ir la tarjeta arrastrada
        let siguente = tarjetas.find((tarjeta) => {
            return tarjeta.getBoundingClientRect().top + tarjeta.offsetHeight / 2 > mouseY;
        });

        // Si hay tarjeta siguiente → colocar antes de ella
        if(siguente){
            columna.insertBefore(tarjetaArrastrada, siguente);

        }else{
            // Si no → colocar al final, pero antes del botón agregar
            columna.insertBefore(tarjetaArrastrada, columna.querySelector(".agregar"))
        }
    });
});

// Activar drag & drop para las tarjetas que ya tengo en el HTML
document.querySelectorAll(".tarjeta").forEach(tarjeta => {
    tarjeta.draggable = true;
    añadirDragEvents(tarjeta);

    //Activar boton eliminar
    const btnEliminar = tarjeta.querySelector(".eliminar");
    if(btnEliminar){
        btnEliminar.addEventListener("click", ()=>{
            tarjeta.remove();
        });
    }
});



