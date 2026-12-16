
import { LoaderCircle } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  message?: string;
  fullScreen?: boolean;
}

const LoadingSpinner = ({
  size = 24,
  message = "Loading...",
  fullScreen = false,
}: LoadingSpinnerProps) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 ${
        fullScreen ? "min-h-screen" : "py-6"
      }`}
    >
      <LoaderCircle
        size={size}
        className="animate-spin text-primary"
      />

      {message && (
        <p className="text-sm text-muted-foreground">
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
