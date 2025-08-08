import React, { useState } from 'react'
import Player from './player';

const GameBoard = () => {

    const [board,setBoard] = useState([
        [null,null,null],
        [null,null,null],
        [null,null,null],
    ]);
    const [currentPlayer, setCurrentPlayer] = useState("X")

    function  handleClick( rowIndex, colIndex ) {
        setBoard(prevBoard => {
            if(prevBoard[rowIndex][colIndex] != null) return prevBoard;

            const newBoard = prevBoard.map(row => [...row]);
            newBoard[rowIndex][colIndex] = currentPlayer;
            setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
            return newBoard;
        });
    }
  return (
    <div className='flex flex-col items-center justify-center w-auto h-auto'>
        {board.map((row, rowIndex) => (
            <div key={rowIndex} className='flex gap-2'>
                {row.map((cell, colIndex) => (
                    <button 
                    key={colIndex}
                    onClick={() => handleClick(rowIndex,colIndex)}
                    className='tile cursor-pointer text-3xl font-bold flex items-center justify-center text-black' >
                        {cell}
                        </button>
                ))}
            </div>
        ))}
    </div>
  )
}

export default GameBoard