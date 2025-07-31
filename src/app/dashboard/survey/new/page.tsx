

import { SurveyBuilder } from "@/components/dashboard/survey-builder";

export default async function NewSurveyPage() {
    // Since authentication is removed, we default to the super-admin view
    // which allows creating new surveys.
    return (
        <SurveyBuilder />
    );
}
