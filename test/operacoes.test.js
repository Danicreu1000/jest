import { somar, subtrair, multiplicar, dividir, potencia } from '../calculadora/operacoes.js'

// descrição   +   função que será executada
test("Testar a função somar", ()=>{
    // expectativa de retorno 15
    let resultado = somar(100, 5)
    expect(resultado).toBe(105)
} )

test("Testar a função subtrair", () => {
  let resultado = subtrair(50, 25)
  expect(resultado).toBe(25)
})

test("Testar a função multiplicar", () => {
  let resultado = multiplicar(60, 25)
  expect(resultado).toBe(1500)
})

test("Testar a função dividir", () => {
  let resultado = dividir(50, 25)
  expect(resultado).toBe(2)
})

test("Testar a função potencia", () => {
  let resultado = potencia(2, 3)
  expect(resultado).toBe(8)
})