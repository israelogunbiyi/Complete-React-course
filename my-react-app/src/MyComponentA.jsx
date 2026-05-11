import { useState, createContext } from 'react'
import  './MyComponentA.css'
import MyComponentB from './MyComponentB'

export const UserContext = createContext()

export default function MyComponentA() {
  const [user, setUser] = useState('Israel')
  return (
    <div className="box">
      <h1>MyComponentA</h1>
      <h2>{`Hello ${user}`}</h2>
      <UserContext.Provider value={user}>
        <MyComponentB user = {user} />
      </UserContext.Provider>
      
    </div>
  )
} 
