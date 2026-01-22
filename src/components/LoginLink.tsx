import { Link } from "react-router-dom";

function LoginLink() {
    return (
        <Link to="/login" className="bg-primary px-6 py-2 rounded-full text-white hover:bg-primary-hover">
            Login
        </Link>
    );
}

export default LoginLink;