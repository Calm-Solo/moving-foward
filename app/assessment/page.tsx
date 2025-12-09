"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/assessment/ProgressBar";
import { QuestionCard } from "@/components/assessment/QuestionCard";
import { RadioOption } from "@/components/assessment/RadioOption";
import { AssessmentNavigation } from "@/components/assessment/AssessmentNavigation";
import { getQuestions, extractUserTags, matchJobs } from "@/lib/assessment/engine";
import type { AssessmentAnswer } from "@/lib/assessment/types";

export default function AssessmentPage() {
  const router = useRouter();
  const questions = getQuestions();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<string | string[]>("");

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;

  useEffect(() => {
    const existingAnswer = answers.find(
      (a) => a.questionId === currentQuestion.id
    );
    if (existingAnswer) {
      setCurrentAnswer(existingAnswer.value);
    } else {
      setCurrentAnswer(currentQuestion.type === "multiple" ? [] : "");
    }
  }, [currentStep, currentQuestion, answers]);

  const handleAnswerChange = (value: string) => {
    if (currentQuestion.type === "multiple") {
      const currentValues = Array.isArray(currentAnswer)
        ? currentAnswer
        : [];
      if (currentValues.includes(value)) {
        setCurrentAnswer(currentValues.filter((v) => v !== value));
      } else {
        setCurrentAnswer([...currentValues, value]);
      }
    } else {
      setCurrentAnswer(value);
    }
  };

  const handleNext = () => {
    if (!currentAnswer || (Array.isArray(currentAnswer) && currentAnswer.length === 0)) {
      return;
    }

    const newAnswers = answers.filter(
      (a) => a.questionId !== currentQuestion.id
    );
    newAnswers.push({
      questionId: currentQuestion.id,
      value: currentAnswer,
    });

    setAnswers(newAnswers);

    if (isLastStep) {
      // Calculate results and redirect
      const userTags = extractUserTags(newAnswers);
      const results = matchJobs(userTags);
      
      // Store results in sessionStorage for results page
      sessionStorage.setItem(
        "assessmentResults",
        JSON.stringify({ results, userTags, answers: newAnswers })
      );
      
      router.push("/results");
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isChecked = (value: string) => {
    if (Array.isArray(currentAnswer)) {
      return currentAnswer.includes(value);
    }
    return currentAnswer === value;
  };

  return (
    <div className="container mx-auto min-h-screen px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <ProgressBar current={currentStep + 1} total={questions.length} />

        <div className="mt-12">
          <QuestionCard question={currentQuestion.question}>
            {currentQuestion.options.map((option) => (
              <RadioOption
                key={option.value}
                value={option.value}
                label={option.label}
                checked={isChecked(option.value)}
                onChange={() => handleAnswerChange(option.value)}
              />
            ))}
          </QuestionCard>

          <AssessmentNavigation
            onBack={handleBack}
            onNext={handleNext}
            canGoBack={currentStep > 0}
            canGoNext={
              currentAnswer !== "" &&
              (!Array.isArray(currentAnswer) || currentAnswer.length > 0)
            }
            isLastStep={isLastStep}
          />
        </div>
      </div>
    </div>
  );
}
