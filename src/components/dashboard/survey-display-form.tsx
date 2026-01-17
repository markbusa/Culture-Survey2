
"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { submitSurveyAction } from "@/lib/actions";
import { demographicQuestions, intervieweeInfoQuestions, interviewerCommentQuestion, SurveyPillar, SurveyQuestion, surveyPillars, MetadataField } from "@/lib/survey-questions";

type SurveyTemplate = {
    id: string;
    name: string;
    pillars: SurveyPillar[];
    metadataFields: MetadataField[];
}

const getAllQuestions = (pillars: SurveyPillar[], demographics: SurveyQuestion[], intervieweeInfo: SurveyQuestion[], interviewerComment: SurveyQuestion) => {
    return [
        ...intervieweeInfo,
        ...demographics,
        ...pillars.flatMap(p => p.questions),
        interviewerComment,
    ].flatMap(q => [q, ...(q.subQuestions || [])]) as SurveyQuestion[];
};


// A utility to generate a dynamic schema from the survey questions
const generateSchema = (questions: SurveyQuestion[]) => {
  const shape: { [key: string]: z.ZodTypeAny } = {};

  questions.forEach((q) => {
    switch (q.type) {
      case "scale":
      case "radio":
        shape[q.id] = z.string().optional();
        break;
      case "text":
      case "textarea":
        shape[q.id] = z.string().optional();
        break;
      case "checkbox":
          shape[q.id] = z.array(z.string()).optional();
          break;
      case "multi-text":
        shape[q.id] = z.array(z.string()).optional();
        break;
    }
    if(q.id === 'intervieweeName') {
        shape[q.id] = z.string().min(1, { message: "Interviewee name is required." });
    }
  });
  
  shape['templateId'] = z.string();
  shape['templateName'] = z.string();

  return z.object(shape);
};

export function SurveyDisplayForm({ template }: { template: SurveyTemplate }) {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const allQuestions = React.useMemo(() => {
    const pillarsToUse = template.id === 'default' ? surveyPillars : template.pillars;
    return getAllQuestions(pillarsToUse, demographicQuestions, intervieweeInfoQuestions, interviewerCommentQuestion);
  }, [template]);

  const formSchema = React.useMemo(() => {
    return generateSchema(allQuestions);
  }, [allQuestions]);

  const defaultValues = React.useMemo(() => {
    const values: Record<string, any> = {
        templateId: template.id,
        templateName: template.name,
    };
    allQuestions.forEach(q => {
        values[q.id] = q.type === 'checkbox' || q.type === 'multi-text' ? [] : '';
    });
    return values;
  }, [template.id, template.name, allQuestions]);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues,
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitSurveyAction(data);
      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Survey Submitted!",
          description: "Thank you for your valuable feedback.",
        });
        form.reset();
        router.push('/dashboard/survey/submissions');
      }
    } catch (error) {
       toast({
          title: "Error",
          description: "An unexpected error occurred.",
          variant: "destructive",
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  const renderQuestion = (question: SurveyQuestion) => {
    const scaleOptions = [
        { value: "1", label: "1" },
        { value: "2", label: "2" },
        { value: "3", label: "3" },
        { value: "4", label: "4" },
        { value: "5", label: "5" },
    ];

    switch (question.type) {
      case "scale":
        return (
          <>
            <div className="flex justify-between px-1 text-xs text-muted-foreground">
              <span>{question.scale?.minLabel ?? 'Low'}</span>
              <span>{question.scale?.maxLabel ?? 'High'}</span>
            </div>
            <div className="grid grid-cols-5 gap-2 rounded-lg border bg-background p-4">
              {(question.options || scaleOptions).map((option) => (
                <FormItem
                  key={option.value}
                  className="flex flex-col items-center justify-center space-y-2"
                >
                  <FormControl>
                    <RadioGroupItem value={option.value} />
                  </FormControl>
                  <FormLabel className="font-normal text-center text-sm">{option.label}</FormLabel>
                </FormItem>
              ))}
            </div>
          </>
        );
      case "radio":
        return (
            <>
                {question.options?.map(option => (
                    <FormItem key={option.value} className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                            <RadioGroupItem value={option.value} />
                        </FormControl>
                        <FormLabel className="font-normal">{option.label}</FormLabel>
                    </FormItem>
                ))}
            </>
        )
      case "textarea":
        return <Textarea placeholder="Your response..." />;
       case "text":
        return <Input placeholder="Your response..." />;
      case 'checkbox':
        return (
            <div className="space-y-2">
                {question.options?.map(option => (
                    <FormField
                        key={option.value}
                        control={form.control}
                        name={question.id as any}
                        render={({ field }) => {
                            const fieldValue = field.value as string[] | undefined || [];
                            return (
                                <FormItem key={option.value} className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                        <Checkbox
                                            checked={fieldValue.includes(option.value)}
                                            onCheckedChange={(checked) => {
                                                const newValues = checked
                                                    ? [...fieldValue, option.value]
                                                    : fieldValue.filter(
                                                        (value) => value !== option.value
                                                      );
                                                field.onChange(newValues);
                                            }}
                                        />
                                    </FormControl>
                                    <FormLabel className="font-normal">{option.label}</FormLabel>
                                </FormItem>
                            )
                        }}
                    />
                ))}
            </div>
        )
      default:
        return null;
    }
  };

  const renderSubQuestion = (subQuestion: SurveyQuestion, parentId: string) => {
    const parentValue = form.watch(parentId as any);
    if (!subQuestion.triggerValues.includes(parentValue)) return null;

     return (
        <FormField
            control={form.control}
            name={subQuestion.id as any}
            key={subQuestion.id}
            render={({ field }) => (
                <FormItem className="mt-4 rounded-md border bg-muted/50 p-4">
                    <FormLabel>{subQuestion.text}</FormLabel>
                    <FormControl>
                       {subQuestion.type === 'multi-text' ? (
                            <div className="space-y-2">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <Input
                                        key={index}
                                        placeholder={`Response ${index + 1}`}
                                        className="bg-background"
                                        value={(field.value && field.value[index]) || ''}
                                        onChange={e => {
                                            const newValues = Array.from({ length: 3 }, (_, i) => (field.value?.[i] || ''));
                                            newValues[index] = e.target.value;
                                            field.onChange(newValues);
                                        }}
                                    />
                                ))}
                            </div>
                       ) : (
                           <Textarea {...field} placeholder="Please explain..." />
                       )}
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
  }

  const renderInfoField = (question: SurveyQuestion) => {
      const metadataField = template.metadataFields.find(mf => mf.id === question.id);
      const hasOptions = metadataField && metadataField.options.length > 0;

      return (
        <FormField
            control={form.control}
            key={question.id}
            name={question.id as any}
            render={({ field }) => (
                <FormItem>
                <FormLabel className="text-base">{question.text}</FormLabel>
                {hasOptions ? (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder={`Select ${question.text}...`} />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {metadataField.options.map(option => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                ) : (
                    <FormControl>
                        <Input placeholder="Your response..." {...field} />
                    </FormControl>
                )}
                <FormMessage />
                </FormItem>
            )}
        />
      )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Interviewee Information</CardTitle>
            <CardDescription>
              This information is for tracking and reporting purposes.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-3">
            {intervieweeInfoQuestions.map(q => renderInfoField(q))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
            <CardDescription>
              This information helps us analyze feedback across different groups.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            {demographicQuestions.map(q => (
                 <FormField
                    control={form.control}
                    key={q.id}
                    name={q.id as any}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">{q.text}</FormLabel>
                        <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="flex flex-col space-y-1"
                            >
                                {renderQuestion(q)}
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
            ))}
          </CardContent>
        </Card>

        <Accordion type="multiple" className="w-full space-y-4" defaultValue={(template.pillars || []).map(p => `item-${p.id}`)}>
          {(template.pillars || []).map((pillar) => (
            <AccordionItem value={`item-${pillar.id}`} key={pillar.id} className="rounded-lg border bg-card px-4 shadow-sm">
              <AccordionTrigger className="text-xl font-headline font-semibold">
                {pillar.title}
              </AccordionTrigger>
              <AccordionContent className="space-y-8 pt-4">
                {pillar.questions.map((q) => (
                   <FormField
                    control={form.control}
                    key={q.id}
                    name={q.id as any}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base">{q.text}</FormLabel>
                        <FormControl>
                            {q.type === 'multi-text' ? (
                                <div className="p-1 space-y-2">
                                    {Array.from({ length: 3 }).map((_, index) => (
                                        <Input
                                            key={index}
                                            placeholder={`Response ${index + 1}`}
                                            value={(field.value && field.value[index]) || ''}
                                            onChange={e => {
                                                const newValues = Array.from({ length: 3 }, (_, i) => (field.value?.[i] || ''));
                                                newValues[index] = e.target.value;
                                                field.onChange(newValues);
                                            }}
                                        />
                                    ))}
                                </div>
                            ) : q.type === 'scale' || q.type === 'radio' ? (
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    value={field.value}
                                    className="flex flex-col space-y-1"
                                >
                                    {renderQuestion(q)}
                                </RadioGroup>
                            ) : (
                                <div className="p-1">
                                    {renderQuestion(q) && React.cloneElement(renderQuestion(q) as React.ReactElement, { ...field })}
                                </div>
                            )}
                        </FormControl>
                        <FormMessage />
                        {q.subQuestions?.map(sq => renderSubQuestion(sq as SurveyQuestion, q.id))}
                      </FormItem>
                    )}
                  />
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <Card>
          <CardHeader>
            <CardTitle>Interviewer's Comment</CardTitle>
          </CardHeader>
          <CardContent>
             <FormField
                control={form.control}
                name={interviewerCommentQuestion.id as any}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">{interviewerCommentQuestion.text}</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Add any final comments here..." {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="accent" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Survey'}
          </Button>
        </div>
      </form>
    </Form>
  );
}

