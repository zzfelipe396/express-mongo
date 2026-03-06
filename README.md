# 📚 API de Livraria - Express & MongoDB

Uma API REST robusta construída com **Node.js**, **Express** e **MongoDB** (via Mongoose), projetada para gerenciar um acervo de livros, autores e editoras. Este projeto demonstra conceitos avançados de modelagem de dados NoSQL, como **schemas embutidos** e buscas flexíveis com **query parameters**.

---

## 🚀 Funcionalidades Principais

- **CRUD Completo:** Gerenciamento total de Livros, Autores e Editoras.
- **Modelagem de Dados Eficiente:** Utilização de schemas embutidos (`autorSchema` e `editoraSchema`) dentro do modelo de `Livro` para garantir integridade e performance.
- **Busca Avançada:** Filtro dinâmico de livros por nome do autor ou nome da editora utilizando *dot notation* do MongoDB.
- **Arquitetura MVC:** Organização clara entre Rotas, Controllers e Models.
- **Integração com MongoDB Atlas:** Conexão configurada para banco de dados na nuvem.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** (Ambiente de execução)
- **Express** (Framework Web)
- **MongoDB** (Banco de Dados NoSQL)
- **Mongoose** (ODM para MongoDB)
- **Dotenv** (Gerenciamento de variáveis de ambiente)
- **Nodemon** (Ambiente de desenvolvimento)

---

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) (ou uma conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

## 📡 Documentação da API

### Livros (`/livros`)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| **GET** | `/livros` | Lista todos os livros |
| **GET** | `/livros/:id` | Busca um livro por ID |
| **GET** | `/livros/search` | Busca livros por filtro (`?autor=...` ou `?editora=...`) |
| **POST** | `/livros` | Cadastra um novo livro |
| **PUT** | `/livros/:id` | Atualiza um livro existente |
| **DELETE** | `/livros/:id` | Remove um livro do acervo |

### Autores (`/autores`)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| **GET** | `/autores` | Lista todos os autores |
| **POST** | `/autores` | Cadastra um novo autor |

### Editoras (`/editoras`)
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| **GET** | `/editoras` | Lista todas as editoras |
| **POST** | `/editoras` | Cadastra uma nova editora |

---

## 💡 Exemplos de Requisição

### Cadastrando um Livro
**POST** `/livros`
```json
{
    "titulo": "O Silmarillion",
    "preco": 59.90,
    "paginas": 400,
    "autor": "J.R.R. Tolkien",
    "editora": "HarperCollins"
}
```

### Buscando Livros por Editora
**GET** `/livros/search?editora=HarperCollins`

---

## 📄 Licença

Este projeto está sob a licença [ISC](LICENSE).

---

> Projeto desenvolvido como parte de estudos em desenvolvimento Backend com Node.js e MongoDB.
