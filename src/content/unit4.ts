import type { Topic } from "./types";

export const unit4: Topic[] = [
  {
    slug: "n-queens",
    unit: 4,
    title: "N-Queens Problem",
    intro:
      "Place N queens on an N x N chessboard so that none can attack another. It is the classic showcase for backtracking.",
    definition:
      "The N-Queens problem asks for a placement of N queens on an N x N board such that no two queens share a row, a column or a diagonal.",
    explanation: [
      "Since no two queens may share a row, we place exactly one queen per row. A solution can therefore be written as a vector x[1..n] where x[i] is the column of the queen in row i.",
      "Backtracking places a queen in row 1, then row 2, and so on. Before placing a queen at (i, c) it checks that no earlier queen occupies column c or either diagonal through (i, c).",
      "Two queens at (i, x[i]) and (j, x[j]) share a diagonal exactly when |i - j| = |x[i] - x[j]|. This single test covers both diagonals.",
      "If no column works in row i, the algorithm backtracks: it undoes the queen in row i-1 and tries the next column there. The search space is pruned massively compared with examining all placements.",
    ],
    keyConcepts: [
      "One queen per row reduces the search to a column vector.",
      "Conflict test: same column or |i - j| = |x[i] - x[j]|.",
      "Backtracking undoes the last decision when stuck.",
      "4-Queens has 2 solutions; 8-Queens has 92.",
    ],
    steps: [
      "Start with row 1 and an empty board.",
      "Try each column c in the current row.",
      "If (row, c) conflicts with an earlier queen, skip it.",
      "Otherwise place the queen and recurse on the next row.",
      "If all rows are filled, record the solution.",
      "If no column works, remove the queen from the previous row and continue there.",
    ],
    pseudocode:
      "ALGORITHM NQueens(k, n)\n  for c <- 1 to n do\n    if Place(k, c) then\n      x[k] <- c\n      if k = n then print x[1..n]\n      else NQueens(k+1, n)\n\nALGORITHM Place(k, c)\n  for i <- 1 to k-1 do\n    if x[i] = c or abs(x[i] - c) = abs(i - k) then\n      return false\n  return true",
    example: {
      title: "Dry run of 4-Queens",
      dryRun: [
        "Row 1: place at column 1, so x = [1].",
        "Row 2: column 1 shares a column, column 2 shares a diagonal, so place at column 3. x = [1, 3].",
        "Row 3: columns 1, 2, 3, 4 all conflict (1 column, 2 diagonal with 3, 3 column, 4 diagonal). Dead end.",
        "Backtrack: row 2 tries column 4. x = [1, 4].",
        "Row 3: column 2 is free. x = [1, 4, 2].",
        "Row 4: every column conflicts. Backtrack further until row 1 tries column 2.",
        "x = [2, 4, 1, 3] is found to be a valid solution; the other is [3, 1, 4, 2].",
      ],
    },
    time: "Exponential in the worst case; pruning makes it practical up to moderate n.",
    space: "Theta(n) for the solution vector plus Theta(n) recursion depth.",
    important: [
      "There is no solution for n = 2 or n = 3.",
      "Bitmask representations of columns and diagonals make the conflict test O(1).",
      "Backtracking explores the state-space tree depth first.",
    ],
    mistakes: [
      "Checking only columns and forgetting the diagonals.",
      "Failing to undo the placement when backtracking.",
      "Placing more than one queen per row, which wastes the reduction.",
    ],
    practice: [
      "List both solutions to 4-Queens and verify the diagonal test on each.",
      "Explain why n = 3 has no solution.",
      "Describe how to count all solutions rather than print the first.",
    ],
  },
  {
    slug: "sum-of-subsets",
    unit: 4,
    title: "Sum of Subsets",
    intro:
      "From a set of positive numbers, find the subsets that add up exactly to a target. Pruning makes the search practical.",
    definition:
      "Given a set of n positive integers and a target m, the sum of subsets problem asks for all subsets whose elements sum to exactly m.",
    explanation: [
      "The state-space tree is binary: at each level we decide whether to include the next element or skip it. A leaf represents a complete decision for all n elements.",
      "Two bounding conditions prune the tree. First, if the current sum plus the next element already exceeds m, that branch is abandoned. Second, if the current sum plus all remaining elements is still less than m, the target can never be reached.",
      "Sorting the input in ascending order makes both bounds effective, because the remaining-sum test fails early for hopeless branches.",
      "Without pruning the algorithm examines all 2^n subsets. With pruning it usually examines far fewer, though the worst case is still exponential.",
    ],
    keyConcepts: [
      "Binary include/exclude state-space tree.",
      "Bound 1: current sum + next element <= m.",
      "Bound 2: current sum + remaining sum >= m.",
      "Sorting ascending strengthens the pruning.",
    ],
    steps: [
      "Sort the elements in ascending order and compute the total sum.",
      "At index i with current sum s and remaining sum r:",
      "  If s equals m, record the subset.",
      "  If s + r < m or i is past the end, return.",
      "  Include element i: recurse with s + w[i] and r - w[i].",
      "  Exclude element i: recurse with s and r - w[i].",
    ],
    pseudocode:
      "ALGORITHM SumOfSubsets(i, s, r)\n  // s = current sum, r = sum of remaining elements\n  if s = m then output current subset; return\n  if i > n or s + r < m or s + w[i] > m then return\n  x[i] <- 1                       // include w[i]\n  SumOfSubsets(i+1, s + w[i], r - w[i])\n  x[i] <- 0                       // exclude w[i]\n  if s + r - w[i] >= m then\n    SumOfSubsets(i+1, s, r - w[i])",
    example: {
      title: "Dry run on w = [5, 10, 12, 13, 15, 18] with m = 30",
      dryRun: [
        "Total remaining sum r = 73.",
        "Include 5 (s = 5, r = 68). Include 10 (s = 15, r = 58). Include 12 (s = 27, r = 46).",
        "Next element 13 would make s = 40 > 30, so exclude it; then 15 also overshoots, and 18 overshoots.",
        "Backtrack: at s = 15 exclude 12, then include 15 -> s = 30. Solution found: {5, 10, 15}.",
        "Backtrack further: include 5, exclude 10, include 12, include 13 -> s = 30. Solution: {5, 12, 13}.",
        "Continue: exclude 5, include 12 and 18 -> s = 30. Solution: {12, 18}.",
        "All solutions: {5, 10, 15}, {5, 12, 13}, {12, 18}.",
      ],
    },
    time: "O(2^n) in the worst case; pruning removes many branches in practice.",
    space: "Theta(n) for the inclusion vector and the recursion stack.",
    important: [
      "All elements must be positive for the remaining-sum bound to be valid.",
      "The decision version of the problem is NP-complete.",
      "Dynamic programming solves the decision version in O(nm) pseudo-polynomial time.",
    ],
    mistakes: [
      "Forgetting the remaining-sum bound, which leaves the search exponential in practice.",
      "Applying the bounds when negative numbers are present.",
      "Stopping after the first solution when all solutions are required.",
    ],
    practice: [
      "Find all subsets of {3, 34, 4, 12, 5, 2} summing to 9.",
      "Draw the pruned state-space tree for {2, 3, 5} and m = 5.",
      "Compare the backtracking and dynamic programming approaches.",
    ],
  },
  {
    slug: "hamiltonian-cycle",
    unit: 4,
    title: "Hamiltonian Cycle",
    intro:
      "Can you tour a graph visiting every city exactly once and return home? Deciding this is genuinely hard, and backtracking is the practical tool.",
    definition:
      "A Hamiltonian cycle is a cycle in a graph that visits every vertex exactly once and returns to the starting vertex.",
    explanation: [
      "Do not confuse it with an Eulerian circuit, which uses every edge exactly once. Eulerian circuits have a simple degree-based test; Hamiltonian cycles do not.",
      "Backtracking builds the path one vertex at a time. Vertex v can be appended if it is adjacent to the last vertex on the path and has not been used yet.",
      "When the path contains all n vertices, one final check is needed: the last vertex must be adjacent to the starting vertex, closing the cycle.",
      "If no vertex can extend the current path, the algorithm removes the last vertex and tries the next candidate there. Deciding Hamiltonicity is NP-complete, so no polynomial algorithm is known.",
    ],
    keyConcepts: [
      "Visits every vertex once, unlike an Eulerian circuit.",
      "Constraints: adjacency to the previous vertex and no repetition.",
      "The closing edge back to the start must exist.",
      "The problem is NP-complete.",
    ],
    steps: [
      "Fix vertex 1 as the start of the path.",
      "At position k, try each vertex v not yet used.",
      "Accept v only if it is adjacent to the vertex at position k-1.",
      "Recurse to position k+1.",
      "At position n, also require an edge from v back to vertex 1.",
      "Backtrack whenever no candidate is available.",
    ],
    pseudocode:
      "ALGORITHM Hamiltonian(k)\n  for v <- 2 to n do\n    if NextValue(k, v) then\n      x[k] <- v\n      if k = n then\n        if edge(x[n], x[1]) then print x[1..n]\n      else Hamiltonian(k+1)\n\nALGORITHM NextValue(k, v)\n  if not edge(x[k-1], v) then return false\n  for i <- 1 to k-1 do\n    if x[i] = v then return false\n  return true",
    example: {
      title: "Dry run on the 5-cycle 1-2-3-4-5-1 plus the chord 2-5",
      dryRun: [
        "Start x = [1].",
        "Position 2: vertex 2 is adjacent to 1, so x = [1, 2].",
        "Position 3: vertex 3 is adjacent to 2 and unused, so x = [1, 2, 3].",
        "Position 4: vertex 4 is adjacent to 3, so x = [1, 2, 3, 4].",
        "Position 5: vertex 5 is adjacent to 4, so x = [1, 2, 3, 4, 5].",
        "Closing check: is 5 adjacent to 1? Yes, so a Hamiltonian cycle is found.",
        "If the chord 2-5 had been chosen at position 3 instead, vertex 5 at position 3 would block 3 and 4 and the search would backtrack.",
      ],
    },
    time: "Exponential in the worst case, roughly O(n!) without pruning.",
    space: "Theta(n) for the path array plus the recursion stack.",
    important: [
      "Dirac's theorem gives a sufficient condition: every vertex of degree at least n/2 guarantees a Hamiltonian cycle.",
      "Vertices of degree 1 make a Hamiltonian cycle impossible — a useful quick rejection test.",
      "The travelling salesman problem is the weighted optimisation version of this problem.",
    ],
    mistakes: [
      "Forgetting the final edge back to the starting vertex.",
      "Allowing a vertex to be reused.",
      "Confusing Hamiltonian cycles with Eulerian circuits.",
    ],
    practice: [
      "Find a Hamiltonian cycle in the complete graph on 4 vertices.",
      "Show a connected graph with no Hamiltonian cycle.",
      "Explain the difference between the Eulerian and Hamiltonian conditions.",
    ],
  },
  {
    slug: "branch-and-bound",
    unit: 4,
    title: "Branch and Bound",
    intro:
      "Backtracking looks for any valid answer. Branch-and-bound looks for the best one, using cost estimates to skip hopeless regions.",
    definition:
      "Branch-and-bound is a systematic search for the optimal solution of an optimisation problem, in which each node of the state-space tree carries a bound on the best value obtainable in its subtree, and nodes that cannot beat the current best are discarded.",
    explanation: [
      "Branching means generating the children of a node, that is, extending a partial solution. Bounding means computing an optimistic estimate of the best solution reachable from that node.",
      "The best complete solution found so far is called the incumbent. If a node's bound is no better than the incumbent, the whole subtree is pruned, or 'killed'.",
      "Search order matters. FIFO branch-and-bound uses a queue and explores breadth first. LIFO uses a stack and explores depth first. Least-cost (best-first) branch-and-bound uses a priority queue ordered by bound and usually explores the fewest nodes.",
      "Correctness requires an admissible bound, one that never underestimates the achievable optimum for a minimisation problem. A weak but admissible bound costs extra time; an inadmissible bound can discard the true optimum.",
    ],
    keyConcepts: [
      "Live node, E-node (node being expanded), dead/killed node.",
      "Incumbent = best solution found so far.",
      "Bounding function must be admissible.",
      "FIFO, LIFO and least-cost search strategies.",
    ],
    steps: [
      "Create the root node representing the empty partial solution.",
      "Compute its bound and place it in the live-node list.",
      "Select a live node as the E-node according to the strategy.",
      "Generate its children and compute each child's bound.",
      "Kill children whose bound cannot beat the incumbent.",
      "Update the incumbent when a complete solution is better.",
      "Repeat until no live nodes remain; the incumbent is optimal.",
    ],
    pseudocode:
      "ALGORITHM BranchAndBound(root)\n  best <- INF; Q <- {root}\n  while Q not empty do\n    node <- select and remove from Q      // FIFO, LIFO, or least bound\n    if node.bound >= best then continue   // kill\n    if node is a complete solution then\n      best <- min(best, node.cost)\n    else\n      for each child of node do\n        compute child.bound\n        if child.bound < best then add child to Q\n  return best",
    example: {
      title: "Least-cost search on a tiny minimisation tree",
      dryRun: [
        "Root bound 10. Children A (bound 12), B (bound 14), C (bound 11).",
        "Least-cost picks C first; expanding C yields a complete solution of cost 13. Incumbent = 13.",
        "A has bound 12 < 13, so it stays alive; B has bound 14 >= 13 and is killed immediately.",
        "Expand A: it yields a complete solution of cost 12. Incumbent = 12.",
        "No live nodes remain with a bound below 12.",
        "Answer: optimum 12, and node B's entire subtree was never explored.",
      ],
    },
    time: "Exponential in the worst case; good bounds reduce the explored tree dramatically.",
    space: "Depends on the strategy: LIFO needs O(depth), FIFO and least-cost may need O(width).",
    important: [
      "Branch-and-bound returns the exact optimum, unlike an approximation algorithm.",
      "Better bounds mean less search but more work per node — there is a trade-off.",
      "Backtracking is essentially branch-and-bound with feasibility-only pruning.",
    ],
    mistakes: [
      "Using a bound that can exceed the true optimum for a minimisation problem.",
      "Failing to update the incumbent, so nothing gets pruned.",
      "Storing the whole tree in memory with a breadth-first strategy on a large instance.",
    ],
    practice: [
      "Compare FIFO, LIFO and least-cost search on the same small tree.",
      "Explain why an inadmissible bound breaks correctness.",
      "Describe how the incumbent drives pruning.",
    ],
  },
  {
    slug: "bb-knapsack",
    unit: 4,
    title: "Knapsack Problem (Branch and Bound)",
    intro:
      "The 0/1 knapsack can be solved exactly by branch-and-bound, using the fractional solution as the optimistic estimate.",
    definition:
      "Branch-and-bound for the 0/1 knapsack problem explores include/exclude decisions per item and bounds each node using the fractional (greedy ratio) relaxation of the remaining items.",
    explanation: [
      "Sort the items by decreasing value-to-weight ratio. At each node we decide whether the next item is taken or left behind, so the state-space tree is binary.",
      "The upper bound at a node is the profit already collected plus the value obtainable by greedily filling the remaining capacity with fractions of the remaining items. Because fractions are allowed, this is always at least the true best from that node.",
      "Many texts negate profits so the problem becomes minimisation and the bound becomes a lower bound. Either formulation is fine as long as it is consistent.",
      "A node is killed when its bound does not exceed the value of the best complete solution found so far, or when the accumulated weight exceeds the capacity.",
    ],
    keyConcepts: [
      "Items sorted by value/weight ratio.",
      "Binary include/exclude tree.",
      "Upper bound from the fractional relaxation.",
      "Nodes exceeding capacity are infeasible and killed.",
    ],
    steps: [
      "Sort items by decreasing value/weight ratio.",
      "At the root, weight and profit are 0 and the bound is the fractional optimum.",
      "For the current item, create the include child (if it fits) and the exclude child.",
      "Compute each child's bound by greedily filling the remaining capacity.",
      "Kill children whose bound is not better than the incumbent.",
      "Continue until no live nodes remain.",
    ],
    pseudocode:
      "FUNCTION Bound(level, profit, weight)\n  if weight >= W then return 0\n  bound <- profit; w <- weight; j <- level\n  while j <= n and w + wt[j] <= W do\n    w <- w + wt[j]; bound <- bound + val[j]; j <- j + 1\n  if j <= n then\n    bound <- bound + (W - w) * val[j] / wt[j]   // fractional part\n  return bound",
    example: {
      title: "Capacity 10 with items (value, weight) = (40,4), (42,7), (25,5), (12,3)",
      dryRun: [
        "Ratios: 10, 6, 5, 4 — already sorted.",
        "Root bound: take item1 (40, w = 4), then 6 of item2's 7 units: 40 + 42*6/7 = 76.",
        "Include item1: profit 40, weight 4. Bound still 76.",
        "Include item2: weight 11 > 10, infeasible, killed.",
        "Exclude item2, include item3: profit 65, weight 9. Bound = 65 + 12*1/3 = 69.",
        "Include item4 would need weight 12, infeasible; excluding it gives the complete solution 65. Incumbent = 65.",
        "All remaining live nodes have bounds at or below 65, so the optimum is 65 with items 1 and 3.",
      ],
    },
    time: "Exponential in the worst case, but typically far faster than examining all 2^n subsets.",
    space: "O(n) for depth-first search; more for best-first search.",
    important: [
      "The fractional bound is exactly why the greedy fractional solution matters.",
      "Dynamic programming gives O(nW), which can be better when W is small.",
      "Branch-and-bound wins when W is huge but good bounds prune heavily.",
    ],
    mistakes: [
      "Using a bound that ignores the fractional part, making it too tight and unsafe.",
      "Forgetting to sort by ratio, which ruins the bound quality.",
      "Allowing infeasible nodes to survive.",
    ],
    practice: [
      "Run branch-and-bound on capacity 15 with items (10,2), (10,4), (12,6), (18,9).",
      "Explain why the fractional relaxation is an upper bound.",
      "Compare branch-and-bound with the O(nW) table for W = 10^9.",
    ],
  },
  {
    slug: "bb-tsp",
    unit: 4,
    title: "Traveling Salesman Problem (Branch and Bound)",
    intro:
      "Visit every city once, return home, and pay as little as possible. Branch-and-bound finds the exact best tour without checking every permutation.",
    definition:
      "The travelling salesman problem asks for the minimum-cost Hamiltonian cycle in a weighted complete graph. Branch-and-bound solves it exactly using cost-matrix reduction to bound each node.",
    explanation: [
      "Brute force examines (n-1)!/2 tours for a symmetric instance, which is hopeless beyond about a dozen cities. Held-Karp dynamic programming reduces this to O(n^2 * 2^n), still exponential but much better.",
      "Branch-and-bound works on the cost matrix. Row reduction subtracts the smallest entry of each row from that row; column reduction does the same for columns. The total amount subtracted is a valid lower bound on any tour, because every tour must use one entry from each row and each column.",
      "Branching fixes a particular edge (i, j): set row i and column j to infinity, forbid the reverse edge, reduce the remaining matrix, and add the new reduction cost to the parent bound.",
      "Nodes whose bound exceeds the cost of the best tour found so far are killed. The search ends with a provably optimal tour.",
    ],
    keyConcepts: [
      "Cost matrix reduction gives a valid lower bound.",
      "Branching fixes or forbids one edge.",
      "Killed nodes have bound >= incumbent tour cost.",
      "Brute force is (n-1)!/2; Held-Karp is O(n^2 * 2^n).",
    ],
    steps: [
      "Write the cost matrix with infinity on the diagonal.",
      "Reduce every row, then every column; the sum subtracted is the root bound.",
      "Choose an edge (i, j) to branch on.",
      "For the include child, blank out row i and column j, forbid (j, i), reduce, and add the cost.",
      "For the exclude child, set entry (i, j) to infinity, reduce, and add the cost.",
      "Expand the live node with the smallest bound and prune against the incumbent.",
    ],
    pseudocode:
      "ALGORITHM TSP_BB(costMatrix)\n  reduce rows and columns; bound <- total reduction\n  push root(bound) into priority queue\n  best <- INF\n  while queue not empty do\n    node <- node with smallest bound\n    if node.bound >= best then continue\n    if node.path contains all cities then\n      best <- min(best, node.cost + return edge)\n    else\n      for each unvisited city j do\n        child <- node extended by edge (last, j)\n        child.bound <- node.bound + reduction cost of child matrix\n        if child.bound < best then push child\n  return best",
    example: {
      title: "Row and column reduction of a 4-city matrix",
      dryRun: [
        "Matrix rows (INF on the diagonal): [INF,20,30,10], [15,INF,16,4], [3,5,INF,2], [19,6,18,INF].",
        "Row minima are 10, 4, 2 and 6; subtracting gives rows [INF,10,20,0], [11,INF,12,0], [1,3,INF,0], [13,0,12,INF].",
        "Row reduction total: 10 + 4 + 2 + 6 = 22.",
        "Column minima of the reduced matrix are 1, 0, 12 and 0.",
        "Subtracting those costs another 1 + 12 = 13.",
        "Root lower bound = 22 + 13 = 35, so no tour can cost less than 35.",
        "Branching on edges and re-reducing refines the bound until the optimal tour is proved.",
      ],
    },
    time: "Exponential in the worst case; typically far better than brute force.",
    space: "O(n^2) per live node for the reduced matrix, times the number of live nodes.",
    important: [
      "The travelling salesman problem is NP-hard, so no polynomial algorithm is known.",
      "For metric instances, a 1.5-approximation (Christofides) is available if an exact answer is not required.",
      "Reduction is valid because every tour uses exactly one entry from each row and column.",
    ],
    mistakes: [
      "Forgetting to forbid the reverse edge when an edge is included.",
      "Adding the reduction cost of the parent twice.",
      "Leaving zeros on the diagonal instead of infinity.",
    ],
    practice: [
      "Complete the branch-and-bound search for the 4-city matrix above.",
      "Explain why matrix reduction never overestimates the optimal tour.",
      "Compare the node counts of least-cost and depth-first strategies.",
    ],
  },
];
