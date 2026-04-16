# Documento Tecnico de Mecanicas

## 1. Escopo

Este documento descreve as mecanicas centrais da partida, os estados do jogo, as regras de pontuacao e os comportamentos esperados do sistema para a versao inicial do produto.

## 2. Estruturas centrais

### 2.1 Partida

Uma partida contem:

- ate 3 times
- ate 10 jogadores por time
- uma trilha de progresso por equipe
- uma ordem de turnos definida pelo minigame inicial
- ranking individual geral

### 2.2 Time

Um time deve possuir:

- identificador
- nome
- cor
- lista de jogadores
- posicao atual na trilha
- tempo de audio de sabotagem restante por rodada

### 2.3 Jogador

Cada jogador deve possuir:

- identificador
- nome de exibicao
- time atual
- cor individual
- status de conexao
- pontuacao individual acumulada
- quantidade de vitorias de rodada como mentalista
- quantidade de estrelas de narrador

### 2.4 Rodada

Cada rodada deve possuir:

- time da vez
- narrador da vez
- espectro da rodada
- alvo secreto
- dica textual
- classificacao da IA para a dica
- margens validas da rodada
- palpites individuais secretos
- posicao do ponteiro coletivo
- jogador atualmente controlando o ponteiro
- votos de aprovacao do time da vez
- cronometro da fase coletiva
- controle de audio de sabotagem por time adversario
- resultado final da rodada

## 3. Estados da partida

Estados recomendados:

1. `LOBBY`
2. `TEAM_SETUP`
3. `MINIGAME_ORDEM`
4. `ROUND_PREP`
5. `DICA_NARRADOR`
6. `AVALIACAO_IA`
7. `PALPITE_INDIVIDUAL`
8. `DISCUSSAO_COLETIVA`
9. `FECHAMENTO_RODADA`
10. `RESULTADO_RODADA`
11. `CHECK_VITORIA`
12. `END_GAME`

## 4. Fluxo detalhado da rodada

### 4.1 Preparacao

- Selecionar o time da vez conforme ordem da partida
- Selecionar o narrador da vez dentro do time
- Sortear ou carregar o espectro da rodada
- Gerar alvo secreto dentro do espectro

### 4.2 Dica do narrador

- Apenas o narrador recebe o alvo secreto
- O narrador envia uma dica em texto
- O sistema encaminha a dica para avaliacao da IA

### 4.3 Avaliacao da IA

A IA deve analisar a dica para detectar:

- grandezas numericas
- unidades de medida
- escalas explicitas
- termos comparativos excessivamente direcionais
- pistas que revelem intensidade ou posicao de forma literal

Saidas esperadas:

- classificacao textual: `normal`, `reduzida` ou `muito reduzida`
- justificativa curta para exibicao
- lista de margens validas da rodada

Mapeamento inicial sugerido:

- `normal` -> margens 1, 2, 3 e 4 validas
- `reduzida` -> margens 2, 3 e 4 validas
- `muito reduzida` -> margens 3 e 4 validas ou somente 4, conforme severidade

Observacao:
casos extremos podem resultar em apenas a margem 4 ativa.

### 4.4 Palpite individual secreto

- Todos os jogadores da partida registram um palpite individual secreto
- O palpite e armazenado sem exibicao para os demais
- O jogador nao pode alterar o palpite apos confirmar, salvo regra futura em contrario
- A fase coletiva so inicia quando todos enviarem ou quando houver uma politica futura de timeout

### 4.5 Discussao coletiva do time da vez

Duracao maxima:

- 5 minutos

Regras do ponteiro coletivo:

- existe apenas um ponteiro coletivo visivel
- o ponteiro fica neutro quando nao esta sendo controlado
- quando um jogador do time da vez clica para controlar, o ponteiro assume a cor desse jogador
- enquanto esse jogador controla, ninguem mais pode mover o ponteiro
- ao soltar o controle, o ponteiro volta a ficar disponivel
- apenas jogadores do time da vez podem controlar o ponteiro

Regras de aprovacao:

- apenas jogadores do time da vez votam aprovacao
- a rodada pode ser encerrada antes do tempo por maioria simples
- se o tempo acabar, a posicao atual do ponteiro e fechada automaticamente

### 4.6 Sabotagem por audio

Para cada time que nao estiver na vez:

- existe uma janela total de 1 minuto de audio de sabotagem na rodada
- o audio so pode ser ativado apos 30 segundos do inicio da discussao coletiva
- o tempo e compartilhado pelo time inteiro
- o audio pode ser aberto no momento escolhido pelo time
- ao atingir o limite, o microfone desse time e bloqueado para o restante da rodada
- times adversarios nao podem mover o ponteiro coletivo

## 5. Regras de pontuacao

### 5.1 Pontuacao por equipe

Somente o time da vez pode avancar na trilha.

Mapeamento:

- acerto em margem 1 valida -> avanca 1 casa
- acerto em margem 2 valida -> avanca 2 casas
- acerto em margem 3 valida -> avanca 3 casas
- acerto em margem 4 valida -> avanca 4 casas
- fora das margens validas -> nao avanca

### 5.2 Pontuacao individual

Todos os jogadores participam do ranking geral.

Metricas minimas recomendadas:

- distancia do palpite ao alvo
- quantidade de vitorias como mentalista da rodada
- colocacoes por rodada

### 5.3 Mentalista da rodada

Definicao:

- jogador com menor distancia entre palpite individual secreto e alvo real

Empate:

- jogadores empatados compartilham a mesma colocacao
- o ranking acumulado deve preservar empates equivalentes

### 5.4 Estrela do narrador

Regra:

- se o time da vez acertar exatamente a margem central maxima, o narrador recebe uma estrela

Uso:

- a estrela atua apenas como criterio de desempate no ranking final

## 6. Minigame de ordem dos turnos

Objetivo:

- definir a ordem inicial dos times

Regras:

- todos os jogadores clicam para gerar forca para seu time
- a forca e coletiva
- o balanceamento considera o numero total de jogadores do time
- o ultimo time sobrevivente joga primeiro
- o primeiro eliminado joga por ultimo

Formula inicial sugerida:

`forca_normalizada = total_cliques / total_jogadores_do_time`

Detalhes exatos de simulacao podem ser refinados depois.

## 7. Criticos de UX e sincronizacao

Pontos que o sistema precisa tratar bem:

- sincronizacao em tempo real do ponteiro coletivo
- bloqueio de concorrencia no controle do ponteiro
- contadores regressivos visiveis
- indicacao clara de quem esta controlando o ponteiro
- separacao visual entre palpite individual e decisao coletiva
- feedback claro sobre maioria atingida
- exibir estados do audio de sabotagem por time

## 8. Regras de revelacao de resultado

Ao final da rodada, o sistema deve exibir:

- espectro da rodada
- alvo real
- margem da dica avaliada pela IA
- justificativa curta da IA
- posicao final do ponteiro coletivo
- posicao individual de todos os jogadores
- casas avancadas pelo time da vez
- mentalista ou mentalistas da rodada
- estrela do narrador, quando aplicavel

## 9. Condicao de vitoria

- a partida termina quando um time alcanca o final da trilha
- em caso de necessidade futura, criterios de desempate entre equipes podem ser adicionados

## 10. Riscos tecnicos a considerar depois

- latencia e sincronizacao do ponteiro em tempo real
- arbitrariedade da IA ao classificar dicas
- abuso de audio e moderacao de voz
- timeout de jogadores ausentes na fase de palpite secreto
- escalabilidade de salas com ate 30 jogadores

## 11. Decisoes ja fechadas

- ate 3 times
- ate 10 jogadores por time
- ordem inicial definida por minigame
- todos fazem palpite individual secreto
- palpite secreto acontece antes da fase coletiva
- time da vez move o ponteiro coletivo
- controle do ponteiro e exclusivo por jogador enquanto pressionado
- fechamento por maioria ou por timeout de 5 minutos
- sabotagem por audio apenas para times adversarios
- sabotagem inicia apenas apos 30 segundos
- audio de sabotagem e limitado a 1 minuto por time por rodada
- ranking individual e geral da partida
- mentalista da rodada e quem fica mais perto do alvo
- empates compartilham colocacao
- narrador ganha estrela apenas como desempate
- IA ajusta dinamicamente as margens validas
