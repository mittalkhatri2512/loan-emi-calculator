import { Wallet, TrendingUp, Landmark, PieChart } from 'lucide-react';
import type { EmiCalculationResult } from '../types';
import { formatINR } from '../utils/emiCalculator';

interface EmiResultProps {
  result: EmiCalculationResult | null;
}

export function EmiResult({ result }: EmiResultProps) {
  if (!result) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[340px]">
        <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
          <PieChart className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">
          EMI Summary
        </h2>
        <p className="text-sm text-slate-500 mt-2 max-w-xs leading-relaxed">
          Enter your loan amount, interest rate, and tenure, then click{' '}
          <span className="font-medium text-slate-700">Calculate EMI</span> to
          view your monthly installment and repayment breakdown.
        </p>
      </div>
    );
  }

  const principalPercent =
    result.totalPayment > 0
      ? Math.round((result.principalAmount / result.totalPayment) * 100)
      : 100;
  const interestPercent = 100 - principalPercent;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">EMI Summary</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Repayment schedule over {result.totalMonths} monthly installments
          </p>
        </div>

        {/* Highlighted Monthly EMI Card */}
        <div className="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-5 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Monthly EMI
            </span>
            <span className="text-xs font-medium text-blue-600 bg-blue-100/80 px-2.5 py-0.5 rounded-full">
              {result.totalMonths} months
            </span>
          </div>
          <p className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {formatINR(result.monthlyEmi)}
          </p>
        </div>

        {/* Breakdown List */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-between rounded-xl bg-slate-50/80 px-4 py-3 border border-slate-100">
            <div className="flex items-center gap-2.5 text-sm text-slate-600">
              <Landmark className="h-4 w-4 text-blue-600" />
              <span>Principal Amount</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">
              {formatINR(result.principalAmount)}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50/80 px-4 py-3 border border-slate-100">
            <div className="flex items-center gap-2.5 text-sm text-slate-600">
              <TrendingUp className="h-4 w-4 text-sky-500" />
              <span>Total Interest Payable</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">
              {formatINR(result.totalInterest)}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50/80 px-4 py-3 border border-slate-200/80">
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
              <Wallet className="h-4 w-4 text-slate-700" />
              <span>Total Payment</span>
            </div>
            <span className="text-base font-bold text-slate-900">
              {formatINR(result.totalPayment)}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle Principal vs Interest Proportion Bar */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span>Principal ({principalPercent}%)</span>
          <span>Interest ({interestPercent}%)</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden flex">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${principalPercent}%` }}
          />
          <div
            className="h-full bg-sky-300 transition-all duration-300"
            style={{ width: `${interestPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
