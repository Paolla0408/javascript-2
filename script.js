const alunos = [
    { nome: "Ana", nota1: 8, nota2: 9 },
    { nome: "Bruno", nota1: 5, nota2: 6 },
    { nome: "Carlos", nota1: 7, nota2: 8 },
    { nome: "Daniela", nota1: 4, nota2: 5 },
    { nome: "Eduardo", nota1: 9, nota2: 7 }
];

const tabela = document.createElement("table");
tabela.border = "1";

const cabecalho = document.createElement("tr");

const thNome = document.createElement("th");
thNome.textContent = "Aluno";

const thNota1 = document.createElement("th");
thNota1.textContent = "Nota 1";

const thNota2 = document.createElement("th");
thNota2.textContent = "Nota 2";

const thMedia = document.createElement("th");
thMedia.textContent = "Média";

cabecalho.appendChild(thNome);
cabecalho.appendChild(thNota1);
cabecalho.appendChild(thNota2);
cabecalho.appendChild(thMedia);

tabela.appendChild(cabecalho);

alunos.forEach(aluno => {
    const linha = document.createElement("tr");

    const media = (aluno.nota1 + aluno.nota2) / 2;

    const nome = document.createElement("td");
    nome.textContent = aluno.nome;

    const nota1 = document.createElement("td");
    nota1.textContent = aluno.nota1;

    const nota2 = document.createElement("td");
    nota2.textContent = aluno.nota2;

    const mediaTd = document.createElement("td");
    mediaTd.textContent = media.toFixed(1);

    linha.appendChild(nome);
    linha.appendChild(nota1);
    linha.appendChild(nota2);
    linha.appendChild(mediaTd);

    if (media < 6) {
        linha.style.backgroundColor = "red";
    } else if (media >= 7) {
        linha.style.backgroundColor = "green";
    }

    tabela.appendChild(linha);
});

document.getElementById("tabela").appendChild(tabela);