import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Shield, DollarSign, ChevronDown } from 'lucide-react';

type PatternType = 'engulfing' | 'harami' | 'morning-star' | 'piercing' | 'three-white-soldiers';

interface CalculationResult {
  entry: number;
  stopLoss: number;
  target1: number;
  target2: number;
  riskAmount: number;
  rewardAmount: number;
  actualRR: number;
}

export default function CandlestickCalculator() {
  const [selectedPattern, setSelectedPattern] = useState<PatternType>('engulfing');
  const [entryBuffer, setEntryBuffer] = useState(0.05);
  const [stopBuffer, setStopBuffer] = useState(0.05);
  const [rrRatio, setRrRatio] = useState(2);
  const [nearestResistance, setNearestResistance] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);

  // Pattern-specific states
  const [engulfingInputs, setEngulfingInputs] = useState({
    bearishHigh: '',
    bearishLow: '',
    bullishHigh: '',
    bullishLow: ''
  });

  const [haramiInputs, setHaramiInputs] = useState({
    bearishHigh: '',
    bearishLow: '',
    haramiHigh: '',
    haramiLow: ''
  });

  const [morningStarInputs, setMorningStarInputs] = useState({
    bearishHigh: '',
    bearishLow: '',
    starHigh: '',
    starLow: '',
    bullishHigh: '',
    bullishClose: ''
  });

  const [piercingInputs, setPiercingInputs] = useState({
    bearishHigh: '',
    bearishLow: '',
    bearishClose: '',
    bullishHigh: '',
    bullishClose: ''
  });

  const [threeWhiteSoldiersInputs, setThreeWhiteSoldiersInputs] = useState({
    candle1Low: '',
    candle3Close: '',
    candle3High: ''
  });

  const patterns = [
    { value: 'engulfing', label: '🟢 Bullish Engulfing' },
    { value: 'harami', label: '🔄 Bullish Harami' },
    { value: 'morning-star', label: '⭐ Morning Star' },
    { value: 'piercing', label: '⚡ Piercing Pattern' },
    { value: 'three-white-soldiers', label: '🪖 Three White Soldiers' }
  ];

  const validateInputs = (): boolean => {
    switch (selectedPattern) {
      case 'engulfing':
        const { bearishHigh: engBearishHigh, bearishLow: engBearishLow, bullishHigh, bullishLow } = engulfingInputs;
        if (!engBearishHigh || !engBearishLow || !bullishHigh || !bullishLow) return false;
        const engBHigh = parseFloat(engBearishHigh);
        const engBLow = parseFloat(engBearishLow);
        const bullHigh = parseFloat(bullishHigh);
        const bullLow = parseFloat(bullishLow);
        // Bullish candle must engulf bearish candle (bullish low < bearish low, bullish high > bearish high)
        return engBHigh > engBLow && bullHigh > bullLow && bullLow < engBLow && bullHigh > engBHigh;
      
      case 'harami':
        const { bearishHigh: harBearishHigh, bearishLow: harBearishLow, haramiHigh, haramiLow } = haramiInputs;
        if (!harBearishHigh || !harBearishLow || !haramiHigh || !haramiLow) return false;
        const harBHigh = parseFloat(harBearishHigh);
        const harBLow = parseFloat(harBearishLow);
        const hHigh = parseFloat(haramiHigh);
        const hLow = parseFloat(haramiLow);
        return harBHigh > harBLow && hHigh > hLow && hHigh < harBHigh && hLow > harBLow;
      
      case 'morning-star':
        const ms = morningStarInputs;
        if (!ms.bearishHigh || !ms.bearishLow || !ms.starHigh || !ms.starLow || !ms.bullishHigh || !ms.bullishClose) return false;
        const msStarLow = parseFloat(ms.starLow);
        const msBearishLow = parseFloat(ms.bearishLow);
        const msBullishClose = parseFloat(ms.bullishClose);
        const msStarHigh = parseFloat(ms.starHigh);
        return msStarLow < msBearishLow && msBullishClose > msStarHigh;
      
      case 'piercing':
        const p = piercingInputs;
        if (!p.bearishHigh || !p.bearishLow || !p.bearishClose || !p.bullishHigh || !p.bullishClose) return false;
        const pBearishHigh = parseFloat(p.bearishHigh);
        const pBearishClose = parseFloat(p.bearishClose);
        const pBullishClose = parseFloat(p.bullishClose);
        const midpoint = (pBearishHigh + pBearishClose) / 2;
        return pBullishClose > midpoint;
      
      case 'three-white-soldiers':
        const tws = threeWhiteSoldiersInputs;
        if (!tws.candle1Low || !tws.candle3Close || !tws.candle3High) return false;
        const twsCandle1Low = parseFloat(tws.candle1Low);
        const twsCandle3Close = parseFloat(tws.candle3Close);
        const twsCandle3High = parseFloat(tws.candle3High);
        return twsCandle3Close < twsCandle3High && twsCandle3Close > twsCandle1Low;
      
      default:
        return false;
    }
  };

  const calculateResults = (): CalculationResult | null => {
    if (!validateInputs()) return null;

    let entry = 0;
    let stopLoss = 0;

    switch (selectedPattern) {
      case 'engulfing':
        entry = parseFloat(engulfingInputs.bullishHigh) * (1 + entryBuffer / 100);
        stopLoss = parseFloat(engulfingInputs.bearishLow) * (1 - stopBuffer / 100);
        break;
      
      case 'harami':
        entry = parseFloat(haramiInputs.haramiHigh) * (1 + entryBuffer / 100);
        stopLoss = parseFloat(haramiInputs.bearishLow) * (1 - stopBuffer / 100);
        break;
      
      case 'morning-star':
        entry = parseFloat(morningStarInputs.bullishClose) * (1 + entryBuffer / 100);
        stopLoss = parseFloat(morningStarInputs.starLow) * (1 - stopBuffer / 100);
        break;
      
      case 'piercing':
        entry = parseFloat(piercingInputs.bullishClose) * (1 + entryBuffer / 100);
        stopLoss = parseFloat(piercingInputs.bearishLow) * (1 - stopBuffer / 100);
        break;
      
      case 'three-white-soldiers':
        entry = parseFloat(threeWhiteSoldiersInputs.candle3Close) * (1 + entryBuffer / 100);
        stopLoss = parseFloat(threeWhiteSoldiersInputs.candle1Low) * (1 - stopBuffer / 100);
        break;
    }

    const riskAmount = entry - stopLoss;
    const target1 = entry + (riskAmount * rrRatio);
    
    let target2 = target1;
    if (nearestResistance && parseFloat(nearestResistance) > target1) {
      target2 = parseFloat(nearestResistance);
    } else {
      target2 = entry + (riskAmount * rrRatio * 1.5);
    }

    const rewardAmount = target1 - entry;
    const actualRR = rewardAmount / riskAmount;

    return {
      entry,
      stopLoss,
      target1,
      target2,
      riskAmount,
      rewardAmount,
      actualRR
    };
  };

  useEffect(() => {
    setResult(calculateResults());
  }, [selectedPattern, entryBuffer, stopBuffer, rrRatio, nearestResistance, 
      engulfingInputs, haramiInputs, morningStarInputs, piercingInputs, threeWhiteSoldiersInputs]);

  const renderPatternInputs = () => {
    switch (selectedPattern) {
      case 'engulfing':
        return (
          <div className="space-y-6">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="text-blue-400 font-medium mb-3">Bullish Engulfing Pattern</h4>
              <p className="text-gray-400 text-sm mb-4">
                A two-candle reversal pattern where a large bullish candle completely engulfs the previous bearish candle's body, 
                indicating strong buying pressure and potential trend reversal.
              </p>
            </div>
            
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h4 className="text-red-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                Bearish Candle (First)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={engulfingInputs.bearishHigh}
                    onChange={(e) => setEngulfingInputs(prev => ({ ...prev, bearishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={engulfingInputs.bearishLow}
                    onChange={(e) => setEngulfingInputs(prev => ({ ...prev, bearishLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish low"
                  />
                </div>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="text-green-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Bullish Candle (Engulfing)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={engulfingInputs.bullishHigh}
                    onChange={(e) => setEngulfingInputs(prev => ({ ...prev, bullishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bullish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={engulfingInputs.bullishLow}
                    onChange={(e) => setEngulfingInputs(prev => ({ ...prev, bullishLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bullish low"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      
      case 'harami':
        return (
          <div className="space-y-6">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h4 className="text-red-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                Bearish Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={haramiInputs.bearishHigh}
                    onChange={(e) => setHaramiInputs(prev => ({ ...prev, bearishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={haramiInputs.bearishLow}
                    onChange={(e) => setHaramiInputs(prev => ({ ...prev, bearishLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish low"
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="text-green-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Harami Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={haramiInputs.haramiHigh}
                    onChange={(e) => setHaramiInputs(prev => ({ ...prev, haramiHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Harami high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={haramiInputs.haramiLow}
                    onChange={(e) => setHaramiInputs(prev => ({ ...prev, haramiLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Harami low"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'morning-star':
        return (
          <div className="space-y-6">
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <h4 className="text-yellow-400 font-medium mb-3">Morning Star Pattern</h4>
              <p className="text-gray-400 text-sm mb-4">
                A three-candle bullish reversal pattern consisting of a bearish candle, followed by a small-bodied star candle 
                that gaps down, and completed by a strong bullish candle that closes well into the first candle's body.
              </p>
            </div>
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h4 className="text-red-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                Bearish Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={morningStarInputs.bearishHigh}
                    onChange={(e) => setMorningStarInputs(prev => ({ ...prev, bearishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={morningStarInputs.bearishLow}
                    onChange={(e) => setMorningStarInputs(prev => ({ ...prev, bearishLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish low"
                  />
                </div>
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <h4 className="text-yellow-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                Star Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={morningStarInputs.starHigh}
                    onChange={(e) => setMorningStarInputs(prev => ({ ...prev, starHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Star high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={morningStarInputs.starLow}
                    onChange={(e) => setMorningStarInputs(prev => ({ ...prev, starLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Star low"
                  />
                </div>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="text-green-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Bullish Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={morningStarInputs.bullishHigh}
                    onChange={(e) => setMorningStarInputs(prev => ({ ...prev, bullishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bullish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Close</label>
                  <input
                    type="number"
                    step="0.01"
                    value={morningStarInputs.bullishClose}
                    onChange={(e) => setMorningStarInputs(prev => ({ ...prev, bullishClose: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bullish close"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'piercing':
        return (
          <div className="space-y-6">
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
              <h4 className="text-cyan-400 font-medium mb-3">Piercing Pattern</h4>
              <p className="text-gray-400 text-sm mb-4">
                A two-candle bullish reversal pattern where a strong bullish candle opens below the previous bearish candle's low 
                and closes above the midpoint of the bearish candle's body, indicating strong buying interest.
              </p>
            </div>
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <h4 className="text-red-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                Bearish Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={piercingInputs.bearishHigh}
                    onChange={(e) => setPiercingInputs(prev => ({ ...prev, bearishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={piercingInputs.bearishLow}
                    onChange={(e) => setPiercingInputs(prev => ({ ...prev, bearishLow: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish low"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Close</label>
                  <input
                    type="number"
                    step="0.01"
                    value={piercingInputs.bearishClose}
                    onChange={(e) => setPiercingInputs(prev => ({ ...prev, bearishClose: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bearish close"
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <h4 className="text-green-400 font-medium mb-3 flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                Bullish Candle
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={piercingInputs.bullishHigh}
                    onChange={(e) => setPiercingInputs(prev => ({ ...prev, bullishHigh: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bullish high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Close</label>
                  <input
                    type="number"
                    step="0.01"
                    value={piercingInputs.bullishClose}
                    onChange={(e) => setPiercingInputs(prev => ({ ...prev, bullishClose: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bullish close"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'three-white-soldiers':
        return (
          <div className="space-y-6">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4">
              <h4 className="text-emerald-400 font-medium mb-3">Three White Soldiers Pattern</h4>
              <p className="text-gray-400 text-sm mb-4">
                Three consecutive bullish candles with higher highs and higher closes, each opening within the previous candle's body.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">First Candle Low</label>
                  <input
                    type="number"
                    step="0.01"
                    value={threeWhiteSoldiersInputs.candle1Low}
                    onChange={(e) => setThreeWhiteSoldiersInputs(prev => ({ ...prev, candle1Low: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="First low"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Third Candle High</label>
                  <input
                    type="number"
                    step="0.01"
                    value={threeWhiteSoldiersInputs.candle3High}
                    onChange={(e) => setThreeWhiteSoldiersInputs(prev => ({ ...prev, candle3High: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Third high"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Third Candle Close</label>
                  <input
                    type="number"
                    step="0.01"
                    value={threeWhiteSoldiersInputs.candle3Close}
                    onChange={(e) => setThreeWhiteSoldiersInputs(prev => ({ ...prev, candle3Close: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Third close"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <TrendingUp className="w-10 h-10 text-blue-400" />
            Candlestick Pattern Calculator
          </h1>
          <p className="text-gray-300 text-lg">
            Calculate entry, stop-loss, and target levels for various bullish reversal patterns
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pattern Selection */}
            <div className="bg-gray-800/40 backdrop-blur-md rounded-xl p-6 border border-gray-700/50">
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Select Pattern
              </label>
              <div className="relative">
                <select
                  value={selectedPattern}
                  onChange={(e) => setSelectedPattern(e.target.value as PatternType)}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                >
                  {patterns.map((pattern) => (
                    <option key={pattern.value} value={pattern.value}>
                      {pattern.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Pattern-specific Inputs */}
            <div className="bg-gray-800/40 backdrop-blur-md rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">Pattern Data</h3>
              {renderPatternInputs()}
            </div>

            {/* Configuration */}
            <div className="bg-gray-800/40 backdrop-blur-md rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">Configuration</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Entry Buffer (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={entryBuffer}
                    onChange={(e) => setEntryBuffer(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Stop Buffer (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={stopBuffer}
                    onChange={(e) => setStopBuffer(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Risk:Reward Ratio
                  </label>
                  <select
                    value={rrRatio}
                    onChange={(e) => setRrRatio(parseFloat(e.target.value))}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value={1}>1:1</option>
                    <option value={1.5}>1:1.5</option>
                    <option value={2}>1:2</option>
                    <option value={2.5}>1:2.5</option>
                    <option value={3}>1:3</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nearest Resistance
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={nearestResistance}
                    onChange={(e) => setNearestResistance(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Optional"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {result ? (
              <>
                <div className="bg-green-500/10 backdrop-blur-md rounded-xl p-6 border border-green-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                    <h3 className="text-lg font-semibold text-green-400">Entry Price</h3>
                  </div>
                  <p className="text-3xl font-bold text-white">${result.entry.toFixed(2)}</p>
                  <p className="text-green-300 text-sm mt-1">
                    {selectedPattern === 'engulfing' && 'Above engulfing high'}
                    {selectedPattern === 'harami' && 'Above harami high'}
                    {selectedPattern === 'morning-star' && 'Above bullish close'}
                    {selectedPattern === 'piercing' && 'Above bullish close'}
                    {selectedPattern === 'three-white-soldiers' && 'Above third candle close'}
                  </p>
                </div>

                <div className="bg-red-500/10 backdrop-blur-md rounded-xl p-6 border border-red-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-6 h-6 text-red-400" />
                    <h3 className="text-lg font-semibold text-red-400">Stop-Loss</h3>
                  </div>
                  <p className="text-3xl font-bold text-white">${result.stopLoss.toFixed(2)}</p>
                  <p className="text-red-300 text-sm mt-1">
                    Risk: ${result.riskAmount.toFixed(2)}
                  </p>
                </div>

                <div className="bg-blue-500/10 backdrop-blur-md rounded-xl p-6 border border-blue-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-6 h-6 text-blue-400" />
                    <h3 className="text-lg font-semibold text-blue-400">Target 1</h3>
                  </div>
                  <p className="text-3xl font-bold text-white">${result.target1.toFixed(2)}</p>
                  <p className="text-blue-300 text-sm mt-1">
                    1:{rrRatio} R:R Ratio
                  </p>
                </div>

                <div className="bg-purple-500/10 backdrop-blur-md rounded-xl p-6 border border-purple-500/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-6 h-6 text-purple-400" />
                    <h3 className="text-lg font-semibold text-purple-400">Target 2</h3>
                  </div>
                  <p className="text-3xl font-bold text-white">${result.target2.toFixed(2)}</p>
                  <p className="text-purple-300 text-sm mt-1">
                    {nearestResistance ? 'Resistance Level' : 'Extended Target'}
                  </p>
                </div>

                <div className="bg-gray-700/30 backdrop-blur-md rounded-xl p-6 border border-gray-600/30">
                  <div className="flex items-center gap-3 mb-4">
                    <DollarSign className="w-6 h-6 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-300">Risk Analysis</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Actual R:R:</span>
                      <span className="text-white font-medium">1:{result.actualRR.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Reward:</span>
                      <span className="text-green-400 font-medium">${result.rewardAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-gray-700/30 backdrop-blur-md rounded-xl p-6 border border-gray-600/30 text-center">
                <TrendingUp className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">
                  Enter valid pattern data to see calculations
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}