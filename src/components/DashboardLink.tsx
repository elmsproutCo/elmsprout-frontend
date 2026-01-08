import { Link } from "react-router-dom";

function DashboardLink() {
    return (
        <Link to="/dashboard" className="bg-green-700 px-6 py-2 rounded-full text-white hover:bg-green-600">
            Dashboard
        </Link>
    );
}

export default DashboardLink;