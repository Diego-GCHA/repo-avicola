class GitSimulator {
    constructor() {
        this.stagingArea = [];
        this.commitHistory = [];
        this.head = null;
    }

    // Simula: git add <archivo>
    add(file) {
        this.stagingArea.push(file);
        console.log(`Archivo añadido: ${file}`);
    }

    // Simula: git commit -m "<mensaje>"
    commit(message) {
        if (this.stagingArea.length === 0) {
            console.log("Nada para commit (staging area vacía).");
            return;
        }
        const newCommit = {
            id: this.commitHistory.length + 1,
            message: message,
            files: [...this.stagingArea],
            timestamp: new Date()
        };
        this.commitHistory.push(newCommit);
        this.head = newCommit;
        this.stagingArea = []; // Limpiar staging
        console.log(`Commit creado: ${message}`);
    }

    // Simula: git log
    log() {
        console.log("--- Historial de Commits ---");
        this.commitHistory.forEach(c => {
            console.log(`Commit ${c.id}: ${c.message} | Archivos: ${c.files.join(', ')}`);
        });
    }
}

// --- Uso de la simulación ---
const git = new GitSimulator();

git.add("index.html");
git.add("style.css");
git.commit("Primer commit: Estructura básica");

git.add("script.js");
git.commit("Segundo commit: Añadida funcionalidad JS");

git.log();
