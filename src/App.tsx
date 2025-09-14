import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Shield, DollarSign, Calculator, BarChart3 } from 'lucide-react';

type PatternType = 'engulfing' | 'harami' | 'morning-star' | 'piercing' | 'three-white-soldiers';

interface EngulfingInputs {
  engulfingHigh: string;
  engulfingLow: string;
  entryBuffer: string;
  stopBuffer: string;
  rrRatio: string;
  nearestResistance: string;
}

interface HaramiInputs {
  bearishHigh: string;
  bearishLow: string;
  haramiHigh: string;
  haramiLow: string;
  entryBuffer: string;
  stopBuffer: string;
  rrRatio: string;
  nearestResistance: string;
}

interface MorningStarInputs {
  bearishHigh: string;
  bearishLow: string;
  starHigh: string;
  starLow: string;
  bullishHigh: string;
  bullishClose: string;
  entryBuffer: string;
  stopBuffer: string;
  rrRatio: string;
  nearestResistance: string;
}

interface PiercingInputs {
  bearishHigh: string;
  bearishLow: string;
  bearishClose: string;
  bullishHigh: string;
  bullishClose: string;
  entryBuffer: string;
  stopBuffer: string;
  rrRatio: string;
  nearestResistance: string;
}

interface ThreeWhiteSoldiersInputs {
  candle1Low: string;
  candle3High: string;
  candle3Close: string;
  entryBuffer: string;
  stopBuffer: string;
  rrRatio: string;
  nearestResistance: string;
}

interface CalculationResults {
  entryPrice: number;
  stopLoss: number;
  target1: number;
  target2: number | null;
  riskAmount: number;
  rewardAmount: number;
}

function App() {
  const [selectedPattern, setSelectedPattern] = useState<PatternType>('engulfing');
  
  // Engulfing pattern inputs
  const [engulfingInputs, setEngulfingInputs] = useState<EngulfingInputs>({
    engulfingHigh: '',
    engulfingLow: '',
    entryBuffer: '0.05',
    stopBuffer: '0.05',
    rrRatio: '2',
    nearestResistance: ''
  });

  // Harami pattern inputs
  const [haramiInputs, setHaramiInputs] = useState<HaramiInputs>({
    bearishHigh: '',
    bearishLow: '',
    haramiHigh: '',
    haramiLow: '',
    entryBuffer: '0.05',
    stopBuffer: '0.05',
    rrRatio: '2',
    nearestResistance: ''
  });

  // Morning star pattern inputs
  const [morningStarInputs, setMorningStarInputs] = useState<MorningStarInputs>({
    bearishHigh: '',
    bearishLow: '',
    starHigh: '',
    starLow: '',
    bullishHigh: '',
    bullishClose: '',
    entryBuffer: '0.05',
    stopBuffer: '0.05',
    rrRatio: '2',
    nearestResistance: ''
  });

  // Piercing pattern inputs
  const [piercingInputs, setPiercingInputs] = useState<PiercingInputs>({
    bearishHigh: '',
    bearishLow: '',
    bearishClose: '',
    bullishHigh: '',
    bullishClose: '',
    entryBuffer: '0.05',
    stopBuffer: '0.05',
    rrRatio: '2',
    nearestResistance: ''
  });

  // Three White Soldiers pattern inputs
  const [threeWhiteSoldiersInputs, setThreeWhiteSoldiersInputs] = useState<ThreeWhiteSoldiersInputs>({
    candle1Low: '',
    candle3High: '',
    candle3Close: '',
    entryBuffer: '0.05',
    stopBuffer: '0.05',
    rrRatio: '2',
    nearestResistance: ''
  });

  const [results, setResults] = useState<CalculationResults | null>(null);

  const calculateEngulfingResults = (): CalculationResults | null => {
    const high = parseFloat(engulfingInputs.engulfingHigh);
    const low = parseFloat(engulfingInputs.engulfingLow);
    const entryBuf = parseFloat(engulfingInputs.entryBuffer);
    const stopBuf = parseFloat(engulfingInputs.stopBuffer);
    const rr = parseFloat(engulfingInputs.rrRatio);
    const resistance = engulfingInputs.nearestResistance ? parseFloat(engulfingInputs.nearestResistance) : null;

    if (isNaN(high) || isNaN(low) || isNaN(entryBuf) || isNaN(stopBuf) || isNaN(rr)) {
      return null;
    }

    if (high <= low) {
      return null;
    }

    const entryPrice = high * (1 + entryBuf / 100);
    const stopLoss = low * (1 - stopBuf / 100);
    const riskAmount = entryPrice - stopLoss;
    const rewardAmount = riskAmount * rr;
    const target1 = entryPrice + rewardAmount;
    const target2 = resistance && resistance > entryPrice ? resistance : null;

    return {
      entryPrice,
      stopLoss,
      target1,
      target2,
      riskAmount,
      rewardAmount
    };
  };

  const calculateHaramiResults = (): CalculationResults | null => {
    const bearishHigh = parseFloat(haramiInputs.bearishHigh);
    const bearishLow = parseFloat(haramiInputs.bearishLow);
    const haramiHigh = parseFloat(haramiInputs.haramiHigh);
    const haramiLow = parseFloat(haramiInputs.haramiLow);
    const entryBuf = parseFloat(haramiInputs.entryBuffer);
    const stopBuf = parseFloat(haramiInputs.stopBuffer);
    const rr = parseFloat(haramiInputs.rrRatio);
    const resistance = haramiInputs.nearestResistance ? parseFloat(haramiInputs.nearestResistance) : null;

    if (isNaN(bearishHigh) || isNaN(bearishLow) || isNaN(haramiHigh) || isNaN(haramiLow) || 
        isNaN(entryBuf) || isNaN(stopBuf) || isNaN(rr)) {
      return null;
    }

    if (bearishHigh <= bearishLow || haramiHigh <= haramiLow || 
        haramiHigh >= bearishHigh || haramiLow <= bearishLow) {
      return null;
    }

    const entryPrice = haramiHigh * (1 + entryBuf / 100);
    const stopLoss = bearishLow * (1 - stopBuf / 100);
    const riskAmount = entryPrice - stopLoss;
    const rewardAmount = riskAmount * rr;
    const target1 = entryPrice + rewardAmount;
    const target2 = resistance && resistance > entryPrice ? 
      resistance : entryPrice + (riskAmount * rr * 1.5);

    return {
      entryPrice,
      stopLoss,
      target1,
      target2,
      riskAmount,
      rewardAmount
    };
  };

  const calculateMorningStarResults = (): CalculationResults | null => {
    const bearishHigh = parseFloat(morningStarInputs.bearishHigh);
    const bearishLow = parseFloat(morningStarInputs.bearishLow);
    const starHigh = parseFloat(morningStarInputs.starHigh);
    const starLow = parseFloat(morningStarInputs.starLow);
    const bullishHigh = parseFloat(morningStarInputs.bullishHigh);
    const bullishClose = parseFloat(morningStarInputs.bullishClose);
    const entryBuf = parseFloat(morningStarInputs.entryBuffer);
    const stopBuf = parseFloat(morningStarInputs.stopBuffer);
    const rr = parseFloat(morningStarInputs.rrRatio);
    const resistance = morningStarInputs.nearestResistance ? parseFloat(morningStarInputs.nearestResistance) : null;

    if (isNaN(bearishHigh) || isNaN(bearishLow) || isNaN(starHigh) || isNaN(starLow) || 
        isNaN(bullishHigh) || isNaN(bullishClose) || isNaN(entryBuf) || isNaN(stopBuf) || isNaN(rr)) {
      return null;
    }

    if (bearishHigh <= bearishLow || starHigh <= starLow || bullishHigh <= bullishClose ||
        starLow >= bearishLow || bullishClose <= starHigh) {
      return null;
    }

    const entryPrice = bullishClose * (1 + entryBuf / 100);
    const stopLoss = starLow * (1 - stopBuf / 100);
    const riskAmount = entryPrice - stopLoss;
    const rewardAmount = riskAmount * rr;
    const target1 = entryPrice + rewardAmount;
    const target2 = resistance && resistance > entryPrice ? 
      resistance : entryPrice + (riskAmount * rr * 1.5);

    return {
      entryPrice,
      stopLoss,
      target1,
      target2,
      riskAmount,
      rewardAmount
    };
  };

  const calculatePiercingResults = (): CalculationResults | null => {
    const bearishHigh = parseFloat(piercingInputs.bearishHigh);
    const bearishLow = parseFloat(piercingInputs.bearishLow);
    const bearishClose = parseFloat(piercingInputs.bearishClose);
    const bullishHigh = parseFloat(piercingInputs.bullishHigh);
    const bullishClose = parseFloat(piercingInputs.bullishClose);
    const entryBuf = parseFloat(piercingInputs.entryBuffer);
    const stopBuf = parseFloat(piercingInputs.stopBuffer);
    const rr = parseFloat(piercingInputs.rrRatio);
    const resistance = piercingInputs.nearestResistance ? parseFloat(piercingInputs.nearestResistance) : null;

    if (isNaN(bearishHigh) || isNaN(bearishLow) || isNaN(bearishClose) || 
        isNaN(bullishHigh) || isNaN(bullishClose) || isNaN(entryBuf) || isNaN(stopBuf) || isNaN(rr)) {
      return null;
    }

    // Validate piercing pattern formation
    const bearishMidpoint = (bearishHigh + bearishClose) / 2;
    if (bearishHigh <= bearishLow || bearishClose >= bearishLow || bullishHigh <= bullishClose ||
        bullishClose <= bearishMidpoint) {
      return null;
    }

    const entryPrice = bullishClose * (1 + entryBuf / 100);
    const stopLoss = bearishLow * (1 - stopBuf / 100);
    const riskAmount = entryPrice - stopLoss;
    const rewardAmount = riskAmount * rr;
    const target1 = entryPrice + rewardAmount;
    const target2 = resistance && resistance > entryPrice ? 
      resistance : entryPrice + (riskAmount * rr * 1.5);

    return {
      entryPrice,
      stopLoss,
      target1,
      target2,
      riskAmount,
      rewardAmount
    };
  };

  const calculateThreeWhiteSoldiersResults = (): CalculationResults | null => {
    const candle1Low = parseFloat(threeWhiteSoldiersInputs.candle1Low);
    const candle3High = parseFloat(threeWhiteSoldiersInputs.candle3High);
    const candle3Close = parseFloat(threeWhiteSoldiersInputs.candle3Close);
    const entryBuf = parseFloat(threeWhiteSoldiersInputs.entryBuffer);
    const stopBuf = parseFloat(threeWhiteSoldiersInputs.stopBuffer);
    const rr = parseFloat(threeWhiteSoldiersInputs.rrRatio);
    const resistance = threeWhiteSoldiersInputs.nearestResistance ? parseFloat(threeWhiteSoldiersInputs.nearestResistance) : null;

    if (isNaN(candle1Low) || isNaN(candle3High) || isNaN(candle3Close) || 
        isNaN(entryBuf) || isNaN(stopBuf) || isNaN(rr)) {
      return null;
    }

    // Validate three white soldiers formation
    if (candle3High <= candle3Close || candle3Close <= candle1Low) {
      return null;
    }

    const entryPrice = candle3Close * (1 + entryBuf / 100);
    const stopLoss = candle1Low * (1 - stopBuf / 100);
    const riskAmount = entryPrice - stopLoss;
    const rewardAmount = riskAmount * rr;
    const target1 = entryPrice + rewardAmount;
    const target2 = resistance && resistance > entryPrice ? 
      resistance : entryPrice + (riskAmount * rr * 1.5);

    return {
      entryPrice,
      stopLoss,
      target1,
      target2,
      riskAmount,
      rewardAmount
    };
  };

  useEffect(() => {
    let newResults: CalculationResults | null = null;
    
    if (selectedPattern === 'engulfing') {
      newResults = calculateEngulfingResults();
    } else if (selectedPattern === 'harami') {
      newResults = calculateHaramiResults();
    } else if (selectedPattern === 'morning-star') {
      newResults = calculateMorningStarResults();
    } else if (selectedPattern === 'piercing') {
      newResults = calculatePiercingResults();
    } else if (selectedPattern === 'three-white-soldiers') {
      newResults = calculateThreeWhiteSoldiersResults();
    }
    
    setResults(newResults);
  }, [selectedPattern, engulfingInputs, haramiInputs, morningStarInputs, piercingInputs, threeWhiteSoldiersInputs]);

  const formatPrice = (price: number): string => {
    return price.toFixed(4);
  };

  const formatPercentage = (value: string): string => {
    return value + '%';
  };

  const updateEngulfingInput = (field: keyof EngulfingInputs, value: string) => {
    setEngulfingInputs(prev => ({ ...prev, [field]: value }));
  };

  const updateHaramiInput = (field: keyof HaramiInputs, value: string) => {
    setHaramiInputs(prev => ({ ...prev, [field]: value }));
  };

  const updateMorningStarInput = (field: keyof MorningStarInputs, value: string) => {
    setMorningStarInputs(prev => ({ ...prev, [field]: value }));
  };

  const updatePiercingInput = (field: keyof PiercingInputs, value: string) => {
    setPiercingInputs(prev => ({ ...prev, [field]: value }));
  };

  const updateThreeWhiteSoldiersInput = (field: keyof ThreeWhiteSoldiersInputs, value: string) => {
    setThreeWhiteSoldiersInputs(prev => ({ ...prev, [field]: value }));
  };

  const renderEngulfingInputs = () => (
    <div className="space-y-6">
      {/* Engulfing Candle Data */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Engulfing High
          </label>
          <input
            type="number"
            step="0.0001"
            value={engulfingInputs.engulfingHigh}
            onChange={(e) => updateEngulfingInput('engulfingHigh', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Engulfing Low
          </label>
          <input
            type="number"
            step="0.0001"
            value={engulfingInputs.engulfingLow}
            onChange={(e) => updateEngulfingInput('engulfingLow', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2400"
          />
        </div>
      </div>

      {/* Buffer Settings */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Entry Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={engulfingInputs.entryBuffer}
            onChange={(e) => updateEngulfingInput('entryBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Stop Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={engulfingInputs.stopBuffer}
            onChange={(e) => updateEngulfingInput('stopBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
      </div>

      {/* Risk-Reward and Resistance */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Risk:Reward Ratio
          </label>
          <select
            value={engulfingInputs.rrRatio}
            onChange={(e) => updateEngulfingInput('rrRatio', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="1">1:1</option>
            <option value="1.5">1:1.5</option>
            <option value="2">1:2</option>
            <option value="2.5">1:2.5</option>
            <option value="3">1:3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Nearest Resistance (Optional)
          </label>
          <input
            type="number"
            step="0.0001"
            value={engulfingInputs.nearestResistance}
            onChange={(e) => updateEngulfingInput('nearestResistance', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2600"
          />
        </div>
      </div>
    </div>
  );

  const renderHaramiInputs = () => (
    <div className="space-y-6">
      {/* Bearish Candle Data */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Bearish High
          </label>
          <input
            type="number"
            step="0.0001"
            value={haramiInputs.bearishHigh}
            onChange={(e) => updateHaramiInput('bearishHigh', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Bearish Low
          </label>
          <input
            type="number"
            step="0.0001"
            value={haramiInputs.bearishLow}
            onChange={(e) => updateHaramiInput('bearishLow', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2400"
          />
        </div>
      </div>

      {/* Harami Candle Data */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Harami High
          </label>
          <input
            type="number"
            step="0.0001"
            value={haramiInputs.haramiHigh}
            onChange={(e) => updateHaramiInput('haramiHigh', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2480"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Harami Low
          </label>
          <input
            type="number"
            step="0.0001"
            value={haramiInputs.haramiLow}
            onChange={(e) => updateHaramiInput('haramiLow', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2420"
          />
        </div>
      </div>

      {/* Buffer Settings */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Entry Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={haramiInputs.entryBuffer}
            onChange={(e) => updateHaramiInput('entryBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Stop Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={haramiInputs.stopBuffer}
            onChange={(e) => updateHaramiInput('stopBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
      </div>

      {/* Risk-Reward and Resistance */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Risk:Reward Ratio
          </label>
          <select
            value={haramiInputs.rrRatio}
            onChange={(e) => updateHaramiInput('rrRatio', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="1">1:1</option>
            <option value="1.5">1:1.5</option>
            <option value="2">1:2</option>
            <option value="2.5">1:2.5</option>
            <option value="3">1:3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Nearest Resistance (Optional)
          </label>
          <input
            type="number"
            step="0.0001"
            value={haramiInputs.nearestResistance}
            onChange={(e) => updateHaramiInput('nearestResistance', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2600"
          />
        </div>
      </div>
    </div>
  );

  const renderMorningStarInputs = () => (
    <div className="space-y-6">
      {/* Bearish Candle Data */}
      <div>
        <h3 className="text-lg font-medium text-white mb-3 flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
          First Candle (Bearish)
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bearish High
            </label>
            <input
              type="number"
              step="0.0001"
              value={morningStarInputs.bearishHigh}
              onChange={(e) => updateMorningStarInput('bearishHigh', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bearish Low
            </label>
            <input
              type="number"
              step="0.0001"
              value={morningStarInputs.bearishLow}
              onChange={(e) => updateMorningStarInput('bearishLow', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2400"
            />
          </div>
        </div>
      </div>

      {/* Star Candle Data */}
      <div>
        <h3 className="text-lg font-medium text-white mb-3 flex items-center">
          <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
          Second Candle (Star)
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Star High
            </label>
            <input
              type="number"
              step="0.0001"
              value={morningStarInputs.starHigh}
              onChange={(e) => updateMorningStarInput('starHigh', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2380"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Star Low
            </label>
            <input
              type="number"
              step="0.0001"
              value={morningStarInputs.starLow}
              onChange={(e) => updateMorningStarInput('starLow', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2350"
            />
          </div>
        </div>
      </div>

      {/* Bullish Candle Data */}
      <div>
        <h3 className="text-lg font-medium text-white mb-3 flex items-center">
          <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
          Third Candle (Bullish)
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bullish High
            </label>
            <input
              type="number"
              step="0.0001"
              value={morningStarInputs.bullishHigh}
              onChange={(e) => updateMorningStarInput('bullishHigh', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2480"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bullish Close
            </label>
            <input
              type="number"
              step="0.0001"
              value={morningStarInputs.bullishClose}
              onChange={(e) => updateMorningStarInput('bullishClose', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2470"
            />
          </div>
        </div>
      </div>

      {/* Buffer Settings */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Entry Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={morningStarInputs.entryBuffer}
            onChange={(e) => updateMorningStarInput('entryBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Stop Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={morningStarInputs.stopBuffer}
            onChange={(e) => updateMorningStarInput('stopBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
      </div>

      {/* Risk-Reward and Resistance */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Risk:Reward Ratio
          </label>
          <select
            value={morningStarInputs.rrRatio}
            onChange={(e) => updateMorningStarInput('rrRatio', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="1">1:1</option>
            <option value="1.5">1:1.5</option>
            <option value="2">1:2</option>
            <option value="2.5">1:2.5</option>
            <option value="3">1:3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Nearest Resistance (Optional)
          </label>
          <input
            type="number"
            step="0.0001"
            value={morningStarInputs.nearestResistance}
            onChange={(e) => updateMorningStarInput('nearestResistance', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2600"
          />
        </div>
      </div>
    </div>
  );

  const renderPiercingInputs = () => (
    <div className="space-y-6">
      {/* Bearish Candle Data */}
      <div>
        <h3 className="text-lg font-medium text-white mb-3 flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
          First Candle (Bearish)
        </h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bearish High
            </label>
            <input
              type="number"
              step="0.0001"
              value={piercingInputs.bearishHigh}
              onChange={(e) => updatePiercingInput('bearishHigh', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bearish Low
            </label>
            <input
              type="number"
              step="0.0001"
              value={piercingInputs.bearishLow}
              onChange={(e) => updatePiercingInput('bearishLow', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bearish Close
            </label>
            <input
              type="number"
              step="0.0001"
              value={piercingInputs.bearishClose}
              onChange={(e) => updatePiercingInput('bearishClose', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2410"
            />
          </div>
        </div>
      </div>

      {/* Bullish Candle Data */}
      <div>
        <h3 className="text-lg font-medium text-white mb-3 flex items-center">
          <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
          Second Candle (Bullish)
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bullish High
            </label>
            <input
              type="number"
              step="0.0001"
              value={piercingInputs.bullishHigh}
              onChange={(e) => updatePiercingInput('bullishHigh', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2480"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Bullish Close
            </label>
            <input
              type="number"
              step="0.0001"
              value={piercingInputs.bullishClose}
              onChange={(e) => updatePiercingInput('bullishClose', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder="e.g., 1.2470"
            />
          </div>
        </div>
      </div>

      {/* Buffer Settings */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Entry Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={piercingInputs.entryBuffer}
            onChange={(e) => updatePiercingInput('entryBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Stop Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={piercingInputs.stopBuffer}
            onChange={(e) => updatePiercingInput('stopBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
      </div>

      {/* Risk-Reward and Resistance */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Risk:Reward Ratio
          </label>
          <select
            value={piercingInputs.rrRatio}
            onChange={(e) => updatePiercingInput('rrRatio', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="1">1:1</option>
            <option value="1.5">1:1.5</option>
            <option value="2">1:2</option>
            <option value="2.5">1:2.5</option>
            <option value="3">1:3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Nearest Resistance (Optional)
          </label>
          <input
            type="number"
            step="0.0001"
            value={piercingInputs.nearestResistance}
            onChange={(e) => updatePiercingInput('nearestResistance', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2600"
          />
        </div>
      </div>
    </div>
  );

  const renderThreeWhiteSoldiersInputs = () => (
    <div className="space-y-6">
      {/* Pattern Description */}
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 mb-6">
        <h3 className="text-emerald-400 font-medium mb-2 flex items-center">
          <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
          Three White Soldiers Pattern
        </h3>
        <p className="text-slate-300 text-sm">
          Three consecutive bullish candles with higher highs and closes, signaling strong momentum reversal.
        </p>
      </div>

      {/* Key Levels */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            First Candle Low
          </label>
          <input
            type="number"
            step="0.0001"
            value={threeWhiteSoldiersInputs.candle1Low}
            onChange={(e) => updateThreeWhiteSoldiersInput('candle1Low', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Third Candle High
          </label>
          <input
            type="number"
            step="0.0001"
            value={threeWhiteSoldiersInputs.candle3High}
            onChange={(e) => updateThreeWhiteSoldiersInput('candle3High', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2520"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Third Candle Close
          </label>
          <input
            type="number"
            step="0.0001"
            value={threeWhiteSoldiersInputs.candle3Close}
            onChange={(e) => updateThreeWhiteSoldiersInput('candle3Close', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2510"
          />
        </div>
      </div>

      {/* Buffer Settings */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Entry Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={threeWhiteSoldiersInputs.entryBuffer}
            onChange={(e) => updateThreeWhiteSoldiersInput('entryBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Stop Buffer (%)
          </label>
          <input
            type="number"
            step="0.01"
            value={threeWhiteSoldiersInputs.stopBuffer}
            onChange={(e) => updateThreeWhiteSoldiersInput('stopBuffer', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="0.05"
          />
        </div>
      </div>

      {/* Risk-Reward and Resistance */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Risk:Reward Ratio
          </label>
          <select
            value={threeWhiteSoldiersInputs.rrRatio}
            onChange={(e) => updateThreeWhiteSoldiersInput('rrRatio', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="1">1:1</option>
            <option value="1.5">1:1.5</option>
            <option value="2">1:2</option>
            <option value="2.5">1:2.5</option>
            <option value="3">1:3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Nearest Resistance (Optional)
          </label>
          <input
            type="number"
            step="0.0001"
            value={threeWhiteSoldiersInputs.nearestResistance}
            onChange={(e) => updateThreeWhiteSoldiersInput('nearestResistance', e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            placeholder="e.g., 1.2600"
          />
        </div>
      </div>
    </div>
  );

  const inputs = {
    engulfing: engulfingInputs,
    harami: haramiInputs,
    piercing: piercingInputs,
    'three-white-soldiers': threeWhiteSoldiersInputs,
    'morning-star': morningStarInputs
  }

  const getCurrentInputs = () => {
    return inputs[selectedPattern];
  };


  const patternDict = {
    engulfing: 'Bullish Engulfing Pattern',
    harami: 'Harami Pattern',
    'piercing': 'Piercing Pattern',
    'three-white-soldiers': 'Three White Soldiers Pattern',
    'morning-star': 'Morning Star Pattern'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 rounded-full mb-4">
            <Calculator className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Trading Calculator</h1>
          <p className="text-slate-400 text-lg">Multi-Pattern Setup Calculator</p>
        </div>

        {/* Pattern Selection */}
        <div className="max-w-md mx-auto mb-8">
          <label className="block text-sm font-medium text-slate-300 mb-3 text-center">
            Select Trading Pattern
          </label>
          <div className="relative">
            <select
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value as PatternType)}
              className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
            >
              <option value="engulfing" className="bg-slate-800 text-white">
                📈 Bullish Engulfing
              </option>
              <option value="harami" className="bg-slate-800 text-white">
                📊 Bullish Harami
              </option>
              <option value="morning-star" className="bg-slate-800 text-white">
                ⭐ Morning Star
              </option>
              <option value="piercing" className="bg-slate-800 text-white">
                🔄 Piercing Pattern
              </option>
              <option value="three-white-soldiers" className="bg-slate-800 text-white">
                ⚪ Three White Soldiers
              </option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              {selectedPattern === 'engulfing' ? (
                <TrendingUp className="w-6 h-6 mr-2 text-emerald-400" />
              ) : selectedPattern === 'harami' ? (
                <BarChart3 className="w-6 h-6 mr-2 text-emerald-400" />
              ) : selectedPattern === 'piercing' ? (
                <TrendingUp className="w-6 h-6 mr-2 text-blue-400" />
              ) : selectedPattern === 'three-white-soldiers' ? (
                <TrendingUp className="w-6 h-6 mr-2 text-emerald-400" />
              ) : (
                <Target className="w-6 h-6 mr-2 text-yellow-400" />
              )}
              {patternDict[selectedPattern]} Setup
            </h2>

            {selectedPattern === 'engulfing' ? renderEngulfingInputs() : 
             selectedPattern === 'harami' ? renderHaramiInputs() : 
             selectedPattern === 'piercing' ? renderPiercingInputs() : selectedPattern === 'three-white-soldiers' ? renderThreeWhiteSoldiersInputs() : 
             renderMorningStarInputs()
             }
          </div>

          {/* Results Panel */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <Target className="w-6 h-6 mr-2 text-blue-400" />
              Calculation Results
            </h2>

            {results ? (
              <div className="space-y-6">
                {/* Entry Price */}
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <TrendingUp className="w-5 h-5 text-emerald-400 mr-2" />
                      <span className="text-slate-300 font-medium">Entry Price</span>
                    </div>
                    <span className="text-2xl font-bold text-emerald-400">
                      {formatPrice(results.entryPrice)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {selectedPattern === 'engulfing' ? 'Engulfing high' : 
                     selectedPattern === 'harami' ? 'Harami high' : 
                     selectedPattern === 'piercing' ? 'Bullish close' : 
                     selectedPattern === 'three-white-soldiers' ? 'Third candle close' : 
                     'Bullish close'} + {formatPercentage(getCurrentInputs().entryBuffer)} buffer
                  </p>
                </div>

                {/* Stop Loss */}
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-red-400 mr-2" />
                      <span className="text-slate-300 font-medium">Stop Loss</span>
                    </div>
                    <span className="text-2xl font-bold text-red-400">
                      {formatPrice(results.stopLoss)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {selectedPattern === 'engulfing' ? 'Engulfing low' : 
                     selectedPattern === 'harami' ? 'Bearish low' : 
                     selectedPattern === 'piercing' ? 'Bearish low' : 
                     selectedPattern === 'three-white-soldiers' ? 'First candle low' : 
                     'Star low'} - {formatPercentage(getCurrentInputs().stopBuffer)} buffer
                  </p>
                </div>

                {/* Target 1 */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Target className="w-5 h-5 text-blue-400 mr-2" />
                      <span className="text-slate-300 font-medium">Target 1 (1:{getCurrentInputs().rrRatio})</span>
                    </div>
                    <span className="text-2xl font-bold text-blue-400">
                      {formatPrice(results.target1)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Risk-based target
                  </p>
                </div>

                {/* Target 2 */}
                {results.target2 && (
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Target className="w-5 h-5 text-purple-400 mr-2" />
                        <span className="text-slate-300 font-medium">
                          Target 2 ({getCurrentInputs().nearestResistance ? 'Resistance' : 'Extended'})
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-purple-400">
                        {formatPrice(results.target2)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {getCurrentInputs().nearestResistance ? 'Nearest resistance level' : '1.5x extended target'}
                    </p>
                  </div>
                )}

                {/* Risk/Reward Summary */}
                <div className="bg-slate-700/30 rounded-lg p-4 mt-6">
                  <h3 className="text-white font-medium mb-3 flex items-center">
                    <DollarSign className="w-4 h-4 mr-1" />
                    Risk/Reward Analysis
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-400">Risk Amount:</span>
                      <div className="text-red-400 font-medium">
                        {formatPrice(results.riskAmount)}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Reward Amount:</span>
                      <div className="text-emerald-400 font-medium">
                        {formatPrice(results.rewardAmount)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Calculator className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-400">Enter {selectedPattern} pattern data to see calculations</p>
                <p className="text-slate-500 text-sm mt-1">
                  {selectedPattern === 'engulfing' 
                    ? 'High and Low values are required'
                    : selectedPattern === 'harami'
                    ? 'All candle values are required'
                    : selectedPattern === 'piercing'
                    ? 'All candle values are required'
                    : selectedPattern === 'three-white-soldiers'
                    ? 'First candle low and third candle values are required'
                    : 'All three candle values are required'
                  }
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-slate-700">
          <p className="text-slate-500 text-sm">
            Multi-Pattern Trading Calculator • Always manage your risk • Not financial advice
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;