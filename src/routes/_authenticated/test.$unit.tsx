import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { QuizRunner } from "@/components/Quiz";
import { Button } from "@/components/ui/button";
import { fetchProgress, fetchTestQuestions, submitUnitTest } from "@/lib/api";
import { getUnit } from "@/content";

export const Route = createFileRoute("/_authenticated/test/$unit")({
  head: () => ({
    meta: [
      { title: "Unit test — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { name: "description", content: "A randomised 25-question test for this unit." },
      { property: "og:title", content: "Unit test — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Pass this test to unlock the next unit." },
    ],
  }),
  component: UnitTest,
});

function UnitTest() {
  const { unit } = Route.useParams();
  const unitId = Number(unit);
  const info = getUnit(unitId);
  const queryClient = useQueryClient();

  const { data: progress } = useQuery({ queryKey: ["progress"], queryFn: fetchProgress });
  const {
    data: questions,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["testQuestions", unitId],
    queryFn: () => fetchTestQuestions(unitId),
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
        <h1 className="text-lg font-bold">Test unavailable</h1>
        <p className="mt-2 text-sm text-subtle">
          {error instanceof Error ? error.message : "No questions could be loaded for this unit."}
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
      title={`Unit ${unitId} test`}
      subtitle={info ? info.title : `Unit ${unitId}`}
      questions={questions}
      minutes={30}
      passMark={progress?.unit_pass_mark ?? 15}
      onSubmit={async (answers) => {
        const result = await submitUnitTest(unitId, answers);
        await queryClient.invalidateQueries({ queryKey: ["progress"] });
        await queryClient.invalidateQueries({ queryKey: ["notifications"] });
        return result;
      }}
      reviewLink={(attemptId) => (
        <Link to="/review/unit/$attempt" params={{ attempt: attemptId }}>
          <Button className="rounded-xl">Review answers</Button>
        </Link>
      )}
    />
  );
}
