import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Unique(){
    const navigate = useNavigate();

    const [users, setUsers] = useState([
    { id: 1, name: 'Ada Lovelace', job: 'Software Engr' },
  { id: 2, name: 'Alan Turing', job: 'Mathematician' },
  { id: 3, name: 'Grace Hopper', job : 'Teacher' },
    ])



function removeUser(id){
   const UpdateUser = users.filter((e) => e.id !== Number(id))
    setUsers(UpdateUser);
    navigate('/clock')
}

    return(
        <>
        <ul>
        {users.map((user) => (
            <li key={user.id}>
           <span>{user.name}</span> <Link to={`/unique/${user.id}`}> Check User</Link><button onClick={() => removeUser(user.id)}>Delete</button>
            </li>
        ))}

        </ul>
        </>
    )
}

export default Unique;