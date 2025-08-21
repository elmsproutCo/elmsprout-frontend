function ProviderCard() {
    return (
        <div className="w-80">  
            <img 
                src="/headshot.png"
                className="w-full h-50 object-cover rounded-3xl shadow-sm"
            />
            <div className="px-4 py-5">  
                <div className="flex justify-between">
                    <h3 className="text-xl font-medium text-gray-800 tracking-tight">  
                        Reece Hutchison
                    </h3>
                    <h3 className="text-base font-medium text-gray-500 tracking-tight">
                        30$ CAD / hour 
                    </h3>
                </div>

                <div className="flex justify-between">
                    <p className="text-sm text-gray-500 mt-1.5 leading-snug"> 
                        Computer Science Tutor
                    </p>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                         <span className="text-yellow-500">★</span>
                        <span>4.8 (213)</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProviderCard; 
