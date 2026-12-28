// TrailerSys - Consumo de la API JSONPlaceholder (Fase 3 - JavaScript)

const boton = document.querySelector('#btn-conductores');
const estado = document.querySelector('#estado-conductores');
const lista = document.querySelector('#lista-conductores');

async function cargarConductores() {
  // Mensaje de carga y limpiar tarjetas anteriores
  estado.textContent = 'Cargando conductores...';
  estado.className = '';
  lista.textContent = '';

  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!respuesta.ok) {
      throw new Error('Error del servidor: ' + respuesta.status);
    }

    const conductores = await respuesta.json();

    // Crear una tarjeta por cada conductor (con textContent, no innerHTML)
    for (const conductor of conductores) {
      const tarjeta = document.createElement('article');

      const nombre = document.createElement('h3');
      nombre.textContent = conductor.name;

      const correo = document.createElement('p');
      correo.textContent = 'Correo: ' + conductor.email;

      const telefono = document.createElement('p');
      telefono.textContent = 'Teléfono: ' + conductor.phone;

      const ciudad = document.createElement('p');
      ciudad.textContent = 'Ciudad: ' + conductor.address.city;

      tarjeta.append(nombre, correo, telefono, ciudad);
      lista.append(tarjeta);
    }

    estado.textContent = 'Se encontraron ' + conductores.length + ' conductores.';
  } catch (error) {
    // Mensaje de error si no hay Internet o la API falla
    estado.textContent = 'No se pudieron cargar los conductores. Revisa tu conexión a Internet.';
    estado.className = 'error';
  }
}

boton.addEventListener('click', cargarConductores);
