---
tipo: conceito
Criado em: 2026-12-26 09:55
publish: true
aliases:
  - Saturação fatorial
  - Factor loading
---
Na [[Análise fatorial|análise fatorial]], a carga fatorial (ou saturação, $a_j$) mede a correlação ou covariância entre uma [[Variável observada|variável observada]] (o [[Item|item]] $X_j$) e um [[Fator latente|fator comum]] ($F$) que representa o construto subjacente. Expressando o grau em que o comportamento do item é explicado pelo fator, varia de $-1$ a $+1$ e conecta diretamente o modelo estatístico à [[Validade|validade]] de construto, pois a soma dos quadrados das cargas de um item nos fatores comuns define sua [[Comunalidade|comunalidade]] ($h^2$).

---

### Comentários pedagógicos

- **Modelo fatorial e decomposição da variância:** Em *Psicometria: Teoria dos Testes na Psicologia e na Educação* (Cap. 6, pp. 169, 173–174), Luiz Pasquali formaliza o item como:
  $$X_1 = a_1 F + d_1 U_1$$
  em que $a_1$ é a carga fatorial e $U_1$ a [[Unicidade|unicidade]] (que agrega variância específica $s_j^2$ e erro de medida $e_j^2$). A [[Comunalidade|comunalidade]] corresponde a:
  $$h^2 = a_{j1}^2 + a_{j2}^2 + \dots + a_{jr}^2$$
  Por exemplo (*Instrumentação psicológica*, Cap. 8, p. 190), um item com carga $0{,}80$ no fator 1 e $0{,}10$ no fator 2 tem $h^2 = 0{,}64 + 0{,}01 = 0{,}65$ ($65\%$ de variância compartilhada com os fatores).
- **Critérios de retenção e divergência no corpus:** Pasquali (*Psicometria*, Cap. 5, p. 116) recomenda carga mínima de **$0{,}30$** (e mesmo sinal em testes de aptidão), descartando itens abaixo desse limiar por violarem a [[Unidimensionalidade|unidimensionalidade]]. Já estudos empíricos citados no *Compêndio de Avaliação Psicológica* (Melo et al., 2015) adotam ponto de corte mais restritivo (**$> 0{,}40$**). Pasquali (Cap. 5, p. 117; Cap. 6, pp. 174–175) ressalva ainda três limites da análise fatorial tradicional: linearidade estrita, pressupostos bivariados em itens dicotômicos e arbitrariedade da rotação de eixos sem teoria prévia.
- **Diálogo epistemológico:** Uma carga fatorial elevada não "descobre" uma essência física oculta no cérebro; indica apenas que, naquela [[Amostra normativa|amostra]] e sob aquele formato de tarefa, o item co-varia de modo consistente com os demais indicadores da mesma rede teórica.
- **Temas relacionados:**
  - [[Análise fatorial]] — técnica multivariada que estima a matriz de cargas fatoriais.
  - [[Comunalidade]] — proporção da variância do item explicada pelos fatores comuns ($h^2$).
  - [[Unicidade]] — parcela residual ($s_j^2 + e_j^2$) não explicada pelos fatores comuns.
  - [[Unidimensionalidade]] — avaliada verificando se os itens carregam substancialmente e com mesmo sinal em um único fator.
