import type {
  EmiCalculationResult,
  LoanFormErrors,
  LoanFormValues,
} from '../types';

/**
 * Validates raw loan form inputs and returns field-level error messages.
 */
export function validateLoanInputs(values: LoanFormValues): LoanFormErrors {
  const errors: LoanFormErrors = {};

  const trimmedAmount = values.loanAmount.trim();
  if (!trimmedAmount) {
    errors.loanAmount = 'Loan amount is required.';
  } else {
    const amount = Number(trimmedAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.loanAmount = 'Loan amount must be greater than zero.';
    }
  }

  const trimmedRate = values.interestRate.trim();
  if (!trimmedRate) {
    errors.interestRate = 'Annual interest rate is required.';
  } else {
    const rate = Number(trimmedRate);
    if (!Number.isFinite(rate) || rate < 0) {
      errors.interestRate = 'Interest rate cannot be negative.';
    }
  }

  const trimmedTenure = values.tenureYears.trim();
  if (!trimmedTenure) {
    errors.tenureYears = 'Loan tenure is required.';
  } else {
    const tenure = Number(trimmedTenure);
    if (!Number.isFinite(tenure) || !Number.isInteger(tenure) || tenure <= 0) {
      errors.tenureYears = 'Tenure must be a positive whole number of years.';
    }
  }

  return errors;
}

/**
 * Calculates Monthly EMI, Total Payment, and Total Interest using the standard
 * reducing-balance EMI formula, with dedicated handling for 0% interest loans.
 */
export function calculateEmi(
  principal: number,
  annualRate: number,
  tenureYears: number
): EmiCalculationResult {
  const totalMonths = tenureYears * 12;

  let rawMonthlyEmi: number;
  if (annualRate === 0) {
    rawMonthlyEmi = principal / totalMonths;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, totalMonths);
    rawMonthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const monthlyEmi = Math.round(rawMonthlyEmi);
  const totalPayment = Math.round(monthlyEmi * totalMonths);
  const totalInterest = Math.round(totalPayment - principal);

  return {
    monthlyEmi,
    principalAmount: Math.round(principal),
    totalInterest,
    totalPayment,
    totalMonths,
  };
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric amount into Indian Rupee (INR) currency string.
 */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}
