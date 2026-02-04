import { useNavigate } from "react-router-dom";

interface ProviderCardProps {
    id: string;
    name: string;
    rate: string;
    service: string
    title: string;
    imageUrl: string | null;
    durationMinutes: number;
}

function ProviderCard({ id, name, rate, service, title, imageUrl, durationMinutes } : ProviderCardProps) {
    const navigate = useNavigate();

    return (
        <div className="w-80 flex-shrink-0 cursor-pointer" onClick={() => navigate(`/listing/${id}`)}>
            {imageUrl ? (
                <img
                    src={imageUrl}
                    className="w-full h-50 object-cover rounded-3xl shadow-sm"
                />
            ) : (
                <div className="w-full h-50 bg-primary rounded-3xl shadow-sm flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">
                        {name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                    </span>
                </div>
            )}
            <div className="px-4 py-5">
                <div className="flex justify-between">
                    <h3 className="text-xl font-medium text-neutral-800 tracking-tight">
                        {name}
                    </h3>
                    <h3 className="text-base font-medium text-neutral-500 tracking-tight">
                        {rate}$ / {durationMinutes} min
                    </h3>
                </div>
                <p className="text-sm text-neutral-500 mt-1.5 leading-snug">
                    {title} {service}
                </p>
            </div>
        </div>
    );
}

export default ProviderCard;
