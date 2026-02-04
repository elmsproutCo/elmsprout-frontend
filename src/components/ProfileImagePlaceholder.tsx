interface ProfileImagePlaceholderProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-10 h-10 text-sm",
  md: "w-16 h-16 text-xl",
  lg: "w-24 h-24 text-2xl",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return (parts[0]?.[0] || "?").toUpperCase();
}

function ProfileImagePlaceholder({ name, size = "md" }: ProfileImagePlaceholderProps) {
  return (
    <div
      className={`bg-primary rounded-full flex items-center justify-center text-white font-bold ${sizeClasses[size]}`}
    >
      {getInitials(name)}
    </div>
  );
}

export default ProfileImagePlaceholder;
