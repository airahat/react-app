import React, { use } from 'react'
import { useParams } from 'react-router-dom';
import User from "./data.json";


function UserProfile() {
    const params = useParams<{ id: string }>();
    const user = User.find((item)=> item.id == Number(params.id))
    console.log(user);
    return (
        <>
            <h1>User Profile {params.id}</h1>
            <table className="table table-striped table-hover">
                <thead>

                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Email</th>

                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{user?.name}</td>
                        <td>{user?.age}</td>
                        <td>{user?.email}</td>

                    </tr>
                </tbody>
            </table>




        </>
    )
}

export default UserProfile