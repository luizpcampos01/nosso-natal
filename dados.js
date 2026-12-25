/* =========================================================
   TODO O CONTEÚDO DO SITE FICA AQUI.
   Para mudar um texto, uma data ou uma foto, edite só este arquivo.
   ========================================================= */
window.DADOS = {
  ela: "Lívia",
  apelido: "Minha Princesa",
  eu: "Luiz",

  // Datas importantes (horário de Brasília)
  datas: {
    conversa: "2026-06-21T21:00:00-03:00",
    selinho: "2026-07-01T21:00:00-03:00",
    janela: "2026-07-29T19:00:00-03:00",
    beijo: "2026-12-04T21:00:00-03:00",
    namoro: "2026-12-07T00:00:00-03:00",
    formatura: "2026-12-18T19:00:00-03:00",
    natal2027: "2027-12-25T00:00:00-03:00"
  },

  local: { nome: "Ponte Nova, MG", lat: -20.416, lon: -42.908 },

  // Músicas (embed oficial do Spotify)
  musicas: {
    principal: { nome: "Ana Lua", artista: "Armandinho", embed: "https://open.spotify.com/embed/track/1gJJghkaqrRTk9WwmyEwyd" },
    desenho: { nome: "Desenho de Deus", artista: "Armandinho", embed: "https://open.spotify.com/embed/track/4G17iavwP0xVguOKlwzL0f" }
  },

  // Fotos: arquivo, legenda manuscrita e data (aparecem na tela cheia)
  fotos: {
    "01": { src: "fotos/01-primeira-vez-que-te-vi-a.jpg", legenda: "Você lá em cima, na janela", data: "29/07/2026" },
    "02": { src: "fotos/02-primeira-vez-que-te-vi-b.jpg", legenda: "E eu aqui embaixo, todo bobo", data: "29/07/2026" },
    "03": { src: "fotos/03-primeira-foto-juntos.jpg", legenda: "Nossa primeira foto juntos", data: "2026" },
    "04": { src: "fotos/04-show-thiaguinho.jpg", legenda: "Nosso primeiro show: Thiaguinho", data: "2026" },
    "05": { src: "fotos/05-primeiro-beijo-sofa.jpg", legenda: "04/12: o primeiro beijo. Demorou, mas saiu ❤️", data: "04/12/2026" },
    "06": { src: "fotos/06-primeiro-dia-casa-dela.jpg", legenda: "O primeiro dia na sua casa. A gente achou que ia levar 2 anos…", data: "2026" },
    "07": { src: "fotos/07-pedido-de-namoro.jpg", legenda: "07/12: o dia do sim", data: "07/12/2026" },
    "08": { src: "fotos/08-formatura.jpg", legenda: "18/12: a sua formatura", data: "18/12/2026" },
    "09": { src: "fotos/09-ginasio-handball.jpg", legenda: "Eu na grade, torcendo por você", data: "2026" },
    "10": { src: "fotos/10-cantata-de-natal.jpg", legenda: "Você de gorrinho de Natal", data: "Natal de 2026" },
    "11": { src: "fotos/11-snap-com-macaco.jpg", legenda: "Nossos momentos bobos", data: "2026" },
    "12": { src: "fotos/12-batom-no-shopping.jpg", legenda: "Você, só você", data: "2026" },
    "13": { src: "fotos/13-pedido-shopping-anel.jpg", legenda: "O anel", data: "07/12/2026" },
    "14": { src: "fotos/14-pedido-aliancas.jpg", legenda: "As nossas alianças", data: "07/12/2026" },
    "15": { src: "fotos/15-pedido-selfie-nos-dois.jpg", legenda: "Nós dois, namorando", data: "07/12/2026" },
    "16": { src: "fotos/16-sorriso-no-sofa.jpg", legenda: "O sorriso mais lindo do mundo", data: "2026" },
    "17": { src: "fotos/17-sorriso-na-academia.jpg", legenda: "Sorrindo com os olhos", data: "2026" },
    "18": { src: "fotos/18-pedido-shopping-biquinho.jpg", legenda: "Biquinho de noiva… quer dizer, de namorada", data: "07/12/2026" },
    "19": { src: "fotos/19-pedido-mostrando-aliancas.jpg", legenda: "Mostrando as alianças", data: "07/12/2026" },
    "20": { src: "fotos/20-pedido-selfie.jpg", legenda: "A selfie do sim", data: "07/12/2026" },
    "21": { src: "fotos/21-quebra-cabeca-deitados.jpg", legenda: "A gente se encaixou", data: "2026" }
  },

  video: { src: "videos/que-talento.mp4", poster: "videos/que-talento-poster.jpg", legenda: "que talento 😂" },

  // ---------- ABERTURA ----------
  notificacao: { de: "Amor ❤️", texto: "Você tem um presente de Natal 🎁" },

  // ---------- CASA DE NATAL ----------
  casa: {
    plaquinha: "L+L 2026",
    portaRetratos: ["03", "07", "09"],
    mileideBalao: "Eu estava lá no primeiro selinho, viu? 🐾",
    dica: "toque nos presentes embaixo da árvore 🎁",
    presentes: [
      { id: "comeco", rotulo: "O começo", cor: "#a3242f", laco: "#e8c46a",
        foto: "03", legenda: "O começo ❤️",
        texto: "A nossa primeira foto juntos. Eu nem sabia, mas ali já começava o meu lugar favorito." },
      { id: "vales", rotulo: "Vales-presente", cor: "#2f5d3a", laco: "#f3e3c3" },
      { id: "carta", rotulo: "A carta", cor: "#6b2140", laco: "#e8c46a" },
      { id: "contador", rotulo: "Contador", cor: "#c9a24a", laco: "#a3242f" },
      { id: "ultimo", rotulo: "Abra por último", cor: "#4a2152", laco: "#e8c46a", trancado: "ainda não, princesa 😏" }
    ]
  },

  vales: [
    { titulo: "um perfume", detalhe: "qualquer um que você quiser." },
    { titulo: "qualquer produto da Farm", detalhe: "escolhe com calma, eu espero." },
    { titulo: "qualquer xícara", detalhe: "a que você quiser, pro nosso café." },
    { titulo: "um presente da sua escolha", detalhe: "o que o seu coração pedir." },
    { titulo: "uma massagem", detalhe: "sem pressa, sem hora pra acabar." },
    { titulo: "1 milhão de beijos", detalhe: "pagáveis em parcelas, sem prazo para acabar." }
  ],
  valeRodape: "Tire um print para não esquecer 📸",

  carta: [
    "Minha Princesa,",
    "Este é o nosso primeiro Natal, e eu quis te dar alguma coisa que não coubesse numa caixa.",
    "Tudo começou com uma conversa, lá em 21 de junho, na noite mais longa do ano. Depois veio aquele primeiro encontro na rua, com a Mileide olhando a gente com aquela cara de brava, e o nosso primeiro selinho. Veio você na janela e eu lá embaixo, todo bobo. Vieram as caminhadas até perto da sua casa, andando devagar só para durar mais. O show do Thiaguinho. Eu na grade do ginásio, torcendo por você.",
    "A gente achou que ia levar uns dois anos até eu conhecer os seus pais. Em menos de meio ano eu já estava na sua casa, rindo com você. Só nós dois sabemos o que passamos e o quanto fomos pacientes para chegar até aqui. E valeu cada dia.",
    "Depois veio o primeiro beijo, que demorou mas veio, e o dia 7 de dezembro, quando você disse sim.",
    "Obrigado por me escolher. Que este seja o primeiro de muitos Natais. Eu quero todos com você.",
    "Feliz Natal, meu amor.",
    "Com todo o meu amor,"
  ],

  contador: {
    titulo: "juntos desde 7 de dezembro de 2026",
    segundo: "conversando desde 21 de junho",
    frase: "este é o nosso 1º Natal. O primeiro de todos."
  },

  // ---------- ÁLBUM ----------
  album: {
    capa: { titulo: "Luiz & Lívia", sub: "a nossa história" },
    sumarioFrase: "Para a Lívia. O tempo passou e só confirmou o que a gente já sentia lá no começo: era mesmo pra ser.",
    juntosFrase: "O tempo passou e só confirmou o que eu já sentia.",
    bilhoes: "Entre mais de 8 bilhões de pessoas no mundo, a gente se encontrou.",
    conversaTexto: "21 de junho, a noite mais longa do ano. Foi quando a gente começou a conversar.",
    conversaBalões: [
      { de: "ele", t: "oi 🙂" },
      { de: "ela", t: "oii" },
      { de: "ele", t: "tudo bem?" },
      { de: "ela", t: "tudo e vc? 😊" },
      { de: "ele", t: "agora melhor ❤️" }
    ],
    selinhoTexto: "A primeira vez que eu te vi de perto. Na rua, com a Mileide de testemunha… e o nosso primeiro selinho.",
    janelaTexto: "Eu lá embaixo, sorrindo feito bobo. Você lá em cima, na janela.",
    luaTexto: "Naquela noite a lua estava ali, quietinha, olhando a gente começar. Ela não sabia, mas estava vendo o início da coisa mais bonita da minha vida.",
    ceus: [
      { aba: "21/06", data: "2026-06-21T21:00:00-03:00", legenda: "Primeiro dia do inverno, a noite mais longa do ano. A gente começou a conversar." },
      { aba: "01/07", data: "2026-07-01T21:00:00-03:00", legenda: "A noite do primeiro selinho." },
      { aba: "04/12", data: "2026-12-04T21:00:00-03:00", legenda: "A noite do primeiro beijo." },
      { aba: "07/12", data: "2026-12-07T21:00:00-03:00", legenda: "O dia do sim." },
      { aba: "Agora", data: "agora", legenda: "e esse é o céu de agora, enquanto você lê isso" }
    ],
    jornada: [
      { foto: "03", data: "o começo", legenda: "Nossa primeira foto juntos" },
      { foto: "04", data: "2026", legenda: "Nosso primeiro show: Thiaguinho" },
      { foto: "06", data: "2026", legenda: "O primeiro dia na sua casa. A gente achou que ia levar 2 anos…" },
      { foto: "09", data: "2026", legenda: "Eu na grade, torcendo por você" },
      { foto: "05", data: "04/12", legenda: "04/12: o primeiro beijo. Demorou, mas saiu ❤️" },
      { foto: "07", data: "07/12", legenda: "07/12: o dia do sim" },
      { foto: "08", data: "18/12", legenda: "18/12: a sua formatura", destaque: true,
        texto: "Que orgulho de você, Princesa. Eu estava lá, e vou estar em todas as suas conquistas." },
      { vazia: true, legenda: "E a próxima foto ainda vamos tirar…" }
    ],
    cabine: { tiras: [["13", "18", "19", "20"], ["15", "14", "07"]], carimbo: "07.12.2026" },
    dicionario: [
      { palavra: "Lívia", classe: "s.f.", sentidos: ["a dona do melhor beijo do mundo.", "o sorriso mais bonito, sem dúvida.", "o meu ponto de paz."], sinonimo: "Minha Princesa" },
      { palavra: "Amor", classe: "s.m.", sentidos: ["ver “Lívia”."] },
      { palavra: "Paciência", classe: "s.f.", sentidos: ["o que a gente teve para chegar até aqui. Valeu cada dia."] },
      { palavra: "Para sempre", classe: "loc.", sentidos: ["o tempo que eu quero passar com você."] }
    ],
    diaDoSim: { fotos: ["07", "13", "18", "14", "19", "20", "15"],
      texto: "07/12. Duas alianças, uma promessa: escolher você todos os dias." },
    motivos: [
      "Porque eu amo o jeito que você brinca comigo.",
      "Porque você sempre me trata bem.",
      "Porque eu amo quando você sorri com os olhos para mim.",
      "Porque os seus olhos são os mais bonitos que eu já vi.",
      "Porque eu tenho o privilégio de ver os seus olhos todos os dias, e saber que eles me amam.",
      "Porque o seu sorriso é o mais lindo do mundo. Entre todos os sorrisos, o seu, sem dúvida.",
      "Porque entre mais de 8 bilhões de pessoas no mundo, a gente se encontrou.",
      "Porque eu amo o jeito como você vê o mundo.",
      "Porque ao seu lado eu me sinto bem, de verdade.",
      "Porque a gente foi paciente, e só nós dois sabemos o que passamos para estar aqui.",
      "Porque a gente achou que ia levar 2 anos, e em menos de meio ano eu já estava na sua casa.",
      "Porque com você até andar na rua vira passeio.",
      "Porque ver você jogando me deixa orgulhoso demais.",
      "Porque você disse sim."
    ],
    quebraCabeca: { foto: "21", cols: 3, rows: 4,
      texto: "Assim como esse quebra-cabeça, a gente se encaixou. Peça por peça." },
    desenho: { principal: "16", folhas: ["17", "12", "10"],
      texto: "Quando Deus te desenhou, Ele caprichou de verdade. E eu tenho a sorte de ver esse desenho todo dia." },
    olhos: { fotos: ["17", "16", "12"],
      texto: "Entre todos os olhos do mundo, os seus são os mais bonitos. E eu tenho o privilégio de saber que eles me amam." },
    bobos: { foto: "11",
      texto: "Eu amo o jeito que você brinca comigo. Até quando a gente é ridículo junto, é o meu momento favorito." },
    futebol: { ela: "Lívia (Galo)", eu: "Luiz (Cruzeiro)", placar: "0 x 0 — aqui ninguém perde",
      texto: "Você atleticana, eu cruzeirense. Mas no amor a gente joga no mesmo time. E eu ainda quero ver um clássico do seu lado." },
    familia: {
      texto: "Amo os nossos filhos: o Jorge, o Jorginho, o Onofre e a Mileide.",
      membros: [
        { nome: "Jorge", desc: "um pato grande" },
        { nome: "Jorginho", desc: "um pato pequeno, sempre do lado do Jorge" },
        { nome: "Onofre", desc: "um Lulu da Pomerânia branquinho" },
        { nome: "Mileide", desc: "boxer com collie, preta, cara de brava e pintinhas marrons" }
      ]
    },
    calendario: [
      { dia: "2026-06-21", titulo: "21 de junho", texto: "A noite mais longa do ano. A gente começou a conversar." },
      { dia: "2026-07-01", titulo: "1º de julho", texto: "Na rua, com a Mileide de testemunha: o nosso primeiro selinho." },
      { dia: "2026-07-29", titulo: "29 de julho", foto: "01", texto: "Você na janela, eu lá embaixo." },
      { dia: "2026-12-04", titulo: "4 de dezembro", foto: "05", texto: "O primeiro beijo. Demorou, mas saiu ❤️" },
      { dia: "2026-12-07", titulo: "7 de dezembro", foto: "07", texto: "O dia do sim." },
      { dia: "2026-12-18", titulo: "18 de dezembro", foto: "08", texto: "A sua formatura. Que orgulho de você." },
      { dia: "2026-12-24", titulo: "24 de dezembro", foto: "10", texto: "O nosso primeiro Natal. O primeiro de todos." }
    ],
    quiz: [
      { p: "Onde foi o nosso primeiro beijo?", ops: ["No shopping", "No sofá", "No Calix", "Na rua"], certa: 1 },
      { p: "Qual foi o nosso primeiro show?", ops: ["Armandinho", "Ferrugem", "Thiaguinho", "Jorge & Mateus"], certa: 2 },
      { p: "Como se chama a testemunha do nosso primeiro selinho?", ops: ["Onofre", "Jorginho", "Jorge", "Mileide"], certa: 3 },
      { p: "Em que dia você disse sim?", ops: ["7 de dezembro", "4 de dezembro", "18 de dezembro", "21 de junho"], certa: 0 },
      { p: "Qual é o nosso artista favorito?", ops: ["Thiaguinho", "Armandinho", "Henrique & Juliano", "Ivete"], certa: 1 }
    ],
    quizErro: "errou, mas te amo igual 💜",
    quizAcerto: "acertou! ⭐",
    raspadinha: { titulo: "Vale bônus", texto: "Vale um dia inteiro só nosso, do jeito que você quiser." },
    musicaTexto: "A nossa música.",
    lanterna: "Todos os caminhos levam a você.",
    promessas: [
      "Ver um clássico juntos no estádio.",
      "Jogar truco com você (e ganhar, claro).",
      "Jogar videogame com você.",
      "Jogar handball com você.",
      "Cozinhar com você.",
      "Passar todos os Natais com você."
    ],
    ultimaPagina: "A maior parte da nossa história ainda não aconteceu.",
    carta2027: {
      envelope: "Abra só no Natal de 2027",
      texto: "Princesa, se você está lendo isso, é porque mais um ano passou e a gente continua aqui. Eu prometi que ia te escolher todos os dias, e espero ter cumprido. Feliz segundo Natal, meu amor. Que venham muitos outros. Luiz ♡"
    }
  },

  // ---------- CADERNINHO ----------
  caderninho: [
    "Minha Princesa,",
    "",
    "Você sabe o quanto eu queria estar aí com você hoje. Você sabe de todos os pesares e de tudo o que aconteceu hoje. Mas Deus encaminhou tudo, como sempre. E esse final de semana que a gente vai passar juntos vai ser incrível.",
    "",
    "Esse é o nosso primeiro Natal juntos. O nosso primeiro final de ano juntos. O primeiro de muitos. O primeiro de uma eternidade inteira, se Deus quiser e permitir.",
    "",
    "Eu amo os nossos filhos, o Jorge e o Jorginho, o Onofre e a Mileide. Eu amo cada detalhe seu. Eu sou completamente apaixonado por você. Você é o meu ponto de paz nesse mundo.",
    "",
    "Você é a dona do melhor beijo do mundo. É a menina que me faz chorar de felicidade só de lembrar que você está na minha vida. Você foi um presente de Deus em 2026. Num ano de tantos altos e baixos, você foi o ponto mais alto que Deus colocou na minha vida.",
    "",
    "Ainda tem tanta coisa que eu quero viver com você: um clássico, mesmo você sendo atleticana e eu cruzeirense; uma partida de truco; videogame; handball; cozinhar juntos. Uma vida inteira.",
    "",
    "Feliz Natal, meu amor. Eu te amo."
  ],
  assinatura: "Luiz ♡",
  botaoFinal: "Feliz Natal, Minha Princesa 🎄",
  mensagemFinal: "Nosso primeiro Natal. Que venham todos os outros."
};
