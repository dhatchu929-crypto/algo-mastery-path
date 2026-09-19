import type { Topic } from "./types";

export const unit5: Topic[] = [
  {
    slug: "p-and-np",
    unit: 5,
    title: "P and NP Problems",
    intro:
      "Some problems we can solve quickly. Others we can only check quickly once someone hands us an answer. That distinction is the heart of complexity theory.",
    definition:
      "P is the class of decision problems solvable in polynomial time by a deterministic algorithm. NP is the class of decision problems whose proposed solutions can be verified in polynomial time.",
    explanation: [
      "Complexity classes are defined for decision problems, whose answer is yes or no. An optimisation problem is turned into a decision problem by adding a threshold: 'is there a tour of cost at most k?'",
      "A problem is in P if some algorithm solves it in time O(n^c) for a constant c. Sorting, shortest paths with non-negative weights and testing bipartiteness are all in P.",
      "A problem is in NP if a yes-answer comes with a certificate that can be checked in polynomial time. For the travelling salesman decision problem the certificate is a tour, and checking it means adding up n numbers.",
      "Every problem in P is also in NP, because solving it outright is one way of verifying. Whether NP contains problems outside P — that is, whether P equals NP — is the most famous open question in computer science.",
    ],
    keyConcepts: [
      "Decision problems have yes/no answers.",
      "P = deterministic polynomial time.",
      "NP = polynomial-time verifiable certificate.",
      "P is a subset of NP; equality is unknown.",
      "co-NP mirrors NP for no-answers.",
    ],
    steps: [
      "Express the problem as a decision problem.",
      "To show membership in P, give a polynomial-time algorithm.",
      "To show membership in NP, describe a certificate and a polynomial-time verifier.",
      "State the certificate size and the verification cost explicitly.",
    ],
    example: {
      title: "Showing the travelling salesman decision problem is in NP",
      dryRun: [
        "Instance: a weighted complete graph on n cities and a bound k.",
        "Question: is there a tour of total cost at most k?",
        "Certificate: an ordering of the n cities.",
        "Verification step 1: check that all n cities appear exactly once — O(n).",
        "Verification step 2: add the n edge weights along the tour — O(n).",
        "Verification step 3: compare the total with k — O(1).",
        "Total verification time is polynomial, so the problem is in NP.",
      ],
    },
    time: "Polynomial for problems in P; polynomial verification for problems in NP.",
    space: "Certificates must have polynomial size for NP membership.",
    important: [
      "NP stands for non-deterministic polynomial, not 'not polynomial'.",
      "Undecidable problems such as the halting problem are not in NP at all.",
      "If P = NP were proved, thousands of hard optimisation problems would become tractable.",
    ],
    mistakes: [
      "Reading NP as 'not polynomial'.",
      "Applying the classes to optimisation problems without a threshold.",
      "Claiming a problem is in NP without describing the verifier.",
    ],
    practice: [
      "Show that the subset sum decision problem is in NP.",
      "Give three problems known to be in P.",
      "Explain why P is a subset of NP.",
    ],
  },
  {
    slug: "np-complete",
    unit: 5,
    title: "NP-Complete Problems",
    intro:
      "NP-complete problems are the hardest problems inside NP. Crack one in polynomial time and you crack them all.",
    definition:
      "A problem L is NP-complete if L is in NP and every problem in NP reduces to L in polynomial time. A problem that satisfies only the second condition is NP-hard.",
    explanation: [
      "NP-hardness says 'at least as hard as everything in NP'. NP-completeness adds 'and it is itself in NP'. Optimisation versions of NP-complete problems are usually NP-hard without being in NP, because they are not decision problems.",
      "To prove a new problem X is NP-complete, do two things. First show X is in NP by giving a verifier. Second pick a known NP-complete problem Y and give a polynomial-time reduction from Y to X.",
      "The reduction direction matters. Reducing Y to X shows X is at least as hard as Y. Reducing X to Y would prove nothing about the hardness of X.",
      "Classic NP-complete problems include SAT, 3-SAT, clique, vertex cover, independent set, Hamiltonian cycle, graph 3-colouring, subset sum and bin packing (decision version).",
    ],
    keyConcepts: [
      "NP-complete = in NP + NP-hard.",
      "Reduce a known NP-complete problem TO your problem.",
      "Reductions are polynomial time and answer preserving.",
      "If any NP-complete problem is in P, then P = NP.",
    ],
    steps: [
      "Show the problem is a decision problem.",
      "Give a certificate and a polynomial-time verifier to prove membership in NP.",
      "Choose a known NP-complete problem Y.",
      "Construct a polynomial-time mapping from Y instances to X instances.",
      "Prove the mapping preserves yes and no answers in both directions.",
    ],
    example: {
      title: "Reducing 3-SAT to the clique problem (sketch)",
      dryRun: [
        "Take a 3-SAT formula with k clauses of three literals each.",
        "Build a graph with one vertex per literal occurrence, so 3k vertices in total.",
        "Join two vertices by an edge when they are in different clauses and their literals are not contradictory.",
        "A clique of size k must pick exactly one literal from each clause with no contradictions.",
        "That selection is exactly a satisfying truth assignment.",
        "The construction takes polynomial time, so clique is NP-hard; a clique is easily verified, so clique is NP-complete.",
      ],
    },
    time: "The reduction itself must run in polynomial time.",
    space: "The constructed instance must have polynomial size.",
    important: [
      "Graph 2-colouring is in P, but 3-colouring is NP-complete — tiny changes matter.",
      "2-SAT is in P, but 3-SAT is NP-complete.",
      "NP-hardness does not mean undecidable; these problems are all solvable, just expensively.",
    ],
    mistakes: [
      "Reducing in the wrong direction.",
      "Forgetting to prove membership in NP.",
      "Assuming NP-complete means no algorithm exists at all.",
    ],
    practice: [
      "Name five NP-complete problems.",
      "Explain the relationship between vertex cover and independent set.",
      "State what would follow if vertex cover were shown to be in P.",
    ],
  },
  {
    slug: "cooks-theorem",
    unit: 5,
    title: "Cook Theorem",
    intro:
      "Every chain of NP-completeness proofs has to start somewhere. Cook supplied the first link.",
    definition:
      "Cook theorem states that the Boolean satisfiability problem (SAT) is NP-complete: SAT is in NP, and every problem in NP reduces to SAT in polynomial time.",
    explanation: [
      "SAT asks whether a Boolean formula has an assignment of true and false to its variables that makes the whole formula true. Verifying a proposed assignment is trivially polynomial, so SAT is in NP.",
      "The hard half is universality. Cook showed that the computation of any non-deterministic polynomial-time machine on any input can be encoded as a Boolean formula that is satisfiable exactly when the machine accepts.",
      "The formula uses variables describing the machine's state, tape contents and head position at each of a polynomial number of time steps, with clauses enforcing legal transitions. Its size is polynomial in the input size.",
      "Because SAT is NP-complete, every later NP-completeness proof can start from SAT (or from 3-SAT, shown NP-complete by restricting clause length) instead of reasoning about machines directly. Levin proved the result independently, so it is often called the Cook-Levin theorem.",
    ],
    keyConcepts: [
      "SAT was the first problem proved NP-complete, in 1971.",
      "The proof encodes machine computations as Boolean formulas.",
      "3-SAT is also NP-complete and is the usual starting point in practice.",
      "Also known as the Cook-Levin theorem.",
    ],
    steps: [
      "Show SAT is in NP: a truth assignment is a polynomial-size certificate checked in linear time.",
      "Take an arbitrary NP problem with its non-deterministic polynomial-time machine.",
      "Introduce variables for the machine configuration at each time step.",
      "Write clauses enforcing a valid start, valid transitions and an accepting end.",
      "Argue the formula is satisfiable exactly when the machine accepts, and has polynomial size.",
    ],
    example: {
      title: "A tiny satisfiability check",
      dryRun: [
        "Formula: (x1 OR x2) AND (NOT x1 OR x3) AND (NOT x2 OR NOT x3).",
        "Try x1 = true: the second clause needs x3 = true.",
        "Then the third clause needs NOT x2, so x2 = false.",
        "Check clause 1: x1 is true, so it is satisfied.",
        "All three clauses hold, so the formula is satisfiable with (true, false, true).",
        "Verification took a constant number of steps — this is why SAT is in NP.",
      ],
    },
    time: "Verification is polynomial; no polynomial-time solver for SAT is known.",
    space: "The encoding formula has polynomial size in the input length.",
    important: [
      "Modern SAT solvers handle huge industrial instances despite the worst-case hardness.",
      "2-SAT, a restricted form, is solvable in linear time using implication graphs.",
      "Cook theorem is what makes reduction-based proofs possible at all.",
    ],
    mistakes: [
      "Thinking Cook theorem proves P is not equal to NP — it does not.",
      "Confusing SAT with 2-SAT, which is in P.",
      "Assuming NP-complete problems are unsolvable in practice.",
    ],
    practice: [
      "Verify whether (x1 OR x2) AND (NOT x1) AND (NOT x2) is satisfiable.",
      "Explain why 3-SAT is usually preferred as a starting point for reductions.",
      "Describe the two halves of an NP-completeness proof.",
    ],
  },
  {
    slug: "reducibility",
    unit: 5,
    title: "Theory of Reducibility",
    intro:
      "Reduction is the tool that transfers hardness from one problem to another. It is how the whole NP-completeness map was drawn.",
    definition:
      "A polynomial-time reduction from problem A to problem B is a polynomial-time transformation of any A instance into a B instance that preserves the yes/no answer. It is written A <=p B and means B is at least as hard as A.",
    explanation: [
      "If A <=p B and B is in P, then A is also in P: transform the instance, run the fast algorithm for B, and report its answer. The transformation adds only polynomial overhead.",
      "Turning that statement around gives the hardness argument: if A is known to be hard and A <=p B, then B must be hard as well, since an easy B would make A easy.",
      "Reducibility is reflexive and transitive. Transitivity is what allows long chains such as SAT <=p 3-SAT <=p independent set <=p vertex cover, each link carrying NP-hardness forward.",
      "Two problems that reduce to each other are polynomial-time equivalent. All NP-complete problems are equivalent in this sense, which is why solving one in polynomial time would solve all of them.",
    ],
    keyConcepts: [
      "A <=p B means B is at least as hard as A.",
      "Reductions are transitive and reflexive.",
      "Used to prove NP-hardness of new problems.",
      "All NP-complete problems are polynomial-time equivalent.",
    ],
    steps: [
      "Pick a known hard problem A.",
      "Describe a mapping f from A instances to B instances.",
      "Show f runs in polynomial time.",
      "Prove that x is a yes-instance of A if and only if f(x) is a yes-instance of B.",
      "Conclude that B is at least as hard as A.",
    ],
    example: {
      title: "Reducing independent set to vertex cover",
      dryRun: [
        "Instance of independent set: graph G with n vertices and a number k.",
        "Question: does G contain k vertices with no edge between them?",
        "Map it to the vertex cover instance (G, n - k), leaving the graph unchanged.",
        "Key fact: S is an independent set if and only if its complement V \\ S is a vertex cover.",
        "So G has an independent set of size k exactly when G has a vertex cover of size n - k.",
        "The mapping is constant work, so independent set <=p vertex cover, and vertex cover inherits NP-hardness.",
      ],
    },
    time: "The transformation must be polynomial in the input size.",
    space: "The produced instance must have polynomial size.",
    important: [
      "Direction matters: to prove B hard, reduce a known hard problem INTO B.",
      "The equivalence must hold in both directions for the reduction to be valid.",
      "A reduction is also a practical tool: solve one problem using a solver for another.",
    ],
    mistakes: [
      "Proving only one direction of the if-and-only-if.",
      "Building a transformation that takes exponential time.",
      "Reducing your problem to a known hard problem and concluding your problem is hard.",
    ],
    practice: [
      "Reduce the Hamiltonian cycle problem to the travelling salesman decision problem.",
      "Explain why transitivity of reductions matters.",
      "State the reduction between clique and independent set.",
    ],
  },
  {
    slug: "approximation-algorithms",
    unit: 5,
    title: "Approximation Algorithms",
    intro:
      "If the exact answer is out of reach, settle for an answer you can prove is close. That is the promise of approximation algorithms.",
    definition:
      "An approximation algorithm runs in polynomial time and returns a solution whose cost is within a proven factor of the optimum. That factor is the approximation ratio.",
    explanation: [
      "For a minimisation problem, an algorithm has ratio r if its cost is always at most r times the optimum. For maximisation, the value is at least 1/r of the optimum. A ratio of 1 would mean an exact algorithm.",
      "This is what separates an approximation algorithm from a heuristic. A heuristic often works well but carries no guarantee; an approximation algorithm carries a proof.",
      "A PTAS (polynomial-time approximation scheme) takes a parameter epsilon and achieves ratio 1 + epsilon in time polynomial in n for each fixed epsilon. An FPTAS is stronger: the running time is polynomial in both n and 1/epsilon.",
      "Well-known results include a 2-approximation for vertex cover, a ratio of about ln n for set cover, a 2-approximation for the metric travelling salesman problem via the minimum spanning tree, and a 1.5-approximation via Christofides algorithm.",
    ],
    keyConcepts: [
      "Approximation ratio bounds how bad the answer can be.",
      "Approximation algorithm has a proof; a heuristic does not.",
      "PTAS versus FPTAS.",
      "Some problems cannot be approximated within any constant unless P = NP.",
    ],
    steps: [
      "Design a fast algorithm that returns a feasible solution.",
      "Find a lower bound (for minimisation) on the optimum that you can compute or reason about.",
      "Compare the algorithm's cost with that bound.",
      "State and prove the resulting ratio.",
    ],
    pseudocode:
      "ALGORITHM ApproxVertexCover(G)\n  C <- empty\n  while G has an edge (u, v) do\n    C <- C + {u, v}\n    remove all edges incident to u or v\n  return C",
    example: {
      title: "Why greedy vertex cover is a 2-approximation",
      dryRun: [
        "The algorithm repeatedly picks an uncovered edge and adds both of its endpoints.",
        "The chosen edges share no endpoints, so they form a matching M.",
        "Any vertex cover must contain at least one endpoint of every edge in M, so OPT >= |M|.",
        "The algorithm returns exactly 2|M| vertices.",
        "Therefore its size is 2|M| <= 2 * OPT.",
        "The ratio 2 is tight: on a single edge the algorithm takes 2 vertices while 1 suffices.",
      ],
    },
    time: "Polynomial by definition; the vertex cover example is O(V + E).",
    space: "Typically linear in the input size.",
    important: [
      "An approximation ratio is a worst-case guarantee, not the typical behaviour.",
      "Proving the ratio always needs a bound on the unknown optimum.",
      "For general travelling salesman no constant-factor approximation exists unless P = NP.",
    ],
    mistakes: [
      "Calling an unproven heuristic an approximation algorithm.",
      "Comparing against the algorithm's own output instead of a bound on the optimum.",
      "Assuming a 2-approximation is always within a factor of 2 of the best possible ratio.",
    ],
    practice: [
      "Prove the greedy vertex cover ratio of 2 in your own words.",
      "Explain the difference between a PTAS and an FPTAS.",
      "Give an instance where greedy set cover is much worse than the optimum.",
    ],
  },
  {
    slug: "approx-knapsack",
    unit: 5,
    title: "Knapsack Problem (Approximation)",
    intro:
      "The 0/1 knapsack problem is NP-complete, yet it can be approximated as closely as you like — it has an FPTAS.",
    definition:
      "A knapsack approximation scheme rounds item values to a coarser scale, solves the rounded instance exactly by dynamic programming, and returns a solution guaranteed to be within a factor 1 - epsilon of the optimum.",
    explanation: [
      "A simple starting point is the greedy 2-approximation: sort by value-to-weight ratio, take items while they fit, and separately consider the single most valuable item that fits. Returning the better of the two is always at least half the optimum.",
      "The FPTAS goes further. Let vmax be the largest item value and set a scaling factor K = epsilon * vmax / n. Replace every value v by floor(v / K).",
      "The rounded values are small, so the value-indexed dynamic programming table has size polynomial in n and 1/epsilon, and it is solved exactly.",
      "Each item loses at most K of value, so the whole solution loses at most nK = epsilon * vmax <= epsilon * OPT. The returned value is therefore at least (1 - epsilon) * OPT, and the running time is O(n^3 / epsilon).",
    ],
    keyConcepts: [
      "Greedy plus best-single-item gives a 2-approximation.",
      "Rounding values makes the dynamic programming table small.",
      "Scaling factor K = epsilon * vmax / n.",
      "Guarantee (1 - epsilon) * OPT with running time polynomial in n and 1/epsilon.",
    ],
    steps: [
      "Compute vmax, the largest value among items that fit.",
      "Set K = epsilon * vmax / n.",
      "Replace each value v by floor(v / K).",
      "Solve the rounded instance exactly with value-indexed dynamic programming.",
      "Return the original values of the selected items.",
    ],
    example: {
      title: "Rounding with epsilon = 0.5 on three items",
      dryRun: [
        "Items with values 10, 24, 37 and n = 3, so vmax = 37.",
        "K = 0.5 * 37 / 3 ~= 6.17.",
        "Rounded values: floor(10/6.17) = 1, floor(24/6.17) = 3, floor(37/6.17) = 5.",
        "The largest rounded total is 9 instead of 71, so the dynamic programming table is tiny.",
        "Solve exactly on the rounded values and translate the chosen set back.",
        "Total value lost is at most 3 * 6.17 ~= 18.5 = 0.5 * 37, so the answer is at least half the optimum, as promised by epsilon = 0.5.",
      ],
    },
    time: "O(n^3 / epsilon) for the FPTAS; O(n log n) for the greedy 2-approximation.",
    space: "O(n^2 / epsilon) for the rounded value table.",
    important: [
      "The exact O(nW) dynamic programming is pseudo-polynomial, not polynomial.",
      "Smaller epsilon means a better guarantee but more time.",
      "Not every NP-hard problem has an FPTAS; knapsack is unusually friendly.",
    ],
    mistakes: [
      "Rounding weights instead of values, which can break feasibility.",
      "Rounding up instead of down and overstating the achievable value.",
      "Claiming the FPTAS gives the exact optimum.",
    ],
    practice: [
      "Apply the greedy 2-approximation to capacity 10 and items (6,5), (5,4), (9,7).",
      "Compute K for n = 5, vmax = 100 and epsilon = 0.1.",
      "Explain why the total value lost is at most nK.",
    ],
  },
  {
    slug: "approx-tsp",
    unit: 5,
    title: "Traveling Salesman Problem (Approximation)",
    intro:
      "When distances obey the triangle inequality, a minimum spanning tree gives a tour that is provably no worse than twice the best possible.",
    definition:
      "For metric travelling salesman instances, the MST-based algorithm returns a tour of cost at most twice the optimum, and Christofides algorithm improves that bound to 1.5.",
    explanation: [
      "The triangle inequality d(a,c) <= d(a,b) + d(b,c) is essential: it means taking a shortcut can never make a route longer, which is exactly what the algorithm relies on.",
      "The 2-approximation builds a minimum spanning tree, walks it in a depth-first order (which uses every edge twice), and then shortcuts repeated vertices. Since removing one edge from an optimal tour leaves a spanning tree, MST cost <= OPT, so the doubled walk costs at most 2 * OPT, and shortcutting only helps.",
      "Christofides algorithm is smarter. It takes the MST, finds a minimum-weight perfect matching on the odd-degree vertices, adds it to make every degree even, extracts an Eulerian circuit and shortcuts it. The matching costs at most OPT/2, giving a total of at most 1.5 * OPT.",
      "For general (non-metric) instances no constant-factor approximation is possible unless P = NP, because such an algorithm could be used to decide Hamiltonian cycle in polynomial time.",
    ],
    keyConcepts: [
      "Triangle inequality permits shortcutting.",
      "MST cost <= OPT because deleting a tour edge gives a spanning tree.",
      "Double-tree walk plus shortcuts gives ratio 2.",
      "Christofides adds an odd-vertex matching for ratio 1.5.",
      "General travelling salesman is not constant-factor approximable unless P = NP.",
    ],
    steps: [
      "Build a minimum spanning tree of the complete metric graph.",
      "For the 2-approximation, perform a depth-first walk of the tree.",
      "Shortcut repeated vertices to obtain a Hamiltonian tour.",
      "For Christofides, instead find a minimum-weight perfect matching on odd-degree vertices, add it, take an Eulerian circuit, then shortcut.",
    ],
    pseudocode:
      "ALGORITHM ApproxTSP(G, root)\n  T <- MinimumSpanningTree(G)\n  L <- preorder (depth-first) vertex list of T from root\n  return the tour that visits L in order and returns to root",
    example: {
      title: "Bounding the MST-based tour",
      dryRun: [
        "Let OPT be the cost of an optimal tour on a metric instance.",
        "Delete any single edge from that tour; what remains is a spanning path, hence a spanning tree.",
        "Therefore cost(MST) <= cost of that path <= OPT.",
        "Walking every MST edge twice costs 2 * cost(MST) <= 2 * OPT.",
        "Shortcutting repeated vertices cannot increase the cost, by the triangle inequality.",
        "So the returned tour costs at most 2 * OPT: a 2-approximation.",
      ],
    },
    time: "O(V^2) or O(E log V) for the MST version; Christofides is dominated by the matching, about O(V^3).",
    space: "O(V + E) for the tree and the tour.",
    important: [
      "Both guarantees require the triangle inequality.",
      "Christofides was the best known ratio for metric travelling salesman for decades.",
      "Local search heuristics such as 2-opt often beat these bounds in practice without guaranteeing them.",
    ],
    mistakes: [
      "Applying the MST bound to a non-metric instance.",
      "Forgetting that shortcutting needs the triangle inequality to be safe.",
      "Confusing the Eulerian circuit step with a Hamiltonian cycle.",
    ],
    practice: [
      "Run the MST-based algorithm on five points in the plane.",
      "Explain why cost(MST) <= OPT.",
      "Outline the four steps of Christofides algorithm.",
    ],
  },
];
