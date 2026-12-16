//PageRank
// Outro exemplo - Exemplo 3 da Seção 9.3 (página 499)
// Tradução para JavaScript do código do professor (Scilab)
console.clear()                                           // clc

// Funções que fazem o que o Scilab já faz sozinho
function transposta(M) {                                  // A'
  return M[0].map((_, j) => M.map(linha => linha[j]))
}
function mult(M, x) {                                     // M*x
  return M.map(linha => linha.reduce((soma, m, j) => soma + m * x[j], 0))
}
function sum(linha) {                                     // sum(...)
  return linha.reduce((soma, x) => soma + x, 0)
}
function disp(titulo, x) {                                // disp(...)
  console.log(titulo)
  if (Array.isArray(x)) x.forEach(xi => console.log('   ' + xi.toFixed(5)))   // format(8)
  else console.log('   ' + x)
}

//Matriz_de_Adjacência
const A = [
  [0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 1, 1, 1, 1, 0, 0, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0]
]
console.log('Matriz de Adjacência')
A.forEach(linha => console.log('   ' + linha.join(' ')))

//Vetor_Centro
const h0 = A.map(linha => sum(linha))
disp('Vetor Centro', h0)

//Vetor_Autoridade
let a0 = transposta(A).map(linha => sum(linha))
disp('Vetor Autoridade', a0)

//Critério_de_Parada
const tol = 0.0001

//PageRank
let i, an, Erro, Solucao
for (i = 1; i <= 1000; i++) {
  const u = mult(A, a0)                                    // u=A*a0;
  const r = Math.sqrt(sum(u.map(x => x * x)))              // r=sqrt(u'*u);
  const hn = u.map(x => 1 / r * x)                         // hn=1/r*u;
  const v = mult(transposta(A), hn)                        // v=A'*hn;
  const s = Math.sqrt(sum(v.map(x => x * x)))              // s=sqrt(v'*v)
  an = v.map(x => 1 / s * x)                               // an=1/s*v
  disp('', an)                                             // disp(an)
  Erro = an.map((x, k) => Math.abs(x - a0[k]))             // Erro=abs(an-a0)
  disp('', Erro)                                           // disp(Erro)
  if (Math.max(...Erro) <= tol) {                          // if max(Erro)<=tol
    Solucao = an                                           //   Solução=an;
    break
  } else {
    a0 = an                                                //   a0=an
  }
}
const R = [...an].sort((x, y) => y - x)                    // R=gsort(an)
disp('Quantidade de Iterações', i)
disp('Solução', Solucao)
disp('Forma Decrescente', R)
