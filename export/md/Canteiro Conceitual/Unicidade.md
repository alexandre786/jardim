---
tipo: conceito
Criado em: 2026-12-26 10:59
publish: true
aliases:
  - Variância única
  - Uniqueness
---
Na [[Análise fatorial|análise fatorial]], a unicidade ($U$) é a parcela da variância de um [[Item|item]] observado ($X_j$) que **não** é compartilhada com os fatores comuns do modelo. Reunindo a **variância específica** ($s_j^2$, exclusiva daquele item) e a **variância de erro** ($e_j^2$, erro aleatório de medida), é o complemento direto da [[Comunalidade|comunalidade]] ($h^2$): em variáveis padronizadas (variância total igual a $1$), equivale a $U = 1 - h^2$.

---

### Comentários pedagógicos

- **Fundamentação:** No modelo fatorial de Pasquali (*Psicometria*, Cap. 6, pp. 169, 173–174, Figs. 6-1 e 6-2), $X_1 = a_1 F + d_1 U_1$, a variância total do item parte-se em:
  $$\text{Var}(X_j) = \underbrace{a_{j1}^2 + a_{j2}^2 + \dots + a_{jr}^2}_{h^2} + \underbrace{s_j^2 + e_j^2}_{U}$$
  Apenas $h^2$ contribui diretamente para a [[Validade|validade]] de construto; a unicidade ($U = s_j^2 + e_j^2$) não representa o traço latente comum. *(Nota: Pasquali apresenta a decomposição não padronizada sem imprimir literalmente $U = 1 - h^2$; essa forma decorre diretamente da padronização da variância total em $1$.)*
- **Diálogo epistemológico e clínica:** Uma unicidade alta não significa necessariamente que o item é "inútil" em termos absolutos — significa que ele capta aspectos específicos ou ruído contextual alheios ao fator comum modelado. Na avaliação de pessoas neurodivergentes, investigar *o que* compõe a variância específica pode revelar estratégias compensatórias, barreiras sensoriais ou demandas linguísticas próprias do item.
- **Temas relacionados:**
  - [[Comunalidade]] — parcela complementar ($h^2$) compartilhada com os fatores comuns.
  - [[Carga fatorial]] — coeficiente ($a_j$) cujo quadrado determina $h^2$ e, por complemento, $U$.
  - [[Erro de medida]] — componente aleatório ($e_j^2$) embutido dentro da unicidade.
