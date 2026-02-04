import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import TextInput from "./TextInput";
import ImageUpload from "./ImageUpload";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  isEmailVerified: boolean;
  createdAt: string;
}

interface ProviderStatus {
  id: string;
  isApproved: boolean;
  isSuspended: boolean;
}

interface ServiceCategory {
  id: string;
  name: string;
  description: string;
}

function DashboardPage({ providerStatus }: { providerStatus: ProviderStatus | null }) {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Create listing form state
  const [services, setServices] = useState<ServiceCategory[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [video, setVideo] = useState("");
  const [listingError, setListingError] = useState("");
  const [listingSuccess, setListingSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("elmsprout_token");

    axios
      .get(`${API_URL}/api/users/getUserDetails`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUserData(response.data);
      })
      .catch((error) => {
        console.error('Error fetching user:', error);
        setError('Failed to load profile');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (providerStatus?.isApproved && !providerStatus?.isSuspended) {
      axios.get(`${API_URL}/api/listings/services`)
        .then((response) => {
          setServices(response.data);
        })
        .catch((error) => {
          console.error('Error fetching services:', error);
        });
    }
  }, [providerStatus]);

  function submitListing() {
    setListingError("");
    setListingSuccess("");
    setIsSubmitting(true);

    const token = localStorage.getItem("elmsprout_token");

    const listingData = {
      serviceId: selectedServiceId,
      title: title,
      price: parseFloat(price),
      durationMinutes: parseInt(durationMinutes),
      video: video || null,
    };

    axios.post(`${API_URL}/api/listings`, listingData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(() => {
      setListingSuccess("Listing created successfully!");
      setTitle("");
      setPrice("");
      setDurationMinutes("");
      setVideo("");
      setSelectedServiceId("");
    })
    .catch((error) => {
      let errorMsg = "Something went wrong. Please try again.";
      if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.message === "Network Error") {
        errorMsg = "Unable to connect to server. Please try again later.";
      }
      setListingError(errorMsg);
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const canCreateListing = providerStatus?.isApproved && !providerStatus?.isSuspended;
  const isFormValid = selectedServiceId && title.trim() && price && parseInt(durationMinutes) > 0;

  return (
    <div className="min-h-screen p-8">
      <div className="w-full mb-6">
        <button
          className="text-primary hover:text-link-hover font-semibold cursor-pointer"
          onClick={() => navigate('/')}
        >
          ← Back to home
        </button>
      </div>
      <div className="flex items-center gap-6 mb-6">
        <ImageUpload
          currentImage={userData?.image || null}
          name={`${userData?.firstName} ${userData?.lastName}`}
          onImageUpdated={(imageUrl) =>
            setUserData((prev) => prev ? { ...prev, image: imageUrl } : prev)
          }
        />
        <div>
          <h1 className="text-2xl font-bold">Welcome, {userData?.firstName} {userData?.lastName}!</h1>
          <p className="text-neutral-600">Email: {userData?.email}</p>
        </div>
      </div>

      {providerStatus && (
        <div className="mb-6">
          {providerStatus.isSuspended ? (
            <div className="bg-error-light border-l-4 border-error-border text-error-dark p-4 rounded">
              <p className="font-bold">Provider Account Suspended</p>
              <p className="text-sm">Your provider account has been suspended. Please contact support for more information.</p>
            </div>
          ) : providerStatus.isApproved ? (
            <div className="bg-success-light border-l-4 border-success-border text-success p-4 mb-4">
              <p className="font-bold">You're a provider!</p>
              <p className="text-sm">You can now create service listings and start accepting bookings.</p>
            </div>
          ) : (
            <div className="bg-warning-light border-l-4 border-warning-border text-warning p-4 mb-4" role="alert">
              <p className="font-bold">Provider Application Pending</p>
              <p className="text-sm">We're reviewing your application and will get back to you soon!</p>
            </div>
          )}
        </div>
      )}

      {canCreateListing && (
        <div className="flex justify-center w-full">
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl w-full">
            <p className="font-bold text-xl">Create a New Listing</p>
            <p className="text-neutral-500 text-sm pb-4">
              Add a new service listing for clients to discover and book.
            </p>

            <div className="flex flex-col w-full">
              <p className="text-left font-medium mb-2">Category</p>
              <select
                className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-1 focus:ring-primary-ring focus:border-primary-ring"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
              >
                <option value="">Select a category...</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col w-full">
              <p className="text-left font-medium mb-2">Title</p>
              <TextInput
                text="e.g. Computer Science Tutoring"
                value={title}
                onChange={setTitle}
              />
            </div>

            <div className="flex flex-col w-full">
              <p className="text-left font-medium mb-2">Price ($)</p>
              <TextInput
                text="e.g. 30"
                value={price}
                onChange={setPrice}
                type="number"
              />
            </div>

            <div className="flex flex-col w-full">
              <p className="text-left font-medium mb-2">Duration (minutes)</p>
              <TextInput
                text="e.g. 60"
                value={durationMinutes}
                onChange={setDurationMinutes}
                type="number"
              />
            </div>

            <div className="flex flex-col w-full">
              <p className="text-left font-medium mb-2">Video URL (optional)</p>
              <TextInput
                text="https://youtube.com/..."
                value={video}
                onChange={setVideo}
              />
            </div>

            <button
              className="bg-primary text-white hover:bg-primary-hover rounded-md w-full py-3 font-bold cursor-pointer disabled:bg-neutral-400 disabled:cursor-not-allowed"
              onClick={submitListing}
              disabled={isSubmitting || !isFormValid}
            >
              {isSubmitting ? "Creating..." : "Create Listing"}
            </button>

            {listingError && (
              <p className="text-error text-sm max-w-full break-words">
                {listingError}
              </p>
            )}

            {listingSuccess && (
              <p className="text-success text-sm max-w-full break-words">
                {listingSuccess}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardPage;
