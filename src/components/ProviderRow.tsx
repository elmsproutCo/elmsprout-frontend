import ProviderCard from "./ProviderCard";

interface ProviderRowProps {
  serviceText: string;
}

function ProviderRow({ serviceText } : ProviderRowProps) {
  return (
    <div className="flex flex-col">
      <p className="font-bold text-xl py-3 px-6">{serviceText}</p>
      <div className="flex gap-5 overflow-x-auto px-6 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
        <div className="bg-black h-40 w-40 flex-shrink-0" />
      </div>
    </div>
  );
}

export default ProviderRow;