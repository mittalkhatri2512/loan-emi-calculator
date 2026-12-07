import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { LoanForm } from './components/LoanForm';
import { EmiResult } from './components/EmiResult';
import type {
  EmiCalculationResult,
  LoanFormErrors,
  LoanFormValues,
} from './types';
import { calculateEmi, validateLoanInputs } from './utils/emiCalculator';

const INITIAL_VALUES: LoanFormValues = {
  loanAmount: '',
  interestRate: '',
  tenureYears: '',
};

export function App() {
  const [values, setValues] = useState<LoanFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LoanFormErrors>({});
  const [result, setResult] = useState<EmiCalculationResult | null>(null);

  const handleChange = (field: keyof LoanFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result !== null) {
      setResult(null);
    }
  };

  const handleSubmit = () => {
    const validationErrors = validateLoanInputs(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setErrors({});
    const calculated = calculateEmi(
      Number(values.loanAmount),
      Number(values.interestRate),
      Number(values.tenureYears)
    );
    setResult(calculated);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/70 via-slate-50 to-slate-100/90 text-slate-900 flex flex-col relative">
      {/* Subtle decorative background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Header */}
      <header className="relative z-10 bg-white/85 backdrop-blur-md border-b border-slate-200/80 sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/20">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                Loan EMI Calculator
              </h1>
              <p className="text-xs font-medium text-blue-600">Credit Samadhaan</p>
            </div>
          </div>
          <span className="hidden sm:inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 border border-blue-100">
            INR (₹) Financial Tool
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-6">
            <LoanForm
              values={values}
              errors={errors}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          </div>
          <div className="lg:col-span-6">
            <EmiResult result={result} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/70 bg-white/70 backdrop-blur-sm py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center text-xs text-slate-500">
          Standard reducing-balance EMI calculation in INR (₹)
        </div>
      </footer>
    </div>
  );
}

export default App;
