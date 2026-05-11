import  './MyComponentA.css'
import MyComponentC from './MyComponentC'

export default function MyComponentB() {
  return (
    <div className="box">
      <h1>MyComponentB</h1>
      <MyComponentC />
    </div>
  )
}
