// Selección de los elementos del DOM
const eventform = document.getElementById('event-form');
const eventNombreInput = document.getElementById('event-nombre');
const eventN1Input = document.getElementById('event-nota1');
const eventN2Input = document.getElementById('event-nota2');
const eventslist = document.getElementById('events');

//Manejo de envío de datos a traves del formulario
eventform.addEventListener('submit', function(e){
    e.preventDefault();//Evitar que la paina se recargue

//obtener valores del formulario 
    const eventNombre = eventNombreInput.value;
    const eventN1 = eventN1Input.value;
    const eventN2 = eventN2Input.value;

//Validar que los campos no esten vacios
    if (eventNombre==='' || eventN1==='' || eventN2===''){
        alert('Por favor completa todos los campos');
    }

//Crear el elemento en la lista
    const li = document.createElement('li');
    li.innerHTML = `<span>${eventNombre} - ${eventN1} - ${eventN2}</span> <button class="delete-btn">Eliminar</button>`

//Agregar el event a la lista
    eventslist.appendChild(li)

//Limpiar el formulario
    eventform.reset();
    /*eventNombreInput.value ='';
    eventN1Input.value = '';
    eventN2Input.value = '';*/

//Eliminar eventos de la lista
    li.querySelector('.delete-btn').addEventListener('click',function(){
        li.remove();
    })

});