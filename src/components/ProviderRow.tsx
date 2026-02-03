import ProviderCard from "./ProviderCard";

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

interface ProviderRowProps {
  serviceText: string;
  listings: Listing[];
}

function ProviderRow({ serviceText, listings } : ProviderRowProps) {
  return (
    <div className="flex flex-col">
      <p className="font-bold text-xl py-3 px-6">{serviceText}</p>
      <div className="flex gap-5 overflow-x-auto px-6 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {listings.map((listing) => (
          <ProviderCard
            key={listing.id}
            id={listing.id}
            name={listing.providerName}
            rate={String(listing.price)}
            service={listing.serviceName}
            title={listing.title}
            imageUrl={listing.providerImage}
            durationMinutes={listing.durationMinutes}
          />
        ))}
      </div>
    </div>
  );
}

export default ProviderRow;
