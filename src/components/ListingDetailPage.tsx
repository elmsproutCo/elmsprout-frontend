import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ProfileImage from "./ProfileImage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

interface ListingDetail {
  id: string;
  title: string;
  price: number;
  durationMinutes: number;
  video: string | null;
  providerName: string;
  providerImage: string | null;
  serviceName: string;
  providerBio: string;
  providerCredentials: string[];
}

function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<ListingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/api/listings/${id}`)
      .then((response) => {
        setListing(response.data);
      })
      .catch(() => {
        setError("Failed to load listing details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-neutral-500">Loading...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen p-8">
        <button
          className="text-primary hover:text-link-hover font-semibold cursor-pointer mb-6"
          onClick={() => navigate('/')}
        >
          ← Back to home
        </button>
        <p className="text-error">{error || "Listing not found."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <button
        className="text-primary hover:text-link-hover font-semibold cursor-pointer mb-6"
        onClick={() => navigate('/')}
      >
        ← Back to home
      </button>

      <div className="flex flex-col gap-8">
        {/* Listing Info */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">{listing.title}</h1>
          <p className="text-neutral-500 text-lg mb-4">{listing.serviceName}</p>
          <div className="flex gap-6">
            <p className="text-lg font-medium text-neutral-700">${listing.price} / {listing.durationMinutes} min</p>
          </div>
          {listing.video && (
            <p className="mt-4">
              <a
                href={listing.video}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-link-hover font-medium"
              >
                Watch video
              </a>
            </p>
          )}
        </div>

        {/* Provider Info */}
        <div className="border-t border-neutral-200 pt-8">
          <div className="flex items-center gap-4 mb-4">
            <ProfileImage
              src={listing.providerImage}
              name={listing.providerName}
              size="md"
            />
            <h2 className="text-2xl font-bold text-neutral-800">{listing.providerName}</h2>
          </div>

          {listing.providerBio && (
            <div className="mb-4">
              <h3 className="font-medium text-neutral-700 mb-1">About</h3>
              <p className="text-neutral-600 leading-relaxed">{listing.providerBio}</p>
            </div>
          )}

          {listing.providerCredentials && listing.providerCredentials.length > 0 && (
            <div className="mb-4">
              <h3 className="font-medium text-neutral-700 mb-1">Credentials</h3>
              <ul className="list-disc list-inside text-neutral-600">
                {listing.providerCredentials.map((credential, index) => (
                  <li key={index}>{credential}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Booking placeholder */}
        <div className="border-t border-neutral-200 pt-8">
          <p className="text-neutral-500">Booking functionality coming soon.</p>
        </div>
      </div>
    </div>
  );
}

export default ListingDetailPage;
