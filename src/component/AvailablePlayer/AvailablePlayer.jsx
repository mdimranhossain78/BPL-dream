import React from 'react';
import { FaFlag, FaUser } from "react-icons/fa";
import PlayerCard from '../ui/PlayerCard';

const AvailablePlayer = ({players, setCoin, coin}) => {
    // console.log(players)
    return (
        <div className='grid  md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {players.map((player)=>{
            return  <PlayerCard key={player.playerName} player={player} setCoin={setCoin} coin={coin}></PlayerCard>;
        })}

       

    </div>
    );
};

export default AvailablePlayer;