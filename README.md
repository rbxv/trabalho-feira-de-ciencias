# 🏥 VitaTriagem

\<p align="center">
&#x20; \<strong>Sistema de triagem e gerenciamento de atendimentos médicos\</strong>
&#x20; \<br />
&#x20; Uma solução web para organização de pacientes, classificação de prioridades e gerenciamento de plantões.
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express-000000?style=for-the-badge\&logo=express\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" />
\</p>

---

## 📖 Sobre

O **VitaTriagem** é um sistema web desenvolvido para simular o gerenciamento do fluxo de atendimento de uma unidade de saúde.

A aplicação reúne ferramentas para realizar a triagem inicial de pacientes, classificar prioridades de atendimento, administrar filas de espera e gerenciar profissionais médicos em plantão.

O projeto utiliza uma arquitetura separada entre frontend e backend, com uma API REST responsável pelo processamento e gerenciamento dos dados.

## ✨ Funcionalidades

### 🩺 Triagem de pacientes

- Cadastro de informações do paciente.
- Identificação de idade, gênero e comorbidades.
- Seleção de motivos de atendimento e sintomas.
- Registro da intensidade da dor.
- Questionário de sinais de alerta.
- Classificação automática de prioridade.
- Geração de senha para atendimento.
- Encaminhamento automático para a fila.

### 🎫 Painel de atendimento

- Visualização da fila de espera.
- Acompanhamento de pacientes chamados.
- Chamada do próximo paciente por prioridade.
- Finalização de atendimentos.
- Organização do fluxo de atendimento.

### 👨‍⚕️ Plantão médico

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

## 🖥️ Tecnologias

| Tecnologia | Utilização                            |
| ---------- | ------------------------------------- |
| Node.js    | Ambiente de execução do backend       |
| Express.js | Construção do servidor e API          |
| CORS       | Controle de comunicação entre origens |
| HTML5      | Estrutura da interface                |
| CSS3       | Estilização                           |
| JavaScript | Interatividade e lógica               |
| JSON       | Armazenamento local de dados          |

## 🏗️ Arquitetura

O projeto é dividido em duas partes principais:

- **Backend:** responsável pelas regras de negócio, processamento das requisições e persistência dos dados.
- **Frontend:** responsável pela interface e interação com o usuário.

A comunicação acontece por meio de endpoints HTTP disponibilizados pela API REST.

## 📂 Estrutura de diretórios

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
│   ├── queue.json
│   ├── patients.json
│   ├── staff.json
│   └── counter.json
│
├── front/
│   ├── index.html
│   ├── triagem.html
│   ├── senhas.html
│   ├── plantao.html
│   ├── medicos.html
│   └── style.css
│
└── README.md
```

## ⚙️ Instalação e execução

### Requisitos

- Node.js 18 ou superior.
- npm.

### 1. Clonar o repositório

```bash
git clone https://github.com/rbxv/trabalho-feira-de-ciencias.git
```

### 2. Entrar na pasta do backend

```bash
cd trabalho-feira-de-ciencias/back
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Inicializar o servidor

```bash
npm start
```

### 5. Acessar a aplicação

Após iniciar o servidor, acesse:

| Página            | URL                                                                      |
| ----------------- | ------------------------------------------------------------------------ |
| Página inicial    | [http://localhost:8080/index.html](http://localhost:8080/index.html)     |
| Triagem           | [http://localhost:8080/triagem.html](http://localhost:8080/triagem.html) |
| Painel de senhas  | [http://localhost:8080/senhas.html](http://localhost:8080/senhas.html)   |
| Plantão médico    | [http://localhost:8080/plantao.html](http://localhost:8080/plantao.html) |
| Gestão de médicos | [http://localhost:8080/medicos.html](http://localhost:8080/medicos.html) |

## 🔌 API REST

### Triagem e pacientes

| Método | Endpoint                | Descrição                    |
| ------ | ----------------------- | ---------------------------- |
| `GET`  | `/api/motivos`          | Lista motivos de atendimento |
| `GET`  | `/api/sintomas`         | Lista sintomas               |
| `GET`  | `/api/perguntas-alerta` | Lista perguntas de alerta    |
| `POST` | `/api/classificar`      | Classifica prioridade        |
| `POST` | `/api/registrar`        | Registra paciente            |
| `GET`  | `/api/fila`             | Consulta fila de atendimento |
| `POST` | `/api/chamar-proximo`   | Chama próximo paciente       |
| `POST` | `/api/finalizar`        | Finaliza atendimento         |
| `GET`  | `/api/pacientes`        | Consulta histórico           |

### Médicos e plantão

| Método   | Endpoint           | Descrição        |
| -------- | ------------------ | ---------------- |
| `GET`    | `/api/medicos`     | Lista médicos    |
| `POST`   | `/api/medicos`     | Cadastra médico  |
| `PUT`    | `/api/medicos/:id` | Atualiza médico  |
| `DELETE` | `/api/medicos/:id` | Remove médico    |
| `GET`    | `/api/plantao`     | Consulta plantão |
| `POST`   | `/api/plantao`     | Atualiza plantão |

## 💾 Armazenamento

Atualmente, o VitaTriagem utiliza arquivos JSON para persistência local:

- `queue.json`: dados da fila.
- `patients.json`: histórico de pacientes.
- `staff.json`: cadastro de profissionais.
- `counter.json`: controle de senhas.

Essa implementação mantém a estrutura simples e dispensa a configuração de um banco de dados externo.

## 🚀 Melhorias futuras

- [ ] Implementação de autenticação e autorização.
- [ ] Integração com PostgreSQL.
- [ ] Atualização da fila em tempo real com WebSockets.
- [ ] Dashboard com indicadores de atendimento.
- [ ] Histórico com filtros e relatórios.
- [ ] Testes automatizados.
- [ ] Dockerização da aplicação.
- [ ] Aprimoramento da responsividade.

## ⚠️ Aviso

O VitaTriagem é um projeto educacional e demonstrativo.

A classificação de prioridade utiliza regras predefinidas e não substitui avaliação médica profissional, protocolos clínicos oficiais ou sistemas validados para uso em unidades de saúde.

## 📄 Licença

Distribuído sob a licença MIT. Consulte o arquivo `LICENSE` para obter mais informações.

---

\<p align="center">
&#x20; Desenvolvido para a Feira de Ciências.
&#x20; \<br />
&#x20; \<strong>VitaTriagem © 2026\</strong>
\</p>
