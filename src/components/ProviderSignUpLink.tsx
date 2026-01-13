import { Link } from "react-router-dom";

function ProviderSignUpLink() {
    return (
        <Link to="/providerSignUp" className="bg-green-700 px-6 py-2 rounded-full text-white hover:bg-green-600 transition-colors duration-200">
            Become a provider
        </Link>
    );
}

export default ProviderSignUpLink;
