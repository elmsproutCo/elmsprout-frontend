function LogoutLink() {
    const handleLogout = () => {
        localStorage.removeItem('elmsprout_token');
        window.location.href = '/';
    };

    return (
        <button
            onClick={handleLogout}
            className="bg-green-700 px-6 py-2 rounded-full text-white hover:bg-green-600"
        >
            Logout
        </button>
    );
}

export default LogoutLink;
