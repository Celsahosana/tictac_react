import React from 'react'
import { useState } from 'react';

const Player = ({initname,symbol}) => {
    const [isEditing , setIsEditing] = useState(false);
    const [playerName , setPlayerName] = useState(initname)

    function handleEditClick(){
        setIsEditing(editing => !editing );
    }

    function handleChange(event){
            setPlayerName(event.target.value);
    }

    let editPlayerName  = <p>{playerName}</p>;

    if (isEditing)  {
        editPlayerName = <input type='text' className='w-15 border border-[#FEFAE0]' required value={playerName} onChange={handleChange}/>
    }

  return (
          <div className="flex flex-row gap-2 px-2">
            {editPlayerName}
            <p>{symbol}</p>
            <button onClick={handleEditClick}>
              {isEditing ? "Save" : "Edit"}
            </button>
          </div>
  );
}

export default Player