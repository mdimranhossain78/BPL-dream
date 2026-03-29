import React from 'react';
import logo from '../../assets/logo.png'
import currency from '../../assets/Currency.png'

const Navber = ({coin}) => {
    return (
       <div className="bg-base-100 shadow-sm">
        <div className='flex justify-between items-center w-300 mx-auto'>
             <div>
           <img className='p-1' src={logo} alt="" />
        </div>
        <div>
           <span className="badge"> {coin} coin <img src={currency} alt="" /> </span>
        </div>
        </div>
       
</div>
    );
};

export default Navber;