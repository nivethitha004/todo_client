import React,{ useState} from 'react'
import luffy from './assets/luffy.webp'
import luffy2 from './assets/luffy2.webp'
import './css/Home.css'

const Home = () => {
  const [pic, setPic]=useState(luffy)
  

  function changepic(){
    setPic(luffy2)
  }

  function back(){
    setPic(luffy)
  }

  return (
    <div className='home'>
      <h1>
        Welcome to my Chutti TV
      </h1>
      <div>
        <img src={pic}alt="" onMouseEnter={changepic}  onMouseLeave={back} />
      </div>

    </div>
  )
}

export default Home