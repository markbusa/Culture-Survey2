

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
        id: 'gender',
        text: 'Gender',
        type: 'radio',
        options: [
            { value: 'Male', label: 'Male' },
            { value: 'Female', label: 'Female' },
            { value: 'Other', label: 'Other' },
            { value: 'Prefer not to say', label: 'Prefer not to say' },
        ]
    },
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
    title: "PERCEPTION",
    questions: [
      {
        id: "perception_1",
        text: "How would you describe the organisation culture here?",
        type: "scale",
        options: [
          { value: "1", label: "Very Unhealthy" },
          { value: "2", label: "Unhealthy" },
          { value: "3", label: "Manageable" },
          { value: "4", label: "Healthy" },
          { value: "5", label: "Very Healthy" },
        ],
        scale: { minLabel: "Very Unhealthy", maxLabel: "Very Healthy" },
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
        id: "perception_4_pos",
        text: "Name the things/people that are responsible for the way the current culture is (Positive Influencers)",
        type: "textarea",
      },
       {
        id: "perception_4_neg",
        text: "Name the things/people that are responsible for the way the current culture is (Negative Influencers)",
        type: "textarea",
      },
      {
        id: "perception_5",
        text: "What are 3 things we can do to fix the culture? (If your response to Q1 was between 1-3)",
        type: "textarea",
        triggerValues: ['1', '2', '3'],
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
    title: "TRUST",
    questions: [
      {
        id: "trust_1",
        text: "How will you describe your level of trust in the organisation?",
        type: "scale",
        options: [
            { value: "1", label: "No Trust" },
            { value: "2", label: "Little Trust" },
            { value: "3", label: "Average Trust" },
            { value: "4", label: "Lots of Trust" },
            { value: "5", label: "Total Trust" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_1b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_1c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_2",
        text: "How will you describe your level of trust in the Executive Management?",
        type: "scale",
        options: [
            { value: "1", label: "No Trust" },
            { value: "2", label: "Little Trust" },
            { value: "3", label: "Average Trust" },
            { value: "4", label: "Lots of Trust" },
            { value: "5", label: "Total Trust" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_2b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_2c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_3",
        text: "How will you describe your level of trust in HR?",
        type: "scale",
        options: [
            { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_3b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_3c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_4",
        text: "How will you describe your level of trust in your supervisor?",
        type: "scale",
        options: [
            { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_4b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_4c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_5",
        text: "How will you describe your level of trust in your direct reports?",
        type: "scale",
        options: [
            { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_5b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_5c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_6",
        text: "How will you describe your level of trust in your teammates?",
        type: "scale",
        options: [
            { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_6b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_6c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_7",
        text: "How will you describe your level of trust in your colleagues outside your immediate team?",
        type: "scale",
        options: [
            { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" },
        ],
        scale: { minLabel: "No Trust", maxLabel: "Total Trust" },
        subQuestions: [
            { id: 'trust_7b', text: 'Can you explain the reason for your response in one/two sentences?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] },
            { id: 'trust_7c', text: 'How can this be fixed?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "trust_8",
        text: "Do you trust management to implement the recommendations that come out of this exercise?",
        type: "scale",
        options: [
            { value: "1", label: "I have no trust whatsoever" },
            { value: "2", label: "Very little trust" },
            { value: "3", label: "It depends, I am not sure" },
            { value: "4", label: "Yes I do" },
            { value: "5", label: "I have total trust" },
        ],
        scale: { minLabel: "No trust whatsoever", maxLabel: "Total trust" },
      }
    ],
  },
   {
    id: "alignment",
    title: "ALIGNMENT",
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
         scale: { minLabel: "I don’t understand it", maxLabel: "Very well" },
      },
      {
        id: "alignment_2",
        text: "How well has the organisation/management/your supervisor explained the business strategy for this year?",
        type: "scale",
        options: [
            { value: "1", label: "Nobody has explained" },
            { value: "2", label: "Not too well" },
            { value: "3", label: "A little well" },
            { value: "4", label: "Well enough" },
            { value: "5", label: "Very well" },
        ],
        scale: { minLabel: "Nobody has explained", maxLabel: "Very well" },
      },
      {
        id: "alignment_3",
        text: "Do you know the exact role you play in helping the organisation achieve its business objectives?",
        type: "scale",
        options: [
            { value: "1", label: "No idea because nobody told me" },
            { value: "2", label: "Sort of" },
            { value: "3", label: "I have an idea but i am not sure" },
            { value: "4", label: "To a large extent" },
            { value: "5", label: "Most definitely" },
        ],
        scale: { minLabel: "No idea", maxLabel: "Most definitely" },
      },
      {
        id: "alignment_4",
        text: "If the company isn’t paying you, is this work you enjoy and find value doing?",
        type: "scale",
        options: [
            { value: "1", label: "Most definitely not" },
            { value: "2", label: "A little bit" },
            { value: "3", label: "Maybe" },
            { value: "4", label: "Yes" },
            { value: "5", label: "Definitely" },
        ],
        scale: { minLabel: "Definitely not", maxLabel: "Definitely" },
         subQuestions: [
            { id: 'alignment_4b', text: 'Is there any role in this company that you will enjoy doing without getting paid? Which one?', type: 'textarea', triggerValues: ['1', '2', '3'] }
        ]
      },
      {
        id: "alignment_5",
        text: "When you think about your ultimate career and personal ambition, do you believe the work you are doing now is preparing you or leading you down that path?",
        type: "scale",
        options: [
            { value: "1", label: "Not at all" },
            { value: "2", label: "A little bit" },
            { value: "3", label: "Maybe, I am not sure" },
            { value: "4", label: "Yes" },
            { value: "5", label: "Most definitely" },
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
    title: "OWNERSHIP",
    questions: [
        {
            id: "ownership_1",
            text: "Do you feel empowered to make decisions without direction from your supervisor?",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "ownership_2",
            text: "Does the work environment encourage you to take initiative?",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
            subQuestions: [
                { id: 'ownership_2b', text: 'Please explain how in two sentences.', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ownership_3",
            text: "Describe how proactive your supervisor is",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not proactive", maxLabel: "Very proactive" },
        },
        {
            id: "ownership_4",
            text: "Describe how proactive your teammates are",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not proactive", maxLabel: "Very proactive" },
        },
        {
            id: "ownership_5",
            text: "Describe how proactive your direct reports are",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not proactive", maxLabel: "Very proactive" },
        },
        {
            id: "ownership_6",
            text: "Do you feel like you are a part owner of the business?",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not at all", maxLabel: "Most definitely" },
            subQuestions: [
                { id: 'ownership_6b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ownership_7",
            text: "Would you describe your teammates as curious individuals?",
            type: "scale",
            options: [ { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "4", label: "4" }, { value: "5", label: "5" }],
            scale: { minLabel: "Not curious", maxLabel: "Very curious" },
        },
        {
            id: "ownership_8",
            text: "How would you describe the level of discipline in the organisation with specific reference to meeting deadlines?",
            type: "scale",
            options: [
                { value: "1", label: "There is a total lack of discipline" },
                { value: "2", label: "Only a few of us are disciplined" },
                { value: "3", label: "Half and half, some people are disciplined" },
                { value: "4", label: "Most of us are disciplined" },
                { value: "5", label: "All of us are disciplined" },
            ],
            scale: { minLabel: "Total lack of discipline", maxLabel: "All are disciplined" },
        }
    ]
  },
  {
    id: "performance",
    title: "PERFORMANCE",
    questions: [
        {
            id: "performance_1",
            text: "What drives your performance?",
            type: "radio",
            options: [
                { value: "obligation", label: "Obligation: You are naturally inclined to deliver" },
                { value: "ambition", label: "Ambition: Career growth" },
                { value: "recognition", label: "Recognition: Praise and rewards" },
                { value: "impact", label: "Impact: The results" },
                { value: "renumeration", label: "Renumeration: Money" },
            ],
        },
        {
            id: "performance_2",
            text: "How would you describe your current salary and benefits?",
            type: "scale",
            options: [
                { value: "1", label: "Way below industry standards" },
                { value: "2", label: "Below industry standards" },
                { value: "3", label: "Manageable" },
                { value: "4", label: "They are trying for us" },
                { value: "5", label: "I am happy with it" },
            ],
            scale: { minLabel: "Way below", maxLabel: "Happy with it" },
        },
        {
            id: "performance_3",
            text: "Do you feel appreciated by the business when you do good work?",
            type: "scale",
            options: [
                { value: "1", label: "I have never been recognised" },
                { value: "2", label: "Very rarely" },
                { value: "3", label: "Sometimes" },
                { value: "4", label: "Yes I am recognised" },
                { value: "5", label: "The business definitely recognises me" },
            ],
            scale: { minLabel: "Never recognised", maxLabel: "Definitely recognised" },
        },
        {
            id: "performance_4",
            text: "Are there career growth opportunities for strong performers here?",
            type: "scale",
            options: [
                { value: "1", label: "No, people hardly get promoted" },
                { value: "2", label: "Only a few of them" },
                { value: "3", label: "Some performers have gotten promoted" },
                { value: "4", label: "Yes there are" },
                { value: "5", label: "There are plenty career growth opportunities for performers here" },
            ],
            scale: { minLabel: "No opportunities", maxLabel: "Plenty of opportunities" },
        },
        {
            id: "performance_5",
            text: "Are you able to witness, experience or appreciate the impact you have on the business?",
            type: "scale",
            options: [
                { value: "1", label: "Not really" }, { value: "2", label: "Very rarely" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Most times" }, { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Not really", maxLabel: "All the time" },
        },
        {
            id: "performance_6",
            text: "Do you feel motivated to perform?",
            type: "scale",
            options: [
                { value: "1", label: "Not really, I am burnt out" },
                { value: "2", label: "Very rarely, I’m losing my spark" },
                { value: "3", label: "Some days yes, other days no" },
                { value: "4", label: "On most days I am motivated" },
                { value: "5", label: "All day, every day" },
            ],
            scale: { minLabel: "Burnt out", maxLabel: "All day, every day" },
            subQuestions: [
                { id: 'performance_6b', text: 'What will help drive up your motivation?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "performance_7",
            text: "Do you believe the appraisal system adequately captures your performance?",
            type: "scale",
            options: [
                { value: "1", label: "Not at all" }, { value: "2", label: "In a few aspects" }, { value: "3", label: "Sometimes" }, { value: "4", label: "In most cases" }, { value: "5", label: "Very well" },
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
                { value: "1", label: "Not at all" }, { value: "2", label: "Very rarely" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Most times" }, { value: "5", label: "Yes, all the time" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Yes, all the time" },
        },
        {
            id: "performance_9",
            text: "Does the appraisal system identify and penalise poor performance?",
            type: "scale",
            options: [
                 { value: "1", label: "Not at all" }, { value: "2", label: "Very rarely" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Most times" }, { value: "5", label: "Yes, all the time" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Yes, all the time" },
        },
        {
            id: "performance_10",
            text: "How would you describe the consequences for unmet deliverables and breached timelines?",
            type: "scale",
            options: [
                { value: "1", label: "There are no consequences" }, { value: "2", label: "Very light" }, { value: "3", label: "Light" }, { value: "4", label: "Strict" }, { value: "5", label: "Very Stringent" },
            ],
            scale: { minLabel: "No consequences", maxLabel: "Very Stringent" },
            subQuestions: [
                { id: 'performance_10b', text: 'Please explain your response', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "performance_11",
            text: "Does the organisation invest in your capacity development?",
            type: "scale",
            options: [
                { value: "1", label: "No, they do not" },
                { value: "2", label: "Very rarely" },
                { value: "3", label: "Sometimes" },
                { value: "4", label: "Yes, they do" },
                { value: "5", label: "The organisation is very intentional about learning. They really invest in our individual needs" },
            ],
            scale: { minLabel: "No they do not", maxLabel: "Very intentional" },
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
                { value: "1", label: "No, it is inadequate" },
                { value: "2", label: "It rarely does" },
                { value: "3", label: "It prepares employees a bit" },
                { value: "4", label: "It is sufficient" },
                { value: "5", label: "It definitely prepares you" },
            ],
            scale: { minLabel: "Inadequate", maxLabel: "Definitely prepares" },
        }
    ]
  },
  {
    id: "synergy",
    title: "SYNERGY",
    questions: [
        {
            id: "synergy_1",
            text: "How would you describe the level of collaboration within your team?",
            type: "scale",
            options: [
                { value: "1", label: "Terrible" }, { value: "2", label: "Poor" }, { value: "3", label: "Average" }, { value: "4", label: "Good" }, { value: "5", label: "Excellent" },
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
                { value: "1", label: "Terrible" }, { value: "2", label: "Poor" }, { value: "3", label: "Average" }, { value: "4", label: "Good" }, { value: "5", label: "Excellent" },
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
                { value: "1", label: "It is not clear at all" },
                { value: "2", label: "The information is rarely clear" },
                { value: "3", label: "Sometimes I get it" },
                { value: "4", label: "It is clear" },
                { value: "5", label: "It is very clear" },
            ],
            scale: { minLabel: "Not clear", maxLabel: "Very clear" },
        },
        {
            id: "synergy_6",
            text: "How useful is the information you receive from management in your day to day tasks?",
            type: "scale",
            options: [
                { value: "1", label: "It is not useful" },
                { value: "2", label: "It rarely applies to me" },
                { value: "3", label: "It is useful sometime" },
                { value: "4", label: "It applies to me most times" },
                { value: "5", label: "It is always useful to me" },
            ],
            scale: { minLabel: "Not useful", maxLabel: "Always useful" },
        },
        {
            id: "synergy_7",
            text: "Do you feel like you are a part of a team that appreciates your contributions?",
            type: "scale",
            options: [
                { value: "1", label: "Never" }, { value: "2", label: "Rarely" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Yes" }, { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Never", maxLabel: "All the time" },
        },
        {
            id: "synergy_8",
            text: "Does the organisation give you opportunities to give feedback and express yourself?",
            type: "scale",
            options: [
                { value: "1", label: "Not at all" }, { value: "2", label: "Rarely" }, { value: "3", label: "Occasionally" }, { value: "4", label: "Yes" }, { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "synergy_9",
            text: "Does your feedback ever make any difference?",
            type: "scale",
            options: [
                { value: "1", label: "Of course not" }, { value: "2", label: "Rarely" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Yes it does" }, { value: "5", label: "Most times" },
            ],
            scale: { minLabel: "Of course not", maxLabel: "Most times" },
        },
        {
            id: "synergy_10",
            text: "How effectively has management communicated its vision and strategy to you?",
            type: "scale",
            options: [
                { value: "1", label: "They have not communicated" },
                { value: "2", label: "It is hardly effective" },
                { value: "3", label: "Averagely effectively" },
                { value: "4", label: "Quite effectively" },
                { value: "5", label: "Extremely effectively" },
            ],
            scale: { minLabel: "Not communicated", maxLabel: "Extremely effectively" },
        },
        {
            id: "synergy_11",
            text: "How well does your supervisor communicate their expectations of you?",
            type: "scale",
            options: [
                { value: "1", label: "Very poorly" }, { value: "2", label: "Poorly" }, { value: "3", label: "It is manageable" }, { value: "4", label: "Good" }, { value: "5", label: "Very good" },
            ],
            scale: { minLabel: "Very poorly", maxLabel: "Very good" },
        },
        {
            id: "synergy_12",
            text: "How frequently to conflicts occur?",
            type: "scale",
            options: [
                { value: "1", label: "Very frequently" }, { value: "2", label: "Fairly frequently" }, { value: "3", label: "Occasionally" }, { value: "4", label: "Rarely" }, { value: "5", label: "Never" },
            ],
            scale: { minLabel: "Very frequently", maxLabel: "Never" },
        },
        {
            id: "synergy_13",
            text: "How would you describe the conflict resolution framework here?",
            type: "scale",
            options: [
                { value: "1", label: "We do not have one" },
                { value: "2", label: "I don’t know if we have one" },
                { value: "3", label: "It is alright" },
                { value: "4", label: "It is effective" },
                { value: "5", label: "It is very effective" },
            ],
            scale: { minLabel: "No framework", maxLabel: "Very effective" },
        },
        {
            id: "synergy_14",
            text: "Do you feel HR communicates its policies well enough?",
            type: "scale",
            options: [
                { value: "1", label: "No they don’t" },
                { value: "2", label: "Not effectively" },
                { value: "3", label: "Some policies" },
                { value: "4", label: "Yes they do" },
                { value: "5", label: "Very effectively" },
            ],
            scale: { minLabel: "No", maxLabel: "Very effectively" },
        },
        {
            id: "synergy_15",
            text: "How well does HR communicate policy updates?",
            type: "scale",
            options: [
                { value: "1", label: "Not well at all" }, { value: "2", label: "Poorly" }, { value: "3", label: "It is manageable" }, { value: "4", label: "It is sufficient" }, { value: "5", label: "They do a great job" },
            ],
            scale: { minLabel: "Not well at all", maxLabel: "Great job" },
        }
    ]
  },
  {
    id: "clientFocus",
    title: "CLIENT FOCUS (INTERNAL & EXTERNAL)",
    questions: [
        {
            id: "clientFocus_1",
            text: "Do you collect feedback from your clients?",
            type: "scale",
            options: [
                { value: "1", label: "Not really" }, { value: "2", label: "Very rarely" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Most times" }, { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Not really", maxLabel: "All the time" },
        },
        {
            id: "clientFocus_2",
            text: "How robust is the customer feedback system?",
            type: "scale",
            options: [
                { value: "1", label: "There is no structured way that we document the feedback" },
                { value: "2", label: "We document feedback some of the feedback" },
                { value: "3", label: "It is fit for purpose, but I wouldn’t necessarily say it is professionally done" },
                { value: "4", label: "There is structure behind collecting and documenting feedback" },
                { value: "5", label: "The feedback system is robust enough that we use it to identify trends and also improve our customer satisfaction" },
            ],
            scale: { minLabel: "No structure", maxLabel: "Robust system" },
        },
        {
            id: "clientFocus_3",
            text: "How would you describe your stakeholder engagement?",
            type: "scale",
            options: [
                { value: "1", label: "I don’t interface directly with stakeholders" },
                { value: "2", label: "I engage them formally through emails and phone calls" },
                { value: "3", label: "It depends. When I have a chance to interact with them it is engaging but I don’t necessarily go out of my way" },
                { value: "4", label: "I engage my stakeholders frequently - formally and informally" },
                { value: "5", label: "I am deliberate about relationships with my stakeholders. I know birthdays, anniversaries and I always celebrate them" },
            ],
            scale: { minLabel: "No interface", maxLabel: "Deliberate engagement" },
        },
        {
            id: "clientFocus_4",
            text: "Management will describe my team’s responsiveness as…?",
            type: "scale",
            options: [
                { value: "1", label: "Cannot be trusted" },
                { value: "2", label: "If you are lucky they will deliver" },
                { value: "3", label: "You can count on them sometimes" },
                { value: "4", label: "You can count on them most times" },
                { value: "5", label: "They are always dependable" },
            ],
            scale: { minLabel: "Cannot be trusted", maxLabel: "Always dependable" },
        },
        {
            id: "clientFocus_5",
            text: "Whose needs will you prioritise if a request came at the same time? (MD or the Customer)",
            type: "radio",
            options: [
                { value: "1", label: "The MD. Let’s be realistic, he pays my salary" },
                { value: "2", label: "The MD. But I will manage my client" },
                { value: "3", label: "It depends on the request and the situation" },
                { value: "4", label: "My customer, most times" },
                { value: "5", label: "The customer is king, but I will manage the MD" },
            ],
        },
        {
            id: "clientFocus_6",
            text: "How frequently does your team update your processes to meet customer expectations?",
            type: "scale",
            options: [
                { value: "1", label: "We do not update our processes. The way we do things is the way we do things" },
                { value: "2", label: "We update them rarely" },
                { value: "3", label: "Sometimes" },
                { value: "4", label: "Most times" },
                { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Never update", maxLabel: "All the time" },
        },
        {
            id: "clientFocus_7",
            text: "What do you require to help you serve your stakeholders better?",
            type: "textarea",
        }
    ]
  },
  {
    id: "employeeExperience",
    title: "EMPLOYEE EXPERIENCE",
    questions: [
        {
            id: "ee_1",
            text: "Are you satisfied with the work experience here?",
            type: "scale",
            options: [
                { value: "1", label: "Not at all" }, { value: "2", label: "Rarely" }, { value: "3", label: "There are some good days" }, { value: "4", label: "Most times" }, { value: "5", label: "Most definitely all the time" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Definitely" },
            subQuestions: [
                { id: 'ee_1b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_1c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ee_2",
            text: "Do you feel at home here?",
            type: "scale",
            options: [
                { value: "1", label: "Never" },
                { value: "2", label: "On a few occasions" },
                { value: "3", label: "Sometimes I do" },
                { value: "4", label: "Most times I feel at home" },
                { value: "5", label: "This is definitely my second home" },
            ],
            scale: { minLabel: "Never", maxLabel: "Second home" },
            subQuestions: [
                { id: 'ee_2b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_2c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ee_3",
            text: "Is there bullying and intimidation in the workplace?",
            type: "scale",
            options: [
                { value: "1", label: "It is a big part of our culture" }, { value: "2", label: "A lot of times" }, { value: "3", label: "Sometimes" }, { value: "4", label: "On a few occasions" }, { value: "5", label: "No" },
            ],
            scale: { minLabel: "Big part of culture", maxLabel: "No" },
            subQuestions: [
                { id: 'ee_3b', text: 'Can you give specific examples without mentioning names?', type: 'textarea', triggerValues: ['1', '2', '3', '4'] }
            ]
        },
        {
            id: "ee_4",
            text: "Do you feel the organisation cares about you, your welfare and your wellbeing?",
            type: "scale",
            options: [
                { value: "1", label: "At all, they just care about the work" },
                { value: "2", label: "Not really" },
                { value: "3", label: "Sometimes they act like they do" },
                { value: "4", label: "Most times they act like they do" },
                { value: "5", label: "Definitely, they are very intentional" },
            ],
            scale: { minLabel: "Only care about work", maxLabel: "Very intentional" },
            subQuestions: [
                { id: 'ee_4b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_4c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ee_5",
            text: "Can you speak up against a senior colleague and be protected from retaliation and witch hunting?",
            type: "scale",
            options: [
                { value: "1", label: "You are on your own" },
                { value: "2", label: "Only a few times" },
                { value: "3", label: "Sometimes, it depends on the individual" },
                { value: "4", label: "Most times, the system looks out for whistle blowers" },
                { value: "5", label: "Definitely, the environment is safe and holds everyone accountable irrespective of cadres" },
            ],
            scale: { minLabel: "On your own", maxLabel: "Definitely safe" },
        },
        {
            id: "ee_6",
            text: "How accessible and responsive is HR to your needs as an employee?",
            type: "scale",
            options: [
                { value: "1", label: "They are terrible" },
                { value: "2", label: "I have learnt not to expect much of them" },
                { value: "3", label: "They try their best but they have their challenges" },
                { value: "4", label: "They do a good job" },
                { value: "5", label: "They do an awesome job" },
            ],
            scale: { minLabel: "Terrible", maxLabel: "Awesome job" },
            subQuestions: [
                { id: 'ee_6b', text: 'Why do you say so?', type: 'textarea', triggerValues: ['1', '2', '3'] },
                { id: 'ee_6c', text: 'What can make it better for you?', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "ee_7",
            text: "Are people treated fairly here?",
            type: "scale",
            options: [
                { value: "1", label: "Not at all, there are obvious favourites and untouchables" },
                { value: "2", label: "Very rarely" },
                { value: "3", label: "Sometimes we are" },
                { value: "4", label: "Most times, the organisation tries its best to create a fair environment" },
                { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "ee_8",
            text: "At this stage of your life and career what do you prioritise?",
            type: "radio",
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
                { value: "1", label: "I have no life, I work all the time" },
                { value: "2", label: "Hardly have time for anything else except work" },
                { value: "3", label: "Sometimes" },
                { value: "4", label: "Yes I do, it is sort of balanced" },
                { value: "5", label: "Definitely! I am able to balance work and life" },
            ],
            scale: { minLabel: "No life", maxLabel: "Definitely balanced" },
            subQuestions: [
                { id: 'ee_9b', text: 'How do you suggest you can make this better?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_10",
            text: "Are there equal opportunities for women here?",
            type: "scale",
            options: [
                { value: "1", label: "No they aren’t" }, { value: "2", label: "Sort of" }, { value: "3", label: "It depends" }, { value: "4", label: "In most cases" }, { value: "5", label: "Most definitely" },
            ],
            scale: { minLabel: "No", maxLabel: "Most definitely" },
            subQuestions: [
                { id: 'ee_10b', text: 'Please elaborate', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_11",
            text: "How do you feel on most days when you are coming to work?",
            type: "scale",
            options: [
                { value: "1", label: "I dread coming to work" }, { value: "2", label: "Unhappy" }, { value: "3", label: "I have no emotion, its just another day at work" }, { value: "4", label: "I am happy" }, { value: "5", label: "I am excited" },
            ],
            scale: { minLabel: "Dread", maxLabel: "Excited" },
            subQuestions: [
                { id: 'ee_11b', text: 'Please elaborate', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "ee_12",
            text: "Is the environment political where eye service is required?",
            type: "scale",
            options: [
                { value: "1", label: "It is very political" },
                { value: "2", label: "It is quite political" },
                { value: "3", label: "Eye service is not required but it is effective" },
                { value: "4", label: "The environment is not too political" },
                { value: "5", label: "There is no office politics" },
            ],
            scale: { minLabel: "Very political", maxLabel: "No politics" },
        },
        {
            id: "ee_13",
            text: "What do you believe HR is doing well?",
            type: "textarea",
        },
        {
            id: "ee_14",
            text: "What HR policies or processes do you feel require improvement?",
            type: "textarea",
        },
    ]
  },
  {
    id: "leadership",
    title: "LEADERSHIP",
    questions: [
        {
            id: "leadership_1",
            text: "How would you describe the leadership at the executive management level?",
            type: "scale",
            options: [
                { value: "1", label: "Nonchalant and uninvolved" },
                { value: "2", label: "Rarely present" },
                { value: "3", label: "They are just visible but not really invested" },
                { value: "4", label: "They are involved" },
                { value: "5", label: "They are actively involved and visibly invested" },
            ],
            scale: { minLabel: "Uninvolved", maxLabel: "Actively involved" },
        },
        {
            id: "leadership_2",
            text: "How would you describe the leadership style at the team level?",
            type: "radio",
            options: [
                { value: "instructional", label: "Instructional & Micro management" },
                { value: "collaborative", label: "Collaborative & Consultative" },
                { value: "permissive", label: "Permissive & Discretionary" },
            ],
        },
        {
            id: "leadership_3",
            text: "Would you describe your supervisor’s leadership style as effective?",
            type: "scale",
            options: [
                { value: "1", label: "It doesn’t work for the team" },
                { value: "2", label: "It rarely gets us the results we are looking for" },
                { value: "3", label: "It works sometimes" },
                { value: "4", label: "Most times it is effective" },
                { value: "5", label: "It is very effective" },
            ],
            scale: { minLabel: "Doesn't work", maxLabel: "Very effective" },
            subQuestions: [
                { id: 'leadership_3b', text: 'Please provide context', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "leadership_4",
            text: "Do you like your supervisor’s leadership style?",
            type: "scale",
            options: [
                { value: "1", label: "No I don’t" }, { value: "2", label: "I can tolerate it" }, { value: "3", label: "Sometimes I do" }, { value: "4", label: "Yes I do" }, { value: "5", label: "I really like it" },
            ],
            scale: { minLabel: "No", maxLabel: "Really like it" },
            subQuestions: [
                { id: 'leadership_4b', text: 'Please provide context', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "leadership_5",
            text: "Does your team lead take time to teach you and provide guidance?",
            type: "scale",
            options: [
                { value: "1", label: "Never" }, { value: "2", label: "Rarely" }, { value: "3", label: "Occasionally" }, { value: "4", label: "Most times" }, { value: "5", label: "They enjoy it" },
            ],
            scale: { minLabel: "Never", maxLabel: "They enjoy it" },
        },
        {
            id: "leadership_6",
            text: "Is your team lead abusive?",
            type: "scale",
            options: [
                { value: "1", label: "Very abusive" }, { value: "2", label: "On certain occasions" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Very rarely" }, { value: "5", label: "Not at all" },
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
                { value: "1", label: "Not at all" }, { value: "2", label: "On rare occasions" }, { value: "3", label: "Sometimes" }, { value: "4", label: "Most times" }, { value: "5", label: "All the time" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "All the time" },
        },
        {
            id: "leadership_8",
            text: "Do you believe your supervisor has the capacity to lead?",
            type: "scale",
            options: [
                { value: "1", label: "Definitely not" }, { value: "2", label: "Limited capacity" }, { value: "3", label: "It is average" }, { value: "4", label: "Yes I do" }, { value: "5", label: "Most certainly" },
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
                { value: "1", label: "Not at all" }, { value: "2", label: "On few occasions" }, { value: "3", label: "It depends" }, { value: "4", label: "Yes" }, { value: "5", label: "Very approachable and responsive" },
            ],
            scale: { minLabel: "Not at all", maxLabel: "Very approachable" },
        },
        {
            id: "leadership_10",
            text: "Does your team lead allow you to disagree or express differences in opinions?",
            type: "scale",
            options: [
                { value: "1", label: "Absolutely not" },
                { value: "2", label: "Rarely" },
                { value: "3", label: "Sometimes" },
                { value: "4", label: "Yes they do" },
                { value: "5", label: "Most definitely" },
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
    title: "SUSTAINABILITY & LEGACY",
    questions: [
        {
            id: "sl_1",
            text: "How would you describe the career growth opportunities here?",
            type: "scale",
            options: [
                { value: "1", label: "It is non existent" },
                { value: "2", label: "I am not sure there are growth opportunities" },
                { value: "3", label: "There are only a few opportunities to grow" },
                { value: "4", label: "There are growth opportunities here" },
                { value: "5", label: "If you do well, you advance in you career for sure" },
            ],
            scale: { minLabel: "Non-existent", maxLabel: "Sure advancement" },
        },
        {
            id: "sl_2",
            text: "Does this work environment encourage you to build a long term career here?",
            type: "scale",
            options: [
                { value: "1", label: "Absolutely not" },
                { value: "2", label: "Not really" },
                { value: "3", label: "It depends, if I have options I won’t stay" },
                { value: "4", label: "Yes it does" },
                { value: "5", label: "Absolutely" },
            ],
            scale: { minLabel: "Absolutely not", maxLabel: "Absolutely" },
            subQuestions: [
                { id: 'sl_2b', text: 'Please explain why', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "sl_3",
            text: "Can you achieve your career and personal goals within this organisation?",
            type: "scale",
            options: [
                { value: "1", label: "Not at all" },
                { value: "2", label: "I have not thought about it" },
                { value: "3", label: "Some of my goals, yes" },
                { value: "4", label: "I believe so" },
                { value: "5", label: "Most definitely" },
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
                { value: "1", label: "I don’t talk about work" },
                { value: "2", label: "I am happy I am employed but I am not necessarily proud of the company" },
                { value: "3", label: "It depends on my mood on that particular day. Sometimes I am proud, sometimes I don’t care" },
                { value: "4", label: "I am proud of the company and the work we are doing" },
                { value: "5", label: "I am more of an ambassador. Everyone knows I represent the company with my full chest" },
            ],
            scale: { minLabel: "Don't talk about it", maxLabel: "Ambassador" },
            subQuestions: [
                { id: 'sl_4b', text: 'Please explain your reason', type: 'textarea', triggerValues: ['1', '2', '3', '4', '5'] }
            ]
        },
        {
            id: "sl_5",
            text: "Are there people within your team that the organisation cannot do without? If they leave there will be a huge vacuum.",
            type: "scale",
            options: [
                { value: "1", label: "There are some people that if they leave the impact will be huge" },
                { value: "2", label: "Only a few people" },
                { value: "3", label: "One or two people in my team have this effect" },
                { value: "4", label: "Not really" },
                { value: "5", label: "Not at all" },
            ],
            scale: { minLabel: "Huge impact", maxLabel: "Not at all" },
        },
        {
            id: "sl_6",
            text: "Are there things you want in your career that this organisation does not offer?",
            type: "scale",
            options: [
                { value: "1", label: "Too may things to count" },
                { value: "2", label: "A lot of things" },
                { value: "3", label: "There are a few things" },
                { value: "4", label: "Not too many things" },
                { value: "5", label: "None at all" },
            ],
            scale: { minLabel: "Too many things", maxLabel: "None at all" },
            subQuestions: [
                { id: 'sl_6b', text: 'Please what are the things that are missing?', type: 'textarea', triggerValues: ['1', '2', '3'] }
            ]
        },
        {
            id: "sl_7",
            text: "All our processes and procedures are properly documented so if people leave, their replacements are equipped with enough information to succeed.",
            type: "scale",
            options: [
                { value: "1", label: "Absolutely not" },
                { value: "2", label: "I am not sure" },
                { value: "3", label: "For some things, this is true" },
                { value: "4", label: "This is true for most things" },
                { value: "5", label: "Absolutely, everything is documented and the handover process is robust" },
            ],
            scale: { minLabel: "Absolutely not", maxLabel: "Absolutely" },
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
