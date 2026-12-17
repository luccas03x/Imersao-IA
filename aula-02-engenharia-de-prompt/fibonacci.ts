/**
 * Calcula o enésimo número de Fibonacci usando memorização.
 *
 * @param n O índice do número de Fibonacci a calcular.
 * @returns O enésimo número de Fibonacci.
 */
function fibonacci(n: number): number {
  // Cria um dicionário para armazenar os valores de Fibonacci calculados.
  const memo: { [key: number]: number } = {};

  /**
   * Função auxiliar recursiva para calcular o enésimo número de Fibonacci
   * com memorização.
   *
   * @param n O índice do número de Fibonacci a calcular.
   * @returns O enésimo número de Fibonacci.
   */
  function fibonacciMemo(n: number): number {
    // Caso base: se n for 0 ou 1, retorna n.
    if (n === 0 || n === 1) {
      return n;
    }

    // Se o valor de Fibonacci para n já foi calculado, retorna-o do dicionário.
    if (memo[n]) {
      return memo[n];
    }

    // Calcula o valor de Fibonacci para n recursivamente e armazena-o no dicionário.
    const result = fibonacciMemo(n - 1) + fibonacciMemo(n - 2);
    memo[n] = result;
    return result;
  }

  // Chama a função auxiliar recursiva com memorização.
  return fibonacciMemo(n);
}

const fibonacci10 = fibonacci(10); // Calcula o 10º número de Fibonacci.
console.log(fibonacci10); // Saída: 55
