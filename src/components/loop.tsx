import Users from "../data.json"

function Loop(){
return (
<>
<div>
    
    <h1>Loop</h1>    
</div>
 {console.log(Users)}

<table className="table table-striped table-hover">
    <thead>
        <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
            <th scope="col">Email</th>
            </tr>
    </thead>
    <tbody>
        {Users.map((user)=>
            {
            return(

                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.age}</td>
                    <td>{user.email}</td>
                </tr>


                    )
            })
        }
    </tbody>
</table>

</>
)

}

export default Loop;