import GameBoard from "./components/GameBoard"
import Player from "./components/player"

function App() {
  return (
    //main screen
    <div className="w-screen h-screen flex justify-center items-center">
     {/*the game*/}
      <div className=" bg-[#626F47] p-6 flex flex-col justify-center w-auto h-auto" >
        <div className="flex flex-row justify-between mb-5">
          {/* player and edit */}
          <Player initname={"Player 1"} Symbol={"X"} />
          <Player initname={"Player 2"} Symbol={"O"} />
        </div>
        {/* main game */}
       <GameBoard />

      </div>
    </div>
    
    
  )
}

export default App
