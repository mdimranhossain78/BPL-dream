import React, { useState } from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';

const PlayerCard = ({player, setCoin, coin}) => {
    // console.log(player)
    const [isSelected, setIsSelected] = useState(false)
   const handelChosePlayer = ()=>{
      let newCoin = coin-player.playerPrice;
      if(newCoin >=0){
         setCoin(coin-player.playerPrice)
      }else{
        alert("Not enough coin to purchese this player")
      }
      alert(`${player.playerName} is selected`)
        setIsSelected(true)
       
   }

    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img className='w-full'
                src={player.playerImage}
                alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title"> <FaUser /> {player.playerName}</h2>

                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-2'>
                        <FaFlag />
                        <p> {player.playerCountry} </p>
                    </div>
                    <button className='btn'>{player.playerType}</button>

                </div>
                <div className="divider"></div>
                
                <h2 className='text-xl font-semibold '>Rating</h2>

                <div>
                   <div className='flex justify-between gap-4'>
                     <p>{player.battingStyle}</p>
                    <p className='text-right'>{player.bowlingStyle}</p>
                   </div>
                </div>

                
                <div className="flex justify-between items-center">
                    <p>price: {player.playerPrice}</p>
                <button
                onClick={handelChosePlayer}
                disabled = {isSelected}
                className="btn"> {isSelected === true?"selected":"Choose Player"} </button>
                </div>
        </div>
        </div>
    );
};

export default PlayerCard;