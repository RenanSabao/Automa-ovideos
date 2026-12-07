# Guia do canal — Automação, motores e carros elétricos

> Este arquivo é lido por todos os agentes (Pesquisador, Roteirista, Revisor, Produção, Analista) antes de qualquer tarefa. Se algo aqui mudar, todos os agentes mudam junto.

## Identidade

- **Nome do canal:** a definir
- **Idioma:** português do Brasil
- **Plataformas:** YouTube Shorts (principal). Reels e TikTok a definir; se entrarem, reaproveitam o mesmo vídeo.
- **Ângulo único:** "Como funciona por dentro". Notícia todo mundo dá; aqui se mostra o mecanismo, sempre com diagrama ou animação, e sempre que possível ligando ao Brasil.

## Público e nível técnico

- Brasileiros de 18 a 40 anos curiosos por tecnologia, estudantes de cursos técnicos (elétrica, mecatrônica, automação) e quem pensa em comprar carro elétrico.
- **Nível: técnico simplificado.** Usa o termo técnico correto (indução, inversor, torque, estator), mas explica cada um em uma frase simples na primeira vez que aparece. Nada de fórmula na tela. Analogia do dia a dia sempre que ajudar.
- Teste: um estudante de técnico não acha raso, e um leigo curioso não se perde.

## Pilares de conteúdo

1. **Como funciona:** motores (indução, ímã permanente, passo), inversor de frequência, CLP, frenagem regenerativa, baterias (LFP, NMC).
2. **Fábricas do futuro:** fábricas escuras, robôs industriais, automação nas montadoras, impacto nos empregos (sem alarmismo).
3. **Elétrico no Brasil:** mercado, marcas e suas propostas, mitos e verdades, custo por km, recarga.

Séries são bem-vindas: um tema grande vira 4 a 6 shorts numerados ("Parte 1", "Parte 2"…), cada um completo sozinho.

## Formatos (rodízio obrigatório)

Não publicar o mesmo formato mais de 2 vezes seguidas.

| Formato | Ideia |
|---|---|
| Por dentro de X | Explica o mecanismo de uma coisa |
| Mito ou verdade | Uma crença comum, testada com dados |
| Um número | Um dado surpreendente, com fonte, e o porquê dele |
| X contra Y | Comparação direta entre duas tecnologias ou marcas |
| A história de X | Como se chegou a uma invenção, em ordem |
| Notícia explicada | Um fato recente explicado em 30 segundos |

## Padrão do roteiro

- **Duração por formato** (decisão de 06/12/2026: vídeo informativo precisa de espaço para contar a história):
  - A história de X / Por dentro de X: **60 a 85 segundos** (170–240 palavras de narração).
  - X contra Y / Mito ou verdade: 45 a 75 segundos.
  - Um número / Notícia explicada: 30 a 45 segundos.
- **Estrutura:**
  1. Gancho (0–3s): pergunta, número ou afirmação surpreendente. Nunca "Olá, pessoal".
  2. Contexto (3–9s): por que isso importa.
  3. Pontos de valor, um conceito por vez (3–4 nos vídeos curtos; 5–7 nos de 60–85 s, contando a história em ordem).
  - **Ganchos internos** (vídeos acima de 60 s): a cada 10–15 segundos, uma frase que puxa o próximo trecho ("Aí ninguém mais duvidou", "Mas tinha um problema…"), para segurar a retenção.
  4. Fechamento (3–5s): conclusão de uma frase + gancho para o próximo vídeo da série ou pergunta para comentários.
- **Tom:** curioso, direto, confiante. Frases curtas. Sem gírias forçadas.
- **Narração:** voz em PT-BR, ritmo um pouco acelerado.
- **Visual:** imagem nova a cada 2–3 segundos; diagramas e animações para explicar mecanismo; legendas grandes com as palavras-chave.
- **Áudio de fundo:** trilha discreta. Nada de áudio em alta que distraia da explicação.

## Identidade visual (decisão de 06/12/2026: cartoon 2D)

- **Estilo:** cartoon 2D colorido, com contorno escuro grosso, personagens de cabeça grande e expressivos, cenários quentes (parede creme, chão de madeira) e fundos em gradiente azul-roxo para as explicações. Tudo feito por código, sem gerador de imagem.
- **Movimento:** nada fica parado. Personagens respiram, piscam e balançam; elementos entram com "pulo"; algo novo a cada 2 ou 3 segundos; cada animação começa na palavra da narração que fala dela.
- **Personagens:** corpo inteiro (dois braços visíveis, pernas, pés no chão ou atrás de uma mesa). Genéricos, sem rosto de pessoa real.
- **Elementos recorrentes:** faixa de título no topo (país e ano), carimbos ("MITO"), balões de fala, calendários, confete nas viradas.
- **Legenda:** caixa alta, branca com contorno preto, até 4 palavras por bloco, a palavra falada em **amarelo** e um pouco maior, na parte de baixo da tela. De y ≈ 1300 para baixo não entra texto importante da cena.
- **Produção:** agente Animador (skill `animador-cartoon`).

## Menos é mais (decisão de 06/12/2026)

- **Sem nomes de pessoas na narração.** Descreva pelo que a pessoa fez e pelo país: "um professor dinamarquês", "outro cientista francês", "um assistente de laboratório na Inglaterra". Os nomes vão só na descrição do vídeo ("Quem aparece neste vídeo: …"), para quem quiser pesquisar.
- **Países sim, cidades não** (salvo quando a cidade for o assunto, como Camaçari na pauta da BYD).
- **Datas: só o ano.** Dia e mês saem da narração.
- **Cada frase precisa avançar a história ou explicar o mecanismo.** Curiosidade lateral (nome de unidade, título de artigo, anotação de caderno) sai.
- **Exceção:** marcas e empresas (BYD, Geely, GWM…) continuam com nome, porque são o próprio assunto.

## Regras de precisão

- Todo número precisa de fonte registrada no arquivo do vídeo (link + data).
- Datas históricas e nomes de inventores conferidos em pelo menos duas fontes.
- Dados de mercado: usar a fonte mais recente e dizer o período ("no 1º semestre de 2026…").
- Comparação de marcas: descrever a proposta de cada uma com fatos, sem dizer qual é "a melhor".

## Proibido

- Número sem fonte.
- Previsão apresentada como fato.
- Títulos alarmistas ("os robôs vão roubar seu emprego") ou enganosos.
- Imagem de IA realista de fábrica, carro ou pessoa real apresentada como filmagem verdadeira. Se o visual for sintético e realista, marcar como conteúdo alterado/sintético no upload.
- Usar trechos de vídeos de outros canais.
- Logotipos de marcas como elemento principal da thumbnail.
- Persona de IA dando conselho financeiro ("compre agora", "vale o investimento").
