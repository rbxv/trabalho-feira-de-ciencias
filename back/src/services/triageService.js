const CONDICOES = [
    { id: "resfriado", nome: "Resfriado comum", busca: "common cold", sintomas: ["coriza", "narizEntupido", "espirros", "dorGarganta", "tosse", "cansaco"] },
    { id: "gripe", nome: "Gripe", busca: "influenza flu", sintomas: ["febre", "tosse", "dorCabeca", "dorMuscular", "calafrios", "cansaco", "dorGarganta"] },
    { id: "infeccaoRespiratoria", nome: "Infecção respiratória", busca: "respiratory infections", sintomas: ["tosse", "febre", "dorGarganta", "coriza", "faltaAr", "cansaco"] },
    { id: "sinusite", nome: "Sinusite", busca: "sinusitis", sintomas: ["dorCabeca", "narizEntupido", "coriza", "dorGarganta"] },
    { id: "amigdalite", nome: "Amigdalite", busca: "tonsillitis", sintomas: ["dorGarganta", "febre", "dorCabeca"] },
    { id: "gastroenterite", nome: "Gastroenterite", busca: "gastroenteritis", sintomas: ["diarreia", "vomito", "nausea", "dorAbdominal", "febre", "fraqueza"] },
    { id: "enxaqueca", nome: "Enxaqueca", busca: "migraine", sintomas: ["dorCabeca", "nausea", "vomito", "visaoAlterada", "tontura"] },
    { id: "alergia", nome: "Alergia", busca: "allergies", sintomas: ["coceira", "espirros", "coriza", "vermelhidao", "inchaco", "alergia"] },
    { id: "dorMuscular", nome: "Dor muscular", busca: "muscle pain", sintomas: ["dorMuscular", "dorCostas", "cansaco"] },
    { id: "dorArticular", nome: "Dor articular", busca: "joint pain", sintomas: ["dorArticulacoes", "inchaco", "dorMuscular"] },
    { id: "infeccaoOuvido", nome: "Infecção de ouvido", busca: "ear infection", sintomas: ["dorOuvido", "febre", "dorCabeca"] },
    { id: "problemaPele", nome: "Problema de pele", busca: "skin conditions", sintomas: ["coceira", "vermelhidao", "inchaco", "alergia"] },
    { id: "desidratacao", nome: "Desidratação", busca: "dehydration", sintomas: ["fraqueza", "tontura", "vomito", "diarreia", "cansaco"] },
    { id: "infeccao", nome: "Infecção", busca: "infection", sintomas: ["febre", "calafrios", "fraqueza", "cansaco"] }
];

async function buscarMedlinePlus(termo) {
    try {
        const url = `https://wsearch.nlm.nih.gov/ws/query?db=healthTopics&term=${encodeURIComponent(termo)}&retmax=1&rettype=brief`;
        const resposta = await fetch(url);
        if (!resposta.ok) return null;
        const xml = await resposta.text();
        const urlMatch = xml.match(/<document[^>]+url="([^"]+)"/i);
        const titleMatch = xml.match(/<content[^>]+name="title"[^>]*>([\s\S]*?)<\/content>/i);
        const summaryMatch = xml.match(/<content[^>]+name="fullSummary"[^>]*>([\s\S]*?)<\/content>/i);
        if (!urlMatch) return null;
        return {
            titulo: titleMatch ? titleMatch[1].replace(/<[^>]*>/g, " ").trim() : termo,
            resumo: summaryMatch ? summaryMatch[1].replace(/<[^>]*>/g, " ").trim() : "",
            url: urlMatch[1]
        };
    } catch (err) {
        return null;
    }
}

function calcularPrioridade(sintomas = [], alertas = {}, intensidadeDor = 0, isIdoso = false, temComorbidades = false) {
    const alertasAtivos = Object.entries(alertas || {})
        .filter(([_, valor]) => String(valor).toLowerCase() === "sim")
        .map(([id]) => id);

    const temFaltaAr = sintomas.includes("faltaAr");
    const temSangramento = sintomas.includes("sangramento");
    const temDesmaio = sintomas.includes("desmaio");
    const temDorPeito = sintomas.includes("dorPeito");

    const temDificuldadeRespirarAlerta = alertasAtivos.includes("dificuldadeRespirar");
    const temSangramentoIntensoAlerta = alertasAtivos.includes("sangramentoIntenso");
    const temPioraRapida = alertasAtivos.includes("pioraRapida");

    const dorNum = Number(intensidadeDor) || 0;

    if (temFaltaAr && temDificuldadeRespirarAlerta) return "vermelho";
    if (temSangramento && temSangramentoIntensoAlerta) return "vermelho";
    if (temDorPeito && (temFaltaAr || temPioraRapida)) return "vermelho";
    if (temDesmaio && (dorNum >= 9 || temPioraRapida)) return "vermelho";


    if (dorNum >= 8) return "amarelo"; // Aumentou de 7 para 8
    if (temFaltaAr || temDorPeito || temSangramento || temDesmaio) {

        if (alertasAtivos.length >= 1 || dorNum >= 5) return "amarelo";
    }
    if (alertasAtivos.length >= 2) return "amarelo"; // Precisa de pelo menos 2 alertas

    if (isIdoso && (dorNum >= 6 || sintomas.length >= 4)) return "amarelo";
    if (temComorbidades && (dorNum >= 6 || sintomas.length >= 4)) return "amarelo";


    return "verde";
}

function calcularCondicoes(sintomas) {
    return CONDICOES
        .map(condicao => {
            const correspondencias = condicao.sintomas.filter(s => sintomas.includes(s));
            return {
                ...condicao,
                correspondencias,
                pontuacao: correspondencias.length
            };
        })
        .filter(c => c.correspondencias.length > 0)
        .sort((a, b) => b.pontuacao - a.pontuacao)
        .slice(0, 3);
}

module.exports = { calcularPrioridade, calcularCondicoes, buscarMedlinePlus };

