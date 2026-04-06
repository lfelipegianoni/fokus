 // Encontrar o botao adicionar tarefa

const btnAdicionarTarefa = document.querySelector('.app__button--add-task')
const formAdicionarTarefa = document.querySelector('.app__form-add-task')
const textArea = document.querySelector('.app__form-textarea')
const ulTarefas = document.querySelector('.app__section-task-list')
const paragrafoDescicaoTarefa = document.querySelector('.app__section-active-task-description')
const btnRemoverConcluidas = document.querySelector('#btn-remover-concluidas')
const btnRemoverTodas = document.querySelector('#btn-remover-todas')

// array (lista)
//pega do localStorage a string e transforma em um objeto
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let tarefaSelecionada = null
let liTarefaSelecionada = null

function atualizarTarefas () {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

// captura o evento de click do botao
btnAdicionarTarefa.addEventListener('click', () => {
    // o toggle faz a alternacia da classe hidden para alternar o display none
    formAdicionarTarefa.classList.toggle('hidden')
})



function criarElementoTarefa(tarefa) {
    const li = document.createElement('li')
    li.classList.add('app__section-task-list-item')

    const svg = document.createElement('svg')
    svg.innerHTML = `
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
        <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z"
            fill="#01080E"></path>
        </svg>
    `

    const paragrafo = document.createElement('p')
    paragrafo.textContent = tarefa.descricao
    paragrafo.classList.add('app__section-task-list-item-description')

    const botao = document.createElement('button')
    botao.classList.add('app_button_edit')

    botao.onclick = () => {
        // Usado para debugar o codigo e ir testando linha a linha pelo inpecionar elementos da pagina
        //debugger
        const novaDescricao = prompt("Qual é o novo nome da tarefa")
        // console.log("Nova descricao d atarefa: ", novaDescricao)
        if(novaDescricao){
            paragrafo.textContent = novaDescricao
            tarefa.descricao = novaDescricao
            atualizarTarefas()
        }
    }
    
    const imagemBotao = document.createElement('img')
    imagemBotao.setAttribute('src', './imagens/edit.png')
    botao.append(imagemBotao)

    li.append(svg)
    li.append(paragrafo)
    li.append(botao)

    if(tarefa.completa){
        li.classList.add('app__section-task-list-item-complete')
        botao.setAttribute('disabled', 'disabled')
    }else {
        li.onclick = () => {
            document.querySelectorAll('.app__section-task-list-item-active').forEach(elemento => {
                elemento.classList.remove('app__section-task-list-item-active')
            })
            if (tarefaSelecionada == tarefa) {
                paragrafoDescicaoTarefa.textContent = ''
                tarefaSelecionada = null
                return
            }
            tarefaSelecionada = tarefa
            liTarefaSelecionada = li
            paragrafoDescicaoTarefa.textContent = tarefa.descricao

            li.classList.add('app__section-task-list-item-active')
        }
    }

    return li
}

formAdicionarTarefa.addEventListener('submit', (evento) => {
    // evita o recarregamento da tela apos o submit
    evento.preventDefault()
    // objeto
    const tarefa = {
        descricao: textArea.value
    }
    //guarda o objeto tarefa em uma lista
    tarefas.push(tarefa)
    // guarda a lista de tarefas na local Storage
    // utilizando parse para transformar um objeto em uma string e vise versa
    // o metodo do parse e JSON e stringify e para oque queremos transformala
    const elementoTarefa = criarElementoTarefa(tarefa)
    ulTarefas.append(elementoTarefa)

    atualizarTarefas()

    textArea.value = ''
    formAdicionarTarefa.classList.add("hidden")
})

tarefas.forEach(tarefa => {
    const elementoTarefa = criarElementoTarefa(tarefa)
    ulTarefas.append(elementoTarefa)
})

document.addEventListener('FocoFinalizado', () => {
    if(tarefaSelecionada && liTarefaSelecionada){
        liTarefaSelecionada.classList.remove('app__section-task-list-item-active')
        liTarefaSelecionada.classList.add('app__section-task-list-item-complete')
        liTarefaSelecionada.querySelector('button').setAttribute('desabled', 'disabled')
        tarefaSelecionada.completa = true
        atualizarTarefas()
    }
})

const removerTarefas = (somenteCompletas) => {
    if (somenteCompletas) {
        tarefas = tarefas.filter(tarefa => !tarefa.completa)
    } else {
        tarefas = []
    }

    ulTarefas.innerHTML = ''
    tarefas.forEach(tarefa => {
        ulTarefas.append(criarElementoTarefa(tarefa))
    })

    atualizarTarefas()
}

btnRemoverConcluidas.onclick = () => removerTarefas(true)
btnRemoverTodas.onclick = () => removerTarefas(false)