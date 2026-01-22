interface ProviderCardProps {
    name: string;
    rate: string;
    service: string
    title: string;
    imageUrl: string;
}

function ProviderCard({ name, rate, service, title, imageUrl } : ProviderCardProps) {
    return (
        <div className="w-80 flex-shrink-0">  
            <img 
                src={imageUrl}
                className="w-full h-50 object-cover rounded-3xl shadow-sm"
            />
            <div className="px-4 py-5">  
                <div className="flex justify-between">
                    <h3 className="text-xl font-medium text-neutral-800 tracking-tight">  
                        {name}
                    </h3>
                    <h3 className="text-base font-medium text-neutral-500 tracking-tight">
                        {rate}$ CAD / hour 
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
