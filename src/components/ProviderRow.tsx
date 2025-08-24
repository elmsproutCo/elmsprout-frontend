import ProviderCard from "./ProviderCard";

interface ProviderRowProps {
  serviceText: string;
}

function ProviderRow({ serviceText } : ProviderRowProps) {
  return (
    <div className="flex flex-col">
      <p className="font-bold text-xl py-3 px-6">{serviceText}</p>
      <div className="flex gap-5 overflow-x-auto px-6 w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
        <ProviderCard 
          name="Reece Hutchison"
          rate="30"
          service="Tutor"
          title="Computer Science"
          imageUrl="./../../public/headshot.png"
        />
      </div>
    </div>
  );
}

export default ProviderRow;