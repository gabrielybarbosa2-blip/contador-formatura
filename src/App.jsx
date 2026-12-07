
import { useEffect, useState } from 'react'
import './App.css'

const dataFinal = new Date(2026, 11, 18, 0, 0, 0)

function calcularTempo() {
  const diferenca = Math.max(0, dataFinal.getTime() - Date.now())

  return {
    dias: Math.floor(diferenca / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diferenca / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diferenca / (1000 * 60)) % 60),
    segundos: Math.floor((diferenca / 1000) % 60),
    finalizado: diferenca === 0,
  }
}

function App() {
  const [tempo, setTempo] = useState(calcularTempo)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTempo(calcularTempo())
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  const unidades = [
    { valor: tempo.dias, nome: 'DIAS', simbolo: '✦' },
    { valor: tempo.horas, nome: 'HORAS', simbolo: '◷' },
    { valor: tempo.minutos, nome: 'MINUTOS', simbolo: '◴' },
    { valor: tempo.segundos, nome: 'SEGUNDOS', simbolo: '✧' },
  ]

  return (
    <main className="pagina">
      <div className="estrela estrela-1">✦</div>
      <div className="estrela estrela-2">✧</div>
      <div className="estrela estrela-3">✦</div>
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <section className="conteudo">
        <div className="selo">
          <span className="selo-icone">✦</span>
          CONTAGEM REGRESSIVA
          <span className="selo-icone">✦</span>
        </div>

        <div className="capelo">🎓</div>

        <p className="subtitulo">UM CICLO SE ENCERRA, OUTRO COMEÇA</p>

        <h1>
          A contagem para
          <span> a formatura</span>
        </h1>

        <p className="descricao">
          Foram tantos momentos, desafios e conquistas.
          <br />
          Agora, falta pouco para celebrar tudo isso!
        </p>

        <div className="data-destaque">
          <span className="data-icone">✧</span>
          18 DE DEZEMBRO DE 2026
          <span className="data-icone">✧</span>
        </div>

        {tempo.finalizado ? (
          <div className="mensagem-final">
            <span>🎉</span>
            <h2>Chegou o grande dia!</h2>
            <p>Que comece um novo capítulo da sua história.</p>
          </div>
        ) : (
          <div className="contador">
            {unidades.map((unidade) => (
              <div className="cartao-tempo" key={unidade.nome}>
                <div className="simbolo-cartao">{unidade.simbolo}</div>
                <div className="numero">
                  {String(unidade.valor).padStart(2, '0')}
                </div>
                <div className="nome-unidade">{unidade.nome}</div>
              </div>
            ))}
          </div>
        )}

        <div className="frase">
          <span>“</span>
          O fim de uma etapa, o começo de infinitas possibilidades.
          <span>”</span>
        </div>

        <footer>
          <span className="ponto" />
          CADA SEGUNDO NOS APROXIMA DO GRANDE DIA
          <span className="ponto" />
        </footer>
      </section>
    </main>
  )
}

export default App
