function ProviderCard() {
    return (
        <div className="bg-white rounded-3xl p-2 shadow-lg border border-gray-100 w-90 h-100">  
            <img 
                src="/headshot.png"
                className="w-full h-72 object-cover rounded-xl shadow-sm"
            />
            <div className="px-4 py-5">  
               <h3 className="text-base font-medium text-gray-800 tracking-tight">  
                    Reece Hutchison
                </h3>
                <p className="text-sm text-gray-500 mt-1.5 leading-snug"> 
                    Computer Science Tutor · 30$ CAD / hour
                </p>
            </div>
        </div>
    );
}

export default ProviderCard; 

