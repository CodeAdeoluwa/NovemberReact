import { useState } from "react";

function Counter(){
    const [value, setValue] = useState(0)


    const [items, setItems] = useState(['Apple', 'Banana']);

// ✅ Add an item
// setItems([...items, 'Cherry']);

// ✅ Remove an item
// setItems(items.filter(item => item !== 'Banana'));

// ✅ Update an item
// setItems(items.map(item => item === 'Apple' ? 'Mango' : item));


console.log(items)
    return(
        <div>
            <p>{value}</p>
            <button onClick={() => setValue(prev => prev + 1)}>Count</button>

            {/* <p>{items}</p> */}
        </div>
    )
}

export default Counter