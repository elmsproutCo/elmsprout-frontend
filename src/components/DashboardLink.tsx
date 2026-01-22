import { Link } from "react-router-dom";

function DashboardLink() {
    return (
        <Link to="/dashboard" className="bg-primary px-6 py-2 rounded-full text-white hover:bg-primary-hover">
            Dashboard
        </Link>
    );
}

export default DashboardLink;