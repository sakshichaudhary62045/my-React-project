import { useState, useRef } from "react";
import axios from "axios";

function SearchUser(){
    const [search, setsearch] = useState("");
    const [user, setUser] = useState(null);

    const timeRef = useRef(null);

    const searchUser = async (value) => {
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users/1"
        );
        setUser(response.data);
    };
    
    const handlechange = (e) => {
        const value = e.target.value;

        setsearch(value);

        clearTimeout(timeRef.current);

        timeRef.current = setTimeout(() => {
            searchUser(value);
        }, 500);
    };
    return(
        <div>
            <h1>Search User</h1>

            <input
            type="text"
            value={search}
            onChange={handlechange}
            placeholder="Search...."
            />

            {user && (
                <div>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                </div>
            )}
        </div>
    );
}
export default SearchUser;