import { useState } from 'react'
import './App.css'

function Square({ value, onSqaureClick }) {
  return (
    <button className="square" onClick={onSqaureClick} aria-label={`Square ${value ?? 'empty'}`}>
      {value}
    </button>
  )
}

function WinModal({ winner, onClose }) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="confetti" aria-hidden>
          <span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span>
        </div>
        <h2 className="hooray">Hooray!</h2>
        <p className="winner-text">Player <strong>{winner}</strong> wins!</p>
        <div className="modal-actions">
          <button className="play-again" onClick={onClose}>Play again</button>
        </div>
      </div>
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ]
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

export default function Board() {
  const [xIsNext, setXIsNext] = useState(true)
  const [squares, setSquares] = useState(Array(9).fill(null))

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return
    }
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    setSquares(nextSquares)
    setXIsNext(!xIsNext)
  }

  const winner = calculateWinner(squares)

  function resetGame() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  let status = winner ? `Winner: ${winner}` : `Next Player: ${xIsNext ? 'X' : 'O'}`

  return (
    <>
      <div className="game">
        <div className="panel">
          <h1 className="title">Tic‑Toc‑Toi</h1>
          <div className="status">{status}</div>
          <button className="reset" onClick={resetGame}>Reset</button>
        </div>

        <div className="board">
          <Square value={squares[0]} onSqaureClick={() => handleClick(0)} />
          <Square value={squares[1]} onSqaureClick={() => handleClick(1)} />
          <Square value={squares[2]} onSqaureClick={() => handleClick(2)} />
          <Square value={squares[3]} onSqaureClick={() => handleClick(3)} />
          <Square value={squares[4]} onSqaureClick={() => handleClick(4)} />
          <Square value={squares[5]} onSqaureClick={() => handleClick(5)} />
          <Square value={squares[6]} onSqaureClick={() => handleClick(6)} />
          <Square value={squares[7]} onSqaureClick={() => handleClick(7)} />
          <Square value={squares[8]} onSqaureClick={() => handleClick(8)} />
        </div>
      </div>

      {winner && <WinModal winner={winner} onClose={resetGame} />}
    </>
  )
}
