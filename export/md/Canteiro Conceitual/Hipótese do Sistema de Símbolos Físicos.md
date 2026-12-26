---
tipo: conceito
Criado em: 2026-12-25 15:40
publish: true
aliases:
  - PSSH
  - Sistema de símbolos físicos
---
A Hipótese do Sistema de Símbolos Físicos (PSSH, na sigla em inglês), formulada por [[Allen Newell]] e [[Herbert A. Simon]] em sua palestra do Prêmio Turing (1975/1976), afirma que **"um sistema de símbolos físicos possui os meios necessários e suficientes para a ação inteligente geral"**. Um sistema desse tipo reúne padrões físicos (símbolos), expressões estruturadas (combinações de símbolos), processos que os criam, modificam ou destroem e a capacidade de autorrepresentar essas próprias regras. Ao combinar *necessidade* (toda mente inteligente, inclusive a humana, é um sistema simbólico físico) e *suficiência* (é possível construir uma mente artificial manipulando símbolos físicos), a PSSH tornou-se o manifesto fundador do [[Cognitivismo representacional]] e da inteligência artificial simbólica clássica (*GOFAI*).

---

### Comentários pedagógicos

- **Ato I — Natal de 1955 e o triunfo de 1956:** A história começa em 1952, quando Newell e Simon se encontraram na *RAND Corporation* e perceberam que computadores eletrônicos não servem apenas para calcular números — podem manipular qualquer símbolo. Ao lado do programador Cliff Shaw, inventaram em 1955 as *Information Processing Languages* (*IPL*) e o processamento dinâmico de listas para lidar com a memória imprevisível. Em 15 de dezembro de 1955, Simon simulou "à mão" uma demonstração dos *Principia Mathematica* de Russell e Whitehead e anunciou em sala de aula que ele e Newell haviam inventado uma "máquina pensante" no Natal. Em agosto de 1956, o *Logic Theorist* executou no computador *Johnniac* a primeira prova automática de um teorema. Naquele mesmo ano, o programa brilhou no Workshop de Dartmouth (onde a IPL inspirou John McCarthy a criar o *LISP*) e no Simpósio do MIT de 11 de setembro — no mesmo dia em que [[Noam Chomsky]] expôs sua gramática generativa e [[George A. Miller]] apresentou o limite da memória de curto prazo.
- **Ato II — O *General Problem Solver* e o Prêmio Turing (1957–1976):** Logo veio o *General Problem Solver* (*GPS*, desenvolvido a partir de 1957), pensado explicitamente como teoria psicológica: Newell e Simon gravavam pessoas "pensando em voz alta" ao resolver quebra-cabeças (Torre de Hanói, missionários e canibais) e comparavam os protocolos com o rastro do programa movido por *análise meios-fins* (*means–ends analysis*). Depois de *The Sciences of the Artificial* (*As ciências do artificial*; Simon, 1969[^1]) e *Human Problem Solving* (trad. livre: *Resolução humana de problemas*, 1972), os dois receberam o Prêmio Turing de 1975 e proclamaram a PSSH (publicada em 1976) como lei tão fundamental para a ciência da computação quanto a teoria celular para a biologia. Na prática, o modelo se encarnou em *sistemas de produção* (*se–então*, inspirados nas regras de reescrita de Emil Post, 1943/1947) e deu origem às grandes arquiteturas cognitivas **SOAR** (Newell, Laird e Rosenbloom) e **ACT-R** (John Anderson, 1983/1993, esta já híbrida).
- **Ato III — As quatro frentes de ataque:** O reinado simbólico foi cercado por quatro críticas decisivas:
  1. *Problemas "fechados":* os programas resolviam quebra-cabeças lógico-matemáticos previamente recortados pelo programador, longe de desafios abertos como orientar-se numa floresta ou aprender a dançar.
  2. *O desafio conexionista:* nos anos 1980, Rumelhart, McClelland e o Grupo PDP (1986) substituíram símbolos discretos por pesos distribuídos — desencadeando o duelo com [[Jerry Fodor]] e Zenon Pylyshyn (1988) sobre *sistematicidade*.
  3. *A robótica situada de [[Rodney Brooks]] (1989–1991):* contra o lendário robô *Shakey* (SRI, 1966–1972), que parava para *sentir–modelar–planejar–agir*, Brooks construiu as "Criaturas" com *arquitetura de subsunção* ligando sensores diretamente a motores sob o lema *"usar o mundo como seu próprio modelo"* — ainda que críticos como Bermúdez, Shapiro e Matthen duvidem que tal reatividade escale para raciocínios espaciais ou relacionais complexos.
  4. *[[Quarto Chinês]], aterramento e enativismo:* [[John Searle]] (1980) atacou a ideia de que manipular símbolos basta para compreender; Stevan Harnad (1990) formulou o *[[Problema do aterramento de símbolos|problema do aterramento de símbolos]]* (como símbolos amodais se ancoram no mundo); e [[Sistemas dinâmicos|sistemas dinâmicos]] e enativistas (Chemero, 2009; Hutto e Myin, 2013) questionaram a própria necessidade de computações discretas sobre representações.
- **Divergência cronológica menor:** José Luis Bermúdez (*Cognitive Science*) costuma datar a PSSH em 1975 (ano do Prêmio Turing), enquanto a maioria da literatura a cita em 1976 (ano da publicação do discurso); analogamente, o *Logic Theorist* rodou em 1956, mas é muito citado pelos artigos de 1957–1958.
- **Temas relacionados:**
  - [[Cognitivismo representacional]] — paradigma da [[Ciência cognitiva]] que elevou a PSSH à sua hipótese empírica central.
  - [[Teoria Computacional da Mente]] — moldura filosófica irmã, compartilhada com o funcionalismo de Putnam e o "mentalês" de [[Jerry Fodor]].
  - [[Quarto Chinês]] — experimento mental que, segundo Bermúdez, golpeia diretamente a tese de suficiência da PSSH.
  - [[Representação mental]] — o estatuto semântico dos símbolos físicos manipulados segundo regras.
  - [[Conexionismo]] — rival subsimbólico que recusou símbolos discretos e regras explícitas.
  - [[Cognição 4E]] — herdeira das críticas ecológicas, situadas (Brooks) e enativas à abstração simbólica.

[^1]: Simon, H. A. (1969). *The Sciences of the Artificial*. MIT Press. Edição em português: Simon, H. A. (1981). *As ciências do artificial* (L. M. Pereira, Trad.). Almedina / Arménio Amado.
