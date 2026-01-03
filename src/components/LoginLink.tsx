import { Link } from "react-router-dom";

function LoginLink() {
    return (
        <Link to="/login" className="bg-green-700 px-6 py-2 rounded-full text-white hover:bg-green-600">
            Login
        </Link>
    );
}

export default LoginLink;