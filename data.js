// Em cada questão a 1ª alternativa é a correta; o site embaralha na hora de mostrar.
const tri = `<svg viewBox="0 0 320 190" role="img" aria-label="Triângulo retângulo com catetos b e c e hipotenusa a"><path d="M40 160H270L40 30Z" class="fill"/><path d="M40 142h18v18" class="ln"/><text x="14" y="100">c</text><text x="150" y="182">b</text><text x="165" y="86">a (hipotenusa)</text><text x="222" y="153">α</text></svg>`;
const reta = `<svg viewBox="0 0 320 200" role="img" aria-label="Gráfico da reta y igual a 2x mais 2, cortando o eixo y em 2 e o eixo x em menos 1"><path d="M20 150H300M130 10V190" class="ax"/><path d="M75 180L175 20" class="hot"/><circle cx="130" cy="92" r="5" class="dot"/><circle cx="94" cy="150" r="5" class="dot"/><text x="142" y="98">b = 2 (corta o eixo y)</text><text x="10" y="140">raiz: x = −1</text><text x="185" y="30">y = 2x + 2</text></svg>`;
const barras = `<svg viewBox="0 0 320 190" role="img" aria-label="Dois gráficos com os mesmos valores, 50 e 52: um com eixo começando em 49 e outro em zero"><text x="10" y="18">Eixo a partir de 49</text><path d="M20 160H140" class="ax"/><rect x="35" y="120" width="35" height="40" class="b1"/><rect x="88" y="40" width="35" height="120" class="b2"/><text x="42" y="180">50</text><text x="95" y="180">52</text><text x="180" y="18">Eixo a partir de 0</text><path d="M185 160H305" class="ax"/><rect x="200" y="45" width="35" height="115" class="b1"/><rect x="253" y="40" width="35" height="120" class="b2"/><text x="207" y="180">50</text><text x="260" y="180">52</text></svg>`;

const TOPICOS = [
{id:'redacao',m:'Português',t:'Redação modelo Enem',min:12,h:`
<p>Quatro parágrafos, cerca de 30 linhas, 3ª pessoa. Decore este esqueleto: ele serve para qualquer tema.</p>
<ol><li><b>Introdução:</b> contextualização + problema no Brasil + tese com 2 causas.</li><li><b>Desenvolvimento 1:</b> causa 1 + explicação + exemplo + consequência.</li><li><b>Desenvolvimento 2:</b> causa 2 + explicação + exemplo + consequência.</li><li><b>Conclusão:</b> proposta de intervenção completa.</li></ol>
<h3>Proposta: 5 elementos obrigatórios</h3>
<table><tr><th>Quem?</th><td>Ministério da Educação, escolas, governo, mídia</td></tr><tr><th>O quê?</th><td>a ação: criar campanhas, oferecer oficinas</td></tr><tr><th>Como?</th><td><i>por meio de</i> palestras, verbas, parcerias</td></tr><tr><th>Para quê?</th><td><i>a fim de</i> resolver a causa que você citou</td></tr><tr><th>Detalhe</th><td>uma informação extra sobre qualquer item acima</td></tr></table>
<h3>Esqueleto para adaptar</h3>
<blockquote><p>A Constituição Federal de 1988 garante direitos sociais como a educação e a saúde. No entanto, <u>[problema do tema]</u> mostra que essa garantia ainda não alcança todos. Esse cenário decorre, sobretudo, de <u>[causa 1]</u> e de <u>[causa 2]</u>.</p><p>Em primeiro lugar, vale destacar <u>[causa 1]</u>. Isso ocorre porque <u>[explicação]</u>. Um exemplo é <u>[situação concreta]</u>. Como consequência, <u>[efeito]</u>.</p><p>Além disso, <u>[causa 2]</u> agrava a situação, visto que <u>[explicação]</u>. Assim, <u>[efeito]</u>.</p><p>Portanto, cabe ao <u>[agente]</u>, <u>[detalhe do agente]</u>, <u>[ação]</u>, por meio de <u>[meio]</u>, a fim de <u>[finalidade]</u>. Dessa forma, <u>[retomada da introdução]</u>.</p></blockquote>
<h3>O que derruba a nota</h3>
<ul><li>Fugir do tema ou falar só de um assunto parecido.</li><li>Não ser dissertativo-argumentativo: contar uma história, por exemplo.</li><li>Copiar os textos motivadores.</li><li>Proposta que desrespeita os direitos humanos.</li><li>Inventar dados. Se não lembra o número, não cite número.</li></ul>
<p class="dica">Na hora: 5 min para anotar tese, 2 causas e proposta <b>antes</b> de escrever. Guarde 5 min para revisar crase, vírgula e concordância.</p>`,
q:[
['Qual proposta de intervenção está completa?',['O Ministério da Educação, órgão responsável pelo ensino no país, deve promover oficinas de leitura, por meio de parcerias com escolas, a fim de formar leitores críticos.','É preciso que todos se conscientizem para que o problema acabe.','O governo deve resolver a falta de leitura urgentemente.','As escolas devem criar projetos, pois a leitura é importante.'],'Tem agente, detalhamento do agente, ação, meio (“por meio de”) e finalidade (“a fim de”). As outras deixam elementos de fora.'],
['O que é a tese?',['O ponto de vista que o texto vai defender','O resumo dos textos motivadores','A solução detalhada do problema','Um dado estatístico de abertura'],'A tese é a sua posição sobre o tema. Os argumentos servem para sustentá-la.'],
['Qual conectivo abre bem a conclusão?',['Portanto','Entretanto','Por exemplo','Embora'],'“Portanto” indica conclusão. “Entretanto” opõe, “por exemplo” ilustra e “embora” indica concessão.']]},

{id:'segundo-grau',m:'Matemática',t:'Equação do 2º grau e fatoração',min:9,h:`
<div class="f">ax² + bx + c = 0, com a ≠ 0</div>
<div class="f">Δ = b² − 4ac &nbsp;&nbsp;→&nbsp;&nbsp; x = (−b ± √Δ) / 2a</div>
<ul><li>Δ &gt; 0: duas raízes reais diferentes</li><li>Δ = 0: duas raízes reais iguais</li><li>Δ &lt; 0: nenhuma raiz real</li></ul>
<h3>Exemplo: x² − 5x + 6 = 0</h3>
<p>a = 1, b = −5, c = 6. Δ = 25 − 24 = 1. x = (5 ± 1)/2, então <b>x = 3 ou x = 2</b>.</p>
<p><b>Atalho com a = 1:</b> procure dois números com soma −b e produto c. Soma 5 e produto 6: 2 e 3.</p>
<h3>Incompletas: não precisa de Bhaskara</h3>
<ul><li>x² − 9 = 0 → x² = 9 → x = <b>±3</b></li><li>x² − 4x = 0 → x(x − 4) = 0 → <b>x = 0 ou x = 4</b></li></ul>
<h3>Produtos notáveis</h3>
<div class="f">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>(a + b)(a − b) = a² − b²</div>
<p>Ao contrário, eles fatoram: x² + 6x + 9 = (x + 3)², e x² − 25 = (x + 5)(x − 5).</p>
<p class="dica">Erros clássicos: esquecer o 2ab e errar o sinal de −b quando b já é negativo. Em problema de medida, descarte a raiz negativa.</p>`,
q:[
['As raízes de x² − 7x + 10 = 0 são:',['2 e 5','−2 e −5','1 e 10','3 e 4'],'Soma 7 e produto 10: 2 e 5. Por Bhaskara: Δ = 49 − 40 = 9 e x = (7 ± 3)/2.'],
['Um terreno retangular tem 40 m² e o comprimento é 3 m maior que a largura. Qual é a largura?',['5 m','8 m','4 m','10 m'],'x(x + 3) = 40 → x² + 3x − 40 = 0. Δ = 9 + 160 = 169, x = (−3 ± 13)/2 = 5 ou −8. Medida é positiva: 5 m.'],
['Fatorando x² − 49:',['(x + 7)(x − 7)','(x − 7)²','(x + 7)²','x(x − 49)'],'É diferença de dois quadrados: a² − b² = (a + b)(a − b).'],
['Quantas raízes reais tem x² + 2x + 5 = 0?',['Nenhuma','Uma','Duas diferentes','Infinitas'],'Δ = 4 − 20 = −16. Delta negativo: nenhuma raiz real.']]},

{id:'afim',m:'Matemática',t:'Função afim',min:7,h:`
<div class="f">f(x) = ax + b</div>
<ul><li><b>a</b> é a taxa de variação (inclinação). a &gt; 0: crescente. a &lt; 0: decrescente.</li><li><b>b</b> é o valor inicial, onde a reta corta o eixo y.</li><li><b>Raiz:</b> faça f(x) = 0, o que dá x = −b/a.</li></ul>${reta}
<h3>Montar a função em um problema</h3>
<p>Táxi: R$ 6 fixos + R$ 3 por km → <b>f(x) = 3x + 6</b>. O fixo é b; o “por km” é a. Para 10 km: 3·10 + 6 = R$ 36.</p>
<h3>Com dois pontos: (1, 5) e (3, 11)</h3>
<div class="f">a = (y₂ − y₁)/(x₂ − x₁) = (11 − 5)/(3 − 1) = 3</div>
<p>Substitua um ponto: 5 = 3·1 + b → b = 2. Logo f(x) = 3x + 2.</p>
<p class="dica">É função quando cada x tem <b>um único</b> y. Se um x tiver dois valores de y, não é função.</p>`,
q:[
['Um plano cobra R$ 30 fixos mais R$ 2 por GB extra. Em um mês a conta deu R$ 48. Quantos GB extras foram usados?',['9','24','18','15'],'2x + 30 = 48 → 2x = 18 → x = 9.'],
['A reta que passa por (0, 4) e (2, 10) é:',['f(x) = 3x + 4','f(x) = 4x + 3','f(x) = 6x + 4','f(x) = 2x + 10'],'a = (10 − 4)/(2 − 0) = 3. Em x = 0, y = 4, então b = 4.'],
['A função f(x) = −2x + 8 é:',['decrescente, com raiz 4','crescente, com raiz 4','decrescente, com raiz −4','crescente, com raiz 8'],'a = −2 é negativo, então decresce. −2x + 8 = 0 → x = 4.']]},

{id:'pitagoras',m:'Matemática',t:'Pitágoras e trigonometria',min:9,h:`${tri}
<div class="f">a² = b² + c²</div>
<p>A hipotenusa é o maior lado, em frente ao ângulo de 90°. Trios que caem muito: <b>3-4-5</b>, <b>6-8-10</b>, <b>5-12-13</b>, <b>8-15-17</b>.</p>
<h3>Seno, cosseno e tangente</h3>
<div class="f">sen α = cateto oposto / hipotenusa<br>cos α = cateto adjacente / hipotenusa<br>tg α = cateto oposto / cateto adjacente</div>
<table><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr><tr><th>sen</th><td>1/2</td><td>√2/2</td><td>√3/2</td></tr><tr><th>cos</th><td>√3/2</td><td>√2/2</td><td>1/2</td></tr><tr><th>tg</th><td>√3/3</td><td>1</td><td>√3</td></tr></table>
<p><b>Como escolher:</b> marque o lado que você tem e o que quer. Tem a hipotenusa e quer o oposto? Seno. Só catetos? Tangente.</p>
<h3>Relações métricas</h3>
<p>A altura h sobre a hipotenusa a divide-a em m (do lado de b) e n (do lado de c):</p>
<div class="f">h² = m·n &nbsp;&nbsp; b² = a·m &nbsp;&nbsp; c² = a·n &nbsp;&nbsp; a·h = b·c</div>
<p><b>Demonstração de Pitágoras por semelhança:</b> a altura cria dois triângulos semelhantes ao maior. Daí b² = a·m e c² = a·n. Somando: b² + c² = a(m + n) = a·a = <b>a²</b>.</p>`,
q:[
['Uma escada de 10 m está apoiada em uma parede, com o pé a 6 m dela. Que altura ela alcança?',['8 m','4 m','16 m','√136 m'],'A escada é a hipotenusa: 10² = 6² + h² → h² = 64 → h = 8.'],
['Uma rampa de 12 m forma 30° com o chão. Qual é a altura dela?',['6 m','6√3 m','12√3 m','4√3 m'],'Altura é o cateto oposto: sen 30° = h/12 → h = 12 · 1/2 = 6.'],
['A 20 m de um prédio, vê-se o topo sob um ângulo de 45°, a partir do chão. A altura do prédio é:',['20 m','10 m','20√2 m','20√3 m'],'tg 45° = h/20 = 1 → h = 20.'],
['Em um triângulo retângulo, a altura divide a hipotenusa em partes de 4 cm e 9 cm. A altura mede:',['6 cm','13 cm','36 cm','6,5 cm'],'h² = m·n = 4 · 9 = 36 → h = 6.']]},

{id:'porcentagem',m:'Matemática',t:'Regra de três e porcentagem',min:8,h:`
<h3>Regra de três</h3>
<ul><li><b>Direta:</b> uma aumenta, a outra aumenta. Multiplique em cruz.<br>3 kg custam R$ 24; 5 kg: 3x = 5·24 → x = R$ 40.</li><li><b>Inversa:</b> uma aumenta, a outra diminui. Multiplique em linha.<br>4 pedreiros levam 6 dias; 8 pedreiros: 8x = 4·6 → x = 3 dias.</li></ul>
<h3>Porcentagem com fator</h3>
<div class="f">Aumento de 20% → × 1,20<br>Desconto de 20% → × 0,80</div>
<h3>Percentuais sucessivos: multiplique, nunca some</h3>
<p>R$ 100 com +10% e depois +20%: 100 · 1,10 · 1,20 = 132. O aumento total é de <b>32%</b>, não 30%.</p>
<p>+20% e depois −20%: 1,20 · 0,80 = 0,96. Houve <b>perda de 4%</b>.</p>
<h3>Achar a taxa</h3>
<div class="f">variação ÷ valor inicial × 100</div>
<p>De R$ 80 para R$ 100: 20/80 = 0,25 = <b>25%</b>. O divisor é sempre o valor de antes.</p>`,
q:[
['Um produto sofre dois descontos seguidos de 10%. O desconto total é de:',['19%','20%','10%','21%'],'0,90 · 0,90 = 0,81. Paga-se 81%, então o desconto é de 19%.'],
['6 máquinas fazem um serviço em 10 dias. Em quantos dias 4 máquinas iguais fazem o mesmo serviço?',['15','8','12','6'],'Menos máquinas, mais dias: inversa. 4x = 6 · 10 → x = 15.'],
['Com 20% de desconto, um tênis saiu por R$ 240. O preço original era:',['R$ 300','R$ 288','R$ 260','R$ 280'],'0,80 · x = 240 → x = 300. Não some 20% ao 240: os 20% são do preço original.'],
['Um salário passou de R$ 2.000 para R$ 2.300. O aumento foi de:',['15%','13%','30%','3%'],'300/2000 = 0,15 = 15%.']]},

{id:'areas',m:'Matemática',t:'Área e perímetro',min:6,h:`
<table><tr><th>Quadrado</th><td>L²</td></tr><tr><th>Retângulo</th><td>base × altura</td></tr><tr><th>Paralelogramo</th><td>base × altura</td></tr><tr><th>Triângulo</th><td>(base × altura) / 2</td></tr><tr><th>Trapézio</th><td>(B + b) × h / 2</td></tr><tr><th>Losango</th><td>(D × d) / 2</td></tr><tr><th>Triângulo equilátero</th><td>L²√3 / 4</td></tr><tr><th>Círculo</th><td>πr²</td></tr><tr><th>Circunferência (contorno)</th><td>2πr</td></tr></table>
<p><b>Perímetro</b> é a soma dos lados (cerca, rodapé), em m. <b>Área</b> é a superfície (piso, grama), em m².</p>
<h3>Figura composta</h3>
<p>Divida em figuras conhecidas e some, ou calcule a maior e subtraia o buraco. Terreno 10 × 8 com piscina 4 × 3: 80 − 12 = <b>68 m²</b> livres.</p>
<p class="dica">1 m² = 10.000 cm², e não 100. Se der o diâmetro, divida por 2 antes de usar πr². Dobrar os lados multiplica a área por 4.</p>`,
q:[
['Um terreno em forma de trapézio tem bases de 20 m e 12 m e altura de 10 m. Sua área é:',['160 m²','320 m²','240 m²','120 m²'],'(20 + 12) · 10 / 2 = 160.'],
['Uma praça circular tem 20 m de diâmetro. Usando π = 3,14, a área é:',['314 m²','1.256 m²','62,8 m²','628 m²'],'O raio é 10. A = 3,14 · 10² = 314.'],
['Quantos metros de cerca, com 3 voltas de arame, são necessários para um terreno de 15 m por 10 m?',['150 m','50 m','450 m','75 m'],'Perímetro: 2 · (15 + 10) = 50 m. Três voltas: 150 m.']]},

{id:'periodo',m:'Português',t:'Período simples: termos da oração',min:9,h:`
<p>Período simples tem <b>um verbo</b> (ou uma locução verbal). Roteiro: ache o verbo, pergunte “quem?” para achar o sujeito e só depois veja os complementos.</p>
<h3>Sujeito</h3>
<ul><li><b>Simples:</b> um núcleo. <i>Os <u>alunos</u> saíram.</i></li><li><b>Composto:</b> dois ou mais. <i><u>Ana</u> e <u>Léo</u> saíram.</i></li><li><b>Oculto:</b> a terminação do verbo mostra. <i>Saímos cedo.</i> (nós)</li><li><b>Indeterminado:</b> não se sabe quem. <i>Roubaram o carro. Precisa-se de ajuda.</i></li><li><b>Oração sem sujeito:</b> fenômeno da natureza, “haver” no sentido de existir, “fazer” indicando tempo. <i>Choveu. Há vagas. Faz dois anos.</i></li></ul>
<h3>Verbo e complementos</h3>
<table><tr><th>Objeto direto</th><td>sem preposição obrigatória: <i>Comprei <u>um livro</u>.</i></td></tr><tr><th>Objeto indireto</th><td>com preposição: <i>Gosto <u>de música</u>.</i></td></tr><tr><th>Predicativo do sujeito</th><td>característica do sujeito, comum com verbo de ligação: <i>Ela está <u>feliz</u>.</i></td></tr></table>
<h3>Modificadores</h3>
<table><tr><th>Adjunto adnominal</th><td>modifica o substantivo: <i><u>O</u> <u>velho</u> carro parou.</i></td></tr><tr><th>Adjunto adverbial</th><td>tempo, lugar, modo, causa: <i>Chegou <u>ontem</u>.</i></td></tr></table>
<p><b>Predicado:</b> nominal (ligação + predicativo), verbal (verbo de ação) ou verbo-nominal (ação + predicativo: <i>Chegou cansado</i>).</p>
<p class="dica"><b>Efeito de sentido:</b> sujeito indeterminado esconde o responsável (“Quebraram o vaso”). Adjuntos dão opinião e precisão (“o <u>lamentável</u> episódio”).</p>`,
q:[
['Em “Há muitos problemas na cidade”, o sujeito é:',['inexistente (oração sem sujeito)','“muitos problemas”','oculto','indeterminado'],'“Haver” no sentido de existir é impessoal. “Muitos problemas” é objeto direto.'],
['Em “Os moradores precisam de água”, o termo “de água” é:',['objeto indireto','objeto direto','adjunto adverbial','predicativo do sujeito'],'Quem precisa, precisa DE algo: complemento com preposição pedida pelo verbo.'],
['Um político diz: “Cometeram erros na gestão”. O sujeito indeterminado serve para:',['não apontar quem errou','destacar o culpado','indicar um fenômeno da natureza','mostrar que o falante errou'],'O verbo na 3ª pessoa do plural sem referente esconde o responsável.'],
['Em “Os alunos chegaram cansados à escola”, “cansados” é:',['predicativo do sujeito','adjunto adverbial de modo','objeto direto','adjunto adnominal'],'Indica o estado dos alunos ao chegar e concorda com “alunos”. O predicado é verbo-nominal.']]},

{id:'coesao',m:'Português',t:'Coesão referencial e sequencial',min:7,h:`
<h3>Referencial: retomar sem repetir</h3>
<ul><li><b>Anáfora</b>, retoma o que já veio: <i>Comprei um livro. <u>Ele</u> é ótimo.</i></li><li><b>Catáfora</b>, antecipa: <i>Só quero <u>isto</u>: paz.</i></li><li><b>Sinônimo ou termo geral:</b> <i>o cachorro… <u>o animal</u></i></li><li><b>Elipse</b>, omite: <i>Ana chegou e (ela) saiu.</i></li></ul>
<p>Trocar “o político” por “o corrupto” também mostra a <b>opinião</b> do autor.</p>
<h3>Sequencial: ligar ideias</h3>
<table><tr><th>Adição</th><td>e, além disso, também</td></tr><tr><th>Oposição</th><td>mas, porém, no entanto, contudo, todavia</td></tr><tr><th>Concessão</th><td>embora, apesar de, ainda que</td></tr><tr><th>Causa</th><td>porque, visto que, já que</td></tr><tr><th>Consequência</th><td>tão… que, de modo que</td></tr><tr><th>Conclusão</th><td>portanto, logo, assim</td></tr><tr><th>Condição</th><td>se, caso, desde que</td></tr><tr><th>Finalidade</th><td>para que, a fim de</td></tr><tr><th>Tempo</th><td>quando, enquanto, assim que</td></tr></table>
<p class="dica">A ordem muda o sentido. “É caro, <b>mas</b> é bom” defende a compra. “É bom, <b>mas</b> é caro” desaconselha. A ideia que vem depois do “mas” pesa mais.</p>`,
q:[
['“Embora chovesse, o jogo continuou.” O conectivo indica:',['concessão','causa','condição','conclusão'],'Há um obstáculo (chuva) que não impede o fato principal.'],
['“O prefeito visitou o bairro. Lá, ele ouviu os moradores.” “Lá” e “ele” são exemplos de:',['coesão referencial','coesão sequencial','catáfora','oposição'],'Retomam “o bairro” e “o prefeito”, que já apareceram.'],
['Qual conectivo completa: “Estudou muito, ____ foi aprovado”, com ideia de conclusão?',['portanto','porém','embora','caso'],'A aprovação é a conclusão natural do estudo.']]},

{id:'leitura',m:'Português',t:'Interpretação e gêneros textuais',min:7,h:`
<table><tr><th>Artigo de opinião</th><td>assinado; defende uma tese com argumentos</td></tr><tr><th>Notícia</th><td>informa um fato: o quê, quem, quando, onde, como, por quê</td></tr><tr><th>Reportagem</th><td>aprofunda um tema, com fontes e dados</td></tr><tr><th>Resenha</th><td>descreve <b>e avalia</b> uma obra</td></tr><tr><th>Charge</th><td>crítica a um fato <b>atual</b>; depende do contexto</td></tr><tr><th>Cartum</th><td>humor sobre situação <b>universal</b>, sem data</td></tr><tr><th>Post</th><td>curto, informal, para interagir em rede social</td></tr><tr><th>Propaganda</th><td>quer convencer: vender ou divulgar uma ideia</td></tr></table>
<h3>Perguntas para qualquer texto</h3>
<p>Quem escreveu? Para quem? Onde saiu? Qual é o objetivo? Qual é o tema?</p>
<h3>Tema, tese e argumento</h3>
<ul><li><b>Tema:</b> o assunto. <i>Celular na escola.</i></li><li><b>Tese:</b> a posição. <i>O celular deve ser proibido em aula.</i></li><li><b>Argumento:</b> o porquê. <i>Ele prejudica a concentração.</i></li></ul>
<p><b>Fato</b> pode ser comprovado. <b>Opinião</b> é julgamento: repare em adjetivos, “infelizmente”, “deveria”.</p>
<p class="dica">Ao comparar dois textos: o tema é o mesmo? As opiniões concordam, discordam ou se completam? Marque só o que o texto permite concluir, mesmo que outra alternativa seja verdade no mundo real.</p>`,
q:[
['Qual frase é uma tese?',['As cidades deveriam priorizar o transporte público.','O ônibus transporta passageiros.','A tarifa mudou em janeiro.','O texto trata de transporte.'],'É uma posição que pode ser discutida. As demais são fatos ou tema.'],
['A principal diferença entre charge e cartum é que a charge:',['critica um fato atual e depende do contexto','nunca usa texto verbal','não tem humor','trata de situações sem época definida'],'O cartum é universal; a charge envelhece porque depende da notícia do momento.'],
['Um texto apresenta o enredo de um filme e diz que “a direção decepciona, mas o elenco compensa”. O gênero é:',['resenha','notícia','reportagem','propaganda'],'Descreve a obra e dá uma avaliação.']]},

{id:'humor',m:'Português',t:'Humor, ironia e intertextualidade',min:5,h:`
<ul><li><b>Humor:</b> nasce da quebra de expectativa, do exagero ou do duplo sentido.</li><li><b>Ironia:</b> dizer o contrário do que se pensa. <i>“Que pontual!”</i>, para quem chegou duas horas atrasado.</li><li><b>Crítica:</b> pergunte quem ou o que está sendo questionado.</li></ul>
<h3>Intertextualidade: um texto dentro de outro</h3>
<ul><li><b>Citação:</b> trecho entre aspas, com o autor.</li><li><b>Alusão:</b> referência indireta.</li><li><b>Paráfrase:</b> diz o mesmo com outras palavras.</li><li><b>Paródia:</b> recria mudando o sentido, geralmente com humor ou crítica.</li></ul>
<h3>Como justificar em questão aberta</h3>
<blockquote>“O humor é produzido pela quebra de expectativa entre <u>[o que se esperava]</u> e <u>[o que aconteceu]</u>, o que critica <u>[alvo]</u>.”</blockquote>
<p class="dica">Em charge, leia tudo: título, balões, expressões, objetos ao fundo e data. A crítica costuma estar no contraste entre imagem e fala.</p>`,
q:[
['Em uma rua alagada, um personagem diz: “Que maravilha de obra da prefeitura!”. O recurso é:',['ironia','paráfrase','citação','eufemismo'],'A fala elogia, mas a imagem mostra o problema: o sentido é o contrário.'],
['Um anúncio de padaria usa “Pão ou não pão, eis a questão”. Trata-se de:',['intertextualidade em forma de paródia','citação direta','notícia','paráfrase científica'],'Recria com humor a frase “Ser ou não ser, eis a questão”, de Hamlet, de Shakespeare.']]},

{id:'publicidade',m:'Português',t:'Propaganda e figuras de linguagem',min:6,h:`
<h3>Estratégias de persuasão</h3>
<ul><li><b>Verbo no imperativo:</b> <i>Compre, experimente, venha.</i></li><li><b>“Você”:</b> cria proximidade.</li><li><b>Urgência:</b> <i>Só hoje! Últimas unidades.</i></li><li><b>Autoridade ou famosos:</b> passam confiança.</li><li><b>Emoção e imagem:</b> associam o produto a felicidade ou sucesso.</li><li><b>Presente do indicativo:</b> faz parecer verdade garantida. <i>Limpa e protege.</i></li></ul>
<h3>Figuras que mais caem</h3>
<table><tr><th>Metáfora</th><td>comparação sem “como”: <i>Você é luz.</i></td></tr><tr><th>Comparação</th><td>com conectivo: <i>forte como um touro</i></td></tr><tr><th>Hipérbole</th><td>exagero: <i>morri de rir</i></td></tr><tr><th>Personificação</th><td>ação humana em coisa: <i>seu carro pede carinho</i></td></tr><tr><th>Metonímia</th><td>troca por relação: <i>li Machado de Assis</i></td></tr><tr><th>Antítese</th><td>opostos: <i>pequeno no preço, grande no sabor</i></td></tr><tr><th>Eufemismo</th><td>suaviza: <i>ele partiu</i></td></tr><tr><th>Ambiguidade</th><td>duplo sentido, base dos jogos de palavras</td></tr></table>
<p class="dica">Para responder “qual o efeito”: diga o <b>recurso</b>, o <b>sentido</b> que cria e <b>como isso convence</b> o público.</p>`,
q:[
['Em “Doe sangue. Salve vidas.”, os verbos no imperativo servem para:',['levar o leitor a agir','narrar um fato passado','expressar dúvida','descrever o produto'],'O imperativo faz apelo direto ao interlocutor.'],
['“Sua pele tem sede.” A figura de linguagem é:',['personificação','antítese','eufemismo','comparação'],'Atribui à pele uma sensação de ser vivo, o que sugere que ela precisa do produto.'],
['Um banco anuncia: “A gente rende mais”. O jogo de palavras explora:',['o duplo sentido de “render”: produzir e dar lucro','um erro gramatical','um fato histórico','uma oposição de ideias'],'A ambiguidade une o trabalho da equipe ao rendimento do dinheiro.']]},

{id:'variacao',m:'Português',t:'Variação linguística',min:4,h:`
<table><tr><th>Regional</th><td>mandioca, aipim, macaxeira</td></tr><tr><th>Social</th><td>gírias, jargões, grupos, escolaridade</td></tr><tr><th>Histórica</th><td>vossa mercê → você</td></tr><tr><th>Situacional</th><td>formal na entrevista, informal com amigos</td></tr></table>
<ul><li><b>Norma-padrão:</b> modelo de referência das gramáticas, pedido em situações formais, como a redação.</li><li><b>Preconceito linguístico:</b> julgar alguém como inferior pelo modo de falar.</li></ul>
<p class="dica">Não existe variedade “melhor”: existe a <b>adequada</b> à situação. Alternativa que chama a fala popular de “errada” ou “inferior” quase sempre é a incorreta.</p>`,
q:[
['Rir de alguém por dizer “nós vai” é exemplo de:',['preconceito linguístico','norma-padrão','variação histórica','coesão'],'Julga a pessoa pela variedade que ela usa. A forma foge da norma-padrão, mas isso não torna o falante inferior.'],
['Usar gíria com amigos e linguagem formal em uma entrevista é variação:',['situacional','histórica','regional','ortográfica'],'O mesmo falante adapta a linguagem ao contexto.']]},

{id:'semelhanca',m:'Matemática',t:'Semelhança de triângulos',min:5,h:`
<p>Triângulos semelhantes têm <b>ângulos iguais</b> e <b>lados proporcionais</b>. Mesma forma, tamanhos diferentes.</p>
<h3>Basta um destes casos</h3>
<ul><li><b>AA:</b> dois ângulos iguais. É o que mais cai.</li><li><b>LAL:</b> dois lados proporcionais e o ângulo entre eles igual.</li><li><b>LLL:</b> três lados proporcionais.</li></ul>
<div class="f">a/a′ = b/b′ = c/c′ = k</div>
<p>Perímetros têm razão <b>k</b>; áreas têm razão <b>k²</b>.</p>
<h3>Clássico da sombra</h3>
<p>Uma pessoa de 1,8 m faz sombra de 2 m. No mesmo instante, um poste faz sombra de 10 m:</p>
<div class="f">1,8/2 = h/10 → 2h = 18 → h = 9 m</div>
<p class="dica">Reta paralela a um lado do triângulo cria um triângulo menor semelhante. Compare o menor com o triângulo <b>inteiro</b>, não com o pedaço que sobra.</p>`,
q:[
['Um prédio faz sombra de 15 m quando uma vara de 2 m faz sombra de 3 m. A altura do prédio é:',['10 m','22,5 m','14 m','12 m'],'h/15 = 2/3 → 3h = 30 → h = 10.'],
['Qual informação garante que dois triângulos são semelhantes?',['Dois ângulos de um iguais a dois ângulos do outro','Um lado igual','Mesma área','Mesmo perímetro'],'É o caso AA: com dois ângulos iguais, o terceiro também é.'],
['Dois triângulos semelhantes têm lados na razão 1 para 3. A área do menor é 5 cm². A do maior é:',['45 cm²','15 cm²','30 cm²','8 cm²'],'A razão das áreas é 3² = 9. 5 · 9 = 45.']]},

{id:'reais',m:'Matemática',t:'Números reais e notação científica',min:6,h:`
<p><b>Ordem:</b> parênteses → potências e raízes → × e ÷ → + e −.</p>
<h3>Potências</h3>
<div class="f">aᵐ · aⁿ = aᵐ⁺ⁿ &nbsp;&nbsp; aᵐ ÷ aⁿ = aᵐ⁻ⁿ<br>(aᵐ)ⁿ = aᵐ·ⁿ &nbsp;&nbsp; a⁰ = 1 &nbsp;&nbsp; a⁻ⁿ = 1/aⁿ</div>
<p>(−3)² = 9, mas −3² = −9. (a ≠ 0 no expoente zero e no negativo.)</p>
<h3>Raízes</h3>
<ul><li>√a · √b = √(a·b), com a e b positivos</li><li>√50 = √(25·2) = 5√2</li><li>√9 + √16 = 7, e <b>não</b> √25</li><li>Racionalizar: 6/√3 = 6√3/3 = 2√3</li></ul>
<h3>Notação científica</h3>
<div class="f">N × 10ⁿ, com 1 ≤ N &lt; 10</div>
<ul><li>45.000 = 4,5 × 10⁴</li><li>0,0032 = 3,2 × 10⁻³</li><li>(2 × 10⁵) · (6 × 10³) = 12 × 10⁸ = 1,2 × 10⁹</li></ul>
<p class="dica">Para somar, iguale os expoentes antes: 3 × 10⁴ + 5 × 10³ = 3 × 10⁴ + 0,5 × 10⁴ = 3,5 × 10⁴.</p>`,
q:[
['0,00056 em notação científica é:',['5,6 × 10⁻⁴','56 × 10⁻⁵','5,6 × 10⁴','5,6 × 10⁻³'],'A vírgula anda 4 casas para a direita. 56 × 10⁻⁵ tem o mesmo valor, mas 56 não está entre 1 e 10.'],
['O valor de 2³ · 2⁻⁵ é:',['1/4','−4','4','1/16'],'2³⁻⁵ = 2⁻² = 1/4.'],
['Simplificando √72:',['6√2','2√6','36√2','8√3'],'72 = 36 · 2, então √72 = 6√2.']]},

{id:'graficos',m:'Matemática',t:'Gráficos que enganam',min:4,h:`${barras}
<p>Os valores são iguais nos dois lados: 50 e 52. À esquerda, o eixo cortado faz um aumento de 4% parecer enorme.</p>
<h3>O que conferir</h3>
<ul><li>O eixo começa no zero?</li><li>A escala tem intervalos iguais?</li><li>Tem título, legenda e unidade?</li><li>Tem <b>fonte e data</b>?</li><li>O período foi escolhido para favorecer uma ideia?</li><li>As fatias da pizza somam 100%?</li><li>Efeito 3D ou figuras ampliadas distorcem o tamanho?</li></ul>
<p class="dica">Resposta pronta: “O gráfico induz ao erro porque <u>[problema]</u>, o que faz parecer que <u>[impressão falsa]</u>, quando na verdade <u>[dado real]</u>.”</p>`,
q:[
['Um gráfico de barras mostra 80 e 84 com o eixo começando em 78. Isso faz a diferença parecer:',['maior do que é','menor do que é','igual à real','negativa'],'As barras aparecem com alturas 2 e 6, uma o triplo da outra, mas o aumento real é de 5%.'],
['Um gráfico de pizza tem fatias de 45%, 40% e 25%. O problema é que:',['a soma passa de 100%','faltam cores','deveria começar em zero','os valores são pequenos'],'45 + 40 + 25 = 110%. As partes de um todo devem somar 100%.']]}
];
