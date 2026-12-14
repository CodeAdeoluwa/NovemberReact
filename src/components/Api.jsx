import axios from "axios"
import { useState, useEffect } from "react"

function Api(){
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async() => {
            const fetch = await axios.get('https://jsonplaceholder.typicode.com/posts')
            setData(fetch.data)
            // console.log(data)
        }

        fetchData();
    }, [])

       const convertData = JSON.stringify(data)
            localStorage.setItem("posts", convertData);

            const getData = localStorage.getItem('posts')
           const convertIncoming = JSON.parse(getData);


    return(
        <>
        {convertIncoming.map((post) => (
            <div>
                <p>{post.title}</p>
            </div>
        ))}
        </>
    )
}

export default Api;