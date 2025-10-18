import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="flex items-center justify-center min-h-screen px-4" data-testid="error-message">
      <div className="max-w-md w-full bg-red-50 border border-red-300 rounded-lg p-6 text-center">
        <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-red-900 mb-2">Error Loading Data</h2>
        <p className="text-red-700">{message}</p>
      </div>
    </div>
  );
}
