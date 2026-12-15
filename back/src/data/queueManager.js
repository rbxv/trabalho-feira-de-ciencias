const fs = require("fs");
const path = require("path");
const QUEUE_FILE = path.join(__dirname, "../../queue.json");
const COUNTER_FILE = path.join(__dirname, "../../counter.json");
const STAFF_FILE = path.join(__dirname, "../../staff.json");
const PATIENTS_FILE = path.join(__dirname, "../../patients.json");

function loadJSON(filePath, defaultValue) {
    try {
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, "utf8").trim();
            if (!data) return defaultValue;
            return JSON.parse(data);
        }
    } catch (err) {
        console.error(`Erro ao carregar ${filePath}:`, err);
    }
    return defaultValue;
}

function saveJSON(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
        return true;
    } catch (err) {
        console.error(`Erro ao salvar ${filePath}:`, err);
        return false;
    }
}

function loadQueue() {
    return loadJSON(QUEUE_FILE, { waiting: [], called: [] });
}

function saveQueue(queue) {
    return saveJSON(QUEUE_FILE, queue);
}

function getNextPasswordNumber() {
    let currentData = loadJSON(COUNTER_FILE, { lastNumber: 0 });
    const nextNumber = currentData.lastNumber + 1;
    saveJSON(COUNTER_FILE, { lastNumber: nextNumber });
    return nextNumber;
}

function loadStaff() {
    return loadJSON(STAFF_FILE, [
        { id: 1, nome: "Dr. Ricardo Alencar", especialidade: "Clínica Geral / Emergência", sala: "Sala 01", ativo: true },
        { id: 2, nome: "Dra. Camila Souza", especialidade: "Pediatria", sala: "Sala 02", ativo: true },
        { id: 3, nome: "Dr. Marcos Lima", especialidade: "Ortopedia", sala: "Sala 03", ativo: true }
    ]);
}

function saveStaff(staff) {
    return saveJSON(STAFF_FILE, staff);
}

function savePatientToHistory(patientData) {
    const history = loadJSON(PATIENTS_FILE, []);
    history.push({
        senha: patientData.senha || null,
        nome: patientData.nome || "",
        genero: patientData.genero || "",
        prioridade: patientData.prioridade || "",
        motivo: patientData.motivo || "",
        triageTimestamp: patientData.timestamp || null,
        finalizedAt: new Date().toISOString(),
        ...patientData
    });
    return saveJSON(PATIENTS_FILE, history);
}

function loadPatients() {
    return loadJSON(PATIENTS_FILE, []);
}

module.exports = { loadQueue, saveQueue, getNextPasswordNumber, loadStaff, saveStaff, savePatientToHistory, loadPatients };

