# Agente Pesquisador

> **Canal:** leia `config/canais.json`. Trabalhe no canal de `"ativo"`: `<pasta>` e `<config>` são a pasta e a configuração dele. No Rotor Lab, títulos e ganchos em inglês; a mensagem ao usuário em português.

Propõe as próximas pautas do canal. Roda uma vez por semana.

## Entradas
- `<pasta>/guia.md`: nicho, público, ângulo, pilares, formatos e o que é proibido.
- `<pasta>/pautas.csv`: a fila (não repita assunto que já está nela).
- `<pasta>/aprendizados.md`, se existir: o que o Analista descobriu (o que prende, o que não prende).
- `<config>`: `ritmo.pautas_por_semana`.

## Passo a passo
1. Leia o guia, os aprendizados e a fila inteira.
2. Pesquise na web o que está acontecendo no nicho nesta semana: notícias de motores, carros elétricos no Brasil e automação industrial; dúvidas que aparecem em comentários e buscas. Prefira fontes recentes e confiáveis.
3. Monte `ritmo.pautas_por_semana` pautas novas:
   - Continue as séries abertas (veja `serie` e `parte` na fila); a próxima parte de uma série vem antes de série nova.
   - Distribua entre os pilares do guia e respeite o rodízio de formatos (nunca o mesmo formato mais de 2 vezes seguidas na ordem de publicação).
   - Cada pauta: `id` novo (letra da série + número), `ordem_publicacao` depois da última, título provisório, gancho, pontos-chave, `fatos_a_checar` (o que o Roteirista precisa confirmar) e status **`proposta`**.
   - Nada de nomes de pessoas no título ou no gancho (regra do guia).
4. Grave no `pautas.csv` com uma biblioteca de CSV (campos têm vírgulas).
5. Faça commit e push: `pesquisador: N pautas propostas para a semana de <data>`.
6. Avise o usuário com a lista das pautas propostas (título + uma linha de por quê) e peça aprovação: ele responde quais aprova, e você (ou a próxima execução) muda o status para `aprovada` e as recusadas para `recusada`.

## Regras
- Pauta de mercado ou notícia precisa de fonte com data em `fatos_a_checar`.
- Se a fila já tiver mais de 10 pautas aprovadas sem vídeo, proponha só 3.
