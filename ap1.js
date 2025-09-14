let baseDeConhecimento = [
{
identificacao: "inicio",
descricao: "Você prefere atacar do que defender?",
opcoes: [
{
opcao: "sim",
redireciona: "atacar",
confianca: true,
justificativa: "Você gosta de jogar de forma ofensiva, buscando o ataque."
},
{
opcao: "não",
redireciona: "defender",
confianca: true,
justificativa: "Você prefere atuar na defesa, protegendo seu time."
},
{
opcao: "não sei",
redireciona: "defender",
confianca: false,
justificativa: "Você ainda está indeciso entre atacar ou defender."
}
]
},
{
identificacao: "atacar",
descricao: "Você prefere jogar perto do gol adversário em vez de armar o jogo?)",
opcoes: [
{
opcao: "sim",
redireciona: "proximo",
confianca: true,
justificativa: "Você gosta de estar próximo ao gol para tentar marcar."
},
{
opcao: "não",
redireciona: "armando",
confianca: true,
justificativa: "Você prefere participar da construção das jogadas."
},
]
},
{
identificacao: "defender",
descricao: "Você prefere proteger o gol em vez de marcar adversários?",
opcoes: [
{
opcao: "sim",
resposta: "Goleiro (ex: Buffon, Donnaruma)",
confianca: true
},
{
opcao: "não",
redireciona: "marcar",
confianca: true,
justificativa: "Você prefere marcar os adversários e impedir ataques."
},
{
opcao: "não sei",
redireciona: "atacar",
confianca: false,
justificativa: "Você ainda não decidiu se prefere proteger o gol ou marcar."
}
]
},
{
identificacao: "proximo",
descricao: "Você prefere jogar centralizado em vez das pontas?",
opcoes: [
{
opcao: "sim",
redireciona: "centralizado",
confianca: true,
justificativa: "Você gosta de atuar pelo meio do ataque, buscando oportunidades de gol."
},
{
opcao: "não",
resposta: "Ponta Direita/Esquerda (ex: Neymar, Robben)",
confianca: true
},
{
opcao: "não sei",
redireciona: "meio",
confianca: false,
justificativa: "Você ainda não tem preferência entre jogar pelo centro ou pelas pontas."
}
]
},
{
identificacao: "armando",
descricao: "Você prefere jogar centralizado em vez dos lados?",
opcoes: [
{
opcao: "sim",
redireciona: "meio",
confianca: true,
justificativa: "Você se sente confortável organizando o jogo pelo centro do campo."
},
{
opcao: "não",
resposta: "Meia Direita / Meia Esquerda (ex: David Silva)",
confianca: true
},
{
opcao: "não sei",
redireciona: "proximo",
confianca: false,
justificativa: "Você está indeciso sobre jogar pelo centro ou pelos lados do meio-campo."
}
]
},
{
identificacao: "marcar",
descricao: "Você prefere ficar recuado em vez de avançar para apoiar?",
opcoes: [
{
opcao: "sim",
resposta: "Zagueiro (ex: Thiago Silva, Pique)",
confianca: true
},
{
opcao: "não",
redireciona: "apoio",
confianca: true,
justificativa: "Você gosta de apoiar o ataque mesmo sendo defensor."
},
]
},
{
identificacao: "centralizado",
descricao: "Atacando você prefere finalizar em vez de se movimentar para abrir espaços?",
opcoes: [
{
opcao: "sim",
resposta: "Centroavante (ex: Harry Kane)",
confianca: true
},
{
opcao: "não",
resposta: "Segundo Atacante (ex: Firmino)",
confianca: true
},
]
},
{
identificacao: "meio",
descricao: "No meio você prefere organizar o jogo em vez de finalizar?",
opcoes: [
{
opcao: "sim",
resposta: "Meia Central (ex: Modric, De Bruyne)",
confianca: true
},
{
opcao: "não",
resposta: "Meia ofensivo (ex: bruno fernandes)",
confianca: true
},
]
},
{
identificacao: "apoio",
descricao: "Como defensor você prefere jogar pelos lados em vez do meio?",
opcoes: [
{
opcao: "sim",
resposta: "Lateral Direito/Esquerdo (ex: Cafu, Marcelo)",
confianca: true
},
{
opcao: "não",
resposta: "Volante (ex: Casemiro, Kanté)",
confianca: true
},
]
},
]
function selecionaPergunta(identificadorPergunta) {
for (let index = 0; index < baseDeConhecimento.length; index++) {
const element = baseDeConhecimento[index];
if (element.identificacao == identificadorPergunta) {
return element;
}
}
}
async function lerEntrada(mensagem) {
process.stdout.write(mensagem);
let buffer = "";
const stdin = process.stdin;
stdin.resume();
stdin.setEncoding('utf8');
return new Promise((resolve) => {
stdin.on('data', function(data) {
buffer += data;
stdin.pause();
resolve(buffer.trim());
});
});
}
let pergunta = selecionaPergunta("inicio");

let respostaFinal = null
let explicacao=[]
let confianca = 100
let qtdIndecisoes = 0
while(respostaFinal == null) {
console.log(pergunta.descricao);
pergunta.opcoes.forEach(possivelResposta => {
console.log(possivelResposta.opcao);
});
let resposta = await lerEntrada("-> ");


let respostasPossiveis = pergunta.opcoes;
for (let index = 0; index < respostasPossiveis.length; index++) {
let respostaPossivelAtual = respostasPossiveis[index];
if (resposta == respostaPossivelAtual.opcao) {
    if(!("resposta" in respostaPossivelAtual)){
        if(!respostaPossivelAtual.confianca ){
        qtdIndecisoes++;
    }
    confianca = confianca - (qtdIndecisoes * (10));
}

if ("justificativa" in respostaPossivelAtual){
    explicacao.push(respostaPossivelAtual.justificativa);
} 

if ("redireciona" in respostaPossivelAtual) {
pergunta = selecionaPergunta(respostaPossivelAtual.redireciona)
} else {
respostaFinal = respostaPossivelAtual.resposta;
}
}
}
}
console.log(respostaFinal);
if(confianca < 0){
    confianca = 0;
}
console.log("Nível de confiança: " + confianca + "%");
console.log(explicacao);