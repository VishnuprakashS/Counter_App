import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(5);


  


  return (
    <div style={{
        backgroundColor: '#C7F0EF',
        minHeight: '50vh'
      }}>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1) }>Increment</button>
      <button onClick={() => {if(count > 5 ){setCount(count - 1)}}}>decrement</button>
    </div>
  )  
    }
export default Counter
