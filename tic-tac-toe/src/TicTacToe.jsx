import { useState } from "react";

export default function TicTacToe() {
    const squares = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const winLines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    const initialHistory = [Array(9).fill(null)];
    const [history, setHistory] = useState(initialHistory);
    const [step, setStep] = useState(0);

    const board = history[step];
    const currentPlayer = step % 2 === 0 ? 'X' : 'O';
    const winner = checkWinner();
    const isDraw = !winner && checkDraw();

    function handleClick(id) {
        if (board[id] !== null) return;
        if (winner) return;
        const newBoard = [...board];
        newBoard[id] = currentPlayer;
        setHistory([...history.slice(0, step + 1), newBoard]);
        setStep(step + 1);
    }

    function backTo(move) {
        setStep(move)
    }

    function checkWinner() {
        for (let i = 0; i < winLines.length; i++) {
            const [a, b, c] = winLines[i];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    }

    function checkDraw() {
        return board.every((el) => el !== null)
    }

    function resetGame() {
        setHistory(initialHistory);
        setStep(0);
    }

    return (
        <div className="wrapper">
            <h1>{winner ? `Winner: ${winner}` : isDraw ? 'Draw' : `Next player ${currentPlayer}`}</h1>
            <div className="сontainer">
                {squares.map((square) => (
                    <div key={square}
                        className="box"
                        onClick={() => handleClick(square)}>{board[square]}</div>
                ))}
            </div>
            {history.map((pastBoard, index) => (
                <button key={index}
                    onClick={() => index === 0 ? resetGame() : backTo(index)}
                >
                    {index === 0 ? 'Go to start game' : `Back to move # ${index}`}
                </button>
            ))}
        </div>
    )
}