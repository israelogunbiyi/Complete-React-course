import { useContext } from 'react'
import { UserContext } from './MyComponentA'
import  './MyComponentA.css'
import MyComponentD from './MyComponentD'

export default function MyComponentC() {

  const user = useContext(UserContext)

  return (
    <div className="box">
      <h1>MyComponentC</h1>
      <h2>{`Hello again ${user }`}</h2>
      <MyComponentD />
    </div>
  )
}
