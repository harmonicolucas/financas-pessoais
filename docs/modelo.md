# Modelo

Um movimento tem tipo (`receita` ou `despesa`), valor positivo, categoria, data `AAAA-MM-DD` e nota opcional.

O livro e a lista desses movimentos. Nao ha contas separadas.

| Operacao | Resultado |
| --- | --- |
| saldo | receitas menos despesas, em todo o livro |
| do mes | movimentos cuja data comeca pelo `AAAA-MM` pedido |
| por categoria | soma de receita e de despesa em cada categoria |
| resumo do mes | receita, despesa, saldo e contagem so desse mes |

O browser guarda a lista em `localStorage`, chave `financas-pessoais`. Outro computador nao ve esses dados.
