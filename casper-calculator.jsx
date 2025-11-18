import React, { useState, useEffect } from 'react';
import { DollarSign, FileText, Users, TrendingUp, Database, Wrench, AlertCircle, ArrowRight } from 'lucide-react';

export default function CasperCalculator() {
  const [inputs, setInputs] = useState({
    agedReceivables: '',
    deadProposals: '',
    dormantClients: '',
    avgClientValue: '',
    totalContacts: '',
    monthlyTechSpend: '',
  });

  const [results, setResults] = useState({
    receivablesRecovery: 0,
    proposalsRecovery: 0,
    dormantRevival: 0,
    networkActivation: 0,
    techSavings: 0,
    totalOpportunity: 0,
  });

  const [showResults, setShowResults] = useState(false);

  // Conservative recovery rates based on industry standards
  const RECOVERY_RATES = {
    receivables: 0.60, // 60% recovery rate on aged invoices
    proposals: 0.25, // 25% of dead proposals can be revived
    dormant: 0.15, // 15% of dormant clients can be reactivated
    network: 0.02, // 2% of network can become clients
    tech: 0.30, // 30% savings on tech stack optimization
  };

  useEffect(() => {
    calculateResults();
  }, [inputs]);

  const calculateResults = () => {
    const receivables = parseFloat(inputs.agedReceivables) || 0;
    const proposals = parseFloat(inputs.deadProposals) || 0;
    const dormant = parseFloat(inputs.dormantClients) || 0;
    const avgValue = parseFloat(inputs.avgClientValue) || 0;
    const contacts = parseFloat(inputs.totalContacts) || 0;
    const techSpend = parseFloat(inputs.monthlyTechSpend) || 0;

    const calculatedResults = {
      receivablesRecovery: receivables * RECOVERY_RATES.receivables,
      proposalsRecovery: proposals * RECOVERY_RATES.proposals,
      dormantRevival: dormant * avgValue * RECOVERY_RATES.dormant,
      networkActivation: contacts * avgValue * RECOVERY_RATES.network,
      techSavings: techSpend * 12 * RECOVERY_RATES.tech,
    };

    calculatedResults.totalOpportunity = Object.values(calculatedResults).reduce((sum, val) => sum + val, 0);

    setResults(calculatedResults);
    
    // Show results if there's meaningful input
    setShowResults(calculatedResults.totalOpportunity > 0);
  };

  const handleInputChange = (field, value) => {
    // Remove non-numeric characters except decimal point
    const cleanValue = value.replace(/[^0-9.]/g, '');
    setInputs(prev => ({ ...prev, [field]: cleanValue }));
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const VaultCard = ({ icon: Icon, title, description, value, result, color }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Enter amount"
          value={value}
          onChange={(e) => handleInputChange(e.target.name, e.target.value)}
          name={title.toLowerCase().replace(/\s+/g, '')}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        
        {result > 0 && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Potential Recovery:</span>
              <span className="text-lg font-bold text-green-600">{formatCurrency(result)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">
              The Casper Revenue Recovery Calculator
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How Much Revenue Is <span className="text-indigo-600">Hiding</span> In Your Business?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Most businesses are sitting on <strong>$100K-$500K+</strong> in recoverable revenue. 
            Let's find yours across the 5 hidden vaults.
          </p>
        </div>

        {/* Input Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <VaultCard
            icon={DollarSign}
            title="Aged Receivables"
            description="Total value of unpaid invoices over 30 days"
            value={inputs.agedReceivables}
            result={results.receivablesRecovery}
            color="bg-red-500"
          />
          
          <VaultCard
            icon={FileText}
            title="Dead Proposals"
            description="Total $ value of proposals sent but never closed"
            value={inputs.deadProposals}
            result={results.proposalsRecovery}
            color="bg-amber-500"
          />
          
          <VaultCard
            icon={Users}
            title="Dormant Clients"
            description="Number of past clients (inactive 6+ months)"
            value={inputs.dormantClients}
            result={results.dormantRevival}
            color="bg-purple-500"
          />
          
          <VaultCard
            icon={TrendingUp}
            title="Average Client Value"
            description="Average transaction or lifetime value per client"
            value={inputs.avgClientValue}
            result={0}
            color="bg-blue-500"
          />
          
          <VaultCard
            icon={Database}
            title="Total Network"
            description="Contacts + email list + LinkedIn connections"
            value={inputs.totalContacts}
            result={results.networkActivation}
            color="bg-green-500"
          />
          
          <VaultCard
            icon={Wrench}
            title="Monthly Tech Spend"
            description="Total monthly software/tools/subscriptions"
            value={inputs.monthlyTechSpend}
            result={results.techSavings}
            color="bg-slate-500"
          />
        </div>

        {/* Results Section */}
        {showResults && (
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Conservative Estimate</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                You're Leaving On The Table:
              </h2>
              <div className="text-6xl md:text-7xl font-bold mb-2 text-yellow-300">
                {formatCurrency(results.totalOpportunity)}
              </div>
              <p className="text-indigo-200 text-lg">
                This is dormant revenue already in your business - not new clients needed.
              </p>
            </div>

            {/* Breakdown */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {results.receivablesRecovery > 0 && (
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-1">Receivables Recovery</div>
                  <div className="text-2xl font-bold">{formatCurrency(results.receivablesRecovery)}</div>
                  <div className="text-xs text-indigo-300 mt-1">60% recovery rate</div>
                </div>
              )}
              
              {results.proposalsRecovery > 0 && (
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-1">Dead Proposals Revival</div>
                  <div className="text-2xl font-bold">{formatCurrency(results.proposalsRecovery)}</div>
                  <div className="text-xs text-indigo-300 mt-1">25% conversion rate</div>
                </div>
              )}
              
              {results.dormantRevival > 0 && (
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-1">Dormant Client Reactivation</div>
                  <div className="text-2xl font-bold">{formatCurrency(results.dormantRevival)}</div>
                  <div className="text-xs text-indigo-300 mt-1">15% reactivation rate</div>
                </div>
              )}
              
              {results.networkActivation > 0 && (
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-1">Network Activation</div>
                  <div className="text-2xl font-bold">{formatCurrency(results.networkActivation)}</div>
                  <div className="text-xs text-indigo-300 mt-1">2% conversion rate</div>
                </div>
              )}
              
              {results.techSavings > 0 && (
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-sm text-indigo-200 mb-1">Annual Tech Savings</div>
                  <div className="text-2xl font-bold">{formatCurrency(results.techSavings)}</div>
                  <div className="text-xs text-indigo-300 mt-1">30% optimization savings</div>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-lg mb-6 text-indigo-100">
                These are conservative industry benchmarks. Your actual recovery could be 2-3x higher.
              </p>
              <button className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-xl inline-flex items-center gap-2">
                Book Your Revenue Recovery Audit
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-sm text-indigo-200 mt-4">
                30-minute call • No obligation • See your custom recovery plan
              </p>
            </div>
          </div>
        )}

        {/* Bottom Explainer */}
        {!showResults && (
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Why These Numbers Matter
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
              <div>
                <strong className="text-gray-900">The 5 Vaults:</strong> Every business has dormant revenue hiding in these exact places. Most founders know it exists but lack the system to recover it.
              </div>
              <div>
                <strong className="text-gray-900">Conservative Math:</strong> We use industry-standard recovery rates. Your actual results depend on your follow-up quality and relationship strength.
              </div>
              <div>
                <strong className="text-gray-900">Zero New Leads Needed:</strong> This is revenue already in your ecosystem. You've done the hard part. We just activate what's dormant.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}