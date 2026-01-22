import { Link } from "react-router-dom";

function SignUpLink() {
    return (
        <Link to="/signUp" className="bg-primary px-6 py-2 rounded-full text-white hover:bg-primary-hover">
            Sign Up
        </Link>
    );
}

export default SignUpLink;