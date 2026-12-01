# Arquitectura

| Pasta | Papel |
| --- | --- |
| `src/dominio/movimento.js` | Regras do que pode entrar no livro. |
| `src/dominio/livro.js` | Lista, saldo, filtro e resumo. |
| `src/dominio/dinheiro.js` | Texto em meticais. |
| `web` | Formulario, filtro do mes e gravacao local. |
| `test` | O livro sem browser. |

`livro.js` nao decide sozinho se um valor e valido. Pede isso a `validarMovimento`. Assim a pagina e o teste passam pela mesma porta.
