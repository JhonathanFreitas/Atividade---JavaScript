const alunos = [];

const form = document.getElementById('formAluno');
const tabela = document.querySelector('#tabelaAlunos tbody');
const totalAlunos = document.getElementById('total');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const curso = document.getElementById('curso').value.trim();
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);

    const media = (nota1 + nota2) / 2;

    let situacao;

    if (media >= 6) {
        situacao = 'Aprovado';
    } else {
        situacao = 'Reprovado';
    }

    const novoAluno = {
        nome,
        curso,
        nota1,
        nota2,
        media,
        situacao
    };

    alunos.push(novoAluno);

    atualizarTabela();

    form.reset();

    document.getElementById('nome').focus();
});

function atualizarTabela() {
    tabela.innerHTML = '';

    alunos.forEach(function(aluno) {
        tabela.innerHTML += `
            <tr>
                <td>${aluno.nome}</td>
                <td>${aluno.curso}</td>
                <td>${aluno.nota1.toFixed(1)}</td>
                <td>${aluno.nota2.toFixed(1)}</td>
                <td>${aluno.media.toFixed(1)}</td>
                <td class="${aluno.situacao === 'Aprovado' ? 'aprovado' : 'reprovado'}">
                    ${aluno.situacao}
                </td>
            </tr>
        `;
    });

    totalAlunos.textContent = alunos.length;
}