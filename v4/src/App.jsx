import React from 'react'
import { createContext, useState  } from 'react';
import ChildB from './compmants/ChildB.jsx'
import ChildA from './compmants/ChildA.jsx'
import './App.css'
export const userContext = createContext();
function App() {
  const [user, setUser] = useState({name: "John", age: 30});

  return (
    <>

  <userContext.Provider valu={user}>
<div>
  <h1>Welcome to the User App</h1>
</div>
  </userContext.Provider>



    </>
  )
}

export default App

