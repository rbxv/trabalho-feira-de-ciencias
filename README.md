# 🏥 VitaTriagem

<p align="center">
  <strong>Sistema de triagem e gerenciamento de atendimentos médicos</strong>
  <br />
  Uma solução web para organização de pacientes, classificação de prioridades e gerenciamento de plantões.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-Frontend-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-arquitetura">Arquitetura</a> •
  <a href="#-instalação">Instalação</a> •
  <a href="#-api-rest">API REST</a>
</p>

---

## 📖 Sobre o projeto

O **VitaTriagem** é um sistema web desenvolvido para simular o gerenciamento do fluxo de atendimento de uma unidade de saúde.

A plataforma reúne ferramentas para triagem inicial de pacientes, classificação de prioridades, gerenciamento de filas de espera e administração de profissionais médicos em plantão.

A aplicação utiliza uma arquitetura separada entre frontend e backend, com comunicação realizada por meio de uma API REST.

### Como funciona a classificação?

Durante a triagem, o serviço `triageService.js` avalia o motivo do atendimento, os sintomas selecionados, a intensidade da dor e as respostas ao questionário de sinais de alerta.

Com base em critérios predefinidos, o sistema atribui automaticamente um nível de prioridade ao paciente, gera sua senha e o posiciona na fila de espera de acordo com a urgência identificada.

<p align="center">
  <strong>Desenvolvido para a Feira de Ciências • 2026</strong>
</p>

## ✨ Funcionalidades

### 🩺 Triagem de pacientes

- Cadastro de informações dos pacientes.
- Identificação de idade, gênero e comorbidades.
- Seleção de motivos de atendimento e sintomas.
- Registro da intensidade da dor.
- Questionário de sinais de alerta.
- Classificação automática de prioridade.
- Geração de senhas de atendimento.
- Encaminhamento para a fila de espera.

### 🎫 Painel de atendimento

- Visualização da fila de espera.
- Acompanhamento de pacientes chamados.
- Chamada do próximo paciente por prioridade.
- Finalização de atendimentos.
- Organização do fluxo de atendimento.

### 👨‍⚕️ Gerenciamento de plantão

- Visualização dos profissionais cadastrados.
- Pesquisa e filtragem de médicos.
- Controle de disponibilidade.
- Alteração de status entre ativo, pausa e folga.
- Resumo de profissionais em plantão.

### 📋 Gestão de médicos

- Cadastro de profissionais.
- Edição de informações.
- Remoção de registros.
- Gerenciamento de especialidades.
- Identificação de salas e consultórios.
- Controle de turnos e observações.

## 🛠️ Tecnologias

| Tecnologia | Utilização |
|---|---|
| Node.js | Ambiente de execução do backend |
| Express.js | Construção do servidor e API REST |
| CORS | Comunicação entre origens |
| JavaScript | Lógica e interatividade |
| HTML5 | Estrutura das interfaces |
| CSS3 | Estilização das páginas |
| JSON | Persistência local dos dados |

## 🏗️ Arquitetura

O VitaTriagem possui uma arquitetura dividida em duas camadas principais:

- **Frontend:** responsável pela interface gráfica, apresentação das informações e interação com os usuários.
- **Backend:** responsável pelo processamento das requisições, execução das regras de negócio e gerenciamento dos dados.

A comunicação entre as duas camadas acontece por meio de requisições HTTP utilizando a API REST.

```mermaid
flowchart TD
    A["Frontend<br/>HTML • CSS • JavaScript"]
    B["API REST<br/>Node.js • Express"]
    C["Serviços<br/>Regras de negócio"]
    D["Dados<br/>Arquivos JSON"]

    A <-->|"HTTP / JSON"| B
    B --> C
    C <--> D
```

## 📂 Estrutura do projeto

```text
VitaTriagem/
│
├── back/
│   ├── src/
│   │   ├── data/
│   │   │   └── queueManager.js
│   │   │
│   │   └── services/
│   │       └── triageService.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── counter.json
│   ├── patients.json
│   ├── queue.json
│   └── staff.json
│
├── front/
│   ├── index.html
│   ├── medicos.html
│   ├── plantao.html
│   ├── senhas.html
│   ├── sintomas.html
│   ├── style.css
│   └── triagem.html
│
├── .gitignore
└── README.md
```

## ⚙️ Instalação

### Requisitos

- Node.js 18 ou superior.
- npm.
- Git.

### 1. Clone o repositório

```bash
git clone https://github.com/rbxv/trabalho-feira-de-ciencias.git
```

### 2. Acesse o diretório do backend

```bash
cd trabalho-feira-de-ciencias/back
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor

```bash
npm start
```

Por padrão, o servidor utiliza a porta `8080`, disponibilizando a API REST e os arquivos estáticos do frontend.

### 5. Acesse a aplicação

Com o servidor em execução, acesse as páginas pelos endereços abaixo:

| Página | Endereço |
|---|---|
| Página inicial | [localhost:8080/index.html](http://localhost:8080/index.html) |
| Triagem de pacientes | [localhost:8080/triagem.html](http://localhost:8080/triagem.html) |
| Painel de senhas | [localhost:8080/senhas.html](http://localhost:8080/senhas.html) |
| Gestão de médicos | [localhost:8080/medicos.html](http://localhost:8080/medicos.html) |
| Gerenciamento de plantão | [localhost:8080/plantao.html](http://localhost:8080/plantao.html) |
| Consulta de sintomas | [localhost:8080/sintomas.html](http://localhost:8080/sintomas.html) |

## 🔌 API REST

O backend disponibiliza endpoints HTTP para gerenciamento das funcionalidades do sistema.

### Triagem e pacientes

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/motivos` | Lista motivos de atendimento |
| `GET` | `/api/sintomas` | Lista sintomas |
| `GET` | `/api/perguntas-alerta` | Lista perguntas de alerta |
| `POST` | `/api/classificar` | Classifica prioridade |
| `POST` | `/api/registrar` | Registra paciente |
| `GET` | `/api/fila` | Consulta fila de atendimento |
| `POST` | `/api/chamar-proximo` | Chama próximo paciente |
| `POST` | `/api/finalizar` | Finaliza atendimento |
| `GET` | `/api/pacientes` | Consulta histórico |

### Médicos e plantão

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/medicos` | Lista médicos |
| `POST` | `/api/medicos` | Cadastra médico |
| `PUT` | `/api/medicos/:id` | Atualiza médico |
| `DELETE` | `/api/medicos/:id` | Remove médico |
| `GET` | `/api/plantao` | Consulta plantão |
| `POST` | `/api/plantao` | Atualiza plantão |

### Exemplo de requisição

**`POST /api/registrar`**

Requisição:

```json
{
  "nome": "João Silva",
  "idade": 45,
  "genero": "Masculino",
  "comorbidades": ["Hipertensão"],
  "motivo": "Dor torácica",
  "sintomas": ["Falta de ar", "Sudorese"],
  "dor": 8,
  "alertas": ["dor_peito"]
}
```

Resposta (`201 Created`):

```json
{
  "senha": "U-001",
  "prioridade": "Urgente",
  "posicaoFila": 1
}
```

> Os exemplos representam o formato esperado de uma integração. Os nomes das propriedades e os valores devem corresponder à implementação atual do backend.

## 💾 Armazenamento de dados

Atualmente, o sistema utiliza arquivos JSON para persistência local das informações.

| Arquivo | Responsabilidade |
|---|---|
| `queue.json` | Armazenamento da fila de atendimento |
| `patients.json` | Histórico de pacientes |
| `staff.json` | Cadastro de profissionais |
| `counter.json` | Controle de senhas |

Essa abordagem mantém a implementação simples e dispensa a configuração de um banco de dados externo.

## 🚀 Melhorias futuras

- [ ] Implementação de autenticação e autorização.
- [ ] Integração com PostgreSQL.
- [ ] Atualização da fila em tempo real com WebSockets.
- [ ] Dashboard com indicadores de atendimento.
- [ ] Histórico com filtros e relatórios.
- [ ] Implementação de testes automatizados.
- [ ] Dockerização da aplicação.
- [ ] Aprimoramento da responsividade.

## ⚠️ Aviso

O VitaTriagem é um projeto educacional e demonstrativo.

A classificação de prioridades utiliza regras predefinidas e não substitui avaliação médica profissional, protocolos clínicos oficiais ou sistemas validados para utilização em unidades de saúde.

**Não utilize dados pessoais ou informações médicas reais nesta versão demonstrativa.**

## 👨‍💻 Créditos

Desenvolvido para a **Feira de Ciências • 2026**.

<p align="center">
  <strong>VitaTriagem © 2026</strong>
  <br />
  <sub>Organização, tecnologia e cuidado.</sub>
</p>