const express = require("express");
const cors = require("cors");
const path = require("path");
const crypto = require("crypto");
const {
  loadQueue,
  saveQueue,
  getNextPasswordNumber,
  loadStaff,
  saveStaff,
  savePatientToHistory,
  loadPatients
} = require("./src/data/queueManager");
const { calcularPrioridade, calcularCondicoes, buscarMedlinePlus } = require("./src/services/triageService");

const app = express();
const PORT = process.env.PORT || 8080;

const MOTIVOS = [
  "Dor no peito",
  "Febre alta",
  "Falta de ar",
  "Dor abdominal",
  "Vômito persistente",
  "Tontura ou desmaio",
  "Corte profundo",
  "Fratura suspeita",
  "Queimadura",
  "Dor de cabeça intensa",
  "Outro"
];

const SINTOMAS = [
  { id: "febre", nome: "Febre", prioridade: "amarelo" },
  { id: "tosse", nome: "Tosse", prioridade: "verde" },
  { id: "dorCabeca", nome: "Dor de cabeça", prioridade: "verde" },
  { id: "dorPeito", nome: "Dor no peito", prioridade: "vermelho" },
  { id: "faltaAr", nome: "Falta de ar / dificuldade para respirar", prioridade: "vermelho" },
  { id: "dorAbdominal", nome: "Dor abdominal", prioridade: "amarelo" },
  { id: "nausea", nome: "Nausea", prioridade: "verde" },
  { id: "vomito", nome: "Vomito", prioridade: "amarelo" },
  { id: "diarreia", nome: "Diarreia", prioridade: "verde" },
  { id: "tontura", nome: "Tontura / desmaio", prioridade: "laranja" },
  { id: "fraqueza", nome: "Fraqueza intensa", prioridade: "amarelo" },
  { id: "coriza", nome: "Coriza / congestão nasal", prioridade: "verde" },
  { id: "dorGarganta", nome: "Dor de garganta", prioridade: "verde" },
  { id: "dorCorpo", nome: "Dor no corpo", prioridade: "verde" },
  { id: "confusao", nome: "Confusão mental", prioridade: "vermelho" },
  { id: "sangramento", nome: "Sangramento", prioridade: "vermelho" },
  { id: "outro", nome: "Outro sintoma", prioridade: "verde" }
];

const PERGUNTAS_ALERTA = [
  { id: "dificuldadeRespirar", texto: "Você está com dificuldade para respirar agora?" },
  { id: "pioraRapida", texto: "Seus sintomas pioraram rapidamente nas últimas horas?" },
  { id: "sangramentoIntenso", texto: "O sangramento é intenso ou não para?" }
];

app.use(cors());
app.use(express.json());
// Servir frontend com charset UTF-8 para evitar problemas de acentuação
app.use(express.static(path.join(__dirname, "../front"), {
  setHeaders(res, filePath) {
    if (filePath.endsWith(".html")) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
    } else if (filePath.endsWith(".css")) {
      res.setHeader("Content-Type", "text/css; charset=utf-8");
    } else if (filePath.endsWith(".js")) {
      res.setHeader("Content-Type", "application/javascript; charset=utf-8");
    }
  }
}));

app.get("/api/motivos", (req, res) => {
  res.json(MOTIVOS);
});

app.get("/api/sintomas", (req, res) => {
  res.json(SINTOMAS);
});

app.get("/api/perguntas-alerta", (req, res) => {
  res.json(PERGUNTAS_ALERTA);
});

app.post("/api/login", (req, res) => {
  const nome = String(req.body.nome || "").trim().toLowerCase();
  const senhaStr = String(req.body.senha ?? "").trim();
  const staff = loadStaff();
  const usuario = staff.find(s => String(s.nome || "").toLowerCase() === nome && String(s.id) === senhaStr);
  if (usuario) {
    res.json({ success: true, usuario });
  } else {
    res.status(401).json({ success: false, message: "Médico ou senha inválidos" });
  }
});

app.post("/api/classificar", async (req, res) => {
  try {
    const { nome, genero, idade, isIdoso, temComorbidades, sintomas = [], alertas = {}, nivelDor = 0 } = req.body;

    const nomeLimpo = String(nome || "").trim();
    const generosValidos = ["Masculino", "Feminino", "Outro"];
    if (!nomeLimpo) {
      return res.status(400).json({ erro: "Nome é obrigatório." });
    }
    if (!generosValidos.includes(genero)) {
      return res.status(400).json({ erro: "Gênero inválido." });
    }

    const prioridade = calcularPrioridade(sintomas, alertas, nivelDor, isIdoso, temComorbidades);
    const condicoes = calcularCondicoes(sintomas);

    let resultadoWeb = null;
    if (condicoes.length > 0) {
      resultadoWeb = await buscarMedlinePlus(condicoes[0].busca);
    }

    const dorNum = Number(nivelDor) || 0;
    const sintomasArr = Array.isArray(sintomas) ? sintomas : [];
    const paciente = {
      nome: nomeLimpo,
      genero,
      idade: idade === "" || idade === undefined || idade === null ? null : Number(idade),
      isIdoso: Boolean(isIdoso),
      temComorbidades: Boolean(temComorbidades),
      sintomas: sintomasArr,
      alertas: alertas && typeof alertas === "object" ? alertas : {},
      nivelDor: dorNum,
      prioridade,
      condicoesPossiveis: condicoes
    };

    res.json({
      prioridade,
      mensagem: "Paciente classificado com sucesso!",
      condicoesPossiveis: condicoes,
      informacaoWeb: resultadoWeb
    });
  } catch (err) {
    console.error("Erro em /api/classificar:", err);
    res.status(500).json({ erro: "Erro na triagem.", detalhes: err.message });
  }
});

app.post("/api/registrar", async (req, res) => {
  try {
    const {
      nome,
      genero,
      idade,
      isIdoso,
      temComorbidades,
      sintomas = [],
      alertas = {},
      nivelDor = 0,
      prioridade,
      condicoesPossiveis = []
    } = req.body;

    const nomeLimpo = String(nome || "").trim();
    if (!nomeLimpo) {
      return res.status(400).json({ erro: "Nome é obrigatório." });
    }

    const nextNum = getNextPasswordNumber();
    const senha = "N" + String(nextNum).padStart(3, "0");
    const queue = loadQueue();
    if (!queue.waiting) queue.waiting = [];
    if (!queue.called) queue.called = [];

    const triageTimestamp = new Date().toISOString();
    queue.waiting.push({
      senha,
      nome: nomeLimpo,
      genero: genero || "",
      idade: idade === "" || idade === undefined || idade === null ? null : Number(idade),
      isIdoso: Boolean(isIdoso),
      temComorbidades: Boolean(temComorbidades),
      sintomas: Array.isArray(sintomas) ? sintomas : [],
      alertas: alertas && typeof alertas === "object" ? alertas : {},
      nivelDor: Number(nivelDor) || 0,
      prioridade: prioridade || "verde",
      condicoesPossiveis: Array.isArray(condicoesPossiveis) ? condicoesPossiveis : [],
      timestamp: triageTimestamp,
      situacao: "Aguardando"
    });
    saveQueue(queue);

    savePatientToHistory({
      senha,
      nome: nomeLimpo,
      genero: genero || "",
      idade: idade === "" || idade === undefined || idade === null ? null : Number(idade),
      isIdoso: Boolean(isIdoso),
      temComorbidades: Boolean(temComorbidades),
      sintomas: Array.isArray(sintomas) ? sintomas : [],
      alertas: alertas && typeof alertas === "object" ? alertas : {},
      nivelDor: Number(nivelDor) || 0,
      prioridade: prioridade || "verde",
      motivo: "",
      timestamp: triageTimestamp
    });

    let titulo = "";
    let mensagem = "";
    if (prioridade === "vermelho") {
      titulo = "ATENÇÃO: CASO GRAVE";
      mensagem = `Senha ${senha}. Procure a sala de emergência imediatamente.`;
    } else if (prioridade === "laranja") {
      titulo = "PRIORIDADE ALTA";
      mensagem = `Senha ${senha}. Aguarde na recepção para atendimento prioritário.`;
    } else if (prioridade === "amarelo") {
      titulo = "PRIORIDADE MÉDIA";
      mensagem = `Senha ${senha}. Aguarde no hall, será atendido em breve.`;
    } else {
      titulo = "ATENDIMENTO PADRÃO";
      mensagem = `Senha ${senha}. Aguarde no hall para atendimento.`;
    }

    res.json({
      senha,
      prioridade,
      condicoesPossiveis,
      mensagemFinal: { titulo, mensagem }
    });
  } catch (err) {
    console.error("Erro em /api/registrar:", err);
    res.status(500).json({ erro: "Erro ao registrar paciente.", detalhe: err && err.message ? err.message : String(err) });
  }
});

app.post("/api/paciente", (req, res) => {
  try {
    const body = req.body || {};
    const nome = String(body.nome || "").trim();
    const idadeRaw = body.idade;
    const idade = Number(idadeRaw);
    const genero = String(body.genero || "").trim();
    const nivelDorRaw = body.nivelDor !== undefined ? body.nivelDor : body.nivel_dor;
    const nivelDorMissing = nivelDorRaw === undefined || nivelDorRaw === null || nivelDorRaw === "";
    const nivelDorNum = Number(nivelDorRaw);
    const nivelDor = nivelDorMissing ? 0 : (Number.isFinite(nivelDorNum) ? Math.max(0, Math.min(10, nivelDorNum)) : NaN);

    let sintomasRaw = body.sintomas;
    let sintomas = [];
    if (Array.isArray(sintomasRaw)) {
      sintomas = sintomasRaw.map(s => String(s).trim()).filter(Boolean);
    } else if (typeof sintomasRaw === "string") {
      sintomas = sintomasRaw.split(",").map(s => s.trim()).filter(Boolean);
    } else if (sintomasRaw != null) {
      const s = String(sintomasRaw).trim();
      if (s) sintomas = [s];
    }

    const generosValidos = ["Masculino", "Feminino", "Outro", "Prefiro não informar"];
    if (!nome) {
      return res.status(400).json({ erro: "Nome é obrigatório." });
    }
    if (idadeRaw === undefined || idadeRaw === null || idadeRaw === "" || !Number.isFinite(idade) || idade < 0 || idade > 120) {
      return res.status(400).json({ erro: "Idade é obrigatória e deve ser um número entre 0 e 120." });
    }
    if (!generosValidos.includes(genero)) {
      return res.status(400).json({ erro: "Gênero inválido. Use: Masculino, Feminino, Outro ou Prefiro não informar." });
    }
    if (sintomas.length < 1) {
      return res.status(400).json({ erro: "Informe ao menos 1 sintoma." });
    }
    if (!Number.isFinite(nivelDor) || nivelDor < 0 || nivelDor > 10) {
      return res.status(400).json({ erro: "Nível de dor deve ser um número entre 0 e 10." });
    }

    const sintomasNorm = sintomas.map(s =>
      s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "")
    );
    const isRedFlag = sintomasNorm.some(s =>
      s.includes("dorpeito") ||
      s.includes("dornopeito") ||
      s.includes("faltadear") ||
      s.includes("faltadeares") ||
      s.includes("dificuldaderespir") ||
      s.includes("dispneia") ||
      s === "confusao" || s.includes("confusaomental") ||
      s === "desmaio" || s.includes("desmaio") || s.includes("inconscien")
    );

    let prioridade;
    let nivelPrioridade;
    if (isRedFlag) {
      prioridade = "vermelho";
      nivelPrioridade = 1;
    } else if (nivelDor >= 7) {
      prioridade = "amarelo";
      nivelPrioridade = 3;
    } else {
      prioridade = "verde";
      nivelPrioridade = 4;
    }
    const cor = prioridade;

    const senha = "A" + String(getNextPasswordNumber()).padStart(3, "0");
    const timestamp = new Date().toISOString();
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

    const paciente = {
      id,
      nome,
      senha,
      prioridade,
      cor: prioridade,
      nivelPrioridade,
      status: "waiting",
      situacao: "Aguardando",
      timestamp,
      sintomas,
      nivelDor,
      idade,
      genero,
      motivo: sintomas.join(", ")
    };

    const queue = loadQueue();
    if (!queue.waiting) queue.waiting = [];
    if (!queue.called) queue.called = [];
    queue.waiting.push({
      id,
      senha,
      nome,
      genero,
      idade,
      isIdoso: false,
      temComorbidades: false,
      sintomas,
      alertas: {},
      nivelDor,
      prioridade,
      cor,
      nivelPrioridade,
      condicoesPossiveis: [],
      situacao: "Aguardando",
      timestamp,
      motivo: sintomas.join(", ")
    });
    saveQueue(queue);

    savePatientToHistory({
      id,
      senha,
      nome,
      genero,
      idade,
      sintomas,
      alertas: {},
      nivelDor,
      prioridade,
      motivo: sintomas.join(", "),
      timestamp
    });

    return res.status(201).json({
      ok: true,
      id,
      nome,
      senha,
      prioridade,
      cor,
      nivelDor,
      sintomas,
      idade,
      genero,
      timestamp,
      paciente: {
        id,
        nome,
        senha,
        prioridade,
        cor,
        nivelDor,
        sintomas,
        idade,
        genero,
        timestamp
      }
    });
  } catch (err) {
    console.error("Erro em /api/paciente:", err);
    return res.status(500).json({ erro: "Erro ao registrar paciente.", detalhe: err && err.message ? err.message : String(err) });
  }
});

function normalizeStaffItem(s, idx = 0) {
  const nome = String(s?.nome || "").trim();
  const statusRaw = String(s?.status || (s?.ativo ? "ativo" : "folga")).toLowerCase().trim();
  const statusMap = {
    ativo: "plantao",
    plantao: "plantao",
    "em plantao": "plantao",
    "em plantão": "plantao",
    pausa: "pausa",
    "em pausa": "pausa",
    intervalo: "pausa",
    folga: "ausente",
    ausente: "ausente",
    inativo: "ausente"
  };
  const status = statusMap[statusRaw] || "ausente";
  const idNum = Number(s?.id);
  const id = Number.isFinite(idNum) && idNum > 0 ? idNum : Date.now() + idx;
  return {
    id,
    nome,
    especialidade: String(s?.especialidade || "").trim(),
    crm: String(s?.crm || "").trim(),
    sala: String(s?.sala || "").trim(),
    telefone: String(s?.telefone || "").trim(),
    turno: String(s?.turno || "").trim(),
    observacoes: String(s?.observacoes || "").trim(),
    status,
    ativo: status === "plantao"
  };
}

function getStaffSafe() {
  return loadStaff().map((s, i) => normalizeStaffItem(s, i)).filter(s => s.nome);
}

app.get("/api/medicos", (req, res) => {
  res.json(getStaffSafe());
});

app.get("/api/medicos/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = getStaffSafe().find(m => Number(m.id) === id);
  if (!item) return res.status(404).json({ erro: "Médico não encontrado." });
  res.json(item);
});

app.post("/api/medicos", (req, res) => {
  const staff = getStaffSafe();
  const body = req.body || {};
  const nome = String(body.nome || "").trim();
  if (!nome) return res.status(400).json({ erro: "Informe o nome do médico." });
  const item = normalizeStaffItem({ ...body, id: Date.now() }, 0);
  // evita colisão simples
  if (staff.some(s => Number(s.id) === item.id)) item.id = item.id + Math.floor(Math.random() * 1000);
  staff.push(item);
  saveStaff(staff);
  res.status(201).json(item);
});

app.put("/api/medicos/:id", (req, res) => {
  const staff = getStaffSafe();
  const id = Number(req.params.id);
  const idx = staff.findIndex(m => Number(m.id) === id);
  if (idx === -1) return res.status(404).json({ erro: "Médico não encontrado." });
  const nome = String((req.body || {}).nome ?? staff[idx].nome).trim();
  if (!nome) return res.status(400).json({ erro: "Informe o nome do médico." });
  const updated = normalizeStaffItem({ ...staff[idx], ...(req.body || {}), id }, 0);
  staff[idx] = updated;
  saveStaff(staff);
  res.json(updated);
});

app.delete("/api/medicos/:id", (req, res) => {
  const staff = getStaffSafe();
  const id = Number(req.params.id);
  const next = staff.filter(m => Number(m.id) !== id);
  if (next.length === staff.length) return res.status(404).json({ erro: "Médico não encontrado." });
  saveStaff(next);
  res.json({ success: true });
});

app.get("/api/plantao", (req, res) => {
  res.json(getStaffSafe());
});

app.post("/api/plantao", (req, res) => {
  const staff = Array.isArray(req.body) ? req.body : (Array.isArray(req.body?.medicos) ? req.body.medicos : null);
  if (!staff) return res.status(400).json({ erro: "Formato inválido. Envie uma lista de médicos." });
  const normalized = staff.map((s, i) => normalizeStaffItem(s, i)).filter(s => s.nome);
  saveStaff(normalized);
  res.json({ success: true, total: normalized.length });
});

app.get("/api/fila", (req, res) => {
  const queue = loadQueue();
  res.json(queue);
});

app.get("/api/pacientes", (req, res) => {
  const pacientes = loadPatients();
  res.json(pacientes);
});

app.post("/api/chamar-proximo", (req, res) => {
  const queue = loadQueue();
  if (!queue.waiting) queue.waiting = [];
  if (!queue.called) queue.called = [];
  if (queue.waiting.length === 0) {
    return res.status(400).json({ erro: "Nenhum paciente aguardando." });
  }
  const prioridades = ["vermelho", "laranja", "amarelo", "verde"];
  let bestIdx = 0;
  for (let i = 1; i < queue.waiting.length; i++) {
    const pCur = String(queue.waiting[i].prioridade || "verde").toLowerCase();
    const pBest = String(queue.waiting[bestIdx].prioridade || "verde").toLowerCase();
    if (prioridades.indexOf(pCur) < prioridades.indexOf(pBest)) bestIdx = i;
  }
  const atendido = { ...queue.waiting.splice(bestIdx, 1)[0], situacao: "Chamado" };
  delete atendido.alertasAtivos;
  queue.called.push(atendido);
  saveQueue(queue);
  res.json({ atendido });
});

app.post("/api/finalizar", (req, res) => {
  const queue = loadQueue();
  if (!queue.called) queue.called = [];
  const { senha } = req.body || {};
  const index = queue.called.findIndex(p => p.senha === senha);
  if (index === -1) {
    return res.status(404).json({ erro: "Paciente não está na lista de chamados." });
  }
  const p = queue.called[index];
  queue.called.splice(index, 1);
  saveQueue(queue);

  savePatientToHistory({
    senha: p.senha,
    nome: p.nome,
    genero: p.genero,
    prioridade: p.prioridade,
    motivo: p.motivo || "",
    timestamp: p.timestamp || null
  });

  res.json({ success: true });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`VitaTriagem rodando na porta ${PORT}`);
});