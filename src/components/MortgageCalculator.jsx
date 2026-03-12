
import React, { useState, useEffect } from 'react';
import { Calculator } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { motion } from 'framer-motion';

const MortgageCalculator = ({ propertyPrice }) => {
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const principal = propertyPrice * (1 - downPayment / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      setMonthlyPayment(principal / numberOfPayments);
    } else {
      const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                     (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
      setMonthlyPayment(payment);
    }
  }, [propertyPrice, downPayment, interestRate, loanTerm]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-lg shadow-lg p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="w-6 h-6 text-emerald-600" />
        <h3 className="text-2xl font-bold text-slate-900">Calculadora de Hipoteca</h3>
      </div>

      <div className="space-y-6">
        <div>
          <Label className="text-slate-900">Pago Inicial: {downPayment}%</Label>
          <Slider
            value={[downPayment]}
            onValueChange={(value) => setDownPayment(value[0])}
            max={50}
            min={5}
            step={5}
            className="mt-2"
          />
          <p className="text-sm text-slate-600 mt-1">
            ${(propertyPrice * downPayment / 100).toLocaleString()}
          </p>
        </div>

        <div>
          <Label className="text-slate-900">Tasa de Interés: {interestRate}%</Label>
          <Slider
            value={[interestRate]}
            onValueChange={(value) => setInterestRate(value[0])}
            max={10}
            min={3}
            step={0.1}
            className="mt-2"
          />
        </div>

        <div>
          <Label className="text-slate-900">Plazo del Préstamo: {loanTerm} años</Label>
          <Slider
            value={[loanTerm]}
            onValueChange={(value) => setLoanTerm(value[0])}
            max={30}
            min={10}
            step={5}
            className="mt-2"
          />
        </div>

        <div className="bg-emerald-50 rounded-lg p-4 border-2 border-emerald-600">
          <p className="text-sm text-slate-600 mb-1">Pago Mensual Estimado</p>
          <p className="text-3xl font-bold text-emerald-600">
            ${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Solo capital e intereses. No incluye impuestos, seguros ni cuotas de asociación.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MortgageCalculator;
