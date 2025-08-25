import { Link } from "react-router-dom";

function SignUpLink() {
    return (
        <Link to="/signUp" className="bg-green-700 px-6 py-2 rounded-full text-white hover:bg-green-600">
            Sign Up
        </Link>
    );
}

export default SignUpLink;