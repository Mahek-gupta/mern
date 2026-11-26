
import React from "react"
import { useEffect, useState } from "react"
import axios from "axios";
const App = ()=>{
const [jokes, setJokes] = useState([])

useEffect(()=>{
  axios.get("/api/github")
  .then((response)=>{
    setJokes(response.data)
  })
  .catch((error)=>{console.log(error)} )
})
  return(
    <div> 
      <h1>chai aur code</h1>
      <p>jokes {jokes.length}</p>
      {
        jokes.map((joke, id)=>{
          return <div key={id}>
            <h3>{joke.username}</h3>
            <p>{joke.bio}</p>
          </div>
        })
      }
    </div>
  )
}

export default App