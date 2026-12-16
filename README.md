# PageRank (AV3): hub and authority ranking in JavaScript

Academic group project for the third assessment (AV3) of the linear algebra course in the Computer Science program at the University of Fortaleza (UNIFOR), 2026.

The assignment is called "PageRank", but the method implemented here is the **hubs and authorities** algorithm (HITS, Kleinberg), as presented in Anton & Rorres, *Elementary Linear Algebra: Applications Version*, sections 9.2 and 9.3 ("Internet search engines"). It ranks pages of a small link network by their authority score. There is no damping factor or random-surfer model, which are the defining parts of Google's PageRank.

The code is a JavaScript translation of a Scilab routine provided by the professor, applied to the exercises and examples of the book.

## How it works

Pages and links are given as an adjacency matrix `A`, where `A[i][j] = 1` when page *i* links to page *j*.

1. Initial vectors: hub vector `h0` = row sums of `A` (out-links of each page); authority vector `a0` = column sums of `A` (in-links of each page).
2. Each iteration:
   - `h = A·a`, normalized to unit length (Euclidean norm)
   - `a = Aᵀ·h`, normalized to unit length
3. Stop when the largest change between two consecutive authority vectors is at most `0.0001`, or after 1000 iterations.
4. Print the final authority vector and the same values in decreasing order.

This is the power method applied to `AᵀA`: the authority vector converges to the dominant eigenvector of `AᵀA`, and the hub vector to that of `AAᵀ`. For the first example below, running the power method directly on `AᵀA` gives 0.68456, 0.31208, 0.50496, 0.42308, which matches the script's result to within the stopping tolerance.

Concepts used: matrix-vector product, transpose, Euclidean norm and normalization, power iteration, dominant eigenvectors, convergence criterion.

## Files

| File | Content |
| --- | --- |
| `questao5.js` … `questao8.js` | Exercises 5 to 8 of section 9.3 (4, 4, 5 and 10 pages) |
| `exemplo1.js` | Example 1 of section 9.3, the same matrix as the professor's code |
| `exercicio2.js` | Exercise 2 of section 9.3 |
| `exemplo3.js` | Example 3 of section 9.3 (10 pages); the result matches the one printed in the book |
| `LEIA-ME.original.txt` | Original instructions submitted with the assignment (Portuguese) |

Each script is self-contained. Small helpers (`transposta`, `mult`, `sum`, `disp`) replace operations that Scilab provides natively; each line carries a comment with the matching Scilab expression.

## Running

Requires Node.js; there are no dependencies.

```bash
node exemplo1.js
node questao7.js
```

Each script prints the adjacency matrix, the initial hub and authority vectors, the authority vector and error of every iteration, and the final result.

## Example

`node exemplo1.js` with

```
A = 0 0 1 1
    1 0 0 0
    1 0 0 1
    1 1 1 0
```

ends with:

```
Quantidade de Iterações
   7
Solução
   0.68455
   0.31206
   0.50495
   0.42311
Forma Decrescente
   0.68455
   0.50495
   0.42311
   0.31206
```

Page 1 has the highest authority, followed by pages 3, 4 and 2.

Iterations until convergence for every input:

| Script | Pages | Iterations |
| --- | --- | --- |
| questao5 | 4 | 9 |
| questao6 | 4 | 5 |
| questao7 | 5 | 13 |
| questao8 | 10 | 4 |
| exemplo1 | 4 | 7 |
| exercicio2 | 4 | 5 |
| exemplo3 | 10 | 10 |

## Limitations

- The sorted output lists the values only, not which page each value belongs to (this mirrors Scilab's `gsort`).
- The hub vector `h0` is printed but not used as the starting point; iteration starts from `a0`.
- If the method does not converge in 1000 iterations, the final "Solução" is left undefined.

## Authors

Group project by Alexander, Armando Ribeiro, Arthur, Barreto and Miguel. Armando and Miguel led the implementation.

The original algorithm in Scilab was provided by the course professor.
