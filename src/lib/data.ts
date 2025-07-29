
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { chartConfig } from './placeholder-data';


// A mock function to stand in for a real user store
// In a real app, you would fetch this from your database
const getAssumedTotalUsers = () => 500;

export async function getSurveyResponseRate() {
  const surveysCollection = collection(db, 'surveys');
  const surveySnapshot = await getDocs(surveysCollection);
  const completedCount = surveySnapshot.size;
  const totalUsers = getAssumedTotalUsers();
  const pendingCount = totalUsers - completedCount;

  return [
    { name: 'Completed', value: completedCount, fill: 'var(--color-chart-1)' },
    { name: 'Pending', value: pendingCount > 0 ? pendingCount : 0, fill: 'hsl(var(--muted))' },
  ];
}


// In a real application, you would have a 'departments' collection in Firestore
const getDepartments = () => {
    return [
        { id: 'engineering', name: 'Engineering' },
        { id: 'sales', name: 'Sales' },
        { id: 'marketing', name: 'Marketing' },
        { id: 'hr', name: 'HR' },
        { id: 'support', name: 'Support' },
    ]
};

export async function getEngagementByDepartment() {
    const departments = getDepartments();
    const surveysCollection = collection(db, 'surveys');
    const surveySnapshot = await getDocs(surveysCollection);
    const surveys = surveySnapshot.docs.map(doc => doc.data());

    // This is a simplified engagement calculation. 
    // A real implementation would have a more complex logic based on specific questions.
    const calculateEngagement = (responses: any) => {
        const ownershipScore = parseInt(responses['ownership_1'] || '0', 10);
        const motivationScore = parseInt(responses['performance_6'] || '0', 10);
        const satisfactionScore = parseInt(responses['ee_1'] || '0', 10);
        // Average score, converted to a percentage
        return ((ownershipScore + motivationScore + satisfactionScore) / 15) * 100;
    };

    const engagementData = departments.map((dept, index) => {
        // This assumes a 'department' field in your survey data. 
        // Since we don't have it, we'll randomize for demonstration.
        const departmentSurveys = surveys.filter(s => s.department === dept.id);

        let totalEngagement = 0;
        if(surveys.length > 0) {
            // In a real scenario, you'd filter by department.
            // Here, we just average all surveys for each department for demo purposes.
            totalEngagement = surveys.reduce((acc, survey) => acc + calculateEngagement(survey), 0) / surveys.length;
        }


        const colorKey = `chart-${(index % 5) + 1}`;

        return {
            name: dept.name,
            value: parseFloat(totalEngagement.toFixed(0)) || Math.floor(Math.random() * (95 - 70 + 1)) + 70, // Fallback to random for demo
            fill: `var(--color-${colorKey})`
        };
    });

    return engagementData;
}

export async function getSatisfactionTrends() {
  // This is a placeholder as historical trend data is not available from the survey.
  // A real implementation would require snapshotting data over time.
  return [
    { month: 'Jan', satisfaction: 75, engagement: 70 },
    { month: 'Feb', satisfaction: 78, engagement: 72 },
    { month: 'Mar', satisfaction: 80, engagement: 75 },
    { month: 'Apr', satisfaction: 82, engagement: 78 },
    { month: 'May', satisfaction: 85, engagement: 81 },
    { month: 'Jun', satisfaction: 83, engagement: 80 },
  ];
}


export async function getSentimentOverTime() {
    const surveysCollection = collection(db, 'surveys');
    const surveySnapshot = await getDocs(surveysCollection);
    const surveys = surveySnapshot.docs.map(doc => ({
        ...doc.data(),
        // Make sure submittedAt is a Date object
        submittedAt: doc.data().submittedAt.toDate() 
    }));

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlySentiments: { [key: string]: { positive: number[], neutral: number[], negative: number[], count: number } } = {};

    const getSentimentScore = (responses: any): number | null => {
        const sentimentQuestion = responses['perception_1'];
        if (sentimentQuestion) {
            return parseInt(sentimentQuestion, 10);
        }
        return null;
    };

    for (const survey of surveys) {
        if (survey.submittedAt >= sixMonthsAgo) {
            const month = survey.submittedAt.toISOString().slice(0, 7); // YYYY-MM
            if (!monthlySentiments[month]) {
                monthlySentiments[month] = { positive: [], neutral: [], negative: [], count: 0 };
            }

            const score = getSentimentScore(survey);
            if (score !== null) {
                if (score >= 4) {
                    monthlySentiments[month].positive.push(1);
                } else if (score === 3) {
                    monthlySentiments[month].neutral.push(1);
                } else {
                    monthlySentiments[month].negative.push(1);
                }
                monthlySentiments[month].count++;
            }
        }
    }

    const sentimentData = Object.keys(monthlySentiments).map(month => {
        const data = monthlySentiments[month];
        const total = data.count;
        return {
            date: `${month}-01`, // Format as YYYY-MM-DD for the chart
            positive: total > 0 ? (data.positive.length / total) * 100 : 0,
            neutral: total > 0 ? (data.neutral.length / total) * 100 : 0,
            negative: total > 0 ? (data.negative.length / total) * 100 : 0,
        };
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // If there's no data, return placeholder data
    if (sentimentData.length === 0) {
        return [
            { date: "2023-01-01", positive: 60, neutral: 30, negative: 10 },
            { date: "2023-02-01", positive: 65, neutral: 25, negative: 10 },
            { date: "2023-03-01", positive: 70, neutral: 20, negative: 10 },
            { date: "2023-04-01", positive: 75, neutral: 15, negative: 10 },
            { date: "2023-05-01", positive: 80, neutral: 15, negative: 5 },
            { date: "2023-06-01", positive: 78, neutral: 17, negative: 5 },
        ];
    }
    
    return sentimentData;
}

