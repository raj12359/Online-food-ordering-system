import React from 'react'
import './App_download.css'
import { assets } from '../../assets/assets'

const App_download = () => {
  return (
    <div className='app_download'>
      <p>For better experience download <br/> <span>Foodora App</span></p>
      <div className="app_platform">
        <img src={assets.play_store} alt="" />
        <img src={assets.app_store} alt="" />
      </div>
    </div>
  )
}

export default App_download


