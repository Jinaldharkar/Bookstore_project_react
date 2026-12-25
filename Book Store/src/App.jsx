import { useState } from 'react';

import Nonfiction from './Components/nonfiction';
import Fiction from './Components/fiction';


function App() {
    const[book , setBook] = useState(true)
  return (
    <div>
           <h1 style={{}}>Mini Book Store</h1>

      <button onClick={() => setBook(!book)}>
        {book ? "Non Fiction Book" : "FictionBook"}
      </button>

      <div>
        {
          book ? <Fiction/> : <Nonfiction/>
        }
      </div>
        
        
        
        
    </div>
  )
}

export default App