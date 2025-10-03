import React, { useState } from 'react';
import { TrendingUp, Calendar, DollarSign, Award, Target } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SavingsTracker = ({ totalSavings }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [showPassAnalysis, setShowPassAnalysis] = useState(false);
  const { createSession } = usePaymentContext();

  const periods = [
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' }
  ];

  const savingsData = {
    week: { amount: 23.50, trips: 12, vs: 'regular routes' },
    month: { amount: totalSavings, trips: 45, vs: 'regular routes' },
    year: { amount: 892.40, trips: 234, vs: 'regular routes' }
  };

  const passOptions = [
    {
      type: 'Metro Pass',
      currentSpend: 95.50,
      passPrice: 89.00,
      savings: 6.50,
      breakEven: 18
    },
    {
      type: 'Bus Pass',
      currentSpend: 45.20,
      passPrice: 65.00,
      savings: -19.80,
      breakEven: null
    },
    {
      type: 'Multi-Modal',
      currentSpend: 156.70,
      passPrice: 140.00,
      savings: 16.70,
      breakEven: 22
    }
  ];

  const handlePassAnalysis = async () => {
    try {
      await createSession();
      setShowPassAnalysis(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const currentData = savingsData[selectedPeriod];

  return (
    <div className="space-y-6 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Your Savings</h2>
        <p className="text-text-muted">
          Track your transit optimization wins
        </p>
      </div>

      <div className="flex space-x-2">
        {periods.map((period) => (
          <button
            key={period.id}
            onClick={() => setSelectedPeriod(period.id)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium ${
              selectedPeriod === period.id
                ? 'bg-accent text-white'
                : 'bg-surface text-text-muted hover:bg-surface-elevated'
            } transition-colors duration-150`}
          >
            {period.label}
          </button>
        ))}
      </div>

      <div className="card-elevated">
        <div className="text-center">
          <div className="text-4xl font-bold text-accent mb-2">
            ${currentData.amount.toFixed(2)}
          </div>
          <p className="text-text-muted mb-4">
            saved vs {currentData.vs}
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-semibold text-text">
                {currentData.trips}
              </div>
              <p className="text-sm text-text-muted">trips</p>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-semibold text-text">
                ${(currentData.amount / currentData.trips).toFixed(2)}
              </div>
              <p className="text-sm text-text-muted">per trip</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Pass Analysis</h3>
          <button
            onClick={handlePassAnalysis}
            className="btn-primary text-sm"
          >
            Analyze My Passes
          </button>
        </div>

        {showPassAnalysis ? (
          <div className="space-y-3">
            {passOptions.map((option, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-text">{option.type}</h4>
                  <div className={`text-sm font-medium ${
                    option.savings > 0 ? 'text-accent' : 'text-warning'
                  }`}>
                    {option.savings > 0 ? 'Save' : 'Cost'} ${Math.abs(option.savings).toFixed(2)}
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Current spend:</span>
                    <span className="text-text">${option.currentSpend.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-text-muted">Pass price:</span>
                    <span className="text-text">${option.passPrice.toFixed(2)}</span>
                  </div>
                  
                  {option.breakEven && (
                    <div className="flex justify-between">
                      <span className="text-text-muted">Break even:</span>
                      <span className="text-text">Day {option.breakEven}</span>
                    </div>
                  )}
                </div>

                {option.savings > 0 && (
                  <button className="btn-primary w-full mt-3 text-sm">
                    Buy {option.type}
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-8">
            <Target className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h4 className="font-semibold mb-2">Unlock Pass Insights</h4>
            <p className="text-sm text-text-muted mb-4">
              Get personalized recommendations for monthly passes vs. pay-per-ride
            </p>
            <p className="text-xs text-text-muted">
              Premium feature • 0.0001 ETH (~$0.25)
            </p>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Recent Wins</h3>
        
        <div className="space-y-2">
          {[
            { route: 'Home → Downtown', savings: 8.50, time: '2 hours ago' },
            { route: 'Mall → Airport', savings: 12.25, time: 'Yesterday' },
            { route: 'Office → Home', savings: 4.75, time: '2 days ago' }
          ].map((win, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-text">{win.route}</div>
                  <div className="text-sm text-text-muted">{win.time}</div>
                </div>
                
                <div className="text-right">
                  <div className="font-medium text-accent">+${win.savings.toFixed(2)}</div>
                  <div className="text-xs text-text-muted">saved</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SavingsTracker;