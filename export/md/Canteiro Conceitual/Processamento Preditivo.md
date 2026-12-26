---
tipo: conceito
Criado em: 2026-12-25 10:56
publish: true
aliases:
  - PP
  - Predictive Processing
  - processamento preditivo
---
O Processamento Preditivo (PP) é um *framework* teórico da neurociência cognitiva e da filosofia da mente que concebe o cérebro como uma máquina de inferência hierárquica, invertendo a visão clássica de processamento passivo de estímulos. Em vez de apenas aguardar dados sensoriais para construir representações do mundo, o sistema mantém um **[[Modelo generativo]] hierárquico** que gera continuamente predições descendentes (*top-down*) sobre as causas ocultas das entradas sensoriais a partir de expectativas prévias (*priors*). A discrepância entre a predição e o sinal sensorial efetivo produz um **[[Erro de predição]]** (*prediction error*), propagado de forma ascendente (*bottom-up*) para atualizar o modelo por meio de inferência bayesiana aproximada. O equilíbrio entre revisar o modelo interno (inferência perceptual) ou agir sobre o ambiente para fazer os fluxos sensoriais corresponderem às expectativas (**[[Inferência Ativa]]**) é regulado pela **[[Ponderação de precisão]]** (*precision weighting*), que estima a confiabilidade relativa dos *priors* e dos sinais de erro. Em sua formulação mais abrangente, o PP ancora-se no **[[Princípio da Energia Livre]]** (FEP), segundo o qual sistemas auto-organizados minimizam a energia livre variacional ($F$) como limite superior tratável para a surpresa informacional:

$$
F \ge -\ln P(y \mid m)
$$

---

### Comentários pedagógicos

- **Fundamentação e conceitos-chave:** O corpus reúne [[Karl Friston]] (*The Free-Energy Principle*; *Active Inference*), [[Andy Clark]] (*Surfing Uncertainty*; *Mindware*; *Supersizing the Mind*), [[Jakob Hohwy]] (*The Predictive Mind*), Anil Seth (*Being You*), Thomas Parr (*Active Inference*), [[Lisa Feldman Barrett]] (*How Emotions Are Made*), além de sínteses como *The Oxford Handbook of 4E Cognition*, *Expected Experiences* (Cheng et al.) e o modelo integrativo 3PI de Villiger.
  - **Modelo generativo hierárquico:** arquitetura em múltiplos níveis que codifica regularidades causais do mundo e do corpo; níveis superiores sustentam abstrações e escalas temporais mais lentas.
  - ***Priors* e inferência bayesiana:** expectativas prévias combinadas à verossimilhança dos dados sensoriais para aproximar a distribuição posterior ($P(x \mid y)$) segundo a Regra de Bayes ($P(H \mid E) \propto P(E \mid H)P(H)$).
  - **Precisão e *precision weighting*:** a precisão é o inverso da variância ($\Pi = \sigma^{-2}$), estimando a confiabilidade relativa de *priors* e sinais de erro (associada à atenção e à neuromodulação).
  - **Inferência ativa:** em vez de apenas atualizar crenças internas, o agente age sobre o ambiente para cumprir suas predições proprioceptivas e interoceptivas.
  - **Princípio da Energia Livre (FEP):** minimização da energia livre variacional ($F$) como limite superior tratável da surpresa, levando o organismo a atuar como sistema de autoevidenciação (*self-evidencing*).
- **Divergências teóricas:**
  - *[[Andy Clark]] vs. [[Jakob Hohwy]] (internalismo vs. acoplamento situado):* Hohwy lê o PP via [[Manta de Markov]] como defesa do internalismo epistêmico ("cérebro isolado"). Clark propõe um PP orientado à ação (*action-oriented PP*), vendo a ponderação de precisão como mecanismo que sustenta o acoplamento dinâmico com corpo, ferramentas e nichos socioculturais.
  - *Internalismo vs. [[Cognição 4E]] e [[Abordagem enativa]]:* autores ecológicos e enativos (Bruineberg, Kiverstein, Rietveld, Downey) entendem a minimização de energia livre como dinâmica relacional organismo–ambiente em um campo de *affordances*, não como reconstrução de um mundo oculto atrás de um véu sensorial.
  - *Leitura representacional vs. não representacional:* o PP conservador (*cPP*, Hohwy, Gładziejewski) exige representações internas ricas; o PP radical (*rPP*, Clark, Orlandi, Downey, Bruineberg) trata estruturas preditivas como compressões estatísticas orientadas à ação.
- **Lacunas do corpus:** O acervo aponta limitações abertas: (1) explicação convincente da cognição superior (linguagem, raciocínio abstrato, criatividade) e da fenomenologia consciente da atenção e agência; (2) critérios para evitar expansão conceitual excessiva e definir o lugar da modularidade funcional; (3) subespecificação algorítmica e implementacional nos circuitos neurais; e (4) validação clínica ainda inicial (autismo, depressão, ansiedade, esquizofrenia e psicoterapia), com risco de reducionismo caso simplifique a complexidade subjetiva e contextual.
- **Nota epistemológica não essencialista:** O PP deve ser tomado como **metalinguagem teórica ou esboço de mecanismo**, e não como explicação mecanicista fechada ou ontologia literal do cérebro. Termos como "predição", "expectativa", "crença" e "modelo" operam em nível **subpessoal e estatístico** — não equivalem às categorias da psicologia popular (*folk psychology*) nem exigem realizadores neurais isolados e literais.
- **Temas relacionados:**
  - [[Cobertor de Markov]] — fronteira estatística que separa e acopla estados internos e externos no formalismo da inferência ativa.
  - [[Representação mental]] — reconfigurada no PP como densidade de probabilidade orientada à ação em vez de espelho estático.
  - [[Cognição 4E]] — interlocutora central no debate entre leituras internalistas ([[Jakob Hohwy]]) e orientadas à ação situada ([[Andy Clark]]).
  - [[Autopoiese]] — referência biológica em tentativas de alinhar energia livre variacional e autonomia dos sistemas vivos.
  - [[Cibernética]] — antecedente histórico dos laços circulares de percepção, erro e controle retroalimentado.
