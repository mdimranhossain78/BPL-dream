import React, { use, useState } from 'react';
import AvailablePlayer from '../AvailablePlayer/AvailablePlayer';
import Selected from '../selected/Selected';

const Players = ({playerData, setCoin, coin}) => {
    // console.log(playerData)
    
   const players = use(playerData)
//    console.log(data)

    const [selectedType, setSelectedType] = useState('available')
   
    return (
        
        <div className=' w-300 mx-auto mb-30'>
           <div className='flex justify-between items-center mb-10'>
           {selectedType ==='available'? <h2>Available Players</h2>:<h2>Selected Player (4/6)</h2>}
            <div>
                <button
                  onClick={()=> setSelectedType('available')}
                 className={`btn ${selectedType ==='available' ?'bg-[#E7FE29]':'' }  rounded-r-none rounded-l-full`}>Available</button>

                <button
                onClick={()=> setSelectedType('selected')}
                 className={`btn ${selectedType ==='selected'?'bg-[#E7FE29]':''} rounded-l-none rounded-r-full`}>selacted (0)</button>
            </div>
           </div>
         
        {selectedType==='available'?<AvailablePlayer players = {players} setCoin={setCoin} coin={coin}></AvailablePlayer>:<Selected></Selected>}
            
        
        </div>
    );
};

export default Players;