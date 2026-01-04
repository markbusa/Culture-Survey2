
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plus, GripVertical, Trash2, Edit, Check, X, BookPlus, Tags, UserRoundCog } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "../ui/textarea";
import { saveSurveyTemplateAction, updateSurveyTemplateAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { 
    SurveyPillar as DefaultPillar, 
    surveyPillars as defaultPillars, 
    SurveyQuestion as DefaultQuestion,
    MetadataField,
    defaultMetadataFields
} from "@/lib/survey-questions";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import { Checkbox } from "../ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Badge } from "../ui/badge";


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
  id?: string;
  name: string;
  pillars: Pillar[];
  metadataFields: MetadataField[];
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

const QuestionBankDialog = ({ onAddQuestions }: { onAddQuestions: (questions: Question[]) => void }) => {
    const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);

    const handleSelectQuestion = (question: DefaultQuestion, isSelected: boolean) => {
        const questionToAdd: Question = {
            id: question.id,
            text: question.text,
            type: question.type,
        };
        if (isSelected) {
            setSelectedQuestions(prev => [...prev, questionToAdd]);
        } else {
            setSelectedQuestions(prev => prev.filter(q => q.id !== questionToAdd.id));
        }
    };

    const handleAdd = () => {
        onAddQuestions(selectedQuestions);
        setSelectedQuestions([]);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">
                    <BookPlus className="mr-2 h-4 w-4" /> Add from Question Bank
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Select Questions from Bank</DialogTitle>
                </DialogHeader>
                <ScrollArea className="h-[60vh] pr-6">
                    <div className="space-y-6">
                        {defaultPillars.map(pillar => (
                            <div key={pillar.id}>
                                <h3 className="mb-2 font-semibold text-lg font-headline">{pillar.title}</h3>
                                <div className="space-y-2">
                                    {pillar.questions.map(question => (
                                        <div key={question.id} className="flex items-center space-x-2 rounded-md border p-3">
                                            <Checkbox
                                                id={`cb-${question.id}`}
                                                onCheckedChange={(checked) => handleSelectQuestion(question, checked as boolean)}
                                                checked={selectedQuestions.some(q => q.id === question.id)}
                                            />
                                            <label htmlFor={`cb-${question.id}`} className="flex-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                {question.text}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
                <div className="flex justify-end">
                    <Button onClick={handleAdd} disabled={selectedQuestions.length === 0}>
                        Add {selectedQuestions.length} Question{selectedQuestions.length !== 1 && 's'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

const PillarEditor = ({ pillar, onUpdatePillar, onRemovePillar }: { pillar: Pillar; onUpdatePillar: (p: Pillar) => void; onRemovePillar: (id: string) => void; }) => {
    const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);

    const handleAddCustomQuestion = () => {
        const newQuestion: Question = { id: `q_${Date.now()}`, text: "", type: "text" };
        onUpdatePillar({ ...pillar, questions: [...pillar.questions, newQuestion] });
        setEditingQuestionId(newQuestion.id);
    };

    const handleAddFromBank = (questionsToAdd: Question[]) => {
        onUpdatePillar({ ...pillar, questions: [...pillar.questions, ...questionsToAdd] });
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
            <div className="flex items-center gap-2 p-4 hover:bg-muted/50 transition-colors">
                <AccordionTrigger className="flex items-center gap-2 text-xl font-headline font-semibold flex-1 p-0 hover:no-underline">
                    <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                    <Input
                        value={pillar.title}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => handlePillarTitleChange(e.target.value)}
                        className="text-xl font-headline font-semibold border-none shadow-none focus-visible:ring-0 p-0 h-auto bg-transparent"
                        placeholder="Pillar Title"
                    />
                </AccordionTrigger>
                <Button variant="ghost" size="icon" onClick={() => onRemovePillar(pillar.id)} className="hover:bg-destructive/10"><Trash2 className="h-4 w-4 text-destructive" /></Button>
            </div>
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
                 <div className="mt-4 flex gap-2">
                    <Button variant="outline" onClick={handleAddCustomQuestion}>
                        <Plus className="mr-2 h-4 w-4" /> Add Custom Question
                    </Button>
                    <QuestionBankDialog onAddQuestions={handleAddFromBank} />
                 </div>
            </AccordionContent>
        </AccordionItem>
    );
};

const MetadataEditor = ({ metadataFields, onUpdate }: { metadataFields: MetadataField[], onUpdate: (fields: MetadataField[]) => void }) => {
    const [inputValue, setInputValue] = useState<Record<string, string>>({});

    const handleAddOption = (fieldId: string) => {
        const value = inputValue[fieldId]?.trim();
        if (!value) return;

        const updatedFields = metadataFields.map(field => {
            if (field.id === fieldId) {
                if (!field.options.includes(value)) {
                    return { ...field, options: [...field.options, value] };
                }
            }
            return field;
        });
        onUpdate(updatedFields);
        setInputValue(prev => ({ ...prev, [fieldId]: '' }));
    };

    const handleRemoveOption = (fieldId: string, optionToRemove: string) => {
        const updatedFields = metadataFields.map(field => {
            if (field.id === fieldId) {
                return { ...field, options: field.options.filter(opt => opt !== optionToRemove) };
            }
            return field;
        });
        onUpdate(updatedFields);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><UserRoundCog /> Survey Metadata</CardTitle>
                <CardDescription>
                    Define selectable options for key interviewee information. These will appear as dropdowns in the survey.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {metadataFields.map(field => (
                    <div key={field.id} className="space-y-2">
                        <label className="font-medium">{field.label}</label>
                        <div className="flex gap-2">
                            <Input
                                placeholder={`Add an option for ${field.label}...`}
                                value={inputValue[field.id] || ''}
                                onChange={e => setInputValue(prev => ({ ...prev, [field.id]: e.target.value }))}
                                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddOption(field.id))}
                            />
                            <Button onClick={() => handleAddOption(field.id)}>Add</Button>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                            {field.options.map(option => (
                                <Badge key={option} variant="secondary">
                                    {option}
                                    <button onClick={() => handleRemoveOption(field.id, option)} className="ml-2 rounded-full p-0.5 hover:bg-background/50">
                                        <X className="h-3 w-3"/>
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};


export function SurveyBuilder({ initialData }: { initialData?: Survey }) {
    const [survey, setSurvey] = useState<Survey>(initialData || {
        name: "New Culture Audit",
        pillars: [],
        metadataFields: JSON.parse(JSON.stringify(defaultMetadataFields)), // Deep copy
    });
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();
    const router = useRouter();
    const isEditMode = !!initialData;

    useEffect(() => {
        if(initialData) {
            setSurvey(initialData);
        }
    }, [initialData]);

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

    const handleUpdateMetadata = (fields: MetadataField[]) => {
        setSurvey(prev => ({ ...prev, metadataFields: fields }));
    };


    const handleSaveSurvey = async () => {
        setIsSaving(true);
        setError(null);

        const { id, ...surveyDataToSave } = survey;

        try {
            const result = isEditMode && id
                ? await updateSurveyTemplateAction(id, surveyDataToSave)
                : await saveSurveyTemplateAction(surveyDataToSave);

            if (result.error) {
                setError(result.error);
                toast({
                    title: `Error ${isEditMode ? 'Updating' : 'Saving'} Survey`,
                    description: result.error,
                    variant: "destructive",
                });
            } else {
                toast({
                    title: `Survey ${isEditMode ? 'Updated' : 'Saved'}!`,
                    description: `The survey "${survey.name}" has been ${isEditMode ? 'updated' : 'saved'} successfully.`,
                });
                router.push('/dashboard/survey/surveys');
            }
        } catch (e) {
             const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
             setError(errorMessage);
             toast({
                title: `Save Failed`,
                description: errorMessage,
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

    // Open the first pillar by default if it exists
    const defaultAccordionValue = survey.pillars.length > 0 ? [survey.pillars[0].id] : [];


    return (
        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>{isEditMode ? "Edit Survey" : "Create a New Survey"}</CardTitle>
                    <CardDescription>
                        {isEditMode ? `You are editing the "${survey.name}" survey.` : "Build a new culture audit by defining metadata, pillars, and questions."}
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

            <MetadataEditor metadataFields={survey.metadataFields} onUpdate={handleUpdateMetadata} />

            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Save Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <Accordion type="multiple" className="w-full space-y-4" defaultValue={defaultAccordionValue} key={survey.id}>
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
                    {isSaving ? 'Saving...' : (isEditMode ? 'Update Survey' : 'Save Survey')}
                </Button>
            </div>
        </div>
    );
}
