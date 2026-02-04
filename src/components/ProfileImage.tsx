import ProfileImagePlaceholder from "./ProfileImagePlaceholder";

interface ProfileImageProps {
  src: string | null;
  name: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-10 h-10",
  md: "w-16 h-16",
  lg: "w-24 h-24",
};

function ProfileImage({ src, name, size = "md" }: ProfileImageProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`rounded-full object-cover ${sizeClasses[size]}`}
      />
    );
  }

  return <ProfileImagePlaceholder name={name} size={size} />;
}

export default ProfileImage;
