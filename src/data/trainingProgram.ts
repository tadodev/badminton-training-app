export const trainingData = {
  monday: {
    focus: "Power & Explosive Strength",
    intensity: "High",
    duration: "60-75 min",
    exercises: [
      {
        id: 1,
        name: "Resistance Band Jump Smashes",
        sets: 4,
        reps: 15,
        description: "Attach band to door, simulate smash motion with explosive power. Focus on shoulder rotation.",
        category: "power",
        videoUrl: null,
        imageUrl: null,
        tips: [
          "Keep your elbow high throughout the motion",
          "Rotate your shoulders fully for maximum power",
          "Land softly on the balls of your feet"
        ],
        targetMuscles: ["Shoulders", "Core", "Legs"]
      },
      {
        id: 2,
        name: "Resistance Band Net Shots",
        sets: 4,
        reps: 20,
        description: "Quick wrist flicks with band resistance. Develops touch and power for net play.",
        category: "power",
        tips: [
          "Use wrist, not arm strength",
          "Quick, snappy movements",
          "Maintain ready position"
        ],
        targetMuscles: ["Forearms", "Wrists"]
      },
      {
        id: 3,
        name: "Split Step Lunges",
        sets: 4,
        reps: 12,
        description: "Deep lunges simulating court movement. Add resistance band around thighs.",
        category: "strength",
        tips: [
          "Keep knee behind toes",
          "Push through the heel",
          "Maintain upright posture"
        ],
        targetMuscles: ["Quads", "Glutes", "Hamstrings"]
      }
    ]
  },
  tuesday: {
    focus: "Footwork & Agility (Singles Focus)",
    intensity: "High",
    duration: "50-60 min",
    exercises: [
      {
        id: 4,
        name: "Shadow Badminton - 6 Point Drill",
        sets: 5,
        reps: "2 min",
        description: "Move to all 6 corners: forecourt left/right, midcourt left/right, rearcourt left/right.",
        category: "footwork",
        tips: [
          "Explosive first step",
          "Return to center after each shot",
          "Maintain balance throughout"
        ],
        targetMuscles: ["Full Body", "Cardiovascular"]
      },
      {
        id: 5,
        name: "Lateral Shuffle with Band",
        sets: 4,
        reps: "30 sec",
        description: "Band around thighs, quick lateral movements. Mimics doubles positioning.",
        category: "agility",
        tips: [
          "Stay low in athletic stance",
          "Quick feet, don't cross over",
          "Push off outside foot"
        ],
        targetMuscles: ["Adductors", "Glutes"]
      }
    ]
  },
  wednesday: {
    focus: "Endurance & Running",
    intensity: "Medium-High",
    duration: "45-60 min",
    exercises: [
      {
        id: 6,
        name: "Interval Running",
        sets: 8,
        reps: "400m",
        description: "80% effort, 2 min rest between intervals. Builds match-level endurance.",
        category: "cardio",
        tips: [
          "Pace yourself consistently",
          "Breathe rhythmically",
          "Cool down properly"
        ],
        targetMuscles: ["Cardiovascular", "Legs"]
      },
      {
        id: 7,
        name: "Hill Sprints",
        sets: 10,
        reps: "30 sec",
        description: "Find a hill, sprint up at 90% effort. Walk down recovery.",
        category: "power",
        tips: [
          "Drive through the balls of your feet",
          "Pump arms vigorously",
          "Full recovery between sprints"
        ],
        targetMuscles: ["Glutes", "Hamstrings", "Calves"]
      },
      {
        id: 8,
        name: "Core Circuit",
        sets: 3,
        reps: "4 exercises",
        description: "Plank 45s, side plank 30s each, Russian twists x20, bicycle crunches x20",
        category: "core",
        tips: [
          "Maintain proper form throughout",
          "Breathe steadily, don't hold breath",
          "Rest 60 seconds between rounds"
        ],
        targetMuscles: ["Core", "Obliques", "Hip Flexors"]
      }
    ]
  },
  thursday: {
    focus: "Upper Body & Wrist Strength",
    intensity: "Medium",
    duration: "60 min",
    exercises: [
      {
        id: 9,
        name: "Resistance Band Overhead Clears",
        sets: 4,
        reps: 20,
        description: "Full overhead motion with band. Builds endurance for long rallies.",
        category: "technique",
        tips: [
          "Full arm extension at contact point",
          "Engage core for stability",
          "Focus on consistent technique"
        ],
        targetMuscles: ["Shoulders", "Triceps", "Core"]
      },
      {
        id: 10,
        name: "Wrist Supination/Pronation",
        sets: 4,
        reps: 25,
        description: "Hold band, rotate wrist. Critical for net shots and deception.",
        category: "technique",
        tips: [
          "Isolate wrist movement only",
          "Keep forearm stable",
          "Slow, controlled movements"
        ],
        targetMuscles: ["Wrists", "Forearms"]
      },
      {
        id: 11,
        name: "Resistance Band Rows",
        sets: 4,
        reps: 15,
        description: "Strengthens back for better posture and pulling motions.",
        category: "strength",
        tips: [
          "Squeeze shoulder blades together",
          "Keep back straight",
          "Pull elbows back, not out"
        ],
        targetMuscles: ["Back", "Biceps", "Rear Delts"]
      },
      {
        id: 12,
        name: "Diamond Push-ups",
        sets: 3,
        reps: 12,
        description: "Targets triceps for strong net kills and pushes.",
        category: "strength",
        tips: [
          "Form diamond shape with hands",
          "Keep elbows close to body",
          "Lower chest to hands"
        ],
        targetMuscles: ["Triceps", "Chest", "Shoulders"]
      },
      {
        id: 13,
        name: "Forearm Planks with Shoulder Taps",
        sets: 4,
        reps: "45 sec",
        description: "Hold plank, tap shoulders alternately x10 each. Builds stability.",
        category: "core",
        tips: [
          "Minimize hip rotation",
          "Keep core tight throughout",
          "Controlled tapping motion"
        ],
        targetMuscles: ["Core", "Shoulders", "Stabilizers"]
      }
    ]
  },
  friday: {
    focus: "Speed & Reaction (Doubles Focus)",
    intensity: "High",
    duration: "50-60 min",
    exercises: [
      {
        id: 14,
        name: "Quick Fire Shadow Drives",
        sets: 5,
        reps: "90 sec",
        description: "Rapid drive motions left and right. Mimics fast doubles exchanges.",
        category: "technique",
        tips: [
          "Stay on toes, ready position",
          "Quick racket preparation",
          "Simulate realistic rally pace"
        ],
        targetMuscles: ["Full Body", "Reaction Speed"]
      },
      {
        id: 15,
        name: "Burpee to Jump Smash",
        sets: 4,
        reps: 10,
        description: "Full burpee, jump and simulate smash. Develops explosive power.",
        category: "power",
        tips: [
          "Land softly from burpee",
          "Explosive jump from athletic stance",
          "Full smash arm motion at peak"
        ],
        targetMuscles: ["Full Body", "Explosive Power"]
      },
      {
        id: 16,
        name: "Wall Reaction Drill",
        sets: 4,
        reps: "2 min",
        description: "Stand 1m from wall, throw tennis ball, catch with alternating hands.",
        category: "agility",
        tips: [
          "Vary throw angles and speed",
          "Stay light on feet",
          "Quick hand-eye coordination"
        ],
        targetMuscles: ["Reaction Time", "Hand-Eye Coordination"]
      },
      {
        id: 17,
        name: "Quick Feet Ladder Pattern",
        sets: 4,
        reps: "30 sec",
        description: "In-out-in-out footwork pattern. Develops quick feet for net play.",
        category: "agility",
        tips: [
          "Stay on balls of feet",
          "Quick, light steps",
          "Maintain upright posture"
        ],
        targetMuscles: ["Calves", "Foot Speed", "Coordination"]
      },
      {
        id: 18,
        name: "Partner Positioning Shadow - Mixed Doubles",
        sets: 5,
        reps: "2 min",
        description: "Practice rotating front-back. Visualize partner positions and shots.",
        category: "technique",
        tips: [
          "Practice both front and back positions",
          "Quick transitions between positions",
          "Communicate (even alone, practice calling)"
        ],
        targetMuscles: ["Court Awareness", "Footwork"]
      }
    ]
  },
  saturday: {
    focus: "Active Recovery & Flexibility",
    intensity: "Low",
    duration: "45-60 min",
    exercises: [
      {
        id: 19,
        name: "Easy Recovery Run",
        sets: 1,
        reps: "30-40 min",
        description: "60-70% effort. Active recovery pace. Focus on relaxed breathing.",
        category: "cardio",
        tips: [
          "Conversational pace only",
          "Enjoy the run, no pressure",
          "Focus on form and breathing"
        ],
        targetMuscles: ["Cardiovascular Recovery", "Legs"]
      },
      {
        id: 20,
        name: "Yoga Flow for Badminton",
        sets: 1,
        reps: "20 min",
        description: "Focus on hip flexors, shoulders, hamstrings. Improves flexibility.",
        category: "flexibility",
        tips: [
          "Deep breathing throughout",
          "Hold stretches 30+ seconds",
          "Focus on problem areas"
        ],
        targetMuscles: ["Full Body Flexibility"]
      },
      {
        id: 21,
        name: "Light Shadow Badminton",
        sets: 3,
        reps: "3 min",
        description: "70% intensity. Focus on technique and smooth movement patterns.",
        category: "technique",
        tips: [
          "Perfect technique over speed",
          "Visualize actual rallies",
          "Smooth, flowing movements"
        ],
        targetMuscles: ["Technique Reinforcement"]
      },
      {
        id: 22,
        name: "Dynamic Stretching Routine",
        sets: 1,
        reps: "15 min",
        description: "Leg swings, arm circles, lunges with twist, shoulder rolls.",
        category: "flexibility",
        tips: [
          "Controlled dynamic movements",
          "Gradually increase range of motion",
          "Prepare body for Sunday match"
        ],
        targetMuscles: ["Full Body Mobility"]
      }
    ]
  },
  sunday: {
    focus: "Match Play & Competition",
    intensity: "Match Intensity",
    duration: "2 hours",
    exercises: [
      {
        id: 23,
        name: "Pre-Match Warm-up",
        sets: 1,
        reps: "20 min",
        description: "7:40am start - Dynamic stretching, light jogging, shadow badminton, practice swings.",
        category: "warmup",
        tips: [
          "Arrive at 7:30am for court time",
          "Gradually increase intensity",
          "Mental preparation and focus",
          "Check racket and equipment"
        ],
        targetMuscles: ["Full Body Activation"]
      },
      {
        id: 24,
        name: "Match Play Session",
        sets: 1,
        reps: "2 hours",
        description: "8:00am-10:00am - Men's doubles, mixed doubles, singles rotation. Apply weekly training.",
        category: "match",
        tips: [
          "Focus on techniques practiced this week",
          "Use Astrox 100 Tour aggressive play style",
          "Quick recovery between rallies",
          "Stay hydrated throughout",
          "Apply doubles positioning strategies"
        ],
        targetMuscles: ["Competition Performance"]
      },
      {
        id: 25,
        name: "Post-Match Cool Down",
        sets: 1,
        reps: "15 min",
        description: "10:00am - Light stretching, walking, rehydration. Reflect on performance.",
        category: "recovery",
        tips: [
          "Stretch all major muscle groups",
          "Drink water with electrolytes",
          "Note what worked well",
          "Identify areas for next week's focus"
        ],
        targetMuscles: ["Recovery & Analysis"]
      },
      {
        id: 26,
        name: "Complete Rest (Afternoon)",
        sets: 1,
        reps: "Rest",
        description: "Full afternoon rest. Light nutrition, hydration, and recovery.",
        category: "recovery",
        tips: [
          "Proper post-match nutrition",
          "Ice any sore areas if needed",
          "Review match mentally",
          "Prepare for Monday's training"
        ],
        targetMuscles: ["Full Recovery"]
      }
    ]
  }
};