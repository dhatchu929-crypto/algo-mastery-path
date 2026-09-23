import { createFileRoute } from "@tanstack/react-router";

import { AttemptReview } from "@/components/AttemptReview";

export const Route = createFileRoute("/_authenticated/review/final/$attempt")({
  head: () => ({
    meta: [
      { title: "Final assessment review — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "See your answers alongside the correct answers for your final assessment.",
      },
      {
        property: "og:title",
        content: "Final assessment review — DESIGN AND ANALYSIS OF ALGORITHMS",
      },
      { property: "og:description", content: "Question-by-question review of your final attempt." },
    ],
  }),
  component: FinalReview,
});

function FinalReview() {
  const { attempt } = Route.useParams();
  return <AttemptReview attemptId={attempt} isFinal={true} />;
}
