import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { QuizRunner } from "@/components/Quiz";
import { Button } from "@/components/ui/button";
import { fetchFinalQuestions, fetchProgress, submitFinalTest } from "@/lib/api";

export const Route = createFileRoute("/_authenticated/final")({
  head: () => ({
    meta: [
      { title: "Final assessment — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "A 50-question final assessment covering all five units of the course.",
      },
      { property: "og:title", content: "Final assessment — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Clear it to earn your verifiable certificate." },
    ],
  }),
  component: FinalTest,
});

function FinalTest() {
  const queryClient = useQueryClient();
  const { data: progress } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });
  const {
    data: questions,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["finalQuestions"],
    queryFn: fetchFinalQuestions,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });

  if (isLoading)
    return (
      <div className="grid place-items-center py-24 text-subtle">
        <Loader2 className="size-6 animate-spin" />
      </div>
    );

  if (error || !questions?.length)
    return (
      <div className="surface mx-auto max-w-md p-7 text-center">
        <h1 className="text-lg font-bold">Final assessment locked</h1>
        <p className="mt-2 text-sm text-subtle">
          {error instanceof Error
            ? error.message
            : "Pass all five unit tests to unlock the final assessment."}
        </p>
        <Link to="/dashboard" className="mt-5 inline-block">
          <Button variant="outline" className="rounded-xl">
            Back to dashboard
          </Button>
        </Link>
      </div>
    );

  return (
    <QuizRunner
      title="Final assessment"
      subtitle="50 questions drawn from all five units"
      questions={questions}
      minutes={60}
      passMark={progress?.final_pass_mark ?? 30}
      onSubmit={async (answers) => {
        const result = await submitFinalTest(answers);
        await queryClient.invalidateQueries({ queryKey: ["progress"] });
        await queryClient.invalidateQueries({ queryKey: ["notifications"] });
        await queryClient.invalidateQueries({ queryKey: ["certificate"] });
        return result;
      }}
      reviewLink={(attemptId) => (
        <Link to="/review/final/$attempt" params={{ attempt: attemptId }}>
          <Button className="rounded-xl">Review answers</Button>
        </Link>
      )}
    />
  );
}
