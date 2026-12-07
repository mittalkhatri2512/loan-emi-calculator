# Loan EMI Calculator

A clean, responsive, and professional Loan EMI Calculator built as a frontend assignment for **Credit Samadhaan**. It enables users to calculate their monthly Equated Monthly Installment (EMI), total interest payable, and total repayment amount in Indian Rupees (₹).

## Features

- **Loan Input Form**: Supports Loan Amount (₹), Annual Interest Rate (%), and Loan Tenure (whole years).
- **Accurate EMI Calculation**: Uses the standard reducing-balance EMI formula, with dedicated handling for `0%` interest loans.
- **INR Currency Formatting**: Formats all monetary values using the Indian numbering system (`en-IN` via `Intl.NumberFormat`).
- **Comprehensive Input Validation**:
  - Prevents empty submissions.
  - Ensures loan amount is greater than zero.
  - Ensures interest rate is zero or greater (no negative values).
  - Ensures tenure is a positive whole number.
  - Clears outdated results immediately when any input changes.
- **EMI Summary & Breakdown**: Highlights Monthly EMI alongside Principal Amount, Total Interest Payable, Total Payment, and a visual Principal vs. Interest proportion bar.
- **Reset Functionality**: Clears all inputs, errors, and results in one click.
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile viewports.

## Technology Stack

- **React.js** (with TypeScript)
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide React**

## EMI Formula Explanation

The calculator uses the standard reducing-balance EMI formula:

```text
EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
```

Where:
- **P** = Principal loan amount
- **R** = Monthly interest rate (`Annual Interest Rate / 12 / 100`)
- **N** = Total number of monthly installments (`Tenure in Years × 12`)

For **zero-interest loans** (`R = 0`):

```text
EMI = P / N
```

Total Payment and Total Interest are then computed as:

```text
Total Payment = Monthly EMI × N
Total Interest = Total Payment - P
```

## Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd loan-emi-calculator
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project Locally

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Author

**Mittal Khatri**
