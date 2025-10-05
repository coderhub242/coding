import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Expanded fallback question bank with diverse topics
const fallbackQuestions = {
  physics: {
    easy: [
      // Units and Measurements
      { id: 1, question: "What is the SI unit of force?", options: ["Newton", "Joule", "Watt", "Pascal"], correct: "Newton", explanation: "The Newton (N) is the SI unit of force.", topic: "Units and Measurements" },
      { id: 2, question: "What is the SI unit of energy?", options: ["Joule", "Newton", "Watt", "Pascal"], correct: "Joule", explanation: "The Joule (J) is the SI unit of energy.", topic: "Units and Measurements" },
      
      // Motion and Gravity  
      { id: 3, question: "What is the acceleration due to gravity on Earth?", options: ["9.8 m/s²", "10 m/s²", "8.9 m/s²", "11 m/s²"], correct: "9.8 m/s²", explanation: "Standard acceleration due to gravity is 9.8 m/s².", topic: "Motion and Gravity" },
      { id: 4, question: "A body at rest will remain at rest unless acted upon by an external force. This is?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Conservation"], correct: "Newton's First Law", explanation: "Newton's First Law describes inertia.", topic: "Laws of Motion" },
      
      // Laws of Motion
      { id: 5, question: "Which law states that every action has an equal and opposite reaction?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Conservation"], correct: "Newton's Third Law", explanation: "Newton's Third Law of motion.", topic: "Laws of Motion" },
      { id: 6, question: "The rate of change of momentum is equal to?", options: ["Applied force", "Velocity", "Acceleration", "Displacement"], correct: "Applied force", explanation: "Newton's Second Law states F = dp/dt.", topic: "Laws of Motion" },
      
      // Heat and Temperature
      { id: 7, question: "At what temperature does water boil at standard atmospheric pressure?", options: ["100°C", "0°C", "273°C", "373°C"], correct: "100°C", explanation: "Water boils at 100°C at 1 atm pressure.", topic: "Heat and Temperature" },
      { id: 8, question: "Heat transfer by direct contact is called?", options: ["Conduction", "Convection", "Radiation", "Evaporation"], correct: "Conduction", explanation: "Conduction is heat transfer through direct contact.", topic: "Heat and Temperature" },
      
      // Light and Optics
      { id: 9, question: "What is the speed of light in vacuum?", options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁹ m/s", "3×10⁷ m/s"], correct: "3×10⁸ m/s", explanation: "Speed of light in vacuum is 3×10⁸ m/s.", topic: "Light and Optics" },
      { id: 10, question: "Which type of lens is used to correct myopia?", options: ["Concave", "Convex", "Bifocal", "Cylindrical"], correct: "Concave", explanation: "Concave lenses diverge light to correct myopia.", topic: "Light and Optics" }
    ],
    medium: [
      // Mechanics
      { id: 11, question: "A ball is thrown horizontally from height 20m. Time to reach ground? (g=10m/s²)", options: ["2s", "4s", "1s", "3s"], correct: "2s", explanation: "Using h = ½gt², t = √(2h/g) = 2s.", topic: "Projectile Motion" },
      { id: 12, question: "Work done by 10N force moving object 5m in force direction?", options: ["50J", "15J", "2J", "0.5J"], correct: "50J", explanation: "Work = Force × Distance = 50J.", topic: "Work and Energy" },
      { id: 13, question: "Power of machine doing 100J work in 10s?", options: ["10W", "1000W", "1W", "100W"], correct: "10W", explanation: "Power = Work/Time = 100J/10s = 10W.", topic: "Work and Energy" },
      
      // Waves and Sound
      { id: 14, question: "If wave frequency is 50Hz and wavelength 4m, what's the speed?", options: ["200 m/s", "12.5 m/s", "54 m/s", "46 m/s"], correct: "200 m/s", explanation: "Wave speed = frequency × wavelength = 50×4 = 200 m/s.", topic: "Waves and Sound" },
      { id: 15, question: "Sound travels fastest in which medium?", options: ["Solids", "Liquids", "Gases", "Vacuum"], correct: "Solids", explanation: "Sound travels fastest in solids due to particle arrangement.", topic: "Waves and Sound" },
      
      // Electricity
      { id: 16, question: "Resistance of conductor with 12V across it carrying 3A current?", options: ["4Ω", "15Ω", "9Ω", "36Ω"], correct: "4Ω", explanation: "Using Ohm's law: R = V/I = 12/3 = 4Ω.", topic: "Electricity" },
      { id: 17, question: "Two 10Ω resistors in parallel have equivalent resistance?", options: ["5Ω", "20Ω", "10Ω", "15Ω"], correct: "5Ω", explanation: "Parallel: 1/R = 1/10 + 1/10, R = 5Ω.", topic: "Electricity" }
    ],
    hard: [
      // Advanced Mechanics
      { id: 18, question: "A 2kg block slides down 30° incline. If μ=0.3, what's acceleration? (g=10m/s²)", options: ["3.4 m/s²", "5 m/s²", "2.4 m/s²", "8.66 m/s²"], correct: "2.4 m/s²", explanation: "a = g(sinθ - μcosθ) = 10(0.5 - 0.3×0.866) = 2.4 m/s².", topic: "Friction and Inclines" },
      { id: 19, question: "Angular momentum of particle with mass 2kg, velocity 5m/s at distance 3m from axis?", options: ["30 kg⋅m²/s", "10 kg⋅m²/s", "15 kg⋅m²/s", "6 kg⋅m²/s"], correct: "30 kg⋅m²/s", explanation: "L = mvr = 2×5×3 = 30 kg⋅m²/s.", topic: "Rotational Motion" },
      
      // Thermodynamics
      { id: 20, question: "Efficiency of Carnot engine operating between 400K and 300K?", options: ["25%", "75%", "33%", "67%"], correct: "25%", explanation: "η = 1 - Tc/Th = 1 - 300/400 = 0.25 = 25%.", topic: "Thermodynamics" }
    ]
  },
  chemistry: {
    easy: [
      // Periodic Table
      { id: 21, question: "What is the chemical symbol for gold?", options: ["Au", "Ag", "Go", "Gd"], correct: "Au", explanation: "Gold's symbol Au comes from Latin 'aurum'.", topic: "Periodic Table" },
      { id: 22, question: "What is the atomic number of carbon?", options: ["6", "12", "4", "8"], correct: "6", explanation: "Carbon has 6 protons, so atomic number is 6.", topic: "Periodic Table" },
      { id: 23, question: "Which element has symbol Na?", options: ["Sodium", "Nitrogen", "Nickel", "Neon"], correct: "Sodium", explanation: "Na comes from Latin 'natrium' for sodium.", topic: "Periodic Table" },
      
      // Atomic Structure
      { id: 24, question: "How many electrons does neutral carbon atom have?", options: ["6", "12", "4", "8"], correct: "6", explanation: "Neutral atoms have equal protons and electrons.", topic: "Atomic Structure" },
      { id: 25, question: "Which particle has positive charge?", options: ["Proton", "Electron", "Neutron", "Photon"], correct: "Proton", explanation: "Protons carry positive electrical charge.", topic: "Atomic Structure" },
      
      // Chemical Bonding
      { id: 26, question: "What type of bond forms between Na and Cl?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correct: "Ionic", explanation: "Na+ and Cl- form ionic bonds through electron transfer.", topic: "Chemical Bonding" },
      { id: 27, question: "How many covalent bonds can carbon typically form?", options: ["4", "2", "6", "8"], correct: "4", explanation: "Carbon has 4 valence electrons, forms 4 bonds.", topic: "Chemical Bonding" },
      
      // Acids and Bases
      { id: 28, question: "What is the pH of pure water?", options: ["7", "0", "14", "1"], correct: "7", explanation: "Pure water is neutral with pH 7.", topic: "Acids and Bases" },
      { id: 29, question: "Which indicator turns red in acidic solution?", options: ["Litmus", "Phenolphthalein", "Methyl orange", "All of these"], correct: "Litmus", explanation: "Blue litmus turns red in acidic solutions.", topic: "Acids and Bases" }
    ],
    medium: [
      // Organic Chemistry
      { id: 30, question: "What is the molecular formula of glucose?", options: ["C₆H₁₂O₆", "C₆H₆O₆", "C₁₂H₂₂O₁₁", "C₂H₆O"], correct: "C₆H₁₂O₆", explanation: "Glucose has formula C₆H₁₂O₆.", topic: "Organic Chemistry" },
      { id: 31, question: "Which functional group is present in alcohols?", options: ["-OH", "-COOH", "-CHO", "-CO-"], correct: "-OH", explanation: "Alcohols contain hydroxyl (-OH) group.", topic: "Organic Chemistry" },
      
      // Chemical Reactions
      { id: 32, question: "In reaction 2H₂ + O₂ → 2H₂O, what's the mole ratio of H₂ to H₂O?", options: ["1:1", "2:1", "1:2", "2:2"], correct: "1:1", explanation: "2 moles H₂ produce 2 moles H₂O, ratio 1:1.", topic: "Chemical Reactions" },
      { id: 33, question: "What type of reaction is combustion?", options: ["Exothermic", "Endothermic", "Neutral", "Catalytic"], correct: "Exothermic", explanation: "Combustion releases heat energy.", topic: "Chemical Reactions" },
      
      // Inorganic Chemistry
      { id: 34, question: "What is the oxidation state of sulfur in H₂SO₄?", options: ["+6", "+4", "+2", "-2"], correct: "+6", explanation: "In H₂SO₄, sulfur has oxidation state +6.", topic: "Inorganic Chemistry" }
    ],
    hard: [
      // Physical Chemistry
      { id: 35, question: "Calculate molarity of solution with 58.5g NaCl in 500mL water (MW=58.5)", options: ["2M", "1M", "0.5M", "4M"], correct: "2M", explanation: "Molarity = moles/volume = (58.5/58.5)/(0.5) = 2M.", topic: "Physical Chemistry" },
      { id: 36, question: "Which has highest entropy?", options: ["Gas", "Liquid", "Solid", "Plasma"], correct: "Gas", explanation: "Gases have highest molecular disorder.", topic: "Physical Chemistry" }
    ]
  },
  mathematics: {
    easy: [
      // Calculus Basics
      { id: 37, question: "What is the derivative of x²?", options: ["2x", "x", "2", "x²"], correct: "2x", explanation: "Using power rule: d/dx(x²) = 2x.", topic: "Calculus" },
      { id: 38, question: "What is the derivative of a constant?", options: ["0", "1", "The constant", "Undefined"], correct: "0", explanation: "Derivative of any constant is zero.", topic: "Calculus" },
      
      // Trigonometry
      { id: 39, question: "What is the value of sin(30°)?", options: ["1/2", "√3/2", "1", "√2/2"], correct: "1/2", explanation: "sin(30°) = 1/2 is a standard value.", topic: "Trigonometry" },
      { id: 40, question: "What is cos(60°)?", options: ["1/2", "√3/2", "1", "0"], correct: "1/2", explanation: "cos(60°) = 1/2 is a standard value.", topic: "Trigonometry" },
      
      // Algebra
      { id: 41, question: "Solve: 2x + 5 = 11", options: ["3", "8", "6", "5"], correct: "3", explanation: "2x = 6, so x = 3.", topic: "Algebra" },
      { id: 42, question: "What is (a + b)²?", options: ["a² + 2ab + b²", "a² + b²", "2a + 2b", "a² - b²"], correct: "a² + 2ab + b²", explanation: "Square of sum formula.", topic: "Algebra" },
      
      // Geometry
      { id: 43, question: "Sum of angles in a triangle?", options: ["180°", "90°", "360°", "270°"], correct: "180°", explanation: "Angle sum property of triangles.", topic: "Geometry" },
      { id: 44, question: "Area of circle with radius r?", options: ["πr²", "2πr", "πr", "4πr²"], correct: "πr²", explanation: "Standard formula for circle area.", topic: "Geometry" }
    ],
    medium: [
      // Integration
      { id: 45, question: "What is ∫2x dx?", options: ["x² + C", "2x² + C", "x²/2 + C", "2x + C"], correct: "x² + C", explanation: "∫2x dx = x² + C using power rule.", topic: "Integration" },
      { id: 46, question: "What is ∫cos(x) dx?", options: ["sin(x) + C", "-sin(x) + C", "cos(x) + C", "-cos(x) + C"], correct: "sin(x) + C", explanation: "Integral of cos(x) is sin(x).", topic: "Integration" },
      
      // Quadratic Equations
      { id: 47, question: "Roots of x² - 5x + 6 = 0?", options: ["2, 3", "1, 6", "-2, -3", "5, 1"], correct: "2, 3", explanation: "Factoring: (x-2)(x-3) = 0.", topic: "Quadratic Equations" },
      { id: 48, question: "Discriminant of ax² + bx + c = 0?", options: ["b² - 4ac", "b² + 4ac", "-b ± √(b² - 4ac)", "4ac - b²"], correct: "b² - 4ac", explanation: "Standard discriminant formula.", topic: "Quadratic Equations" },
      
      // Statistics
      { id: 49, question: "Mean of 2, 4, 6, 8, 10?", options: ["6", "5", "7", "8"], correct: "6", explanation: "Sum = 30, count = 5, mean = 6.", topic: "Statistics" }
    ],
    hard: [
      // Limits
      { id: 50, question: "What is lim(x→0) (sin x)/x?", options: ["1", "0", "∞", "Does not exist"], correct: "1", explanation: "This is a standard limit equal to 1.", topic: "Limits" },
      { id: 51, question: "Derivative of ln(x)?", options: ["1/x", "x", "ln(x)", "e^x"], correct: "1/x", explanation: "d/dx[ln(x)] = 1/x.", topic: "Calculus" }
    ]
  },
  biology: {
    easy: [
      // Cell Biology
      { id: 52, question: "What is the powerhouse of the cell?", options: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], correct: "Mitochondria", explanation: "Mitochondria produce ATP energy.", topic: "Cell Biology" },
      { id: 53, question: "Which organelle controls cell activities?", options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi"], correct: "Nucleus", explanation: "Nucleus contains DNA and controls cell.", topic: "Cell Biology" },
      { id: 54, question: "Where does photosynthesis occur in plants?", options: ["Chloroplasts", "Nucleus", "Mitochondria", "Vacuole"], correct: "Chloroplasts", explanation: "Chloroplasts contain chlorophyll for photosynthesis.", topic: "Cell Biology" },
      
      // Human Body Systems
      { id: 55, question: "Which system transports oxygen in human body?", options: ["Circulatory", "Respiratory", "Digestive", "Nervous"], correct: "Circulatory", explanation: "Blood circulation carries oxygen.", topic: "Human Body Systems" },
      { id: 56, question: "Largest organ in human body?", options: ["Skin", "Liver", "Brain", "Heart"], correct: "Skin", explanation: "Skin is the largest organ by surface area.", topic: "Human Body Systems" },
      
      // Plant Biology
      { id: 57, question: "Process by which plants make food?", options: ["Photosynthesis", "Respiration", "Digestion", "Absorption"], correct: "Photosynthesis", explanation: "Plants convert light to chemical energy.", topic: "Plant Biology" },
      { id: 58, question: "Gas released during photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], correct: "Oxygen", explanation: "O₂ is released as byproduct of photosynthesis.", topic: "Plant Biology" }
    ],
    medium: [
      // Genetics
      { id: 59, question: "Which process converts glucose to pyruvate?", options: ["Glycolysis", "Krebs cycle", "Photosynthesis", "Fermentation"], correct: "Glycolysis", explanation: "Glycolysis breaks down glucose.", topic: "Metabolism" },
      { id: 60, question: "What does DNA stand for?", options: ["Deoxyribonucleic Acid", "Diribonucleic Acid", "Deoxyribonitric Acid", "Dehydronucleic Acid"], correct: "Deoxyribonucleic Acid", explanation: "DNA is deoxyribonucleic acid.", topic: "Genetics" },
      { id: 61, question: "How many chromosomes do humans have?", options: ["46", "23", "48", "44"], correct: "46", explanation: "Humans have 23 pairs = 46 chromosomes.", topic: "Genetics" },
      
      // Evolution
      { id: 62, question: "Who proposed theory of evolution by natural selection?", options: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "Watson"], correct: "Charles Darwin", explanation: "Darwin's theory of evolution.", topic: "Evolution" },
      
      // Ecology
      { id: 63, question: "Organisms that make their own food are called?", options: ["Producers", "Consumers", "Decomposers", "Parasites"], correct: "Producers", explanation: "Autotrophs/producers make their own food.", topic: "Ecology" }
    ],
    hard: [
      // Molecular Biology
      { id: 64, question: "Which enzyme joins Okazaki fragments during DNA replication?", options: ["DNA ligase", "DNA polymerase", "Helicase", "Primase"], correct: "DNA ligase", explanation: "DNA ligase connects Okazaki fragments.", topic: "Molecular Biology" },
      { id: 65, question: "In protein synthesis, tRNA carries?", options: ["Amino acids", "Glucose", "Lipids", "Nucleotides"], correct: "Amino acids", explanation: "tRNA transfers amino acids to ribosomes.", topic: "Molecular Biology" }
    ]
  },
  science: {
    easy: [
      // General Science
      { id: 66, question: "What is the chemical formula for water?", options: ["H₂O", "CO₂", "NaCl", "O₂"], correct: "H₂O", explanation: "Water is H₂O - two hydrogen, one oxygen.", topic: "Basic Chemistry" },
      { id: 67, question: "Which planet is closest to the Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], correct: "Mercury", explanation: "Mercury is the innermost planet.", topic: "Astronomy" },
      { id: 68, question: "What gas do plants absorb during photosynthesis?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], correct: "Carbon dioxide", explanation: "Plants use CO₂ for photosynthesis.", topic: "Biology" },
      { id: 69, question: "How many bones are in adult human body?", options: ["206", "205", "207", "208"], correct: "206", explanation: "Adult humans have 206 bones.", topic: "Human Anatomy" },
      { id: 70, question: "What causes day and night?", options: ["Earth's rotation", "Earth's revolution", "Moon's phases", "Sun's movement"], correct: "Earth's rotation", explanation: "Earth rotates causing day-night cycle.", topic: "Earth Science" }
    ],
    medium: [
      { id: 71, question: "Which vitamin is produced when skin is exposed to sunlight?", options: ["Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B"], correct: "Vitamin D", explanation: "UV light helps produce Vitamin D.", topic: "Human Health" },
      { id: 72, question: "What is the hardest natural substance?", options: ["Diamond", "Gold", "Iron", "Quartz"], correct: "Diamond", explanation: "Diamond has highest hardness rating.", topic: "Materials Science" }
    ]
  }
};

function getRandomFallbackQuestions(subject: string, difficulty: string, count: number) {
  const subjectLower = subject.toLowerCase();
  const difficultyLower = difficulty.toLowerCase();
  
  console.log(`Selecting fallback questions for ${subjectLower} - ${difficultyLower} (${count} questions)`);
  
  const questionPool = fallbackQuestions[subjectLower as keyof typeof fallbackQuestions]?.[difficultyLower as keyof typeof fallbackQuestions[keyof typeof fallbackQuestions]] || [];
  
  console.log(`Found ${questionPool.length} questions in pool`);
  
  if (questionPool.length === 0) {
    // If no questions for specific subject/difficulty, use any available questions
    const allQuestions = Object.values(fallbackQuestions).flatMap(subj => 
      Object.values(subj).flat()
    );
    console.log(`No specific questions found, using ${allQuestions.length} general questions`);
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }
  
  // Get questions from different topics to ensure variety
  const questionsByTopic = new Map();
  questionPool.forEach(q => {
    if (!questionsByTopic.has(q.topic)) {
      questionsByTopic.set(q.topic, []);
    }
    questionsByTopic.get(q.topic).push(q);
  });
  
  console.log(`Questions grouped into ${questionsByTopic.size} topics:`, Array.from(questionsByTopic.keys()));
  
  // Select questions round-robin from different topics
  const selected = [];
  const topicKeys = Array.from(questionsByTopic.keys());
  let topicIndex = 0;
  const usedQuestionIds = new Set();
  
  while (selected.length < count && selected.length < questionPool.length) {
    const currentTopic = topicKeys[topicIndex % topicKeys.length];
    const topicQuestions = questionsByTopic.get(currentTopic);
    
    // Find unused question from this topic
    const availableQuestions = topicQuestions.filter((q: any) => !usedQuestionIds.has(q.id));
    
    if (availableQuestions.length > 0) {
      // Randomly select from available questions in this topic
      const randomIndex = Math.floor(Math.random() * availableQuestions.length);
      const selectedQuestion = availableQuestions[randomIndex];
      selected.push({...selectedQuestion, id: selected.length + 1});
      usedQuestionIds.add(selectedQuestion.id);
    }
    
    topicIndex++;
    
    // If we've cycled through all topics and still need more questions,
    // break to avoid infinite loop
    if (topicIndex >= topicKeys.length * 10) {
      break;
    }
  }
  
  // If we still need more questions and haven't filled the quota,
  // add remaining questions randomly
  if (selected.length < count) {
    const remainingQuestions = questionPool.filter((q: any) => !usedQuestionIds.has(q.id));
    const shuffledRemaining = [...remainingQuestions].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < shuffledRemaining.length && selected.length < count; i++) {
      selected.push({...shuffledRemaining[i], id: selected.length + 1});
    }
  }
  
  console.log(`Selected ${selected.length} questions from topics:`, selected.map((q: any) => q.topic));
  
  return selected.slice(0, count);
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { subject, difficulty, category, numberOfQuestions } = await req.json();

    if (!subject || !difficulty || !category || !numberOfQuestions) {
      throw new Error('Missing required parameters: subject, difficulty, category, numberOfQuestions');
    }

    let questions;
    let usingFallback = false;

    // Try Gemini API first
    if (geminiApiKey) {
      try {
        const prompt = `You are an expert educator creating ${category.toUpperCase()} exam questions for ${subject}. Generate exactly ${numberOfQuestions} multiple choice questions with these CRITICAL requirements:

1. Difficulty level: ${difficulty}
2. Subject: ${subject}
3. Each question MUST have exactly 4 options
4. Include the correct answer and brief explanation
5. Questions MUST be relevant to ${category} syllabus
6. IMPORTANT: Cover DIFFERENT topics within ${subject} - ensure variety!
7. For ${subject}, include questions from these areas:
   ${subject === 'physics' ? '- Mechanics, Thermodynamics, Optics, Electricity, Magnetism, Waves' : ''}
   ${subject === 'chemistry' ? '- Organic Chemistry, Inorganic Chemistry, Physical Chemistry, Analytical Chemistry' : ''}
   ${subject === 'mathematics' ? '- Algebra, Calculus, Geometry, Trigonometry, Statistics, Probability' : ''}
   ${subject === 'biology' ? '- Cell Biology, Genetics, Evolution, Ecology, Human Physiology, Plant Biology' : ''}

8. NO REPETITIVE QUESTIONS - each question should test different concepts
9. Distribute questions across different topics to ensure comprehensive coverage

Return ONLY a valid JSON array with this exact structure:
[
  {
    "id": 1,
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": "Option B",
    "explanation": "Brief explanation of why this is correct",
    "topic": "Specific topic name (e.g., Mechanics, Organic Chemistry, etc.)"
  }
]

CRITICAL: Generate ${numberOfQuestions} DIVERSE ${difficulty} level ${subject} questions covering DIFFERENT topics. Ensure variety and NO repetition!`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }],
            generationConfig: {
              temperature: 0.8,
              topK: 64,
              topP: 0.95,
              maxOutputTokens: 4000,
            }
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const generatedContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
          
          console.log('Generated content from Gemini:', generatedContent);

          if (generatedContent) {
            try {
              // Clean the response - sometimes Gemini includes markdown formatting
              const cleanedContent = generatedContent
                .replace(/```json\n?/g, '')
                .replace(/```\n?/g, '')
                .trim();
              
              questions = JSON.parse(cleanedContent);
              
              // Validate the questions structure
              if (Array.isArray(questions) && questions.length === numberOfQuestions) {
                // Validate each question has required fields
                const isValidStructure = questions.every(question => 
                  question.question && question.options && question.correct && 
                  Array.isArray(question.options) && question.options.length === 4
                );
                
                if (!isValidStructure) {
                  throw new Error('Invalid question structure from Gemini');
                }
                
                console.log('Successfully generated questions using Gemini');
              } else {
                throw new Error(`Expected ${numberOfQuestions} questions, got ${questions?.length || 0}`);
              }
            } catch (parseError) {
              console.error('Failed to parse Gemini response, using fallback:', parseError);
              console.error('Raw content:', generatedContent);
              questions = null;
            }
          } else {
            console.error('No content in Gemini response, using fallback');
            questions = null;
          }
        } else {
          const errorText = await response.text();
          console.error('Gemini API error, using fallback:', errorText);
          questions = null;
        }
      } catch (fetchError) {
        console.error('Gemini API request failed, using fallback:', fetchError);
        questions = null;
      }
    }

    // Use fallback questions if Gemini failed or no API key
    if (!questions) {
      console.log('Using fallback question bank');
      questions = getRandomFallbackQuestions(subject, difficulty, numberOfQuestions);
      usingFallback = true;
      
      if (questions.length === 0) {
        throw new Error('No questions available for the selected subject and difficulty');
      }
    }

    return new Response(JSON.stringify({ 
      questions,
      usingFallback,
      message: usingFallback ? 'Using curated question bank' : 'Generated by Gemini AI'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in generate-quiz-questions function:', error);
    
    // If there's any error, try to provide fallback questions
    try {
      const { subject, difficulty, numberOfQuestions } = await req.json();
      const fallbackQuestions = getRandomFallbackQuestions(subject || 'mathematics', difficulty || 'medium', numberOfQuestions || 10);
      
      return new Response(JSON.stringify({ 
        questions: fallbackQuestions,
        usingFallback: true,
        message: 'Using curated question bank due to error'
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (fallbackError) {
      return new Response(JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        details: 'Failed to generate questions and fallback failed'
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  }
});