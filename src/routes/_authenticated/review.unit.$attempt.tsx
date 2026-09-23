import { createFileRoute } from "@tanstack/react-router";

import { AttemptReview } from "@/components/AttemptReview";

export const Route = createFileRoute("/_authenticated/review/unit/$attempt")({
  head: () => ({
    meta: [
      { title: "Unit test review — DESIGN AND ANALYSIS OF ALGORITHMS" },
      {
        name: "description",
        content: "See your answers alongside the correct answers for this unit test attempt.",
      },
      { property: "og:title", content: "Unit test review — DESIGN AND ANALYSIS OF ALGORITHMS" },
      { property: "og:description", content: "Question-by-question review of your attempt." },
    ],
  }),
  component: UnitReview,
});

function UnitReview() {
  const { attempt } = Route.useParams();
  return <AttemptReview attemptId={attempt} isFinal={false} />;
}
