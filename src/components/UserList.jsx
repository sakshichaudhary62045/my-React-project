import { useEffect, useState } from "react";
import axios from "axios";

function UserList(){
    const [users, setusers] = useState([]);
    const [page, setPage] = useState(1);

    const getusers = async () => {
        const response = await axios.get(
           "https://jsonplaceholder.typicode.com/users"
        );
        setusers(response.data);
    };
    useEffect(() => {
      getusers();
    }, []);
    return (
        <div>
            <h1>User List</h1>

            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}
export default UserList;
