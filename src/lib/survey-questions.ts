export type SurveyQuestion = {
  id: string;
  text: string;
  type: "scale" | "text" | "textarea" | "radio" | "checkbox";
  options?: { label: string; value: string }[];
  scale?: { minLabel: string; maxLabel: string };
  subQuestions?: {
      id: string;
      text: string;
      type: 'text' | 'textarea';
      triggerValues: string[];
  }[];
};

export type SurveyPillar = {
  id: string;
  title: string;
  questions: SurveyQuestion[];
};

export const surveyPillars: SurveyPillar[] = [
  {
    id: "perception",
    title: "Perception",
    questions: [
      {
        id: "perception_1",
        text: "On a scale of 1 - 5 how healthy is the organisation culture here?",
        type: "scale",
        options: [
          { value: "1", label: "Very unhealthy" },
          { value: "2", label: "Unhealthy" },
          { value: "3", label: "Manageable" },
          { value: "4", label: "Healthy" },
          { value: "5", label: "Very healthy" },
        ],
        scale: { minLabel: "Very unhealthy", maxLabel: "Very healthy" },
      },
      {
        id: "perception_2",
        text: "How would you describe the existing culture in one sentence?",
        type: "textarea",
      },
      {
        id: "perception_3",
        text: "How would you describe the perfect culture in one sentence?",
        type: "textarea",
      },
      {
        id: "perception_4",
        text: "Name the things/people that are responsible for the way the current culture is. (Please separate positive and negative influencers).",
        type: "textarea",
      },
      {
        id: "perception_5",
        text: "What are 3 things we can do to fix the culture? (If your response to Q1 was between 1-3)",
        type: "textarea",
      },
      {
        id: "perception_6",
        text: "What 3 things can prevent culture transformation in this organisation?",
        type: "textarea",
      },
    ],
  },
  {
    id: "trust",
    title: "Trust",
    questions: [
      {
        id: "trust_1",
        text: "On a scale of 1-5 how will you describe your trust in the organisation?",
        type: "scale",
        options: [
            { value: "1", label: "No trust" },
            { value: "2", label: "Little trust" },
            { value: "3", label: "Average trust" },
            { value: "4", label: "Lots of trust" },
            { value: "5", label: "Total trust" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_1b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_1c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_2",
        text: "On a scale of 1-5 how will you describe your trust in the Executive Management?",
        type: "scale",
        options: [
            { value: "1", label: "No trust" },
            { value: "2", label: "Little trust" },
            { value: "3", label: "Average trust" },
            { value: "4", label: "Lots of trust" },
            { value: "5", label: "Total trust" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_2b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_2c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
    ],
  },
   {
    id: "alignment",
    title: "Alignment",
    questions: [
       {
        id: "alignment_1",
        text: "How well would you describe your understanding of the organisation’s business objectives? i.e what the business was set up to achieve?",
        type: "scale",
        options: [
            { value: "1", label: "I don’t understand it" },
            { value: "2", label: "Not too well" },
            { value: "3", label: "A little well" },
            { value: "4", label: "Well enough" },
            { value: "5", label: "Very well" },
        ],
         scale: { minLabel: "Not at all", maxLabel: "Very well" },
      },
    ]
  }
];
