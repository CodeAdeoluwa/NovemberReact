import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom";

function Details(){
    const {id} = useParams();

    const users = [
 { id: 1, name: 'Ada Lovelace', job: 'Software Engr' },
  { id: 2, name: 'Alan Turing', job: 'Mathematician' },
  { id: 3, name: 'Grace Hopper', job : 'Teacher' },
];

const navigate = useNavigate();

    const findUser = users.find((e) => e.id === Number(id))

    return(
        <>
        <button onClick={() => navigate(-1)}>Go Back</button>
        <span>{findUser.name}</span><span> {findUser.job}</span>
     
        </>
    )
}

export default Details