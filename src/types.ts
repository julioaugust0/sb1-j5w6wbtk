export interface UserData {
  name: string;
  contact: string;
  state: string;
  city: string;
  monthlyIncome: number;
  householdSize: number;
  hasChildren: boolean;
  isPregnant: boolean;
  isSenior: boolean;
  hasPCD: boolean;
  employmentStatus: string;
  hasCadUnico: string;
}

export interface BenefitResults {
  federal: number;
  state: number;
  municipal: number;
  private: number;
  totalValue: number;
}
