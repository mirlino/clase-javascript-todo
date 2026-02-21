'use strict'

const itemList = document.querySelector('#todo-list')
const buttonAdd = document.querySelector('.btn')
const inputSearch = document.querySelector('#todo-search')

// 1- Cargar los to-dos guardados al inicar
document.addEventListener('DOMContentLoaded', cargarTodos())

buttonAdd.addEventListener('click', () => {
  const input = document.querySelector('.add-more input');
  const texto = input.value.trim();

  if(!texto) return;

  construccionHTML(texto)
  guardarTodo(texto)
})

inputSearch.addEventListener('input', searchWords)


function searchWords(e) {
  const texto = e.target.value.toLowerCase()
  const items = document.querySelectorAll('#todo-list li')

  items.forEach(li => {
    const tarea = li.querySelector('span').textContent.toLowerCase()

    if(tarea.includes(texto)) {
      li.style.display = 'flex' // o 'block', 
    } else {
      li.style.display = 'none' // no visible
    }
  })
}

function construccionHTML(texto){
  const li = document.createElement('li');

  const spanDesc = document.createElement('span')
  spanDesc.textContent = texto

  const spanIcon = document.createElement('span')
  spanIcon.classList.add('mdi--delete-alert-outline', 'todo-list-delete')
  spanIcon.onclick = eliminarTodos

  li.appendChild(spanDesc)
  li.appendChild(spanIcon)

  itemList.appendChild(li)
}


function eliminarTodos(e){
  const li = e.currentTarget.parentElement
  const texto = li.querySelector('span').textContent;

  li.remove();
  borrarTodo(texto);
}


//--------------------
// LocalStorage
//--------------------

function obtenerTodos(){
  return JSON.parse(localStorage.getItem('midb')) || [];
}

function cargarTodos() {
  const elementos = obtenerTodos()
  elementos.forEach((el) => {
    construccionHTML(el)
  });    
}

function guardarTodo(texto) {
  const elementos = obtenerTodos()
  elementos.push(texto)
  localStorage.setItem('midb', JSON.stringify(elementos))
}

function borrarTodo(texto){
  let elementos = obtenerTodos()
  elementos = elementos.filter((t) => t !== texto)
  localStorage.setItem('midb', JSON.stringify(elementos))
}