import type { FormEvent } from 'react';
import { Calculator, RotateCcw, IndianRupee, Percent, Calendar } from 'lucide-react';
import type { LoanFormErrors, LoanFormValues } from '../types';

interface LoanFormProps {
  values: LoanFormValues;
  errors: LoanFormErrors;
  onChange: (field: keyof LoanFormValues, value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function LoanForm({
  values,
  errors,
  onChange,
  onSubmit,
  onReset,
}: LoanFormProps) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Loan Details</h2>
        <p className="text-sm text-slate-500 mt-1">
          Enter your loan parameters to compute your monthly EMI.
        </p>
      </div>

      <div className="space-y-5">
        {/* Loan Amount */}
        <div>
          <label
            htmlFor="loanAmount"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Loan Amount (₹)
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <IndianRupee className="h-4 w-4" />
            </div>
            <input
              id="loanAmount"
              name="loanAmount"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              placeholder="e.g. 500000"
              value={values.loanAmount}
              onChange={(e) => onChange('loanAmount', e.target.value)}
              aria-invalid={Boolean(errors.loanAmount)}
              aria-describedby={errors.loanAmount ? 'loanAmount-error' : undefined}
              className={`w-full rounded-xl border bg-slate-50/50 pl-10 pr-4 py-2.5 text-slate-900 placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.loanAmount
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
          </div>
          {errors.loanAmount && (
            <p id="loanAmount-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.loanAmount}
            </p>
          )}
        </div>

        {/* Annual Interest Rate */}
        <div>
          <label
            htmlFor="interestRate"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Annual Interest Rate (%)
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Percent className="h-4 w-4" />
            </div>
            <input
              id="interestRate"
              name="interestRate"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="e.g. 8.5"
              value={values.interestRate}
              onChange={(e) => onChange('interestRate', e.target.value)}
              aria-invalid={Boolean(errors.interestRate)}
              aria-describedby={errors.interestRate ? 'interestRate-error' : undefined}
              className={`w-full rounded-xl border bg-slate-50/50 pl-10 pr-4 py-2.5 text-slate-900 placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.interestRate
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
          </div>
          {errors.interestRate && (
            <p id="interestRate-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.interestRate}
            </p>
          )}
        </div>

        {/* Loan Tenure */}
        <div>
          <label
            htmlFor="tenureYears"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Loan Tenure (Years)
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <Calendar className="h-4 w-4" />
            </div>
            <input
              id="tenureYears"
              name="tenureYears"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              placeholder="e.g. 5"
              value={values.tenureYears}
              onChange={(e) => onChange('tenureYears', e.target.value)}
              aria-invalid={Boolean(errors.tenureYears)}
              aria-describedby={errors.tenureYears ? 'tenureYears-error' : undefined}
              className={`w-full rounded-xl border bg-slate-50/50 pl-10 pr-4 py-2.5 text-slate-900 placeholder-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                errors.tenureYears
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
          </div>
          {errors.tenureYears && (
            <p id="tenureYears-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.tenureYears}
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-7 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-[0.99] cursor-pointer"
        >
          <Calculator className="h-4 w-4" />
          Calculate EMI
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>
    </form>
  );
}
