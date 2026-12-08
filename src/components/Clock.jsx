import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function Clock(){
    const [time, setTime] = useState(new Date());
    const [use24hr, setUse24hr] = useState(false);

    useEffect(() => {
        const TimerId = setTimeout(() => {
            setTime(new Date())
        }, 1000)

         document.title = time.toLocaleTimeString()

     return() => clearTimeout(TimerId)
    })

    const displayTime = time.toLocaleTimeString({
        hour: '2 digit',
        minute: '2 digit',
        second: '2 digit',
        Hour12: '!use24hr'

    })

    return(
        <div>
            <h1>{displayTime}</h1>
            <p>{time.toDateString()}</p>

            <button onClick={() => setUse24hr(prev => !prev)}>Switch to {use24hr ? "12 hours" : "24 hours"}</button>
<br />
            <Link to='/counter'>Counter</Link>
        </div>
    )

}

export default Clock;

