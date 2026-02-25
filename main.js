const form = document.getElementById('form-itens');
const formInput = document.getElementById('receber-item');
let listaCompra = [];
const listaItens = document.getElementById('lista-de-itens');
const listaComprados = document.getElementById('itens-comprados');
let itemAEditar;

const getLocalStorage = localStorage.getItem('lista itens');

if (getLocalStorage) {
  listaCompra = JSON.parse(getLocalStorage);
  montaLista();
}

function updateLocalStorage () {
  localStorage.setItem('lista itens', JSON.stringify(listaCompra));
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  adicionaItem();
  montaLista();
  formInput.focus();
});

function adicionaItem () {
  const itemCompra = formInput.value;
  const existe = listaCompra.some((elemento) => elemento.valor.toUpperCase() === itemCompra.toUpperCase())
  if (existe) {
    alert('Elemento já existe!!!')
  } else {
    listaCompra.push({ valor: itemCompra, checado: false });
  }

  formInput.value = '';
}

function montaLista () {
  listaItens.innerHTML = '';
  listaComprados.innerHTML = '';

  listaCompra.forEach((item, index) => {
    if (item.checado) {
      listaComprados.innerHTML += `<li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
        <div>
            <input type="checkbox" checked class="is-clickable" />  
            <span class="itens-comprados is-size-5">${item.valor}</span>
        </div>
        <div>
            <i class="fa-solid fa-trash is-clickable deletar"></i>
        </div>
    </li>`;
    } else {
      listaItens.innerHTML += `<li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
          <div>
              <input type="checkbox" class="is-clickable" />
              <input type="text" class="is-size-5" value="${item.valor}" ${ Number(itemAEditar) !== index ? 'disabled' : '' }></input>
          </div>
          <div>
          ${ Number(itemAEditar) === index ? '<button onclick="salvarItem()"><i class="fa-regular fa-floppy-disk is-clickable"></i></button>' : '<i class="fa-regular is-clickable fa-pen-to-square editar"></i>'}
          <i class="fa-solid fa-trash is-clickable deletar"></i>
          </div>
      </li>`;

    }
  })

  const inputChecks = document.querySelectorAll('input[type="checkbox"]');
  
  inputChecks.forEach((input) => {
    input.addEventListener('click', (evento) => {
      const elementValue = evento.target.parentElement.parentElement.getAttribute('data-value');
      listaCompra[elementValue].checado = evento.target.checked;
      montaLista();
    })
  })
  
  const iconesDeletar = document.querySelectorAll('.deletar');
  
  iconesDeletar.forEach((icone) => {
    icone.addEventListener('click', (evento) => {
      const elementValue = evento.target.parentElement.parentElement.getAttribute('data-value');
      listaCompra.splice(elementValue, 1);
      montaLista();
    })
  })

  const iconesAEditar = document.querySelectorAll('.editar');

  iconesAEditar.forEach((icone) => {
    icone.addEventListener('click', (evento) => {
      itemAEditar = evento.target.parentElement.parentElement.getAttribute('data-value');
      montaLista();
    })
  })

  updateLocalStorage();
}

function salvarItem () {
  const itemEditado = document.querySelector(`[data-value="${itemAEditar}"] input[type="text"]`);
  listaCompra[itemAEditar].valor = itemEditado.value;
  console.log(listaCompra);
  
  itemAEditar = -1;
  montaLista();
}