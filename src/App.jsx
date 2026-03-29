
import { Suspense, useState } from 'react'
import './App.css'
import Hero from './component/hero/Hero'
import Navber from './component/navber/Navber'
import Players from './component/players/Players'

const playerData = fetch('/public/data.json')
.then(res => res.json())

function App() {
//  console.log(playerData)
 
const [coin, setCoin] = useState(5000000)
  return (
    <>
    <Navber coin={coin} />
    <Hero></Hero>
    <Suspense fallback = {<span className="loading loading-spinner loading-lg"></span>}>
      <Players playerData ={playerData} setCoin ={setCoin} coin={coin} ></Players>
    </Suspense>
    
    
    </>
  )
}

export default App
