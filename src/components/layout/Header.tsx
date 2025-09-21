import { Link } from "react-router-dom";

export default function Header() {
    return (
        <>
            <nav>
                <Link to={"/"}>Home</Link>
                <span>||</span>
                <Link to="/like">Like</Link>
                <span>||</span>
                <Link to="/loop">Loop</Link>
                <span>||</span>
                <Link to="/card">Cards</Link>
                <span>||</span>
                <Link to="/users">Users</Link>
            </nav>
            <Link to={"/login"} className="btn btn-outline-danger">Login</Link>

        </>

    )
}
