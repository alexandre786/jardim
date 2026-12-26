---
tipo: conceito
Criado em: 2026-12-25 13:13
publish: true
aliases:
  - Markov blanket
  - Manta de Markov
  - Envelope de Markov
---
O cobertor de Markov (*Markov blanket*) é um conjunto de variáveis que separa estatisticamente um sistema de seu ambiente em um modelo probabilístico: conhecidos os estados do cobertor ($b$), os **estados internos** ($\mu$) e os **estados externos** ($\eta$) tornam-se condicionalmente independentes entre si. Introduzido por [[Judea Pearl]] (1988) em redes bayesianas — reunindo os *pais*, os *filhos* e os *outros pais dos filhos* de um nó —, foi adaptado por [[Karl Friston]] no Princípio da Energia Livre e na Inferência Ativa, sendo particionado em **estados sensoriais** ($s$) e **estados ativos** ($a$), isto é, $b = (s, a)$. Trata-se de uma fronteira no **espaço de estados** (interface de abertura seletiva), e não necessariamente de uma barreira física ou termodinâmica rígida.

---

### Comentários pedagógicos

- **Origem e fundamentação:** Nasce na teoria das probabilidades e grafos causais (Judea Pearl, 1988), onde a versão mínima sem redundância é chamada de *fronteira de Markov*. Na mecânica bayesiana e na Inferência Ativa ([[Karl Friston]]; Parr, Da Costa e Friston, 2020), o cobertor pressupõe **acoplamento esparso**: os estados internos influenciam os externos apenas via estados ativos ($a$) e são afetados por eles apenas via estados sensoriais ($s$).
- **Divergência crítica (fronteira ontológica vs. epistêmica):** O estatuto do cobertor é um dos debates mais quentes da filosofia da mente contemporânea. Críticos como Bruineberg, Dolega, Dewhurst e Baltieri (2020, *"The emperor's new Markov blankets"*) e Mel Andrews (2021, *"The math is not the territory"*) alertam contra a reificação — confundir uma partição estatística **epistêmica** (ferramenta de modelagem do cientista) com a fronteira **ontológica** real de um organismo vivo. Já autores como Kirchhoff, Kiverstein e Robertson (2022) e [[Maxwell Ramstead|Ramstead]], Kirchhoff e Friston (2020) discutem o limite entre realismo científico e instrumentalismo ao aproximar a Inferência Ativa da [[Abordagem enativa]].
- **Diálogo epistemológico ([[Fechamento operacional]] e [[Humberto Maturana]]):** Como você mesmo observou, o cobertor oferece uma linguagem matemática para pensar um fechamento **dinâmico e operacional** sem exigir fechamento material. Ao mesmo tempo, o alerta de Bruineberg e Andrews ecoa a advertência de [[Humberto Maturana]] de não confundir as distinções traçadas pelo observador com a operação autônoma do sistema.
- **Temas relacionados:**
  - [[Karl Friston]] — transpõe o formalismo de Pearl das redes bayesianas para a auto-organização biológica sob o Princípio da Energia Livre.
  - [[Processamento Preditivo]] — descreve a dinâmica pela qual os estados internos atualizam modelos e agem através do cobertor ($s, a$) para reduzir erro de predição.
  - [[Fechamento operacional]] — contrapartida sistêmica e enativa da ideia de fronteira autônoma sem isolamento termodinâmico.
  - [[Autopoiese]] — fornece o critério biológico (autoprodução e autodistinção) com o qual o cobertor estatístico é frequentemente comparado — e tensionado.
