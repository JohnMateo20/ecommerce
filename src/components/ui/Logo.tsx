interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ className = "", showTagline = false }: LogoProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex items-baseline">
        <span className="text-3xl font-bold">
          <span className="text-gold">N</span>
          <span className="text-nikols dark:text-white">IKOLS</span>
        </span>
      </div>
      {showTagline && (
        <span className="text-xs text-gray-500 dark:text-gray-400">Tienda Online</span>
      )}
    </div>
  );
}
