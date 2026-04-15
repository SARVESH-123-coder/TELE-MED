import express from 'express';

const router = express.Router();

// Mock AI Symptom Checker (in production, integrate with real AI API)
const symptomDatabase = {
  fever: {
    conditions: ['Common Cold', 'Flu', 'COVID-19', 'Malaria', 'Typhoid'],
    severity: 'moderate',
    recommendations: ['Rest', 'Stay hydrated', 'Monitor temperature', 'Consult doctor if persists']
  },
  cough: {
    conditions: ['Common Cold', 'Bronchitis', 'Asthma', 'Pneumonia', 'Allergies'],
    severity: 'mild',
    recommendations: ['Drink warm fluids', 'Avoid cold drinks', 'Use humidifier', 'Consult if worsens']
  },
  headache: {
    conditions: ['Tension Headache', 'Migraine', 'Sinusitis', 'Dehydration'],
    severity: 'mild',
    recommendations: ['Rest in dark room', 'Stay hydrated', 'Avoid screens', 'Take prescribed pain relief']
  },
  'chest pain': {
    conditions: ['Heart Attack', 'Angina', 'Acid Reflux', 'Muscle Strain'],
    severity: 'high',
    recommendations: ['Seek immediate medical attention', 'Call emergency services', 'Do not ignore']
  },
  'stomach pain': {
    conditions: ['Indigestion', 'Gastritis', 'Food Poisoning', 'Appendicitis'],
    severity: 'moderate',
    recommendations: ['Avoid spicy food', 'Stay hydrated', 'Rest', 'Consult if severe']
  },
  'sore throat': {
    conditions: ['Viral Infection', 'Strep Throat', 'Tonsillitis', 'Allergies'],
    severity: 'mild',
    recommendations: ['Gargle with salt water', 'Drink warm liquids', 'Rest voice', 'Consult if persists']
  },
  fatigue: {
    conditions: ['Anemia', 'Thyroid Issues', 'Depression', 'Sleep Disorders', 'Vitamin Deficiency'],
    severity: 'moderate',
    recommendations: ['Get adequate sleep', 'Eat balanced diet', 'Exercise regularly', 'Consult doctor']
  },
  dizziness: {
    conditions: ['Low Blood Pressure', 'Dehydration', 'Inner Ear Problem', 'Anemia'],
    severity: 'moderate',
    recommendations: ['Sit or lie down', 'Stay hydrated', 'Avoid sudden movements', 'Consult doctor']
  }
};

router.post('/analyze', async (req, res) => {
  try {
    const { symptoms } = req.body; // Array of symptom strings

    if (!symptoms || symptoms.length === 0) {
      return res.status(400).json({ error: 'Please provide symptoms' });
    }

    const analysis = {
      symptoms: symptoms,
      possibleConditions: [],
      severity: 'mild',
      recommendations: [],
      disclaimer: 'This is an AI-based preliminary analysis. Please consult a doctor for accurate diagnosis.'
    };

    // Analyze each symptom
    symptoms.forEach(symptom => {
      const symptomLower = symptom.toLowerCase();
      const match = symptomDatabase[symptomLower];

      if (match) {
        analysis.possibleConditions.push(...match.conditions);
        analysis.recommendations.push(...match.recommendations);
        
        // Set highest severity
        if (match.severity === 'high') {
          analysis.severity = 'high';
        } else if (match.severity === 'moderate' && analysis.severity !== 'high') {
          analysis.severity = 'moderate';
        }
      }
    });

    // Remove duplicates
    analysis.possibleConditions = [...new Set(analysis.possibleConditions)];
    analysis.recommendations = [...new Set(analysis.recommendations)];

    // Limit results
    analysis.possibleConditions = analysis.possibleConditions.slice(0, 5);
    analysis.recommendations = analysis.recommendations.slice(0, 6);

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get common symptoms list
router.get('/common', (req, res) => {
  const commonSymptoms = [
    'Fever', 'Cough', 'Headache', 'Sore Throat', 'Stomach Pain',
    'Chest Pain', 'Fatigue', 'Dizziness', 'Nausea', 'Vomiting',
    'Diarrhea', 'Body Ache', 'Shortness of Breath', 'Runny Nose',
    'Skin Rash', 'Joint Pain', 'Back Pain', 'Loss of Appetite'
  ];
  res.json(commonSymptoms);
});

export default router;
