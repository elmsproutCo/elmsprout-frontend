import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function ProviderSignUpPage() {
    const [bio, setBio] = useState("");
    const [credentials, setCredentials] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    function submitProviderApplication() {
        setErrorMessage("");
        setIsSubmitting(true);

        const token = localStorage.getItem('elmsprout_token');

        const providerData = {
            bio: bio,
            credentials: credentials.split('\n').filter(c => c.trim() !== '')
        };

        axios.post(`${API_URL}/api/providers/apply`, providerData, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(() => {
            // Redirect to dashboard with full page reload to refresh provider status
            window.location.href = '/dashboard';
        })
        .catch(error => {
            let errorMessage = "Something went wrong. Please try again.";

            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message === "Network Error") {
                errorMessage = "Unable to connect to server. Please try again later.";
            }

            setErrorMessage(errorMessage);
            setIsSubmitting(false);
        });
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-10 py-10">
            <div className="w-full px-4 flex justify-start">
                <button
                    className="text-primary hover:text-link-hover font-semibold cursor-pointer"
                    onClick={() => navigate('/dashboard')}
                >
                    ← Back to dashboard
                </button>
            </div>

            <div className="flex justify-center py-5 w-full">
                <div className="flex flex-col items-center text-center gap-4 max-w-2xl w-full px-4">
                    <p className="font-bold text-xl">Become a Provider</p>
                    <p className="text-neutral-500 text-sm pb-4">
                        Tell us about yourself and your qualifications. We'll review your application and get back to you soon!
                    </p>

                    <div className="flex flex-col w-full">
                        <p className="text-left font-medium mb-2">Bio</p>
                        <textarea
                            className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-1 focus:ring-primary-ring focus:border-primary-ring resize-none"
                            placeholder="Tell us about yourself, your experience, and what services you'd like to offer..."
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            rows={8}
                        />
                    </div>

                    <div className="flex flex-col w-full">
                        <p className="text-left font-medium mb-2">Credentials</p>
                        <textarea
                            className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-1 focus:ring-primary-ring focus:border-primary-ring resize-none"
                            placeholder="List your credentials, certifications, or qualifications (one per line)..."
                            value={credentials}
                            onChange={(e) => setCredentials(e.target.value)}
                            rows={5}
                        />
                    </div>

                    <p className="text-neutral-600 text-sm">
                        By submitting, you agree to Elmsprout's Provider Terms and Conditions
                    </p>

                    <button
                        className="bg-primary text-white hover:bg-primary-hover rounded-md w-full py-3 font-bold cursor-pointer disabled:bg-neutral-400 disabled:cursor-not-allowed"
                        onClick={submitProviderApplication}
                        disabled={isSubmitting || !bio.trim() || !credentials.trim()}
                    >
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                    </button>

                    {errorMessage && (
                        <p className="text-error text-sm max-w-full break-words">
                            {errorMessage}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProviderSignUpPage;
