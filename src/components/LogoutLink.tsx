function LogoutLink() {
    const handleLogout = () => {
        localStorage.removeItem('elmsprout_token');
        window.location.href = '/';
    };

    return (
        <button
            onClick={handleLogout}
            className="bg-primary px-6 py-2 rounded-full text-white hover:bg-primary-hover transition-colors duration-200 cursor-pointer"
        >
            Logout
        </button>
    );
}

export default LogoutLink;
