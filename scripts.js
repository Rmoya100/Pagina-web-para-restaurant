//mostrar mas productos
let loadMoreBtn = document.querySelector('#load-more');
let currentItem = 4;

loadMoreBtn.onclick = () => {
    let boxes = [...document.querySelectorAll('.products .box-container .box')];
    for (var i = currentItem; i < currentItem + 4; i++) {
        boxes[i].style.display = 'inline-block';    
        }
    currentItem += 4;
    if(currentItem >= boxes.length){
        loadMoreBtn.style.display = 'none';
    }
}
//carrito de compras
const carrito = document.getElementById('carrito');
const productos = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

cargarEventListeners();

function cargarEventListeners(){
    productos.addEventListener('click', comprarProducto);
    carrito.addEventListener('click', eliminarProducto);
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    
}
function comprarProducto(e){
    e.preventDefault();

    if(e.target.classList.contains('agregar-carrito')){
        const producto = e.target.parentElement.parentElement;
        leerDatosProducto(producto);
    }
} 
function leerDatosProducto(producto){
    const infoProducto = {
        imagen: producto.querySelector('img').src,
        titulo: producto.querySelector('h3').textContent,
        precio: producto.querySelector('.precio').textContent,
        id: producto.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    }
    insertarCarrito(infoProducto);
}
function insertarCarrito(producto) {
  const filas = lista.querySelectorAll('tr');
  let productoExistente = false;

  filas.forEach(fila => {
    const id = fila.querySelector('.borrar-producto').getAttribute('data-id');
    if (id === producto.id) {
      // Ya existe: actualizar cantidad
      const cantidadTd = fila.querySelector('.cantidad');
      let cantidadActual = parseInt(cantidadTd.textContent);
      cantidadTd.textContent = cantidadActual + 1;
      productoExistente = true;
    }
  });

  if (!productoExistente) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><img src="${producto.imagen}" width=100></td>
      <td>${producto.titulo}</td>
      <td>${producto.precio}</td>
      <td class="cantidad">${producto.cantidad}</td>
      <td>
        <a href="#" class="borrar-producto" data-id="${producto.id}">X</a>
      </td>
    `;
    lista.appendChild(row);
  }

  mostrarMensajeExito();
}

function eliminarProducto(e){

    e.preventDefault(); 
    let producto, productoId;

    if(e.target.classList.contains('borrar-producto')){
        e.target.parentElement.parentElement.remove();
        producto = e.target.parentElement.parentElement;
        productoId = producto.querySelector('a').getAttribute('data-id');
    }   
   
}
function vaciarCarrito(){
    while(lista.firstChild){
        lista.removeChild(lista.firstChild);
    }
    return false;
}

function mostrarMensajeExito() {
  const mensaje = document.getElementById('mensaje-exito');
  mensaje.classList.add('mostrar');
  setTimeout(() => {
    mensaje.classList.remove('mostrar');
  }, 2000); // Se oculta después de 2 segundos
}


