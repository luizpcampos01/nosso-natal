# Prompt para o VS Code: presente de Natal da Lívia

Cole tudo abaixo no Claude do VS Code, com a pasta `fotos/` já dentro do projeto.

---

Quero que você crie um site-presente de Natal para a minha namorada, a Lívia. Eu chamo ela de **Minha Princesa**. É o nosso primeiro Natal juntos. Ela vai abrir o link uma vez, no celular, e eu quero que ela se emocione. O site precisa parecer artesanal, carinhoso e caprichado, no estilo dos presentes digitais da LovePanda: ilustração em aquarela, polaroids, papel, carimbos. Não pode parecer template.

## Tecnologia
- Site estático: HTML, CSS e JavaScript puros, sem backend. Pode usar GSAP (via CDN) para as animações.
- Feito primeiro para celular (iPhone, tela vertical). No computador, centraliza numa coluna de celular.
- Publicado no **GitHub Pages**.
- **Todo o conteúdo** (textos, datas, fotos, vales, motivos, música) fica num único arquivo `dados.js`, fácil de editar sem mexer no resto.
- Fotos na pasta `fotos/` (já cortadas, sem bordas pretas). Use `loading="lazy"` e `object-fit: cover`.
- Carregar rápido no 4G e funcionar sem erros no Safari do iPhone.

## Fotos: sempre com moldura
Nenhuma foto aparece solta. Cada uma entra num componente de moldura reutilizável, com variações:
- **Polaroid**: borda branca grossa embaixo, legenda manuscrita, pedaço de fita adesiva, leve rotação aleatória (-4° a 4°) e sombra suave.
- **Porta-retrato** de madeira ou dourado, na parede da casa de Natal.
- **Tira de cabine de fotos** com 3 ou 4 fotos em sequência.
- **Medalhão** redondo dourado, para a página do céu.
- Tocar em qualquer foto abre em tela cheia, ainda com a moldura, com a legenda e a data embaixo.

## Cores e estilo
- Natal em aquarela: vermelho, verde, dourado e creme, puxando para **roxo e vinho** (as cores favoritas dela) nas partes noturnas do álbum.
- Tipografia: uma fonte manuscrita para títulos e assinaturas (ex.: Caveat), uma serifada elegante para os textos (ex.: Cormorant Garamond).
- Texturas de papel, luzinhas piscando, neve leve caindo.
- Botão de som discreto no canto (a música só toca quando ela tocar, porque o iPhone bloqueia autoplay).

## Nossa história (para os textos e a linha do tempo)
- **21/06/2026**: a gente começou a conversar.
- **01/07/2026**: a primeira vez que nos vimos pessoalmente, na rua, com a **Mileide**, a cachorrinha dela (boxer com collie, preta, cara de brava e pintinhas marrons). Ali foi o nosso primeiro selinho. Não tem foto.
- **29/07/2026**: eu fui até a casa dela e a vi na janela (fotos 01 e 02).
- O primeiro dia em que fui à casa dela e conheci os pais dela (foto 06, nós rindo de boca aberta). A gente achava que ia demorar uns 2 anos para isso acontecer, e em menos de meio ano aconteceu.
- O nosso primeiro show juntos: **Thiaguinho** (foto 04).
- Eu no ginásio, vendo o jogo de handball dela (foto 09).
- **04/12/2026**: o primeiro beijo, que demorou para sair e saiu no sofá (foto 05).
- **07/12/2026**: o dia em que eu pedi ela em namoro, com lírios e as alianças (foto 07).
- **18/12/2026**: a formatura dela (foto 08).
- A gente se conheceu em Ponte Nova (MG). Os lugares: o **Shopping Boulevard Colina** (onde mais nos encontramos), o **Calix**, e as caminhadas no começo, do Boulevard Colina ou da Sede do Palmeirense, em Palmeiras, até perto da casa dela.

## Fluxo do site (nessa ordem)

### Abertura
Tela escura com luzinhas. Uma notificação tipo WhatsApp desce do topo: **"Amor ❤️ — Você tem um presente de Natal 🎁"**. Ela toca e a tela abre para a casa.

### Parte 1: A casa de Natal
Sala ilustrada: lareira acesa, árvore de Natal, meias penduradas com **L** e **L**, porta-retratos com as fotos 03, 07 e 09 e uma plaquinha "L+L 2026". Num canto, a **Mileide** ilustrada deitada no tapete com gorro de Papai Noel (boxer com collie, preta, cara de brava, pintinhas marrons). Se ela tocar na Mileide, aparece um balão: "Eu estava lá no primeiro selinho, viu? 🐾".

Embaixo da árvore, presentes embrulhados que ela toca um por um. Cada presente balança, o laço desfaz e abre um cartão por cima, com botão "Guardar" que fecha. Presente aberto fica com aspecto de aberto.

1. **"O começo"**: polaroid com `03-primeira-foto-juntos.jpg`, legenda "O começo ❤️". Texto: "A nossa primeira foto juntos. Eu nem sabia, mas ali já começava o meu lugar favorito."
2. **Os vales-presente**: um presente com 6 cupons dentro, folheados um a um. Cada vale tem borda serrilhada, "Natal de 2026", PARA: Minha Princesa, DE: Luiz, número (Nº 01 a 06), faixa "VÁLIDO PARA SEMPRE", carimbo vinho e a frase **"Tire um print para não esquecer 📸"**:
   - Vale **um perfume**, qualquer um que você quiser.
   - Vale **qualquer produto da Farm**.
   - Vale **qualquer xícara** que você quiser.
   - Vale **um presente da sua escolha**.
   - Vale **uma massagem**.
   - Vale **1 milhão de beijos** (pagáveis em parcelas, sem prazo para acabar).
3. **A carta**: carta em papel creme com raminho de azevinho. Texto no `dados.js` (rascunho no fim). Botão "Guardar a carta".
4. **Contador ao vivo**: guirlanda com coração, "juntos desde 7 de dezembro de 2026", contando **dias, horas, minutos e segundos em tempo real** pelo horário de Brasília. Embaixo, um segundo contador menor: "conversando desde 21 de junho". E a frase: "este é o nosso 1º Natal. O primeiro de todos."
5. **"Abra por último"**: só libera depois que ela abrir todos os outros (antes, mostra um cadeado e "ainda não, princesa 😏"). Ao abrir, as luzes da sala apagam devagar e começa o álbum.

### Parte 2: O nosso álbum
Livro de capa vinho com letras douradas "Luiz & Lívia, a nossa história". Ela passa as páginas arrastando ou com setas, com contador "1 de N" e efeito de página virando. Páginas:

1. **Capa**: "A nossa história".
2. **Sumário** com o nome de cada página.
3. **Juntos há**: relógio antigo, os ponteiros girando, contando desde 07/12/2026 até agora. Frase: "O tempo passou e só confirmou o que eu já sentia."
4. **Entre 8 bilhões**: um globo com pontinhos de luz piscando, e dois pontos que se acendem e se ligam em Ponte Nova. Texto: "Entre mais de 8 bilhões de pessoas no mundo, a gente se encontrou."
5. **Onde tudo começou (21/06)**: celular ilustrado com uma conversa começando. Texto: "21 de junho, a noite mais longa do ano. Foi quando a gente começou a conversar."
6. **O primeiro selinho (01/07)**: ilustração de uma rua à noite com poste, nós dois de costas e a Mileide entre a gente. Texto: "A primeira vez que eu te vi de perto. Na rua, com a Mileide de testemunha… e o nosso primeiro selinho."
7. **Na janela (29/07)**: `01-primeira-vez-que-te-vi-a.jpg` e `02-primeira-vez-que-te-vi-b.jpg` lado a lado em polaroid. Texto: "Eu lá embaixo, sorrindo feito bobo. Você lá em cima, na janela."
8. **O céu daquele dia**: o céu de verdade sobre **Ponte Nova, MG** (latitude -20,416, longitude -42,908), desenhado com estrelas, constelações e a lua na fase certa. Use a biblioteca `astronomy-engine` (via CDN) para calcular as posições reais das estrelas, dos planetas e da lua. Abas para trocar a data:
   - **21/06, 21h**: lua crescente, primeiro dia do inverno, a noite mais longa do ano.
   - **01/07, 21h**: a noite do primeiro selinho.
   - **04/12, 21h**: a noite do primeiro beijo.
   - **07/12, 21h**: o dia do sim. A lua era só um fiozinho minguante, quase sumindo.
   - **Agora**: o céu de Ponte Nova neste exato momento, atualizando ao vivo, com a frase "e esse é o céu de agora, enquanto você lê isso".
   - Cada aba mostra a fase da lua em porcentagem e uma legenda curta.
9. **Nossa jornada**: varal de polaroids com luzinhas, cada uma com data e legenda manuscrita:
   - `03-primeira-foto-juntos.jpg`: "Nossa primeira foto juntos".
   - `04-show-thiaguinho.jpg`: "Nosso primeiro show: Thiaguinho".
   - `06-primeiro-dia-casa-dela.jpg`: "O primeiro dia na sua casa. A gente achou que ia levar 2 anos…"
   - `09-ginasio-handball.jpg`: "Eu na grade, torcendo por você".
   - `05-primeiro-beijo-sofa.jpg`: "04/12: o primeiro beijo. Demorou, mas saiu ❤️".
   - `07-pedido-de-namoro.jpg`: "07/12: o dia do sim".
   - `08-formatura.jpg`: "18/12: a sua formatura".
   - Última polaroid vazia, tracejada: "E a próxima foto ainda vamos tirar…"
10. **Cabine de fotos**: uma cortina vinho que abre e revela uma tira de cabine com as fotos 05, 06 e 03.
11. **Os nossos caminhos**: mapa ilustrado de Ponte Nova (desenho, não mapa real) com alfinetes no **Boulevard Colina**, no **Calix**, na **Sede do Palmeirense** e no **ginásio**, e uma linha tracejada animada que sai do Boulevard Colina e da Sede do Palmeirense até um coraçãozinho escrito "a sua casa". Não escreva o endereço dela no site. Texto: "No começo eu te levava até perto de casa, andando devagar só para durar mais."
12. **Por que eu te amo**: pote de vidro com bilhetinhos coloridos. Cada toque sorteia um bilhete que desenrola, sem repetir até acabar (motivos no `dados.js`).
13. **A nossa música**: janela à noite com lua e luzinhas, nome e artista, com o player oficial do Spotify embutido (link no `dados.js`). Não baixe nem hospede o arquivo de áudio.
13b. **Desenho de Deus**: a nossa outra música favorita do Armandinho. Um caderno de desenho aberto, onde um lápis animado "desenha" o contorno dela e a foto vai aparecendo por baixo do traço (`16-sorriso-no-sofa.jpg`). Depois, três folhas soltas com `17-sorriso-na-academia.jpg`, `12-batom-no-shopping.jpg` e `10-cantata-de-natal.jpg`, como esboços presos com clipe. Texto (nosso, não é a letra da música): "Quando Deus te desenhou, Ele caprichou de verdade. E eu tenho a sorte de ver esse desenho todo dia." Botão para tocar "Desenho de Deus" (link do Spotify no `dados.js`).
13c. **Os olhos mais bonitos do mundo**: tela com close das fotos dela (`17`, `16`, `12`) em molduras ovais. Ao tocar, aparece: "Entre todos os olhos do mundo, os seus são os mais bonitos. E eu tenho o privilégio de saber que eles me amam."
13d. **Nossos momentos bobos**: o vídeo `videos/que-talento.mp4` dentro de uma moldura de TV antiga (com `playsinline`, sem som até ela tocar), mais `11-snap-com-macaco.jpg` em polaroid torta. Texto: "Eu amo o jeito que você brinca comigo. Até quando a gente é ridículo junto, é o meu momento favorito."
13e. **O dia do sim (07/12)**: um álbum dentro do álbum, só com fotos daquele dia, em polaroids que vão caindo uma por uma numa mesa: `07-pedido-de-namoro.jpg` (os lírios e as alianças), `13-pedido-shopping-anel.jpg`, `18-pedido-shopping-biquinho.jpg`, `14-pedido-aliancas.jpg`, `19-pedido-mostrando-aliancas.jpg`, `20-pedido-selfie.jpg` e `15-pedido-selfie-nos-dois.jpg`. No fim, um laço vermelho se desfaz. Texto: "07/12. Duas alianças, uma promessa: escolher você todos os dias."
13f. **Quanto você me conhece?**: quiz de 5 perguntas sobre nós, com estrelinhas a cada acerto e uma mensagem fofa no erro ("errou, mas te amo igual"). Perguntas no `dados.js` (exemplos: "Onde foi o nosso primeiro beijo?" → no sofá; "Qual foi o nosso primeiro show?" → Thiaguinho; "Como se chama a testemunha do nosso primeiro selinho?" → Mileide; "Em que dia você disse sim?" → 7 de dezembro; "Qual é o nosso artista favorito?" → Armandinho).
13g. **Raspadinha surpresa**: um cartão dourado que ela raspa com o dedo (canvas) e revela um vale bônus: "Vale um dia inteiro só nosso, do jeito que você quiser."
13h. **Carta para o futuro**: um envelope lacrado escrito "Abra só no Natal de 2027". Se ela tocar antes de 25/12/2027, ele balança e mostra a contagem regressiva de dias. Na data, abre (texto no `dados.js`).
13i. **Atleticana x Cruzeirense**: placar ilustrado de estádio, "Lívia (Galo) x Luiz (Cruzeiro)", e o placar vira "0 x 0 — aqui ninguém perde". Ela toca nas camisas e elas se abraçam. Texto: "Você atleticana, eu cruzeirense. Mas no amor a gente joga no mesmo time. E eu ainda quero ver um clássico do seu lado."
13j. **Coisas que eu ainda quero viver com você**: uma lista de caderno com caixinhas de marcar. Ao tocar, a caixinha ganha um coração (não um ✓) e diz "promessa guardada":
   - Ver um clássico juntos no estádio.
   - Jogar truco com você (e ganhar, claro).
   - Jogar videogame com você.
   - Jogar handball com você.
   - Cozinhar com você.
   - Passar todos os Natais com você.
13k. **Nossa família**: uma prateleira ilustrada com Jorge, Jorginho, Onofre e Mileide. Texto: "Amo os nossos filhos: o Jorge, o Jorginho, o Onofre e a Mileide." (descrição visual de cada um no `dados.js`).
13l. **O nosso calendário**: um calendário de 2026 com as datas marcadas por coraçõezinhos (21/06, 01/07, 29/07, 04/12, 07/12, 18/12, 24/12). Tocar numa data mostra a foto ou o texto daquele dia.
14. **Apague a luz…**: tela escura com uma lanterna que ela arrasta com o dedo. A luz revela um coração dourado desenhado com estrelas e, dentro dele, a frase escondida: "De todas as luzes deste Natal, a mais bonita é você."
15. **Próximos destinos**: placa de madeira com setas para lugares que ainda vamos conhecer (no `dados.js`) e um balão subindo.

### Parte 3: O nosso caderninho
Um caderninho de capa vinho com elástico. Ela toca, ele abre e o texto aparece como se estivesse sendo escrito à mão, linha por linha (texto no `dados.js`). No fim, assinatura "Luiz ♡" e um botão **"Feliz Natal, Minha Princesa 🎄"** que solta corações e neve na tela, e depois mostra: "Nosso primeiro Natal. Que venham todos os outros."

## Detalhes que fazem chorar (implemente todos)
- A neve fica mais forte quando ela chega ao caderninho.
- Vibração leve (`navigator.vibrate`, onde houver) ao abrir cada presente.
- Ela não consegue pular para o fim sem passar por tudo (barra de progresso discreta).
- Se ela fechar e abrir de novo, volta onde parou (localStorage, com try/catch).
- Respeite `prefers-reduced-motion`.

## Publicar no GitHub Pages (me explique passo a passo, no fim)
1. Criar o repositório (nome discreto, ex.: `nosso-natal`).
2. Subir os arquivos.
3. Em Settings > Pages, publicar a partir da branch `main`, pasta raiz.
4. Testar o link no meu celular antes de mandar para ela.

Antes de começar, me mostre a estrutura de pastas e o `dados.js` preenchido para eu conferir.

---

## Conteúdo para o `dados.js`

### Rascunho da carta (ajuste com o seu jeito)
> Minha Princesa,
>
> Este é o nosso primeiro Natal, e eu quis te dar alguma coisa que não coubesse numa caixa.
>
> Tudo começou com uma conversa, lá em 21 de junho, na noite mais longa do ano. Depois veio aquele primeiro encontro na rua, com a Mileide olhando a gente com aquela cara de brava, e o nosso primeiro selinho. Veio você na janela e eu lá embaixo, todo bobo. Vieram as caminhadas até perto da sua casa, andando devagar só para durar mais. O show do Thiaguinho. Eu na grade do ginásio, torcendo por você.
>
> A gente achou que ia levar uns dois anos até eu conhecer os seus pais. Em menos de meio ano eu já estava na sua casa, rindo com você. Só nós dois sabemos o que passamos e o quanto fomos pacientes para chegar até aqui. E valeu cada dia.
>
> Depois veio o primeiro beijo, que demorou mas veio, e o dia 7 de dezembro, quando você disse sim.
>
> Obrigado por me escolher. Que este seja o primeiro de muitos Natais. Eu quero todos com você.
>
> Feliz Natal, meu amor.
> Com todo o meu amor,
> Luiz ♡

### Texto do caderninho (escrito à mão, linha por linha)
> Minha Princesa,
>
> Você sabe o quanto eu queria estar aí com você hoje. Você sabe de todos os pesares e de tudo o que aconteceu hoje. Mas Deus encaminhou tudo, como sempre. E esse final de semana que a gente vai passar juntos vai ser incrível.
>
> Esse é o nosso primeiro Natal juntos. O nosso primeiro final de ano juntos. O primeiro de muitos. O primeiro de uma eternidade inteira, se Deus quiser e permitir.
>
> Eu amo os nossos filhos, o Jorge e o Jorginho, o Onofre e a Mileide. Eu amo cada detalhe seu. Eu sou completamente apaixonado por você. Você é o meu ponto de paz nesse mundo.
>
> Você é a dona do melhor beijo do mundo. É a menina que me faz chorar de felicidade só de lembrar que você está na minha vida. Você foi um presente de Deus em 2026. Num ano de tantos altos e baixos, você foi o ponto mais alto que Deus colocou na minha vida.
>
> Ainda tem tanta coisa que eu quero viver com você: um clássico, mesmo você sendo atleticana e eu cruzeirense; uma partida de truco; videogame; handball; cozinhar juntos. Uma vida inteira.
>
> Feliz Natal, meu amor. Eu te amo.
> Luiz ♡

### Motivos do "Por que eu te amo" (um por bilhete)
- Porque eu amo o jeito que você brinca comigo.
- Porque você sempre me trata bem.
- Porque eu amo quando você sorri com os olhos para mim.
- Porque os seus olhos são os mais bonitos que eu já vi.
- Porque eu tenho o privilégio de ver os seus olhos todos os dias, e saber que eles me amam.
- Porque o seu sorriso é o mais lindo do mundo. Entre todos os sorrisos, o seu, sem dúvida.
- Porque entre mais de 8 bilhões de pessoas no mundo, a gente se encontrou.
- Porque eu amo o jeito como você vê o mundo.
- Porque ao seu lado eu me sinto bem, de verdade.
- Porque a gente foi paciente, e só nós dois sabemos o que passamos para estar aqui.
- Porque a gente achou que ia levar 2 anos, e em menos de meio ano eu já estava na sua casa.
- Porque com você até andar na rua vira passeio.
- Porque ver você jogando me deixa orgulhoso demais.
- Porque você disse sim.

### Músicas (Armandinho, o nosso artista favorito)
- **"Ana Lua"**: a música principal, na página "A nossa música" e de fundo no botão de som.
- **"Desenho de Deus"**: na página do caderno de desenho.
- Usar só o player oficial do Spotify (colar os links). Não colocar a letra no site.

### Carta para o Natal de 2027 (rascunho)
> Princesa, se você está lendo isso, é porque mais um ano passou e a gente continua aqui. Eu prometi que ia te escolher todos os dias, e espero ter cumprido. Feliz segundo Natal, meu amor. Que venham muitos outros. Luiz ♡

### Fotos e vídeo extras
- `10-cantata-de-natal.jpg`: você de gorrinho de Natal.
- `11-snap-com-macaco.jpg`: nossos momentos bobos.
- `12-batom-no-shopping.jpg`, `16-sorriso-no-sofa.jpg`, `17-sorriso-na-academia.jpg`: você, só você.
- `07`, `13`, `14`, `15`, `18`, `19`, `20`: todas do dia 07/12, o dia do pedido.
- `videos/que-talento.mp4`: o nosso vídeo "que talento".

### Duração
O site completo deve levar uns **10 minutos** para ver com calma. Se faltar ritmo, deixe as transições mais lentas e os textos aparecendo devagar, nunca corra.

### O que ainda falta preencher
- Próximos destinos.
- Link da música no Spotify.

---

## AJUSTES FINAIS (valem por cima de tudo o que está acima)

### Músicas (já com link)
- **Ana Lua**, Armandinho: https://open.spotify.com/intl-pt/track/1gJJghkaqrRTk9WwmyEwyd (música principal).
- **Desenho de Deus**, Armandinho: https://open.spotify.com/intl-pt/track/4G17iavwP0xVguOKlwzL0f
- Use o embed oficial: troque `open.spotify.com/intl-pt/track/` por `open.spotify.com/embed/track/`.

### Nossa família (ilustrações, sem foto)
- **Jorge**: um pato grande.
- **Jorginho**: um pato pequeno, sempre do lado do Jorge.
- **Onofre**: um Lulu da Pomerânia branquinho.
- **Mileide**: a cachorrinha dela, boxer com collie, preta, cara de brava e pintinhas marrons.
- Desenhe os quatro juntos, de gorro de Natal, na sala da casa e na página "Nossa família".

### Páginas do álbum (versão final, nesta ordem)
1. **Capa**: "Luiz & Lívia, a nossa história".
2. **Sumário**, com uma frase embaixo: "Para a Lívia. O tempo passou e só confirmou o que a gente já sentia lá no começo: era mesmo pra ser."
3. **Juntos há** (relógio ao vivo desde 07/12/2026).
4. **Entre 8 bilhões**.
5. **Onde tudo começou (21/06)**.
6. **O primeiro selinho (01/07)**, com a Mileide.
7. **Na janela (29/07)**.
8. **A lua daquela noite**: o céu real de Ponte Nova nas datas e no "Agora". Texto: "Naquela noite a lua estava ali, quietinha, olhando a gente começar. Ela não sabia, mas estava vendo o início da coisa mais bonita da minha vida."
9. **Nossa jornada** (varal de polaroids). Inclua a **formatura (18/12)** com destaque: `08-formatura.jpg` numa moldura dourada com capelo desenhado e o texto "Que orgulho de você, Princesa. Eu estava lá, e vou estar em todas as suas conquistas."
10. **Cabine de fotos do dia do sim**: a cortina vinho abre e revela duas tiras de cabine só com fotos do dia 07/12 (`13`, `18`, `19`, `20` e `15`, `14`, `07`), com o carimbo "07.12.2026".
11. **Está no dicionário**: um dicionário antigo aberto, com uma lupa que ela arrasta para ler os verbetes:
    - **Lívia** (s.f.): 1. a dona do melhor beijo do mundo. 2. o sorriso mais bonito, sem dúvida. 3. o meu ponto de paz. *Sinônimo:* Minha Princesa.
    - **Amor** (s.m.): ver "Lívia".
    - **Paciência** (s.f.): o que a gente teve para chegar até aqui. Valeu cada dia.
    - **Para sempre** (loc.): o tempo que eu quero passar com você.
12. **O dia do sim (07/12)** (polaroids caindo na mesa).
13. **Por que eu te amo** (o pote de bilhetinhos).
14. **Quebra-cabeça**: a foto `21-quebra-cabeca-deitados.jpg` cortada em 3×4 peças embaralhadas. Ela arrasta as peças com o dedo (touch) até encaixar. Ao terminar, as bordas somem, a foto ganha moldura polaroid e aparece: "Assim como esse quebra-cabeça, a gente se encaixou. Peça por peça." Botão "pular" discreto, só depois de 2 minutos.
15. **Desenho de Deus** (caderno de desenho com o player).
16. **Os olhos mais bonitos do mundo**.
17. **Nossos momentos bobos** (vídeo "que talento").
18. **Atleticana x Cruzeirense**.
19. **Nossa família**.
20. **O nosso calendário 2026**.
21. **Quanto você me conhece?** (quiz).
22. **Raspadinha surpresa**.
23. **A nossa música** (Ana Lua).
24. **Apague a luz…**: a lanterna revela o coração de estrelas e, dentro dele: "Todos os caminhos levam a você."
25. **Coisas que eu ainda quero viver com você** (lista de promessas).
26. **Última página do livro** (no lugar de "Próximos destinos", que sai): página em branco com neve caindo devagar e a frase escrita à mão, letra por letra: "A maior parte da nossa história ainda não aconteceu." Embaixo, pequeno: "continua…". O livro fecha sozinho e vira o caderninho.
27. **Carta para o Natal de 2027** (envelope lacrado).

Depois do álbum vem **o nosso caderninho** (texto já pronto acima) e o final "Feliz Natal, Minha Princesa 🎄".

### dados.js
Preencha o `dados.js` inteiro com todos os textos, datas, fotos, links e motivos deste arquivo. Não deixe nada como [PREENCHER]. Não precisa me perguntar nada: pode construir direto.
