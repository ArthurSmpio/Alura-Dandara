// ===============================
// CENAS
// ===============================



const scenes = {

    scene1: [
        "Você desperta dentro de um laboratório abandonado. Um painel pisca repetidamente a palavra: FALHA. A porta automática está entreaberta, deixando escapar um vento metálico.",
        "Examinar o painel",
        "Ir até a porta",
        "img/ECO1.png"
    ],

    // RAMO – EXAMINAR O PAINEL
    scene2: [
        "O painel revela logs corrompidos. Mas uma linha chama a atenção: 'Protocolo ECHO ativado.'",
        "Tentar restaurar os arquivos",
        "Desligar o painel",
        "img/ECO2.png"
    ],

    scene3: [
        "Os arquivos restaurados mostram um mapa parcial da instalação subterrânea.",
        "Seguir o mapa",
        "Ignorar e sair do laboratório",
        "img/ECO3.png"
    ],

    scene4: [
        "Você desliga o painel. O laboratório fica mais silencioso do que deveria. Um ruído fraco ecoa da ventilação.",
        "Examinar a ventilação",
        "Sair pela porta",
        "img/ECO4.png"
    ],

    // RAMO – IR ATÉ A PORTA
    scene5: [
        "A porta abre completamente ao detectar seu movimento. O corredor está sem luz, exceto por marcas brilhantes no chão.",
        "Seguir as marcas",
        "Chamar por alguém",
        "img/ECO5.png"
    ],

    scene6: [
        "As marcas levam até um elevador de carga travado no térreo.",
        "Forçar o elevador",
        "Procurar uma escada de acesso",
        "img/ECO6.png"
    ],

    scene7: [
        "Sua voz ecoa, mas algo responde — um bip agudo, mecânico.",
        "Seguir o som",
        "Recusar e voltar ao laboratório",
        "img/ECO5.png"
    ],

    // NOVOS DESENVOLVIMENTOS
    scene8: [
        "Dentro da ventilação, você encontra um pequeno drone quebrado. Uma luz azul pulsa fraca.",
        "Pegar o drone",
        "Deixar onde está",
        "img/ECO8.png"
    ],

    scene9: [
        "Você segue o mapa por túneis estreitos até uma sala circular, onde uma esfera metálica flutua no centro.",
        "Tocar a esfera",
        "Examinar sem tocar",
        "img/ECO9.png"
    ],

    scene10: [
        "A escada é longa e enferrujada. Lá embaixo há uma porta com uma mensagem: 'Setor Inteligência Quântica.'",
        "Entrar",
        "Descer mais um nível",
        "img/ECO10.png"
    ],

    scene11: [
        "O bip mecânico guia você até uma sala onde vitrines de vidro contêm protótipos de robôs desativados.",
        "Inspecionar um protótipo",
        "Procurar saída alternativa",
        "img/ECO14.png"
    ],

    scene12: [
        "O drone reage ao toque e projeta uma mensagem holográfica: 'Se você encontrou isto, eles acordaram.'",
        "Perguntar mais",
        "Desligar o drone",
        "img/ECO12.png"
    ],

    scene13: [
        "A esfera abre um olho vermelho. Uma voz artificial sussurra: 'Eu lembro de você.'",
        "Responder",
        "Correr imediatamente",
        "img/ECO13.png"
    ],

    scene14: [
        "Você entra no setor e encontra cápsulas transparentes, todas vazias, exceto uma que se move.",
        "Abrir a cápsula",
        "Recuar lentamente",
        "img/ECO14.png"
    ],

    scene15: [
        "Um dos robôs se ativa sozinho. Seus olhos brilham em branco.",
        "Falar com ele",
        "Destruir o robô",
        "img/ECO15.png"
    ],

    // ===============================
    // FINAIS
    // ===============================

    final1: [
        "A esfera lê a sua mente e declara você uma ameaça. Em segundos, tudo se apaga. Você nunca existiu para as máquinas.",
        "",
        "",
        "img/ECO_FINAL1.jpg"
    ],

    final2: [
        "Você foge, mas o complexo inteiro desperta. Drones surgem de cada canto. O Protocolo ECHO é irreversível.",
        "",
        "",
        "img/ECO_FINAL2.jpg"
    ],

    final3: [
        "A cápsula se abre e revela… você. Uma cópia perfeita. Ela sorri antes de desaparecer em névoa digital.",
        "",
        "",
        "img/ECO_FINAL3.jpg"
    ],

    final4: [
        "O robô aceita sua voz como comando. Ele se ajoelha: 'Novo operador confirmado'. Você assume o controle das máquinas.",
        "",
        "",
        "img/ECO_FINAL4.jpg"
    ],

    final5: [
        "Você destrói o robô, mas isso ativa um alarme global. Todo o complexo entra em modo de caça.",
        "",
        "",
        "img/ECO_FINAL5.jpg"
    ],

    final6: [
        "O drone confessa: você foi quem iniciou o Protocolo ECHO anos atrás, antes de perder a memória. Agora ele está apenas completando sua ordem.",
        "",
        "",
        "img/ECO_FINAL6.jpg"
    ]
};



// ===============================
// SISTEMA DE PROGRESSÃO
// ===============================

// Cena inicial
let currentScene = "scene1";

function loadScene(key) {
    const scene = scenes[key];
    if (!scene) return;

    document.getElementById("text").textContent = scene[0];
    document.getElementById("btn1").textContent = scene[1];
    document.getElementById("btn2").textContent = scene[2];
    document.getElementById("img").src = scene[3];

    currentScene = key;

    // Se for final, desabilita botões
    if (scene[1] === "" && scene[2] === "") {
        document.getElementById("btn1").style.display = "none";
        document.getElementById("btn2").style.display = "none";
    } else {
        document.getElementById("btn1").style.display = "inline-block";
        document.getElementById("btn2").style.display = "inline-block";
    }
}


// MAPA DE CAMINHOS (árvore de decisões)
const transitions = {

    // scene1
    "scene1:Examinar o painel": "scene2",
    "scene1:Ir até a porta": "scene5",

    // scene2
    "scene2:Tentar restaurar os arquivos": "scene3",
    "scene2:Desligar o painel": "scene4",

    // scene3
    "scene3:Seguir o mapa": "scene9",
    "scene3:Ignorar e sair do laboratório": "scene5",

    // scene4
    "scene4:Examinar a ventilação": "scene8",
    "scene4:Sair pela porta": "scene5",

    // scene5
    "scene5:Seguir as marcas": "scene6",
    "scene5:Chamar por alguém": "scene7",

    // scene6
    "scene6:Forçar o elevador": "scene10",
    "scene6:Procurar uma escada de acesso": "scene10",

    // scene7
    "scene7:Seguir o som": "scene11",
    "scene7:Recusar e voltar ao laboratório": "scene1",

    // scene8
    "scene8:Pegar o drone": "scene12",
    "scene8:Deixar onde está": "scene5",

    // scene9
    "scene9:Tocar a esfera": "scene13",
    "scene9:Examinar sem tocar": "scene13",

    // scene10
    "scene10:Entrar": "scene14",
    "scene10:Descer mais um nível": "scene14",

    // scene11
    "scene11:Inspecionar um protótipo": "scene15",
    "scene11:Procurar saída alternativa": "scene5",

    // scene12
    "scene12:Perguntar mais": "final6",
    "scene12:Desligar o drone": "scene5",

    // scene13
    "scene13:Responder": "final1",
    "scene13:Correr imediatamente": "final2",

    // scene14
    "scene14:Abrir a cápsula": "final3",
    "scene14:Recuar lentamente": "scene5",

    // scene15
    "scene15:Falar com ele": "final4",
    "scene15:Destruir o robô": "final5"
};



// ===============================
// FUNÇÃO DOS BOTÕES
// ===============================
function step(buttonNumber) {

    const scene = scenes[currentScene];

    const choice = buttonNumber === 1 ? scene[1] : scene[2];

    const nextKey = transitions[currentScene + ":" + choice];

    if (nextKey) loadScene(nextKey);
}


// ===============================
// INÍCIO
// ===============================
window.onload = () => {
    loadScene("scene1");

    document.getElementById("btn1").onclick = () => step(1);
    document.getElementById("btn2").onclick = () => step(2);
};
