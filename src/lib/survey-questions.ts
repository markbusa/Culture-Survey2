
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
  triggerValues?: string[]; // For sub-questions
};

export type SurveyPillar = {
  id: string;
  title: string;
  questions: SurveyQuestion[];
};

export type MetadataField = {
  id: string;
  label: string;
  options: string[];
};

export const defaultMetadataFields: MetadataField[] = [
    { id: 'organisationName', label: 'Organisation Name', options: [] },
    { id: 'role', label: 'Role', options: [] },
    { id: 'department', label: 'Department', options: [] },
    { id: 'cadre', label: 'Cadre / job level', options: [] },
]

export const intervieweeInfoQuestions: SurveyQuestion[] = [
  {
    id: 'intervieweeName',
    text: 'Name of Interviewee',
    type: 'text',
  },
  {
    id: 'organisationName',
    text: 'Organisation Name',
    type: 'text',
  },
  {
    id: 'role',
    text: 'Role',
    type: 'text',
  },
  {
    id: 'supervisor',
    text: 'Supervisor',
    type: 'text',
  },
    {
    id: 'department',
    text: 'Department',
    type: 'text',
  },
  {
    id: 'cadre',
    text: 'Cadre / job level',
    type: 'text',
  },
  {
    id: 'tenure',
    text: 'Tenure',
    type: 'text',
  },
  {
    id: 'directReport',
    text: 'Direct Report',
    type: 'text',
  },
  {
    id: 'location',
    text: 'Location',
    type: 'text',
  },
];

export const interviewerCommentQuestion: SurveyQuestion = {
    id: 'interviewerComment',
    text: "Interviewer's Comment",
    type: 'textarea',
};


export const demographicQuestions: SurveyQuestion[] = [
  {
    id: 'ageRange',
    text: 'Age Range',
    type: 'radio',
    options: [
      { value: '18-25', label: '18 - 25' },
      { value: '26-35', label: '26 - 35' },
      { value: '36-40', label: '36 - 40' },
      { value: '41-50', label: '41 - 50' },
      { value: '51-60', label: '51 - 60' },
      { value: '61+', label: '61 and Above' },
    ],
  },
  {
    id: 'yearsOfService',
    text: 'Years of Service',
    type: 'radio',
    options: [
      { value: '<6m', label: 'Less than 6 months' },
      { value: '7m-1y', label: '7 months - 1 year' },
      { value: '13m-2y', label: '13 months - 2 years' },
      { value: '3-5y', label: '3 - 5 years' },
      { value: '6-10y', label: '6-10 years' },
      { value: '11-15y', label: '11 - 15 years' },
      { value: '16-20y', label: '16 - 20 years' },
      { value: '21y+', label: '21 years and above' },
    ],
  },
];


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
          { value: "1", label: "1" },
          { value: "2", label: "2" },
          { value: "3", label: "3" },
          { value: "4", label: "4" },
          { value: "5", label: "5" },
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
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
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
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_2b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_2c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_3",
        text: "On a scale of 1-5 how will you describe your trust in HR?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_3b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_3c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_4",
        text: "On a scale of 1-5 how will you describe your trust in your supervisor?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_4b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_4c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_5",
        text: "On a scale of 1-5 how will you describe your trust in your direct reports?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_5b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_5c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_6",
        text: "On a scale of 1-5 how will you describe your trust in your teammates?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_6b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_6c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_7",
        text: "On a scale of 1-5 how will you describe your trust in your colleagues outside your immediate team?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No trust", maxLabel: "Total trust" },
        subQuestions: [
            { id: 'trust_7b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_7c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_8",
        text: "Do you trust management to implement the recommendations from this exercise?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "I have no trust whatsoever", maxLabel: "I have total trust" },
      }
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
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
         scale: { minLabel: "I don’t understand it", maxLabel: "Very well" },
      },
      {
        id: "alignment_2",
        text: "How well has the organisation/management/your supervisor explained the business strategy for this year?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "Nobody has explained", maxLabel: "Very well" },
      },
      {
        id: "alignment_3",
        text: "Do you know the exact role you play in helping the organisation achieve its business objectives?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "No idea because nobody told me", maxLabel: "Most definitely" },
      },
      {
        id: "alignment_4",
        text: "If the company isn’t paying you, is this work you enjoy and find value doing?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "Most definitely not", maxLabel: "Definitely" },
        subQuestions: [
            { id: 'alignment_4b', text: 'Is there any role in this company that you will enjoy doing without getting paid? Which one?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "alignment_5",
        text: "When you think about your ultimate career and personal ambition, do you believe the work you are doing now is preparing you or leading you down that path?",
        type: "scale",
        options: [
            { value: "1", label: "1" },
            { value: "2", label: "2" },
            { value: "3", label: "3" },
            { value: "4", label: "4" },
            { value: "5", label: "5" },
        ],
        scale: { minLabel: "Not at all", maxLabel: "Most definitely" },
        subQuestions: [
            { id: 'alignment_5b', text: 'Is there any role in this company that aligns more with your personal and career ambitions? Which one?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
    ]
  },
  {
    id: "ownership",
    title: "Ownership",
    questions: [
        {
            id: "ownership_1",
            text: "Do you feel empowered to make decisions without direction from your supervisor?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "ownership_2",
            text: "Does the work environment encourage you to take initiative?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
            subQuestions: [
                { id: 'ownership_2b', text: 'Please explain how in two sentences.', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ownership_3",
            text: "Describe how proactive your supervisor is.",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not proactive at all", maxLabel: "Very proactive" },
        },
        {
            id: "ownership_4",
            text: "Describe how proactive your team mates are.",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not proactive at all", maxLabel: "Very proactive" },
        },
        {
            id: "ownership_5",
            text: "Describe how proactive your direct reports are.",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not proactive at all", maxLabel: "Very proactive" },
        },
        {
            id: "ownership_6",
            text: "Do you feel like you are a part owner of the business?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Most definitely" },
            subQuestions: [
                { id: 'ownership_6b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ownership_8",
            text: "How would you describe the level of discipline in the organisation with specific reference to meeting deadlines?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "There is a total lack of discipline", maxLabel: "All of us are disciplined" },
        }
    ]
  },
  {
    id: "performance",
    title: "Performance",
    questions: [
        {
            id: "performance_1",
            text: "What drives your performance?",
            type: "checkbox",
            options: [
                { value: "obligation", label: "Obligation: You are naturally inclined to deliver" },
                { value: "remuneration", label: "Remuneration: Money" },
                { value: "recognition", label: "Recognition: Praise and rewards" },
                { value: "ambition", label: "Ambition: Career growth" },
                { value: "impact", label: "Impact: The results" },
            ],
        },
        {
            id: "performance_2",
            text: "How would you describe your current salary and benefits?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Way below industry standards", maxLabel: "I am happy with it" },
        },
        {
            id: "performance_3",
            text: "Do you feel appreciated by the business when you do good work?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "I have never been recognised", maxLabel: "The business definitely recognises me" },
        },
        {
            id: "performance_4",
            text: "Are there career growth opportunities for strong performers here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "No. People hardly get promoted", maxLabel: "There are plenty career growth opportunities for performers here" },
        },
        {
            id: "performance_5",
            text: "Are you able to witness, experience or appreciate the impact you have on the business?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not really", maxLabel: "All the time" },
        },
        {
            id: "performance_6",
            text: "Do you feel motivated to perform?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not really, I am burnt out", maxLabel: "All day, every day" },
            subQuestions: [
                { id: 'performance_6b', text: 'What will help drive up your motivation?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "performance_7",
            text: "Do you believe the appraisal system adequately captures your performance?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Very well" },
            subQuestions: [
                { id: 'performance_7b', text: 'What exactly is the problem with the appraisal system?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "performance_8",
            text: "Does the appraisal system identify and reward good performance?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Yes, all the time" },
        },
        {
            id: "performance_9",
            text: "Does the appraisal system identify and penalise poor performance?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Yes, all the time" },
        },
        {
            id: "performance_10",
            text: "How would you describe the consequences for unmet deliverables and breached timelines?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "There are no consequences", maxLabel: "Very stringent" },
            subQuestions: [
                { id: 'performance_10b', text: 'Please explain your response', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "performance_11",
            text: "Does the organisation invest in your capacity development?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "No they do not", maxLabel: "The organisation is very intentional about learning. They really invest in our individual needs" },
        },
        {
            id: "performance_12",
            text: "What are 3 things that will help you do your job better?",
            type: "textarea",
        },
        {
            id: "performance_13",
            text: "Does the onboarding process equip employees to hit the ground running?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "No, it is inadequate", maxLabel: "It definitely prepares you." },
        }
    ]
  },
  {
    id: "synergy",
    title: "Synergy",
    questions: [
        {
            id: "synergy_1",
            text: "How would you describe the level of collaboration within your team?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Terrible", maxLabel: "Excellent" },
            subQuestions: [
                { id: 'synergy_1b', text: 'What makes you say that?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "synergy_2",
            text: "How would you describe the level of collaboration when you have to work with other teams?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Terrible", maxLabel: "Excellent" },
        },
        {
            id: "synergy_3",
            text: "Which teams are great to collaborate with?",
            type: "textarea",
        },
        {
            id: "synergy_4",
            text: "Which teams are terrible to collaborate with?",
            type: "textarea",
        },
        {
            id: "synergy_5",
            text: "How would you describe the clarity of communication from management?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "It is not clear at all", maxLabel: "It is very clear" },
        },
        {
            id: "synergy_6",
            text: "How useful is the information you receive from management in your day to day tasks?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "It is not useful", maxLabel: "It is always useful to me" },
        },
        {
            id: "synergy_7",
            text: "Do you feel like you are a part of a team that appreciates your contributions?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Never", maxLabel: "All the time" },
        },
        {
            id: "synergy_8",
            text: "Does the organisation give you opportunities to give feedback and express yourself?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "synergy_9",
            text: "Does your feedback ever make any difference?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Of course not", maxLabel: "Most times" },
        },
        {
            id: "synergy_10",
            text: "How effectively has management communicated its vision and strategy to you?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "They have not communicated", maxLabel: "Extremely effectively" },
        },
        {
            id: "synergy_11",
            text: "How well does your supervisor communicate their expectations of you?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Very poorly", maxLabel: "Very good" },
        },
        {
            id: "synergy_12",
            text: "How frequently to conflicts occur?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Very frequently", maxLabel: "Never" },
        },
        {
            id: "synergy_13",
            text: "How would you describe the conflict resolution framework here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "We do not have one", maxLabel: "It is very effective" },
        },
        {
            id: "synergy_14",
            text: "Do you feel HR communicates its policies well enough?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "No they don’t", maxLabel: "Very effectively" },
        },
        {
            id: "synergy_15",
            text: "How well does HR communicate policy updates?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not well at all", maxLabel: "They do a great job" },
        }
    ]
  },
  {
    id: "clientFocus",
    title: "Client Focus",
    questions: [
        {
            id: "clientFocus_1",
            text: "Do you collect feedback from your clients?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not really", maxLabel: "All the time" },
        },
        {
            id: "clientFocus_2",
            text: "How robust is the customer feedback system?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "There is no structured way that we document the feedback", maxLabel: "The feedback system is robust enough that we use it to identify trends and also improve our customer satisfaction" },
        },
        {
            id: "clientFocus_3",
            text: "How would you describe your stakeholder engagement?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "I don’t interface directly with stakeholders", maxLabel: "I am deliberate about relationships with my stakeholders. I know birthdays, anniversaries and I always celebrate them." },
        },
        {
            id: "clientFocus_4",
            text: "Management will describe my team’s responsiveness as…?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Cannot be trusted", maxLabel: "They are always dependable" },
        },
        {
            id: "clientFocus_5",
            text: "Whose needs will you prioritise if a request came at the same time?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "The MD. lets be realistic he pays my salary", maxLabel: "The customer is king, but I will manage my other stakeholders" },
        },
        {
            id: "clientFocus_6",
            text: "How frequently does your team update your processes to meet customer expectations?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "We do not update our processes. The way we do things is the way we do things.", maxLabel: "All the time" },
        },
        {
            id: "clientFocus_7",
            text: "What do you require to help you serve you stakeholders better?",
            type: "textarea",
        }
    ]
  },
  {
    id: "employeeExperience",
    title: "Employee Experience",
    questions: [
        {
            id: "ee_1",
            text: "Are you satisfied with the work experience here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Most definitely all the time" },
            subQuestions: [
                { id: 'ee_1b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_1c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_2",
            text: "Do you feel at home here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Never", maxLabel: "This is definitely my second home" },
            subQuestions: [
                { id: 'ee_2b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_2c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_3",
            text: "Is there bullying and intimidation in the workplace?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "It is a big part of our culture", maxLabel: "No" },
            subQuestions: [
                { id: 'ee_3b', text: 'Can you give specific examples without mentioning names?', type: 'textarea', triggerValues: ['1', '2', '3', '4'] }
            ]
        },
        {
            id: "ee_4",
            text: "Do you feel the organisation cares about you, your welfare and your wellbeing?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "At all, they just care about the work", maxLabel: "Definitely, they are very intentional" },
            subQuestions: [
                { id: 'ee_4b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_4c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_5",
            text: "Can you speak up against a senior colleague and be protected from retaliation and witch hunting?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "You are on your own", maxLabel: "Definitely, the environment is safe and holds everyone accountable irrespective of cadres" },
        },
        {
            id: "ee_6",
            text: "How accessible and responsive is HR to your needs as an employee?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "They are terrible", maxLabel: "They do an awesome job" },
            subQuestions: [
                { id: 'ee_6b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_6c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_7",
            text: "Are people treated fairly here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all, there are obvious favourites and untouchables", maxLabel: "All the time" },
        },
        {
            id: "ee_8",
            text: "At this stage of your life and career what do you prioritise?",
            type: "checkbox",
            options: [
                { value: "income", label: "Disposable income for expenses" },
                { value: "investment", label: "Bulk sums for investments and asset acquisition" },
                { value: "benefits", label: "Benefits like HMO, club memberships" },
            ],
        },
        {
            id: "ee_9",
            text: "Are you able to find time for your life outside the workplace?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "I have no life, I work all the time", maxLabel: "Definitely! I am able to balance work and life" },
            subQuestions: [
                { id: 'ee_9b', text: 'How do you suggest you can make this better?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_10",
            text: "Are there equal opportunities for women here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "No they aren’t", maxLabel: "Most definitely" },
            subQuestions: [
                { id: 'ee_10b', text: 'Please elaborate', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_11",
            text: "How do you feel on most days when you are coming to work?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "I dread coming to work", maxLabel: "I am excited" },
            subQuestions: [
                { id: 'ee_11b', text: 'Please elaborate', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_12",
            text: "Is the environment political where eye service is required?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "It is very political", maxLabel: "There is no office politics" },
        },
        {
            id: "ee_13",
            text: "What do you believe HR is doing well?",
            type: "textarea",
        },
        {
            id: "ee_14",
            text: "What Hr policies or processes do you feel require improvement?",
            type: "textarea",
        },
    ]
  },
  {
    id: "leadership",
    title: "Leadership",
    questions: [
        {
            id: "leadership_1",
            text: "How would you describe the leadership at the executive management level?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Nonchalant and uninvolved", maxLabel: "They are actively involved and visibly invested" },
        },
        {
            id: "leadership_2",
            text: "How would you describe the leadership style at the team level?",
            type: "radio",
            options: [
                { value: "instructional", label: "Instructional & Micro management" },
                { value: "collaborative", label: "Collaborative & consultative" },
                { value: "permissive", label: "Permissive & Discretionary" },
            ],
        },
        {
            id: "leadership_3",
            text: "Would you describe your supervisor’s leadership style as effective?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "It doesn’t work for the team", maxLabel: "It is very effective" },
            subQuestions: [
                { id: 'leadership_3b', text: 'Please provide context', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "leadership_4",
            text: "Do you like your supervisor’s leadership style?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "No I don’t", maxLabel: "I really like it" },
            subQuestions: [
                { id: 'leadership_4b', text: 'Please provide context', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "leadership_5",
            text: "Does your team lead take time to teach you and provide guidance?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Never", maxLabel: "They enjoy it" },
        },
        {
            id: "leadership_6",
            text: "Is your team lead abusive?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Very abusive", maxLabel: "Not at all" },
            subQuestions: [
                { id: 'leadership_6b', text: 'Please give examples', type: 'textarea', triggerValues: ['1', '2', '3', '4'] }
            ]
        },
        {
            id: "leadership_7",
            text: "Does your team lead inspire performance and motivate people to deliver?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "leadership_8",
            text: "Do you believe your supervisor has the capacity to lead?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Definitely not", maxLabel: "Most certainly" },
            subQuestions: [
                { id: 'leadership_8b', text: 'Please provide context', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "leadership_9",
            text: "Is your team lead approachable and responsive?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Very approachable and responsive" },
        },
        {
            id: "leadership_10",
            text: "Does your team lead allow you to disagree or express differences in opinions?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Absolutely not", maxLabel: "Most definitely" },
        },
        {
            id: "leadership_11",
            text: "Who are your top 3 people that have the influence to drive culture change?",
            type: "textarea",
        }
    ]
  },
  {
    id: "sustainabilityLegacy",
    title: "Sustainability & Legacy",
    questions: [
        {
            id: "sl_1",
            text: "How would you describe the career growth opportunities here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "It is non existent", maxLabel: "If you do well, you advance in you career for sure" },
        },
        {
            id: "sl_2",
            text: "Does this work environment encourage you to build a long term career here?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "absolutely not", maxLabel: "Absolutely" },
            subQuestions: [
                { id: 'sl_2b', text: 'Please explain why', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "sl_3",
            text: "Can you achieve your career and personal goals within this organisation?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Most definitely" },
            subQuestions: [
                { id: 'sl_3b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "sl_4",
            text: "How do you describe this organisation when you are talking to your friends?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "I don’t talk about work", maxLabel: "I am more of an ambassador. Everyone knows I represent the company with my full chest" },
            subQuestions: [
                { id: 'sl_4b', text: 'Please explain your reason', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "sl_5",
            text: "Are there people within your team that the organisation cannot do without? If they leave there will be a huge vacuum.",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "There are some people that if they leave the impact will be huge", maxLabel: "Not at all" },
        },
        {
            id: "sl_6",
            text: "Are there things you want in your career that this organisation does not offer?",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", label: "5" },
            ],
            scale: { minLabel: "Too may things to count", maxLabel: "None at all" },
            subQuestions: [
                { id: 'sl_6b', text: 'Please what are the things that are missing?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "sl_7",
            text: "All our processes and procedures are properly documented so if people leave, their replacements are equipped with enough information to succeed",
            type: "scale",
            options: [
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
                { value: "5", "label": "5" },
            ],
            scale: { minLabel: "Absolutely not", maxLabel: "Absolutely, everything is documented and the handover process is robust" },
        },
        {
            id: "sl_8",
            text: "Would you like to be part of a committee that drives culture change?",
            type: "radio",
            options: [
                { value: "1", label: "Not at all, I don’t have time" },
                { value: "2", label: "Not really" },
                { value: "3", label: "Maybe, it depends" },
                { value: "4", label: "Yes" },
                { value: "5", label: "I am very interested" },
            ],
        }
    ]
  }
];
