import { useState } from 'react'

export default function MyComponent2() {
  const [foods, setFoods] = useState(['apple', 'orange', 'banana']);

  function handleAddFood(){
    const newFood = document.getElementById('food-input').value;
    document.getElementById('food-input').value = '';

    setFoods(foods => [...foods, newFood]);

  }
  function handleRemoveFood(index){
    setFoods(foods.filter((_, i) => i !== index ))
  }
  return (
    <div>
    <h2>List of Food</h2>

    <ul>
      {foods.map((food, index)=> 
        <li key={index} onClick={()=> handleRemoveFood(index)}>{food}</li>
      )}
    </ul>
    <input type='text' id='food-input' placeholder='enter food name' />
    <button onClick={handleAddFood}>Add food</button>
    </div>
  )
}
