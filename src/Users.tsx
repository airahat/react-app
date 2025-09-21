// import Footer from "./components/layout/Footer";
// import Header from "./components/layout/Header";
import { Link } from "react-router-dom";
import User from "./data.json";
function Users() {
return (
<>

<h1>Users</h1>
<table className="table table-striped table-hover">
    <thead>
        <tr>
  
            <th scope="col">Name</th>

            </tr>
    </thead>
    <tbody>
        {User.map((user)=>
            {
            return(

                <tr key={user.id}>
                    <td><Link to={`/user/${user.id}`}>{user.name}</Link></td>


                </tr>


                    )
            })
        }
    </tbody>
</table>


</>

)

}

export default Users;