# Guia do canal Rotor Lab (@RotorLab-min)

> Lido por todos os agentes antes de qualquer tarefa no Rotor Lab. O guia está em português; **tudo o que vai ao ar (narração, legenda, título, descrição) é em inglês americano.** Regras de animação e legenda iguais às do Sabão (`automacao/guia.md`), salvo o que está abaixo.

## Identidade

- **Nome:** Rotor Lab · **@:** RotorLab-min
- **Idioma no ar:** inglês dos EUA (grafia americana: "color", "meters → feet/miles" quando for medida do dia a dia).
- **Plataforma:** YouTube Shorts. TikTok e Reels depois de uma semana estável.
- **Ângulo único:** "How it actually works". Notícia todo mundo dá; aqui se mostra o mecanismo em cartoon, e sempre que possível liga ao dia a dia americano.

## Público

- Americanos de 18 a 44 anos curiosos por tecnologia, estudantes de engenharia e cursos técnicos (trade schools), quem trabalha em fábrica e quem está pensando em carro elétrico ou híbrido.
- **Nível: técnico simplificado** (igual ao Sabão): termo técnico certo, explicado em uma frase simples na primeira vez. Analogias americanas (garage, highway, pickup truck, gas station).
- **Unidades:** milhas, °F, dólares. Pode citar a unidade técnica (kWh, kW) com analogia.

## Pilares

1. **How it works:** motores, baterias (LFP, NMC, estado sólido), inversor, frenagem regenerativa, robotáxi.
2. **Factories of the future:** robôs humanoides, braços robóticos, "lights-out factories", reshoring com automação. Sem alarmismo sobre empregos.
3. **EVs in America:** mercado depois do fim do crédito federal, híbrido vs elétrico, recarga, mitos.

## Assuntos em alta nos EUA (pesquisa de 14/12/2026)

- **Vendas de elétricos:** ~106 mil EVs nos EUA em nov/2026, +27% sobre nov/2025 (BEV +42%, plug-in híbridos −19%), mas a comparação é com o tombo logo depois do fim do crédito de US$ 7.500 (set/2025). No acumulado jan–nov/2026, 100% elétricos são 6,3% das vendas (8,0% em 2025) e híbridos 15,8% (Electrek 09/12/2026; NADA via Beinsure 04/12/2026). No mundo, nov/2026 foi o melhor mês do ano (2,26 milhões).
- **Robotáxis:** em 08/12/2026 a Waymo ampliou em ~240 milhas quadradas (+61%) as áreas de Miami, Orlando, Tampa, Dallas e Houston; ~15 metrópoles no total (medição de terceiros: Robotaxi Tracker). Contas para adolescentes ampliadas (fonte fraca, confirmar).
- **Inverno:** autonomia de elétrico no frio e bomba de calor são dúvidas típicas de dezembro.
- **Robôs humanoides nas fábricas:** Optimus em produção inicial desde out/2026; pilotos em tarefas simples (BMW na Carolina do Sul e na Alemanha; Schaeffler previa começar na Alemanha entre dez/2026 e jun/2027).
- **Baterias de estado sólido:** produção piloto de células 100% estado sólido na China desde out/2026; montadoras miram 2027–2028; nada 100% estado sólido à venda nos EUA (GoAuto 01/12/2026).
- **Reshoring e automação:** fábricas voltando aos EUA dependem de automação; "dark factories" ainda raras no país.

O Pesquisador atualiza esta seção toda semana.

## Formatos (rodízio: no máximo 2 iguais seguidos)

| Formato | Ideia |
|---|---|
| Inside X | Mecanismo de uma coisa |
| Myth or fact | Crença comum testada com dados |
| One number | Um dado surpreendente, com fonte, e o porquê |
| X vs Y | Comparação de duas tecnologias (nunca "qual é a melhor") |
| The story of X | Como se chegou a uma invenção |
| News explained | Fato recente explicado |

Durações iguais às do Sabão (história/inside: 60–85 s, cerca de 160–220 palavras em inglês; X vs Y/mito: 45–75 s; número/notícia: 30–45 s).

## Roteiro e voz

### Estrutura "experimento primeiro" (decisão de 07/12/2026)

O vídeo começa pelo que se **vê acontecer**, não pela história. A história entra no fim, em uma frase. Ordem:

1. **O experimento (0–5 s):** uma ação concreta que o espectador consegue imaginar ou repetir: "Put a compass next to a wire…". Imperativo ou "if you…".
2. **O que acontece, com variações (5–25 s):** o resultado e o que muda quando se mexe em uma coisa de cada vez (inverter a pilha, aumentar a corrente, afastar o fio). É aqui que o vídeo ensina.
3. **O porquê (25–45 s):** o mecanismo, com uma analogia. Termo técnico explicado em uma frase.
4. **Quem e quando, em uma frase:** "This was first seen in Denmark in 1820." (país e ano, sem nome).
5. **Onde isso está hoje:** o motor do carro, o ventilador, o robô.
6. **Fechamento:** uma frase + gancho para o próximo vídeo ou pergunta.

Regras do experimento:
- **Fisicamente correto e específico.** Dizer exatamente o que varia e por quê (ex.: o desvio da bússola depende da **corrente** e da distância, e o sentido depende do sentido da corrente; não do "tamanho da bateria").
- **Seguro.** Só experimentos de baixa tensão (pilhas comuns, por poucos segundos). Se o experimento original era perigoso (mercúrio, alta tensão, bateria de lítio, rede elétrica), mostrar no cartoon e dizer "don't try this at home", nunca ensinar a repetir.
- Vale para todos os formatos: até "News explained" e "Myth or fact" abrem com uma cena concreta ("A robot just clocked in at a car plant…").

### Tom e voz

- Gancho nos 3 primeiros segundos, nunca "Hey guys". Frases curtas, tom curioso e confiante, inglês natural (contrações: "it's", "doesn't").
- Ganchos internos a cada 10–15 s ("But there was a catch…").
- Fechamento com uma frase + gancho para o próximo ou pergunta para comentários.
- **Reaproveitamento:** com a estrutura "experimento primeiro", os vídeos do Sabão (H1, H2) não podem ser só redublados; a ordem das cenas muda. Reaproveitar personagens, peças e cenários (`lib.js`, `pecas.js`, cenas2d) e refazer a montagem.
- **Voz:** Todd (ElevenLabs, americano, jovem, didático), em `config/rotorlab.json`.

## Reações (decisão de 07/12/2026)

- **Personagem:** não há gatinho desenhado. O lado "humano" do canal vem de **reações de gatinhos** (GIFs ou clipes curtos) do acervo em `rotorlab/reacoes/`, escolhidos pelo usuário.
- **O cartoon faz só as ilustrações de explicação:** o experimento, os objetos, os diagramas, no fundo de quadro-negro escuro com rabiscos de giz.
- **Visual:** GIF solto, sem moldura, levemente inclinado e em lugar variado da metade de cima da tela (abaixo da faixa de título); a ferramenta sorteia a posição e evita GIFs marcados "evitar" no catálogo.
- **Uso:** de 2 a 4 reações por vídeo, de 1 a 3 segundos cada, presas a uma palavra da narração (`videos/<id>/reacoes.json`). Pontos típicos: logo depois do experimento (confuso/chocado), antes do porquê (carregando), depois da explicação (entendeu/mente explodiu), no fechamento.
- **Nunca** a reação cobre a explicação na hora em que ela é dita, e nunca entra na zona da legenda.
- Se faltar no catálogo a reação que a cena pede, o Animador usa a mais próxima que existir e anota no `log.md` qual faltou.

## Menos é mais

- Sem nomes de pessoas na narração (nomes vão na descrição, "People in this video: …"). Países sim, cidades não (salvo quando a cidade é o assunto). Datas só com ano.
- Marcas e empresas com nome (Tesla, Waymo, BMW…), porque são o assunto. **Executivos não são citados por nome.**

## Precisão e proibido

Mesmas regras do Sabão: todo número com fonte (link + data) no arquivo do vídeo; datas conferidas em duas fontes; previsão nunca como fato; nada de título alarmista; nada de realismo sintético sem marcar; nada de trecho de vídeo de outro canal, exceto as reações curtas do acervo (com fonte anotada); nada de conselho financeiro ("buy this stock", "this EV is a good investment"); nada de tomar lado em política (crédito fiscal, tarifas): explicar o efeito com dados, sem opinião.
