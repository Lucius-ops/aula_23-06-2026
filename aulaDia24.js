const alunos = ["Ana", "Bruno", "Carlos", "Daniela", "Eduardo"];
const notas = [9, 5, 7, 10, 4];

// Contadores
let destaque = 0;
let bom = 0;
let melhorar = 0;

for (let i = 0; i < alunos.length; i++) {
    const aluno = alunos[i];
    const nota = notas[i];

    // Operador ternário para status base
    const status = (nota >= 8) ? "Destaque" :
                   (nota >= 6) ? "Está bom" :
                   "Precisa melhorar";

    console.log(`${aluno} - Nota: ${nota} - Status: ${status}`);

    // Contadores
    if (status === "Destaque") {
        destaque++;
    } else if (status === "Está bom") {
        bom++;
    } else {
        melhorar++;
    }
}

// Resumo final
console.log("\nResumo da turma:");
console.log(`Destaque: ${destaque}`);
console.log(`Está bom: ${bom}`);
console.log(`Precisa melhorar: ${melhorar}`);