# VitaTriagem

Sistema web simples de **triagem de pacientes** para totens/recepção, com classificação de prioridade, painel de senhas e gestão de médicos em plantão.

Projeto feito em **Node.js + Express** no backend e **HTML/CSS/JavaScript** no frontend (sem framework), ideal para estudos, portfólio e demonstrações.

## Funcionalidades

- **Triagem do paciente** (`/triagem.html`)
  - Cadastro inicial (nome, gênero, idade/comorbidades)
  - Seleção de motivo e sintomas
  - Escala de dor
  - Perguntas de alerta
  - Classificação automática de prioridade (vermelho, laranja, amarelo, verde)
  - Geração de senha e envio para a fila

- **Painel de atendimento** (`/senhas.html`)
  - Visualização da fila de espera e pacientes chamados
  - Chamada do próximo paciente por prioridade
  - Finalização de atendimento

- **Plantão médico** (`/plantao.html`)
  - Visualização dos médicos cadastrados
  - Filtro por status (ativo, pausa, folga) e busca
  - Alteração rápida de status (colocar em plantão / pausa / folga)
  - Resumo de quantos médicos estão em plantão

- **Gestão de médicos** (`/medicos.html`)
  - Cadastro de médicos
  - Edição e remoção
  - Campos: nome, CRM, especialidade, sala/consultório, telefone/ramal, turno, status e observações

## Tecnologias

- **Backend:** Node.js, Express, CORS
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Persistência:** arquivos JSON locais (`queue.json`, `patients.json`, `staff.json`, `counter.json`)

## Estrutura do projeto

```text
.
├── back/
│   ├── server.js                # API e servidor Express
│   ├── package.json
│   ├── queue.json               # Fila atual (gerado/atualizado em runtime)
│   ├── patients.json            # Histórico de atendimentos
│   ├── staff.json               # Cadastro de médicos/plantão
│   ├── counter.json             # Contador de senhas
│   └── src/
│       ├── data/
│       │   └── queueManager.js  # Leitura/escrita dos arquivos JSON
│       └── services/
│           └── triageService.js # Regras de classificação de prioridade
└── front/
    ├── index.html               # Página inicial
    ├── triagem.html             # Fluxo de triagem
    ├── senhas.html              # Painel de senhas/chamadas
    ├── plantao.html             # Visualização/controle do plantão
    ├── medicos.html             # Cadastro e gestão de médicos
    └── style.css                # Estilos globais
```

## Como executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) (recomendado 18+)

### 1. Instalar dependências
No terminal:

```bash
cd back
npm install
```

### 2. Iniciar o servidor
Ainda na pasta `back`:

```bash
npm start
```

O servidor sobe por padrão em:

- `http://localhost:8080`

### 3. Acessar no navegador
- Início: `http://localhost:8080/index.html`
- Triagem: `http://localhost:8080/triagem.html`
- Painel de senhas: `http://localhost:8080/senhas.html`
- Plantão médico: `http://localhost:8080/plantao.html`
- Gestão de médicos: `http://localhost:8080/medicos.html`

## API (principais rotas)

### Triagem / fila
- `GET /api/motivos` — lista motivos de atendimento
- `GET /api/sintomas` — lista sintomas
- `GET /api/perguntas-alerta` — lista perguntas de alerta
- `POST /api/classificar` — classifica prioridade com base nos dados
- `POST /api/registrar` — registra paciente e adiciona na fila
- `GET /api/fila` — retorna fila atual (`waiting` e `called`)
- `POST /api/chamar-proximo` — chama próximo paciente por prioridade
- `POST /api/finalizar` — finaliza atendimento de um paciente chamado
- `GET /api/pacientes` — histórico de atendimentos

### Médicos / plantão
- `GET /api/medicos` — lista médicos
- `POST /api/medicos` — cadastra médico
- `PUT /api/medicos/:id` — atualiza médico
- `DELETE /api/medicos/:id` — remove médico
- `GET /api/plantao` — lista estado atual do plantão (médicos)
- `POST /api/plantao` — salva uma lista de médicos (substituição em lote)

## Observações

- Os dados são salvos em arquivos `.json` locais (persistência simples para protótipo).
- O projeto não possui autenticação (ideal apenas para ambiente local/demonstração).
- A classificação de prioridade é baseada em regras e **não substitui avaliação médica profissional**.

## Melhorias futuras (ideias)

- Autenticação para área administrativa
- Banco de dados (SQLite/PostgreSQL)
- Histórico com filtros e relatórios
- WebSocket para atualização em tempo real do painel
- Testes automatizados
- Dockerização

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` se desejar adicionar uma.