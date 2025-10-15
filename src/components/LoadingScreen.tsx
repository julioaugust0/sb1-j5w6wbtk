import { useState, useEffect } from 'react';
import { Search, Database, MapPin, CheckCircle } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { icon: Database, text: 'Cruzando seus dados com o sistema...', color: 'text-blue-600' },
    { icon: Search, text: 'Analisando mais de 5.000 programas e auxílios...', color: 'text-emerald-600' },
    { icon: MapPin, text: 'Filtrando benefícios na sua cidade e estado...', color: 'text-teal-600' },
    { icon: CheckCircle, text: 'Sua pesquisa está pronta!', color: 'text-green-600' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1200);

    const timeout = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  const CurrentIcon = steps[currentStep].icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center space-y-8">
        <div className="relative">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-2xl animate-pulse">
            <CurrentIcon className={`w-12 h-12 ${steps[currentStep].color}`} />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 border-4 border-t-blue-500 border-r-emerald-500 border-b-teal-500 border-l-blue-300 rounded-full animate-spin"></div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-2xl font-semibold text-gray-800 animate-fadeIn">
            {steps[currentStep].text}
          </p>

          <div className="flex justify-center gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index <= currentStep ? 'w-8 bg-gradient-to-r from-blue-500 to-emerald-500' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-gray-500 text-sm">
          Por favor, aguarde alguns instantes...
        </p>
      </div>
    </div>
  );
}
