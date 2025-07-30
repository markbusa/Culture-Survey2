
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, GripVertical, Trash2, Edit, Check, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "../ui/textarea";
import { saveSurveyTemplateAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";


// Types
type QuestionType = "scale" | "text" | "textarea" | "radio" | "checkbox";

interface Question {
  id: string;
  text: string;
  type: QuestionType;
}

interface Pillar {
  id: string;
  title: string;
  questions: Question[];
}

interface Survey {
  name: string;
  pillars: Pillar[];
}

const QuestionEditor = ({ question, onSave, onCancel }: { question: Question; onSave: (q: Question) => void; onCancel: () => void }) => {
    const [text, setText] = useState(question.text);
    const [type, setType] = useState<QuestionType>(question.type);

    const handleSave = () => {
        onSave({ ...question, text, type });
    };

    return (
        <div className="space-y-4 rounded-md border bg-background p-4">
            <Textarea 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="Enter question text..."
                className="text-base"
            />
            <Select value={type} onValueChange={(v: QuestionType) => setType(v)}>
                <SelectTrigger>
                    <SelectValue placeholder="Select question type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="scale">Scale (Likert)</SelectItem>
                    <SelectItem value="text">Text (Single Line)</SelectItem>
                    <SelectItem value="textarea">Text (Multi-line)</SelectItem>
                    <SelectItem value="radio">Radio (Single Choice)</SelectItem>
                    <SelectItem value="checkbox">Checkbox (Multiple Choice)</SelectItem>
                </SelectContent>
            </Select>
            <div className="flex justify-end gap-2">
                <Button variant="ghost" size="icon" onClick={onCancel}><X className="h-4 w-4"/></Button>
                <Button variant="ghost" size="icon" onClick={handleSave}><Check className="h-4 w-4"/></Button>
            </div>
        </div>
    );
};


const PillarEditor = ({ pillar, onUpdatePillar, onRemovePillar }: { pillar: Pillar; onUpdatePillar: (p: Pillar) => void; onRemovePillar: (id: string) => void; }) => {
    const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);

    const handleAddQuestion = () => {
        const newQuestion: Question = { id: `q_${Date.now()}`, text: "", type: "text" };
        onUpdatePillar({ ...pillar, questions: [...pillar.questions, newQuestion] });
        setEditingQuestionId(newQuestion.id);
    };

    const handleUpdateQuestion = (updatedQuestion: Question) => {
        const updatedQuestions = pillar.questions.map(q => q.id === updatedQuestion.id ? updatedQuestion : q);
        onUpdatePillar({ ...pillar, questions: updatedQuestions });
        setEditingQuestionId(null);
    };

    const handleRemoveQuestion = (questionId: string) => {
        const updatedQuestions = pillar.questions.filter(q => q.id !== questionId);
        onUpdatePillar({ ...pillar, questions: updatedQuestions });
    };

    const handlePillarTitleChange = (newTitle: string) => {
        onUpdatePillar({ ...pillar, title: newTitle });
    }

    return (
        <AccordionItem value={pillar.id} key={pillar.id} className="rounded-lg border bg-card shadow-sm overflow-hidden">
            <CardHeader className="p-0">
                <AccordionTrigger className="flex items-center gap-2 p-4 text-xl font-headline font-semibold">
                    <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                    <Input 
                        value={pillar.title} 
                        onChange={(e) => handlePillarTitleChange(e.target.value)}
                        className="text-xl font-headline font-semibold border-none shadow-none focus-visible:ring-0 p-0 h-auto"
                        placeholder="Pillar Title"
                    />
                     <Button variant="ghost" size="icon" onClick={() => onRemovePillar(pillar.id)} className="mr-4 hover:bg-destructive/10"><Trash2 className="h-4 w-4 text-destructive"/></Button>
                </AccordionTrigger>
            </CardHeader>
            <AccordionContent className="space-y-4 p-4 pt-0">
                {pillar.questions.map(q => (
                    <div key={q.id} className="flex items-center gap-2 group">
                       <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab invisible group-hover:visible" />
                       <div className="flex-1">
                            {editingQuestionId === q.id ? (
                                <QuestionEditor 
                                    question={q} 
                                    onSave={handleUpdateQuestion} 
                                    onCancel={() => setEditingQuestionId(null)}
                                />
                            ) : (
                                <div className="flex items-center justify-between rounded-md border bg-background p-4">
                                    <span className="text-muted-foreground">{q.text || <i className="text-destructive">Empty question</i>}</span>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="icon" onClick={() => setEditingQuestionId(q.id)}><Edit className="h-4 w-4"/></Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleRemoveQuestion(q.id)}><Trash2 className="h-4 w-4 text-destructive"/></Button>
                                    </div>
                                </div>
                            )}
                       </div>
                    </div>
                ))}
                 <Button variant="outline" onClick={handleAddQuestion} className="mt-4">
                    <Plus className="mr-2 h-4 w-4" /> Add Question
                </Button>
            </AccordionContent>
        </AccordionItem>
    );
};


export function SurveyBuilder() {
    const [survey, setSurvey] = useState<Survey>({
        name: "New Culture Audit",
        pillars: [],
    });
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();
    const router = useRouter();

    const handleAddPillar = () => {
        const newPillar: Pillar = { id: `p_${Date.now()}`, title: "New Pillar", questions: [] };
        setSurvey(prev => ({ ...prev, pillars: [...prev.pillars, newPillar] }));
    };

    const handleUpdatePillar = (updatedPillar: Pillar) => {
        setSurvey(prev => ({
            ...prev,
            pillars: prev.pillars.map(p => p.id === updatedPillar.id ? updatedPillar : p)
        }));
    };
    
    const handleRemovePillar = (pillarId: string) => {
        setSurvey(prev => ({
            ...prev,
            pillars: prev.pillars.filter(p => p.id !== pillarId)
        }));
    };

    const handleSaveSurvey = async () => {
        setIsSaving(true);
        const result = await saveSurveyTemplateAction(survey);
        setIsSaving(false);

        if (result.error) {
            toast({
                title: "Error",
                description: result.error,
                variant: "destructive",
            });
        } else {
            toast({
                title: "Survey Saved!",
                description: `The survey "${survey.name}" has been saved successfully.`,
            });
            // Optionally, redirect or clear the form
             setSurvey({ name: "New Culture Audit", pillars: [] });
             router.push('/dashboard/survey/submissions');
        }
    };

    // Open the first pillar by default if it exists
    const defaultAccordionValue = survey.pillars.length > 0 ? [survey.pillars[0].id] : [];


    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Create a New Survey</CardTitle>
                    <CardDescription>
                        Build a new culture audit by defining pillars and adding questions.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Input 
                        placeholder="Enter survey name" 
                        value={survey.name}
                        onChange={(e) => setSurvey(prev => ({ ...prev, name: e.target.value }))}
                        className="text-2xl font-bold font-headline h-12"
                    />
                </CardContent>
            </Card>

            <Accordion type="multiple" className="w-full space-y-4" defaultValue={defaultAccordionValue}>
                {survey.pillars.map(p => (
                    <PillarEditor 
                        key={p.id} 
                        pillar={p} 
                        onUpdatePillar={handleUpdatePillar}
                        onRemovePillar={handleRemovePillar}
                    />
                ))}
            </Accordion>
            
            <div className="flex justify-between items-center">
                 <Button onClick={handleAddPillar} variant="outline">
                    <Plus className="mr-2 h-4 w-4" /> Add Pillar
                </Button>
                <Button variant="accent" size="lg" onClick={handleSaveSurvey} disabled={isSaving}>
                    {isSaving ? 'Saving...' : 'Save Survey'}
                </Button>
            </div>
        </div>
    );
}

