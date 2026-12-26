---
tipo: conceito
Criado em: 2026-12-26 09:55
publish: true
aliases:
  - EPM
  - SEM
  - Standard Error of Measurement
---
O erro padrão de mensuração (EPM, ou *SEM*, do inglês *standard error of measurement*) estima o [[Desvio-padrão|desvio-padrão]] da oscilação esperada dos [[Escore observado|escores observados]] em torno do [[Escore verdadeiro|escore verdadeiro]] devido ao [[Erro de medida|erro aleatório de medida]]. Na [[Teoria Clássica dos Testes]] (TCT), equivale à raiz quadrada da variância de erro e depende diretamente do desvio-padrão normativo ($SD$) e da [[Fidedignidade|fidedignidade]] ($r_{xx}$) do instrumento:

$$\text{SEM} = SD\sqrt{1 - r_{xx}}$$

---

### Comentários pedagógicos

- **Relação com [[Intervalo de confiança|intervalo de confiança]] (IC) e reavaliações:** Quanto maior a fidedignidade ($r_{xx}$), menor o EPM e mais estreito o IC construído ao redor do escore observado (*Compêndio de Avaliação Psicológica*, Cap. 3; Bertola, *Psicometria e estatística aplicada à neuropsicologia clínica*, Cap. 3, p. 87; Apêndice D, p. 176). Em geral reporta-se o IC a $90\%$ ou $95\%$: no WISC-IV, por exemplo, um [[QI]] observado de $100$ pode exibir IC de $95\text{–}105$ ($95\%$). Em acompanhamentos longitudinais, o SEM fundamenta o erro-padrão da diferença ($SE_D = \sqrt{2 \cdot (\text{SEM})^2}$) e o **Índice de Mudança Confiável (RCI)** ($\text{RCI} = (S_2 - S_1)/SE_D$, corte em $\pm 1{,}96$ para $p \le 0{,}05$), distinguindo mudança clínica real de flutuação aleatória (Bertola, pp. 79 e 176–177).
- **Divergência no corpus — EPM global (TCT) vs. condicional (TRI):** Na TCT, calcula-se um único EPM para todo o instrumento. Já na [[Teoria de Resposta ao Item]] (Bertola, p. 86; *Compêndio*, Cap. 4), o erro-padrão varia conforme o nível de habilidade ($\theta$) e a informação fornecida pelos itens naquele ponto da escala. Pasquali (*Psicometria*, Cap. 6, p. 168) distingue ainda o EPM (ligado à fidedignidade) do *erro de estimação* na validade ($s_d = s_1\sqrt{1 - r_{12}^2}$).
- **Diálogo epistemológico e clínica:** O EPM traduz matematicamente uma postura não essencialista: o número obtido em um teste nunca é um ponto exato, mas uma faixa probabilística situada. Bertola (Cap. 3, p. 88) ilustra um QI observado de $70$ cujo IC de $95\%$ vai de $66$ a $76$ — atravessando duas classificações clínicas distintas (*Extremamente Baixo* e *Limítrofe*). Tratar o ponto $70$ como sentença rígida violaria tanto o rigor psicométrico quanto a cautela diagnóstica exigida para o [[Laudo psicológico]] pela [[CFP 006-2019 - Elaboração de documentos escritos|Resolução CFP nº 06/2019]].
- **Temas relacionados:**
  - [[Erro de medida]] — fonte conceitual cuja variância determina o EPM.
  - [[Fidedignidade]] — quanto maior $r_{xx}$, menor o EPM e mais precisa a estimativa.
  - [[Intervalo de confiança]] — faixa interpretativa construída a partir do EPM ao redor do escore observado.
  - [[Escore observado]] e [[Escore verdadeiro]] — polos entre os quais o EPM quantifica a incerteza aleatória.
