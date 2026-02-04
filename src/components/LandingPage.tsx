import { useState, useEffect } from "react";
import axios from "axios";
import SignUpLink from "./SignUpLink";

import ProviderRow from "./ProviderRow";
import DashboardLink from "./DashboardLink";
import LoginLink from "./LoginLink";
import LogoutLink from "./LogoutLink";
import ProviderSignUpLink from "./ProviderSignUpLink";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

interface ProviderStatus {
  id: string;
  isApproved: boolean;
  isSuspended: boolean;
}

interface Listing {
  id: string;
  title: string;
  price: number;
  durationMinutes: number;
  video: string | null;
  providerName: string;
  providerImage: string | null;
  serviceName: string;
}

interface ServiceRow {
  id: string;
  name: string;
  description: string;
  listings: Listing[];
}

function LandingPage({ isLoggedIn, providerStatus }: { isLoggedIn: boolean; providerStatus: ProviderStatus | null }) {
    const [serviceRows, setServiceRows] = useState<ServiceRow[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      axios.get(`${API_URL}/api/listings`)
        .then((response) => {
          setServiceRows(response.data);
        })
        .catch((error) => {
          console.error("Error fetching listings:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }, []);

    return (
      <div className="flex flex-col bg-neutral-50">
        <div className="bg-neutral-100">
          <div className="grid grid-cols-3 items-center px-4 py-2">
            {/* LEFT SIDE - Column 1 */}
            <div className="flex items-center">
              <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center">
                <p className="text-white text-xs">Logo</p>
              </div>
              <p className="px-3 text-primary font-bold">Elmsprout</p>
            </div>

            {/* MIDDLE - Column 2 (perfectly centered) */}
            <div className="text-center">
              <p className="font-bold">Bookings / schedule (not working, only when signed in)</p>
            </div>

            {/* RIGHT SIDE - Column 3 */}
            <div className="flex flex-row gap-5 items-center justify-end">
              {isLoggedIn && !providerStatus && <ProviderSignUpLink />}
              {isLoggedIn ? (
                <>
                  <DashboardLink />
                  <LogoutLink />
                </>
              ) : (
                <>
                  <SignUpLink />
                  <LoginLink />
                </>
              )}
            </div>
          </div>

        </div>

        <div className="py-10"/>

        {/* Provider Rows */}
        <div className="w-full pb-10">
          {loading ? (
            <p className="text-center text-neutral-500">Loading listings...</p>
          ) : serviceRows.length === 0 ? (
            <p className="text-center text-neutral-500">No listings available yet.</p>
          ) : (
            serviceRows.map((row, index) => (
              <div key={row.id}>
                {index > 0 && <div className="py-10" />}
                <ProviderRow serviceText={row.name} listings={row.listings} />
              </div>
            ))
          )}
        </div>

        <div className="bg-neutral-200 w-full py-8 px-6">
          <p className="font-bold text-neutral-700">Contact us</p>
          <a href="mailto:elmsprout.co@gmail.com" className="text-primary hover:text-link-hover text-sm">
            elmsprout.co@gmail.com
          </a>
        </div>
      </div>
    )

}

export default LandingPage;
