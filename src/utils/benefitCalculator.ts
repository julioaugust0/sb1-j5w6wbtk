import { UserData, BenefitResults } from '../types';

export function calculateBenefits(userData: UserData): BenefitResults {
  let federal = 0;
  let state = 0;
  let municipal = 0;
  let privateInitiatives = 0;

  const perCapitaIncome = userData.monthlyIncome / userData.householdSize;

  if (perCapitaIncome <= 218) {
    federal += 3;
  } else if (perCapitaIncome <= 660) {
    federal += 2;
  } else if (perCapitaIncome <= 2500) {
    federal += 1;
  }

  if (userData.hasChildren) {
    federal += 2;
    state += 1;
    municipal += 2;
    privateInitiatives += 3;
  }

  if (userData.isPregnant) {
    federal += 1;
    state += 2;
    municipal += 1;
    privateInitiatives += 2;
  }

  if (userData.isSenior) {
    federal += 2;
    state += 2;
    municipal += 1;
    privateInitiatives += 1;
  }

  if (userData.hasPCD) {
    federal += 2;
    state += 2;
    municipal += 1;
    privateInitiatives += 2;
  }

  if (userData.employmentStatus === 'desempregado') {
    federal += 1;
    state += 1;
    municipal += 1;
    privateInitiatives += 2;
  }

  if (userData.hasCadUnico === 'sim') {
    federal += 1;
  }

  state += 2;
  municipal += 3;
  privateInitiatives += 2;

  const totalValue = 25000;

  return {
    federal,
    state,
    municipal,
    private: privateInitiatives,
    totalValue
  };
}
