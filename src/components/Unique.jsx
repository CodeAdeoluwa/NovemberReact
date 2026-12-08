import { Link } from "react-router-dom";

function Unique(){

const users = [
  { id: 1, name: 'Ada Lovelace', job: 'Software Engr' },
  { id: 2, name: 'Alan Turing', job: 'Mathematician' },
  { id: 3, name: 'Grace Hopper', job : 'Teacher' },
];

    return(
        <>
        <ul>
        {users.map((user) => (
            <li key={user.id}>
           <span>{user.name}</span> <Link to={`/unique/${user.id}`}> Check User</Link>
            </li>
        ))}

        </ul>
        </>
    )
}

export default Unique;