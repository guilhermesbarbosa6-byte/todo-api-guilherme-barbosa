# API de Tarefas

**Aluno(a):** _(Guilherme Barbosa)_

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

_(Sprint 2: uma linha para cada rota da API)_

| Método | Rota | O que faz | Status de sucesso |
|---|---|:---:|
| GET | /tarefas | Listar tdas as tarefas (aceita`?status=`e `?prioridade=`)| 200 |
| GET | /tarefas/:id | buscar uma tarefa pelo id | 200 |
| POST | /tarefas |cadastra uma tarefa| 201 |
| PUT | /tarefas/:id | Substitui todos od dados de uma tarefa | 200 |
| PATCH | /tarefas/:id | Altera só os campos enviados de uma tarefa| 200 |
| DELETE | /tarefas/:id | Apaga uma tarefa| 204 |
| GET | /categorias | listar todas as categorias | 200 |
| GET | /categorias/:id |buscar uma categoria pelo id | 200 |
| POST | /categorias | cadastrar uma categoria | 201 |
| PUT | /categorias/:id | Altera o nome de uma categoria | 200 |
| PATCH | /categorias:id | Altera o nome de uma categoria | 200 |
| DELETE | /categorias/:id  | Apaga uma categoria (409 se ela tiver tarefas) | 204 |


## Diagrama de classes
<img width="348" height="182" alt="image" src="https://github.com/user-attachments/assets/b98fb15e-87e8-447a-92e5-97688503d159" />

![Diagrama de classes](/todo-api-guilherme-barbosa/docs/diagrama-classes.pngg)

---

# Acompanhamento do projeto

**Quadro usado:** _(preencher: GitHub Projects ou Trello)_

## Sprint 1 — Tarefas

**Quadro no início:**
<img width="1357" height="893" alt="image" src="https://github.com/user-attachments/assets/55d3d7eb-c5a6-407c-b1f4-6861208ddc6f" />

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _(preencher)_ de 14 · Bônus: _(preencher)_ de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _(preencher)_ de 14 · Sprint 2: _(preencher)_ de 8 · Bônus: _(preencher)_ de 5

## Reflexão final

- **O que aprendi:** _(preencher)_
- **O que foi mais difícil:** _(preencher)_
- **O que eu faria diferente:** _(preencher)_
