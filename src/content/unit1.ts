import type { Topic } from "./types";

export const unit1: Topic[] = [
  {
    slug: "algorithm-analysis",
    unit: 1,
    title: "Algorithm Analysis",
    intro:
      "Before we can say one algorithm is better than another, we need a fair way to measure them. Algorithm analysis gives us that language.",
    definition:
      "Algorithm analysis is the study of how much time and memory an algorithm needs, expressed as a function of the size of its input.",
    explanation: [
      "An algorithm is a finite, unambiguous sequence of steps that turns an input into a desired output. Two algorithms can solve the same problem and still behave very differently: one may finish in a second on a million items while the other takes hours.",
      "We do not measure algorithms with a stopwatch, because the result would depend on the computer, the language and even the mood of the operating system. Instead we count how many times the most frequent operation runs, and we describe that count as a function of the input size n.",
      "Because we care about large inputs, we keep only the fastest-growing part of that function. An algorithm that performs 3n^2 + 5n + 2 steps is simply called quadratic: for large n the n^2 term decides everything.",
      "We usually study three cases. The best case is the luckiest input, the worst case is the most unfavourable input, and the average case assumes some probability distribution over inputs. The worst case is the most useful in practice because it is a guarantee.",
    ],
    keyConcepts: [
      "Input size n — the number that describes how big the instance is.",
      "Basic operation — the operation that dominates the running time (a comparison in sorting, a multiplication in matrix work).",
      "Order of growth — how the count rises as n rises.",
      "Best, worst and average case analysis.",
      "Time efficiency and space efficiency are analysed separately.",
    ],
    steps: [
      "Decide what the input size n represents.",
      "Identify the basic operation.",
      "Check whether the count depends only on n or also on the particular input.",
      "Write a sum or a recurrence for the number of basic operations.",
      "Simplify the result and state its order of growth.",
    ],
    pseudocode:
      "ALGORITHM MaxElement(A[0..n-1])\n  max <- A[0]\n  for i <- 1 to n-1 do\n    if A[i] > max then      // basic operation\n      max <- A[i]\n  return max",
    example: {
      title: "Counting the comparisons in MaxElement",
      dryRun: [
        "Input size n is the number of array elements.",
        "The basic operation is the comparison A[i] > max.",
        "The loop runs for i = 1, 2, ..., n-1, so the comparison happens exactly n-1 times.",
        "C(n) = n - 1 for every input, so best, worst and average cases coincide.",
        "Order of growth: C(n) is in Theta(n) — the algorithm is linear.",
      ],
    },
    time: "MaxElement: Theta(n) in all cases.",
    space: "Theta(1) extra space — only the variables max and i are stored.",
    important: [
      "Constants and lower-order terms are dropped in asymptotic analysis.",
      "Worst-case analysis gives a guarantee; average-case needs an input distribution.",
      "A faster order of growth beats clever micro-optimisation as soon as n is large.",
    ],
    mistakes: [
      "Counting lines of code instead of executed operations.",
      "Assuming the worst case and average case are always the same (they differ for quick sort).",
      "Forgetting that an inner loop may depend on the outer loop variable.",
    ],
    practice: [
      "Count the basic operations of a nested loop where j runs from i to n-1.",
      "Explain why order of growth matters more than constant factors for large n.",
      "Give an algorithm whose best case and worst case differ, and justify both.",
    ],
  },
  {
    slug: "fundamentals-of-problem-solving",
    unit: 1,
    title: "Fundamentals of Algorithmic Problem Solving",
    intro:
      "Designing an algorithm is a process, not a flash of inspiration. This topic lists the stages that process goes through.",
    definition:
      "Algorithmic problem solving is the disciplined sequence of steps used to move from an informal problem statement to a correct, analysed and coded algorithm.",
    explanation: [
      "First, understand the problem completely: what exactly is the input, what exactly is the output, and which inputs are legal? Boundary instances such as an empty list or duplicate keys must be settled here.",
      "Second, decide on the computational means and whether you need an exact or an approximate solution. Some problems, like the travelling salesman problem, are so hard that an approximate answer is the sensible target.",
      "Third, choose a design technique — brute force, divide-and-conquer, greedy, dynamic programming, backtracking or branch-and-bound — and express the algorithm clearly, usually in pseudocode.",
      "Fourth, prove correctness, usually by induction or by a loop invariant. Fifth, analyse efficiency in time and space. Finally, code it and test it, including edge cases.",
    ],
    keyConcepts: [
      "Understanding the problem and its instances.",
      "Exact versus approximate solving.",
      "Choice of data structures drives the algorithm.",
      "Proof of correctness (induction, loop invariants).",
      "Analysis, coding and testing close the loop.",
    ],
    steps: [
      "Understand the problem and its legal inputs.",
      "Decide exact or approximate, and the machine model.",
      "Choose a design technique and data structures.",
      "Write the algorithm in pseudocode.",
      "Prove correctness.",
      "Analyse time and space efficiency.",
      "Implement and test, including boundary cases.",
    ],
    example: {
      title: "Applying the stages to 'find the two closest numbers in a list'",
      dryRun: [
        "Input: n real numbers. Output: the pair with the smallest absolute difference.",
        "Exact solution is affordable, so no approximation is needed.",
        "Brute force compares all pairs: Theta(n^2).",
        "Better idea: sort the numbers, then the closest pair must be adjacent.",
        "Sorting costs Theta(n log n) and one scan costs Theta(n), so the total is Theta(n log n).",
        "Test with duplicates (difference 0) and with only one number (no pair exists).",
      ],
    },
    time: "Depends on the technique chosen; the example improves Theta(n^2) to Theta(n log n).",
    space: "Depends on the data structure; sorting in place uses Theta(1) extra space.",
    important: [
      "A clear specification prevents most bugs.",
      "Choosing the right data structure often matters more than clever code.",
      "Correctness must be argued, not assumed.",
    ],
    mistakes: [
      "Starting to code before the output specification is clear.",
      "Ignoring boundary instances such as empty or single-element inputs.",
      "Claiming correctness from a few successful test runs.",
    ],
    practice: [
      "Write a full specification for 'find the median of n numbers'.",
      "Give a loop invariant that proves MaxElement is correct.",
      "Name a problem where an approximate answer is preferable and explain why.",
    ],
  },
  {
    slug: "analysis-framework",
    unit: 1,
    title: "Analysis Framework",
    intro:
      "The analysis framework is the checklist that makes every efficiency analysis in this course look the same.",
    definition:
      "The analysis framework is a standard scheme for measuring algorithm efficiency: choose a measure of input size, identify the basic operation, count its executions, and express the count as an order of growth.",
    explanation: [
      "Measuring input size is not always obvious. For sorting it is the number of elements; for multiplying two n-digit numbers it is the number of digits; for graph algorithms it is usually the pair (V, E).",
      "The basic operation is the one that contributes most to the total. In sorting it is the key comparison, in matrix multiplication it is the scalar multiplication, and in searching it is the key comparison again.",
      "We then write C(n), the number of times that operation executes. If the count depends on the shape of the input, we compute Cworst(n), Cbest(n) and Cavg(n) separately.",
      "Efficiency can be studied mathematically (counting operations) or empirically (timing real runs). The mathematical route is machine independent; the empirical route captures constants that theory hides.",
    ],
    keyConcepts: [
      "Measure of input size.",
      "Basic operation and its execution count C(n).",
      "Worst, best and average case counts.",
      "Order of growth as the final answer.",
      "Mathematical versus empirical analysis.",
    ],
    steps: [
      "Fix the measure of input size.",
      "Identify the basic operation.",
      "Decide whether the count depends on more than n.",
      "Set up a sum (for loops) or a recurrence (for recursion).",
      "Solve and simplify to an order of growth.",
    ],
    pseudocode:
      "ALGORITHM UniqueElements(A[0..n-1])\n  for i <- 0 to n-2 do\n    for j <- i+1 to n-1 do\n      if A[i] = A[j] then      // basic operation\n        return false\n  return true",
    example: {
      title: "Worst-case count for UniqueElements",
      dryRun: [
        "Worst case: all elements distinct, so no early return happens.",
        "For i = 0 the inner loop runs n-1 times; for i = 1 it runs n-2 times, and so on.",
        "Total = (n-1) + (n-2) + ... + 1 = n(n-1)/2.",
        "n(n-1)/2 = n^2/2 - n/2, whose dominant term is n^2/2.",
        "Therefore Cworst(n) is in Theta(n^2).",
        "Best case: A[0] = A[1], only one comparison, so Cbest(n) = 1, i.e. Theta(1).",
      ],
    },
    time: "UniqueElements: Theta(n^2) worst case, Theta(1) best case.",
    space: "Theta(1) extra space.",
    important: [
      "Always state which case you are analysing.",
      "Sums over nested loops are the standard tool for iterative algorithms.",
      "Recurrences are the standard tool for recursive algorithms.",
    ],
    mistakes: [
      "Assuming a nested loop is always n^2 even when the inner bound is constant.",
      "Mixing units: counting comparisons in one place and swaps in another.",
      "Using empirical timings on tiny inputs to judge asymptotic behaviour.",
    ],
    practice: [
      "Write the sum for a loop where j runs from 1 to i, and solve it.",
      "Identify the basic operation for matrix-vector multiplication.",
      "Give the best, worst and average case counts of sequential search.",
    ],
  },
  {
    slug: "asymptotic-notations",
    unit: 1,
    title: "Asymptotic Notations and its Properties",
    intro:
      "Asymptotic notation is the vocabulary that lets us compare growth rates while ignoring constants and small inputs.",
    definition:
      "For functions f and g on the positive integers: f(n) = O(g(n)) means f grows no faster than g; f(n) = Omega(g(n)) means f grows at least as fast as g; f(n) = Theta(g(n)) means both hold.",
    explanation: [
      "Formally, f(n) = O(g(n)) if there exist positive constants c and n0 such that f(n) <= c * g(n) for all n >= n0. The constant c absorbs all the machine-dependent detail.",
      "Omega reverses the inequality: f(n) >= c * g(n) for all n >= n0. Theta requires two constants c1 and c2 with c1 * g(n) <= f(n) <= c2 * g(n).",
      "Little-o is the strict version of O: f(n) = o(g(n)) means the ratio f(n)/g(n) tends to 0. Little-omega is the strict version of Omega.",
      "The standard growth hierarchy is 1 < log n < n < n log n < n^2 < n^3 < 2^n < n!. Anything to the left is preferable for large inputs.",
    ],
    keyConcepts: [
      "O = upper bound, Omega = lower bound, Theta = tight bound.",
      "Reflexivity: f = O(f), f = Theta(f).",
      "Transitivity: f = O(g) and g = O(h) imply f = O(h).",
      "Symmetry of Theta: f = Theta(g) if and only if g = Theta(f).",
      "Transpose symmetry: f = O(g) if and only if g = Omega(f).",
      "Sum rule: O(f) + O(g) = O(max(f, g)).",
    ],
    steps: [
      "Write the exact operation count.",
      "Drop constant factors.",
      "Drop all but the dominant term.",
      "Name the resulting class with O, Omega or Theta as appropriate.",
    ],
    example: {
      title: "Proving 3n^2 + 5n + 2 = O(n^2)",
      dryRun: [
        "For n >= 1 we have 5n <= 5n^2 and 2 <= 2n^2.",
        "So 3n^2 + 5n + 2 <= 3n^2 + 5n^2 + 2n^2 = 10n^2.",
        "Take c = 10 and n0 = 1; the definition of O is satisfied.",
        "Also 3n^2 + 5n + 2 >= 3n^2 for all n >= 1, so it is Omega(n^2) with c = 3.",
        "Both bounds hold, therefore 3n^2 + 5n + 2 = Theta(n^2).",
      ],
    },
    time: "Not applicable — this is a notation, not an algorithm.",
    space: "Not applicable.",
    important: [
      "O is an upper bound, so an O(n^2) algorithm may actually be linear.",
      "Theta is the precise statement you should aim for in analysis.",
      "2^(n+1) = O(2^n) because the extra factor 2 is a constant, but 2^(2n) is not O(2^n).",
    ],
    mistakes: [
      "Saying an algorithm 'is O(n^2)' when a tight Theta(n) bound is known.",
      "Treating log n bases as significant — log2 n and log10 n differ by a constant.",
      "Cancelling n! against 2^n, which are not comparable by constants.",
    ],
    practice: [
      "Prove that n^2 + n log n = Theta(n^2).",
      "Show that log(n!) = Theta(n log n).",
      "Decide whether n^(1.5) = O(n log n), with justification.",
    ],
  },
  {
    slug: "recurrence-relation",
    unit: 1,
    title: "Recurrence Relation",
    intro:
      "Recursive algorithms describe their own running time recursively. A recurrence relation captures that description.",
    definition:
      "A recurrence relation defines T(n), the cost on input size n, in terms of the cost on one or more smaller sizes, together with a base case.",
    explanation: [
      "For example, merge sort splits the array in half, sorts both halves and merges them in linear time. Its cost satisfies T(n) = 2T(n/2) + cn with T(1) = c0.",
      "Decrease-by-one algorithms such as recursive factorial give T(n) = T(n-1) + 1, while decrease-by-a-constant-factor algorithms such as binary search give T(n) = T(n/2) + 1.",
      "Three techniques are used to solve recurrences: repeated substitution (also called iteration or backward substitution), the recursion tree method, and the Master theorem for divide-and-conquer forms.",
      "The base case matters: without it the recurrence has no solution, and a wrong base case can change the constant but never the order of growth.",
    ],
    keyConcepts: [
      "Divide-and-conquer form T(n) = aT(n/b) + f(n).",
      "Decrease-by-one form T(n) = T(n-1) + f(n).",
      "Recursion tree: work per level times the number of levels.",
      "Repeated substitution to spot the pattern.",
    ],
    steps: [
      "Write the recurrence from the structure of the algorithm.",
      "State the base case.",
      "Expand the recurrence a few times to find a pattern.",
      "Express the general term after k expansions.",
      "Choose k so that the recursion reaches the base case, then sum.",
    ],
    example: {
      title: "Solving T(n) = T(n-1) + n with T(1) = 1",
      dryRun: [
        "T(n) = T(n-1) + n",
        "= [T(n-2) + (n-1)] + n = T(n-2) + (n-1) + n",
        "= T(n-3) + (n-2) + (n-1) + n",
        "After k steps: T(n) = T(n-k) + (n-k+1) + ... + n",
        "Set k = n-1 to reach T(1): T(n) = 1 + 2 + 3 + ... + n = n(n+1)/2",
        "Therefore T(n) = Theta(n^2).",
      ],
    },
    time: "Depends on the recurrence; the worked example is Theta(n^2).",
    space: "A recursion of depth d uses Theta(d) stack space.",
    important: [
      "Always check whether the subproblem size shrinks by subtraction or by division.",
      "A recursion tree gives the guess; induction gives the proof.",
      "Ignoring floors and ceilings does not change the asymptotic answer for these recurrences.",
    ],
    mistakes: [
      "Forgetting the base case, which makes the expansion never stop.",
      "Applying the Master theorem to T(n) = T(n-1) + n, which is not of divide-and-conquer form.",
      "Adding the per-level work incorrectly in a recursion tree.",
    ],
    practice: [
      "Solve T(n) = 2T(n/2) + 1 by repeated substitution.",
      "Solve T(n) = T(n/2) + n.",
      "Draw the recursion tree for T(n) = 3T(n/3) + n and read off the answer.",
    ],
  },
  {
    slug: "substitution-method",
    unit: 1,
    title: "Substitution Method",
    intro:
      "The substitution method is the 'guess and prove' technique: you propose a bound and verify it by induction.",
    definition:
      "The substitution method solves a recurrence by guessing the form of the solution and then using mathematical induction to find the constants and prove the guess correct.",
    explanation: [
      "The name is used in two related ways. Backward substitution means expanding the recurrence repeatedly until a pattern appears. The formal substitution method means assuming the bound holds for smaller inputs and proving it for n.",
      "A good guess often comes from a recursion tree or from a similar recurrence you already know. If the guess is too weak the induction step fails; if it is too strong you cannot prove the base case.",
      "In the induction step you substitute the inductive hypothesis into the right-hand side of the recurrence and try to reach the same form as the guess, choosing the constant c generously.",
      "The method is powerful because it works on recurrences the Master theorem cannot touch, including those with unequal splits or with log factors inside f(n).",
    ],
    keyConcepts: [
      "Guess a bound, then prove it by induction.",
      "Inductive hypothesis: the bound holds for all sizes smaller than n.",
      "Choose the constant c after the algebra, not before.",
      "Verify the base case separately.",
    ],
    steps: [
      "Guess the form of the solution, e.g. T(n) <= c n log n.",
      "Assume the guess holds for n/2 (or other smaller sizes).",
      "Substitute the hypothesis into the recurrence.",
      "Simplify and check the result is at most the guessed bound.",
      "Pick c and n0 that also satisfy the base case.",
    ],
    example: {
      title: "Proving T(n) = 2T(n/2) + n is O(n log n)",
      dryRun: [
        "Guess T(n) <= c n log2 n for some constant c > 0.",
        "Inductive hypothesis: T(n/2) <= c (n/2) log2(n/2).",
        "Substitute: T(n) <= 2 * c (n/2) log2(n/2) + n = c n (log2 n - 1) + n.",
        "= c n log2 n - c n + n.",
        "This is at most c n log2 n whenever -c n + n <= 0, that is c >= 1.",
        "Base case: choose n0 = 2 and c large enough that T(2) <= 2c. The guess holds, so T(n) = O(n log n).",
      ],
    },
    time: "The method itself is pen-and-paper; the example recurrence is Theta(n log n).",
    space: "Not applicable.",
    important: [
      "The inequality must end in exactly the guessed form, with the same constant c.",
      "Strengthening a failed guess (adding a lower-order term) often rescues the proof.",
      "The method proves upper bounds and lower bounds equally well.",
    ],
    mistakes: [
      "Choosing c before doing the algebra and then getting stuck.",
      "Ignoring the base case, which makes the induction incomplete.",
      "Concluding O(n) from a step that actually yields c n + n, which is not <= c n.",
    ],
    practice: [
      "Prove T(n) = T(n/2) + 1 is O(log n) by substitution.",
      "Show the guess T(n) = O(n) fails for T(n) = 2T(n/2) + n.",
      "Prove T(n) = 4T(n/2) + n is O(n^2).",
    ],
  },
  {
    slug: "masters-method",
    unit: 1,
    title: "Master Method",
    intro:
      "The Master theorem is a lookup table for divide-and-conquer recurrences: match the form, read off the answer.",
    definition:
      "For T(n) = aT(n/b) + f(n) with a >= 1 and b > 1, compare f(n) with n^(log_b a). The larger of the two decides the asymptotic solution.",
    explanation: [
      "Case 1: if f(n) = O(n^(log_b a - epsilon)) for some epsilon > 0, then T(n) = Theta(n^(log_b a)). The leaves of the recursion tree dominate.",
      "Case 2: if f(n) = Theta(n^(log_b a)), then T(n) = Theta(n^(log_b a) * log n). Every level does the same amount of work, and there are log n levels.",
      "Case 3: if f(n) = Omega(n^(log_b a + epsilon)) and the regularity condition a f(n/b) <= c f(n) holds for some c < 1, then T(n) = Theta(f(n)). The root dominates.",
      "The theorem does not apply when f(n) sits between two cases, for example T(n) = 2T(n/2) + n log n, or when a or b are not constants. Use the recursion tree or substitution method there.",
    ],
    keyConcepts: [
      "Compute the critical exponent log_b(a).",
      "Compare f(n) against n^(log_b a).",
      "Three cases: leaves dominate, tie, root dominates.",
      "Regularity condition is required for case 3.",
    ],
    steps: [
      "Write the recurrence in the form aT(n/b) + f(n).",
      "Compute n^(log_b a).",
      "Compare f(n) with it polynomially.",
      "Apply the matching case and state the Theta bound.",
    ],
    example: {
      title: "Three recurrences, three cases",
      dryRun: [
        "T(n) = 4T(n/2) + n: log_2 4 = 2, so n^2 vs f(n) = n. Leaves win, case 1, T(n) = Theta(n^2).",
        "T(n) = 2T(n/2) + n: log_2 2 = 1, so n vs n. Tie, case 2, T(n) = Theta(n log n).",
        "T(n) = 2T(n/2) + n^2: log_2 2 = 1, so n vs n^2. Root wins, case 3, T(n) = Theta(n^2).",
        "Regularity check for case 3: 2 (n/2)^2 = n^2/2 <= c n^2 with c = 1/2 < 1, so the condition holds.",
        "T(n) = 2T(n/4) + sqrt(n): log_4 2 = 0.5, so sqrt(n) vs sqrt(n). Case 2, T(n) = Theta(sqrt(n) log n).",
      ],
    },
    time: "Gives the running time of the recurrence directly.",
    space: "Not applicable.",
    important: [
      "a is the number of subproblems, b is the shrink factor, f(n) is the divide plus combine cost.",
      "Case 2 is the source of the familiar n log n in merge sort.",
      "Failing the polynomial comparison means the Master theorem is silent, not that no solution exists.",
    ],
    mistakes: [
      "Using the theorem on T(n) = T(n-1) + n, which is not of the required form.",
      "Confusing a with b, which flips the exponent.",
      "Forgetting to verify the regularity condition in case 3.",
    ],
    practice: [
      "Solve T(n) = 3T(n/3) + n using the Master theorem.",
      "Solve T(n) = 8T(n/2) + n^2.",
      "Explain why the Master theorem cannot solve T(n) = 2T(n/2) + n log n directly.",
    ],
  },
];
