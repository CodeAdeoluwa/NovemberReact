import { useState, useEffect } from "react";

function Counter(){
    const [value, setValue] = useState(0)
    const [name, setName] = useState('');
    const [greeting, setGreeting] = useState('');
    // const [items, setItems] = useState(['Apple', 'Banana']);

// ✅ Add an item
// setItems([...items, 'Cherry']);

// ✅ Remove an item
// setItems(items.filter(item => item !== 'Banana'));

// ✅ Update an item
// setItems(items.map(item => item === 'Apple' ? 'Mango' : item));

useEffect(() => {
    document.title = "count is" + value
}, [value])

useEffect(() => {
    if(name !== ''){
       setGreeting('hello' + ' ' + name)
    }
    else{
        setGreeting('')
    }
})

// console.log(items)
    return(
        <div>
            <p>{value}</p>
            <button onClick={() => setValue(prev => prev + 1)}>Count</button>

            {/* <p>{items}</p> */}

            <input 
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name"
             />

             <p>{greeting}</p>
        </div>
    )
}

export default Counter