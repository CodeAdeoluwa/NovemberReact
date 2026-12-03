import { useState, useEffect } from "react";
function Timer(){
    const [time, setTime] = useState(0)

    console.log(new Date());
    
    useEffect(() => {
        // if(time === 0) return;

        const timer = setTimeout(() => {
            setTime(time + 1)
        }, 1000)

        return() => clearTimeout(timer)
    }, [time])

    return(
        <>
        <p>Stopwatch is {time}</p>
        </>
    )


}

export default Timer;