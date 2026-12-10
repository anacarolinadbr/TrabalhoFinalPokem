//pokemon não vai ficar abaixo de 0 e nem acima de 100
export function limiteAtributos(valor: number) {
  return Math.max(0, Math.min(100, valor));
}
