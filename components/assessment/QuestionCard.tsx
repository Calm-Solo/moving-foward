interface QuestionCardProps {
  question: string;
  children: React.ReactNode;
}

export function QuestionCard({ question, children }: QuestionCardProps) {
  return (
    <div className="w-full max-w-2xl">
      <h2 className="mb-6 text-2xl font-semibold text-gray-900">{question}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
