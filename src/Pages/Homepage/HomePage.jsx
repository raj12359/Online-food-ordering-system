import React, { useState } from "react";
import './HomePage.css'
import Myheader from "../../Component/Myheader";
import ExploreMenu from "../../Component/Exploremenu/ExploreMenu";
import FoodDisplay from "../../Component/FoodDisplay/FoodDisplay";
import App_download from "../../Component/App_download/App_download";


const HomePage = () => {
 const [category, setCategory] = useState("All");

  return (
    <div>
      <Myheader/>
      <ExploreMenu  category={category}  setCategory={setCategory}/>
      <FoodDisplay  category={category}/>
      <App_download/>
    </div>
  )
}

export default HomePage
