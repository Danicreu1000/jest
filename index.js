// modulos externos
import express from 'express'

// modulos internos
import { somar, subtrair, multiplicar, dividir, potencia } from './calculadora/operacoes.js'
const app = express()

app.get('/somar/:n1/:n2', (req, res) => {
  let { n1, n2 } = req.params

  res.send({
    resultado: somar(parseInt(n1), parseInt(n2))
  })
  res.send(resposta)
})

app.get('/subtrair/:n1/:n2', (req, res) => {
  let { n1, n2 } = req.params

  res.send({
    resultado: subtrair(parseInt(n1), parseInt(n2))
  })
  res.send(resposta)
})

app.get('/multiplicar/:n1/:n2', (req, res) => {
  let { n1, n2 } = req.params

  res.send({
    resultado: multiplicar(parseInt(n1), parseInt(n2))
  })
  res.send(resposta)
})

app.get('/dividir/:n1/:n2', (req, res) => {
  let { n1, n2 } = req.params

  res.send({
    resultado: dividir(parseInt(n1), parseInt(n2))
  })
  res.send(resposta)
})

app.get('/potencia/:n1/:n2', (req, res) => {
  let { n1, n2 } = req.params

  res.send({
    resultado: potencia(parseInt(n1), parseInt(n2))
  })
  res.send(resposta)
})



app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})