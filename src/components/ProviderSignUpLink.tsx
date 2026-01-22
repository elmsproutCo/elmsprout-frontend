import { Link } from "react-router-dom";

function ProviderSignUpLink() {
    return (
        <Link to="/providerSignUp" className="bg-primary px-6 py-2 rounded-full text-white hover:bg-primary-hover transition-colors duration-200">
            Become a provider
        </Link>
    );
}

export default ProviderSignUpLink;
