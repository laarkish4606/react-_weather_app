import React, { useState } from 'react'
import "./app.css"

const api={
    key:"7d6f6d4473ca572051adba2bb7752f5a",
    base:"https://api.openweathermap.org/data/2.5/"

  }
   
function App() {

  const [search,setSearch]=useState("")
  const [weather,setWeather]=useState("")
 const url = `${api.base}weather?q=${search}&units=metric&appid=${api.key}`; 
           
  
const handelSearch=()=>{
  
  fetch(url)
  .then((res)=>res.json())
  .then(result =>{
   setWeather(result)
    // console.log(result);
  })

}
  
  return (
    
   <div className='container'>
    <h1>react weather App</h1>
    <div className='weather_app'>
   <input onChange={(e)=>(setSearch(e.target.value))} type='text' placeholder='enter your city'/>
    <button onClick={handelSearch}>search</button>
    </div>
    <div className='weather_element'>
      
      <p>📍location: {weather.name}</p>
      <p>🌡️tempresure: {weather.main?.temp}</p>
      <p>💧Humidity: {weather.main?.humidity}</p>
      <p>☁️timezone: {weather.timezone}</p>
 
    </div>
   </div>

  )
}

export default App