import { useState, useEffect } from 'react'


function GameDetails({game}) {


    return (
       <>
              <h2>{game.name}</h2>
            <p>{game.description}</p>
       
       </>
    );
}

export default GameDetails