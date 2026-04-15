import { useState, useEffect } from 'react';
import { Brain, Plus, X, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export default function AISymptomChecker() {
  const [symptoms, setSymptoms] = useState([]);
  const [currentSymptom, setCurrentSymptom] = useState('');
  const [commonSymptoms, setCommonSymptoms] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCommonSymptoms();
  }, []);

  const loadCommonSymptoms = async () => {
    try {
      const { data } = await api.get('/symptoms/common');
      setCommonSymptoms(data);
    } catch (error) {
      console.error('Error loading symptoms:', error);
    }
  };

  const addSymptom = () => {
    if (currentSymptom.trim() && !symptoms.includes(currentSymptom.trim())) {
      setSymptoms([...symptoms, currentSymptom.trim()]);
      setCurrentSymptom('');
    }
  };

  const removeSymptom = (symptom) => {
    setSymptoms(symptoms.filter(s => s !== symptom));
    setAnalysis(null);
  };

  const addCommonSymptom = (symptom) => {
    if (!symptoms.includes(symptom)) {
      setSymptoms([...symptoms, symptom]);
    }
  };

  const analyzeSymptoms = async () => {
    if (symptoms.length === 0) {
      alert('Please add at least one symptom');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/symptoms/analyze', { symptoms });
      setAnalysis(data);
    } catch (error) {
      alert('Failed to analyze symptoms');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-6 h-6 text-ice-600" />
          <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100">
            AI Symptom Checker
          </h3>
        </div>

        <p className="text-sm text-navy-600 dark:text-navy-300 mb-4">
          Describe your symptoms and get AI-powered preliminary analysis. This is not a substitute for professional medical advice.
        </p>

        {/* Add Symptom */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={currentSymptom}
            onChange={(e) => setCurrentSymptom(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSymptom()}
            placeholder="Type a symptom..."
            className="glass-input flex-1"
          />
          <button onClick={addSymptom} className="glass-button flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        {/* Common Symptoms */}
        <div className="mb-4">
          <p className="text-sm font-medium text-navy-700 dark:text-navy-200 mb-2">
            Common Symptoms:
          </p>
          <div className="flex flex-wrap gap-2">
            {commonSymptoms.slice(0, 12).map(symptom => (
              <button
                key={symptom}
                onClick={() => addCommonSymptom(symptom)}
                className="px-3 py-1 text-sm bg-ice-100 dark:bg-navy-700 text-navy-700 dark:text-navy-200 rounded-full hover:bg-ice-200 dark:hover:bg-navy-600 transition-all"
              >
                {symptom}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Symptoms */}
        {symptoms.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-navy-700 dark:text-navy-200 mb-2">
              Your Symptoms:
            </p>
            <div className="flex flex-wrap gap-2">
              {symptoms.map(symptom => (
                <div
                  key={symptom}
                  className="flex items-center gap-2 px-3 py-1 bg-ice-500 text-white rounded-full"
                >
                  <span className="text-sm">{symptom}</span>
                  <button onClick={() => removeSymptom(symptom)}>
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analyze Button */}
        {symptoms.length > 0 && (
          <button
            onClick={analyzeSymptoms}
            disabled={loading}
            className="glass-button w-full flex items-center justify-center gap-2"
          >
            <Brain className="w-4 h-4" />
            {loading ? 'Analyzing...' : 'Analyze Symptoms'}
          </button>
        )}
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-ice-600" />
            <h3 className="text-xl font-semibold text-navy-800 dark:text-ice-100">
              Analysis Results
            </h3>
          </div>

          {/* Severity */}
          <div className="mb-4">
            <p className="text-sm font-medium text-navy-700 dark:text-navy-200 mb-2">
              Severity Level:
            </p>
            <span className={`inline-block px-4 py-2 rounded-lg border-2 font-semibold ${getSeverityColor(analysis.severity)}`}>
              {analysis.severity.toUpperCase()}
            </span>
          </div>

          {/* Possible Conditions */}
          <div className="mb-4">
            <p className="text-sm font-medium text-navy-700 dark:text-navy-200 mb-2">
              Possible Conditions:
            </p>
            <ul className="space-y-2">
              {analysis.possibleConditions.map((condition, idx) => (
                <li key={idx} className="flex items-start gap-2 text-navy-700 dark:text-navy-200">
                  <CheckCircle className="w-5 h-5 text-ice-500 flex-shrink-0 mt-0.5" />
                  <span>{condition}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="mb-4">
            <p className="text-sm font-medium text-navy-700 dark:text-navy-200 mb-2">
              Recommendations:
            </p>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2 text-navy-700 dark:text-navy-200">
                  <span className="text-ice-500">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Disclaimer:</strong> {analysis.disclaimer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
