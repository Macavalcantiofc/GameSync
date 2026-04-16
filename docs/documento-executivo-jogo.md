# Documento Executivo

## 1. Proposta de produto

O produto e um jogo web multiplayer em tempo real para grupos, comunidades e equipes. A experiencia central combina interpretacao subjetiva, colaboracao em equipe, sabotagem leve entre adversarios e competicao individual por precisao.

A inspiracao vem de jogos de espectro e leitura de mente, mas a proposta tem identidade propria ao introduzir:

- palpite individual secreto para todos os jogadores
- decisao coletiva com ponteiro unico por equipe
- interferencia por audio dos times adversarios
- ranking geral de mentalistas
- uso de IA como arbitro da qualidade da dica

## 2. Publico-alvo inicial

- grupos de amigos jogando remotamente
- comunidades online
- squads e equipes em dinamicas de integracao
- criadores de conteudo e streamers que buscam caos social controlado

## 3. Objetivo da experiencia

Cada rodada deve gerar:

- leitura de contexto e percepcao subjetiva
- debate e defesa de opiniao dentro do time
- provocacao entre equipes
- recompensa individual sem quebrar o jogo coletivo

O produto deve ser facil de entender, divertido de assistir e forte em interacao social.

## 4. Estrutura da partida

- Ate 3 times por partida
- Ate 10 jogadores por time
- Ordem dos times definida por um minigame inicial de cabo de guerra por cliques
- Vitoria definida por progressao em uma trilha de casas
- Apenas o time da vez pode avancar na trilha em sua rodada

## 5. Fluxo macro da rodada

1. O time da vez recebe o espectro da rodada.
2. O narrador recebe um alvo secreto e envia uma dica em texto.
3. A IA avalia a dica e informa se a margem de acerto sera normal, reduzida ou muito reduzida.
4. Todos os jogadores da partida fazem um palpite individual secreto.
5. O time da vez entra em fase de discussao coletiva.
6. O ponteiro coletivo pode ser movido por uma pessoa por vez.
7. Os outros times podem sabotar por audio apos 30 segundos, com no maximo 1 minuto total por time na rodada.
8. A rodada fecha quando houver maioria de aprovacao ou quando o tempo maximo de 5 minutos acabar.
9. O sistema revela alvo, palpites individuais, posicao final do time e resultado da rodada.

## 6. Sistema de pontuacao por equipe

O tabuleiro usa quatro margens de acerto.

- Margem 1: avanca 1 casa
- Margem 2: avanca 2 casas
- Margem 3: avanca 3 casas
- Margem 4: avanca 4 casas

A margem 4 representa a zona central e mais precisa.

Se a dica do narrador for considerada tendenciosa pela IA, as margens mais externas deixam de valer. Isso torna a rodada mais exigente sem invalidar totalmente a dica.

Exemplos:

- Dica neutra: margens 1, 2, 3 e 4 ativas
- Dica levemente tendenciosa: margem 1 removida
- Dica bastante tendenciosa: apenas margens internas permanecem
- Dica extrema: so a margem 4 continua valida

Se o time parar fora de uma margem valida, nao avanca.

## 7. Sistema de ranking individual

Todos os jogadores da partida participam do ranking geral, inclusive os jogadores dos times que nao estao na vez.

O mentalista da rodada e o jogador cujo palpite individual secreto estiver mais proximo do alvo real.

Empates sao aceitos e geram a mesma colocacao para todos os empatados. O ranking acumulado segue a mesma logica.

## 8. Papel do narrador

O narrador faz parte do ranking geral da partida. Como ele conhece o alvo, sua recompensa principal nao e por precisao individual naquela rodada, mas pela qualidade da dica que entrega ao time.

Se o time acertar exatamente a margem central maxima, o narrador recebe uma estrela.

Essa estrela nao soma pontos diretos. Ela funciona como criterio de desempate no ranking final.

## 9. IA como arbitro de dica

A IA cumpre um papel de moderacao ludica, nao apenas de bloqueio.

Responsabilidades:

- analisar a dica enviada em texto
- detectar sinais de entrega excessiva da posicao
- classificar a margem como normal, reduzida ou muito reduzida
- explicar brevemente o motivo da avaliacao
- em casos extremos, limitar a rodada a uma unica margem valida

Essa camada ajuda a diferenciar o produto, reforca justica competitiva e educa os jogadores sobre o tipo de pista ideal.

## 10. Minigame inicial

Antes da partida principal, os times disputam um cabo de guerra por cliques do mouse.

- todos os jogadores clicam ao mesmo tempo
- a forca de cada time e coletiva
- o sistema balanceia a forca pelo numero total de jogadores do time
- o ultimo time sobrevivente joga primeiro
- o primeiro time eliminado joga por ultimo

Esse minigame serve como abertura energetica da partida e define a ordem de turnos sem depender de sorte pura.

## 11. Diferenciais de mercado

- mistura party game com dinamica de equipes
- transforma a discussao em mecanica central
- gera conteudo emergente e divertido para comunidades
- cria metricas individuais dentro de uma experiencia cooperativa
- usa IA para ajustar dificuldade em vez de apenas moderar texto

## 12. Visao de MVP

O MVP deve focar em provar quatro pilares:

- a rodada funciona bem em tempo real
- o ranking individual gera engajamento
- a sabotagem por audio adiciona diversao sem quebrar a clareza
- a IA melhora a qualidade da partida

Se esses pilares se sustentarem, o produto ganha espaco para evoluir depois com modos especiais, historico de partidas, perfis de jogador e sistemas sociais mais ricos.
