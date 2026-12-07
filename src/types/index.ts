export interface LoanFormValues {
  loanAmount: string;
  interestRate: string;
  tenureYears: string;
}

export interface LoanFormErrors {
  loanAmount?: string;
  interestRate?: string;
  tenureYears?: string;
}

export interface EmiCalculationResult {
  monthlyEmi: number;
  principalAmount: number;
  totalInterest: number;
  totalPayment: number;
  totalMonths: number;
}
