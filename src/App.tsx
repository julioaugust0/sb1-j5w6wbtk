import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { FormSteps } from './components/FormSteps';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsSection } from './components/ResultsSection';
import { ProgressBar } from './components/ProgressBar';
import { UserData, BenefitResults } from './types';
import { calculateBenefits } from './utils/benefitCalculator';
import { supabase } from './lib/supabase';

type AppState = 'hero' | 'form' | 'loading' | 'results';

function App() {
  const [state, setState] = useState<AppState>('hero');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [results, setResults] = useState<BenefitResults | null>(null);
  const [progress, setProgress] = useState(0);

  const handleStart = () => {
    setState('form');
  };

  const handleFormComplete = async (data: UserData) => {
    setUserData(data);
    setState('loading');

    try {
      const { error } = await supabase.from('user_submissions').insert({
        name: data.name,
        contact: data.contact,
        state: data.state,
        city: data.city,
        monthly_income: data.monthlyIncome,
        household_size: data.householdSize,
        has_children: data.hasChildren,
        is_pregnant: data.isPregnant,
        is_senior: data.isSenior,
        has_pcd: data.hasPCD,
        employment_status: data.employmentStatus,
        has_cadunico: data.hasCadUnico,
      });

      if (error) {
        console.error('Error saving data:', error);
      }
    } catch (err) {
      console.error('Error:', err);
    }

    const calculatedResults = calculateBenefits(data);
    setResults(calculatedResults);
  };

  const handleLoadingComplete = () => {
    setState('results');
  };

  const calculateProgress = () => {
    if (state === 'hero') return 0;
    if (state === 'form') return 50;
    if (state === 'loading') return 80;
    if (state === 'results') return 100;
    return 0;
  };

  return (
    <div className="relative">
      {state !== 'hero' && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <ProgressBar progress={calculateProgress()} />
          </div>
        </div>
      )}

      <div className={state !== 'hero' ? 'pt-20' : ''}>
        {state === 'hero' && <HeroSection onStart={handleStart} />}
        {state === 'form' && (
          <FormSteps onComplete={handleFormComplete} currentProgress={progress} />
        )}
        {state === 'loading' && <LoadingScreen onComplete={handleLoadingComplete} />}
        {state === 'results' && results && userData && (
          <ResultsSection results={results} userName={userData.name} />
        )}
      </div>
    </div>
  );
}

export default App;
