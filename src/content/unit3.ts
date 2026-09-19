import type { Topic } from "./types";

export const unit3: Topic[] = [
  {
    slug: "greedy-knapsack",
    unit: 3,
    title: "Knapsack Problem (Greedy)",
    intro:
      "You have a bag with limited capacity and items with weights and values. Which items maximise the value you carry away?",
    definition:
      "In the fractional knapsack problem, items may be taken in fractions, and the greedy rule of picking the highest value-to-weight ratio first gives the optimal solution.",
    explanation: [
      "Compute the ratio value/weight for every item and sort the items in decreasing order of that ratio. Take whole items while they fit, then fill the remaining capacity with a fraction of the next item.",
      "This works because the space in the bag is interchangeable: every unit of capacity should carry the densest value available, and fractions let us use the capacity exactly.",
      "The same rule fails for the 0/1 knapsack problem, where items are indivisible. A greedy choice may fill the bag with a dense but bulky item and leave unusable space behind.",
      "Sorting dominates the cost, so the algorithm runs in O(n log n). With a linear-time median-of-medians selection the greedy solution can even be found in O(n).",
    ],
    keyConcepts: [
      "Value-to-weight ratio is the greedy criterion.",
      "Fractional items make the greedy choice safe.",
      "The 0/1 version needs dynamic programming instead.",
      "Sorting costs O(n log n).",
    ],
    steps: [
      "Compute value/weight for every item.",
      "Sort items in decreasing order of that ratio.",
      "Walk the sorted list, taking each whole item that fits.",
      "When an item does not fit, take the fraction that fills the remaining capacity.",
      "Stop when the capacity is exhausted.",
    ],
    pseudocode:
      "ALGORITHM FractionalKnapsack(v[1..n], w[1..n], W)\n  sort items by v[i]/w[i] descending\n  total <- 0; cap <- W\n  for i <- 1 to n do\n    if w[i] <= cap then\n      total <- total + v[i]; cap <- cap - w[i]\n    else\n      total <- total + v[i] * (cap / w[i]); cap <- 0; break\n  return total",
    example: {
      title: "Capacity 50 with items (60,10), (100,20), (120,30)",
      dryRun: [
        "Ratios: 60/10 = 6, 100/20 = 5, 120/30 = 4.",
        "Sorted order is already item1, item2, item3.",
        "Take item1 whole: value 60, capacity left 40.",
        "Take item2 whole: value 160, capacity left 20.",
        "Item3 weighs 30 but only 20 capacity remains, so take 20/30 = 2/3 of it: 120 * 2/3 = 80.",
        "Total value = 60 + 100 + 80 = 240.",
        "For comparison, the 0/1 optimum is only 220 (items 2 and 3).",
      ],
    },
    time: "O(n log n), dominated by sorting.",
    space: "O(1) extra space beyond the sorted array.",
    important: [
      "Greedy is provably optimal for the fractional version only.",
      "Highest value first and lowest weight first are both wrong criteria.",
      "The fractional optimum is always at least the 0/1 optimum, which makes it a useful upper bound in branch-and-bound.",
    ],
    mistakes: [
      "Applying the ratio rule to indivisible items and claiming optimality.",
      "Sorting in ascending instead of descending ratio order.",
      "Forgetting to scale the value when taking a fraction.",
    ],
    practice: [
      "Solve the fractional knapsack for capacity 15 with items (10,2), (5,3), (15,5), (7,7), (6,1).",
      "Give an instance where taking the highest value first is not optimal.",
      "Explain why the fractional optimum bounds the 0/1 optimum from above.",
    ],
  },
  {
    slug: "dijkstra",
    unit: 3,
    title: "Dijkstra Algorithm",
    intro:
      "Starting from one city, what is the cheapest route to every other city? Dijkstra answers that, one nearest city at a time.",
    definition:
      "Dijkstra algorithm computes shortest paths from a single source to all vertices of a graph with non-negative edge weights, by repeatedly finalising the nearest unvisited vertex.",
    explanation: [
      "Every vertex holds a tentative distance, initialised to infinity except the source, which is zero. A priority queue keeps the unvisited vertices ordered by tentative distance.",
      "Repeatedly extract the vertex u with the smallest tentative distance and mark it final. Because all edge weights are non-negative, no later path can reach u more cheaply.",
      "Then relax every edge (u, v): if dist[u] + w(u,v) < dist[v], update dist[v] and record u as the predecessor of v. The predecessor array lets you reconstruct the actual paths.",
      "With a binary min-heap the cost is O((V + E) log V); with a simple array scan it is O(V^2), which is better for dense graphs. A Fibonacci heap improves the bound to O(E + V log V).",
    ],
    keyConcepts: [
      "Greedy: always finalise the closest unvisited vertex.",
      "Relaxation improves tentative distances.",
      "Requires non-negative edge weights.",
      "Predecessor array reconstructs paths.",
    ],
    steps: [
      "Set dist[source] = 0 and all other distances to infinity.",
      "Insert all vertices into a priority queue keyed by distance.",
      "Extract the vertex u with minimum distance and mark it visited.",
      "For every neighbour v of u, relax the edge (u, v).",
      "Repeat until the queue is empty.",
    ],
    pseudocode:
      "ALGORITHM Dijkstra(G, s)\n  for each vertex v do dist[v] <- INF; prev[v] <- NIL\n  dist[s] <- 0\n  Q <- all vertices, keyed by dist\n  while Q not empty do\n    u <- ExtractMin(Q)\n    for each edge (u, v) with weight w do\n      if dist[u] + w < dist[v] then\n        dist[v] <- dist[u] + w\n        prev[v] <- u\n        DecreaseKey(Q, v, dist[v])",
    example: {
      title: "Dry run from A on edges A-B 4, A-C 2, C-B 1, B-D 5, C-D 8",
      dryRun: [
        "Initial: dist = {A:0, B:INF, C:INF, D:INF}.",
        "Extract A (0). Relax A-B: dist[B] = 4. Relax A-C: dist[C] = 2.",
        "Extract C (2, the smallest). Relax C-B: 2 + 1 = 3 < 4, so dist[B] = 3, prev[B] = C.",
        "Relax C-D: 2 + 8 = 10, so dist[D] = 10, prev[D] = C.",
        "Extract B (3). Relax B-D: 3 + 5 = 8 < 10, so dist[D] = 8, prev[D] = B.",
        "Extract D (8). Queue is empty.",
        "Final distances: A 0, C 2, B 3, D 8. Path to D is A -> C -> B -> D.",
      ],
    },
    time: "O((V + E) log V) with a binary heap; O(V^2) with an array.",
    space: "O(V) for the distance, predecessor and visited arrays.",
    important: [
      "A single negative edge can make the answer wrong, because a finalised vertex is never revisited.",
      "Use Bellman-Ford when negative weights are possible.",
      "On an unweighted graph Dijkstra degenerates into breadth-first search.",
    ],
    mistakes: [
      "Marking a vertex visited before it is extracted as the minimum.",
      "Relaxing edges out of an unvisited vertex.",
      "Applying Dijkstra to a graph with negative edges.",
    ],
    practice: [
      "Run Dijkstra by hand on a graph with six vertices.",
      "Give a small graph with one negative edge where Dijkstra gives the wrong answer.",
      "Explain when the O(V^2) array version beats the heap version.",
    ],
  },
  {
    slug: "dp-techniques",
    unit: 3,
    title: "Dynamic Programming Techniques",
    intro:
      "Dynamic programming is recursion with a memory. Solve each small subproblem once, write down the answer, and reuse it.",
    definition:
      "Dynamic programming solves a problem by combining solutions to overlapping subproblems, each of which is solved only once and stored in a table.",
    explanation: [
      "Two properties are required. Optimal substructure means an optimal solution is built from optimal solutions of subproblems. Overlapping subproblems means the same subproblem is reached many times by a naive recursion.",
      "There are two implementation styles. Memoization is top-down: write the natural recursion and cache each result the first time it is computed. Tabulation is bottom-up: fill a table from the smallest subproblems upwards, with no recursion at all.",
      "The running time is roughly the number of distinct subproblems multiplied by the work done per subproblem. Fibonacci has n subproblems and constant work, so it becomes O(n) instead of exponential.",
      "Space can often be reduced. If each table row depends only on the previous row, a rolling array of one or two rows is enough, turning O(nW) space into O(W).",
    ],
    keyConcepts: [
      "Optimal substructure plus overlapping subproblems.",
      "Memoization (top-down) versus tabulation (bottom-up).",
      "Time = number of states x work per state.",
      "Rolling arrays reduce space.",
      "Backtracking through the table recovers the actual solution.",
    ],
    steps: [
      "Define the state precisely, e.g. dp[i][w].",
      "Write the recurrence relating a state to smaller states.",
      "State the base cases.",
      "Choose an evaluation order so dependencies are ready.",
      "Fill the table, then read off the answer and optionally reconstruct the solution.",
    ],
    pseudocode:
      "// Fibonacci, tabulated\nALGORITHM Fib(n)\n  dp[0] <- 0; dp[1] <- 1\n  for i <- 2 to n do\n    dp[i] <- dp[i-1] + dp[i-2]\n  return dp[n]",
    example: {
      title: "Why naive Fibonacci recursion is exponential",
      dryRun: [
        "Fib(5) calls Fib(4) and Fib(3).",
        "Fib(4) calls Fib(3) and Fib(2); Fib(3) is now computed twice.",
        "Fib(3) calls Fib(2) and Fib(1); Fib(2) appears three times overall.",
        "The call tree has about 1.6^n nodes, so the naive version is exponential.",
        "With memoization each of Fib(0)..Fib(5) is computed once: 6 states, constant work each.",
        "Tabulated: dp = [0, 1, 1, 2, 3, 5], answer 5, in O(n) time and O(1) space with two variables.",
      ],
    },
    time: "States x work per state; for Fibonacci O(n), for 0/1 knapsack O(nW), for LCS O(mn).",
    space: "O(number of states), often reducible with rolling arrays.",
    important: [
      "Dynamic programming differs from divide-and-conquer precisely because subproblems overlap.",
      "It differs from greedy because it considers all choices at each state instead of committing to one.",
      "If subproblems do not overlap, plain recursion is simpler and just as fast.",
    ],
    mistakes: [
      "Defining a state that does not capture everything the recurrence needs.",
      "Filling the table in an order where dependencies are not yet computed.",
      "Using dynamic programming on a problem without optimal substructure, such as longest simple path.",
    ],
    practice: [
      "Write the memoized and tabulated versions of the coin change problem.",
      "Define the state for the 'climbing stairs with 1, 2 or 3 steps' problem.",
      "Reduce the space of the 0/1 knapsack table to a single row.",
    ],
  },
  {
    slug: "principle-of-optimality",
    unit: 3,
    title: "Principle of Optimality",
    intro:
      "Dynamic programming only works if optimal answers are built from optimal pieces. That claim is the principle of optimality.",
    definition:
      "The principle of optimality states that in an optimal solution, every decision sequence from any intermediate state onwards is itself optimal for that state.",
    explanation: [
      "Applied to shortest paths: if the shortest path from A to D passes through B, then the portion from A to B must itself be a shortest A-to-B path. If it were not, replacing it with a shorter one would shorten the whole path — a contradiction.",
      "This cut-and-paste argument is the standard way of proving optimal substructure. Assume a subpath is not optimal, replace it, and derive a contradiction with the optimality of the whole.",
      "Not every problem satisfies the principle. The longest simple path problem fails, because gluing two longest subpaths may repeat a vertex and stop being a simple path.",
      "When the principle holds, the optimal value can be expressed by a recurrence over subproblems, which is exactly what makes a dynamic programming formulation possible.",
    ],
    keyConcepts: [
      "Optimal substructure is the formal name of the principle.",
      "Cut-and-paste proof by contradiction.",
      "Holds for shortest paths, knapsack, LCS, matrix chain multiplication.",
      "Fails for longest simple paths.",
    ],
    steps: [
      "Assume you are given an optimal solution to the whole problem.",
      "Identify a subproblem it contains.",
      "Assume the sub-solution is not optimal for that subproblem.",
      "Replace it with a better one and rebuild the whole solution.",
      "Observe the whole solution improved, contradicting its optimality.",
    ],
    example: {
      title: "Cut-and-paste proof for shortest paths",
      dryRun: [
        "Let P be a shortest path from A to D, passing through B.",
        "Write P as P1 (A to B) followed by P2 (B to D), so cost(P) = cost(P1) + cost(P2).",
        "Suppose some path Q from A to B is cheaper than P1.",
        "Then Q followed by P2 is a valid A-to-D path with cost cost(Q) + cost(P2) < cost(P).",
        "That contradicts P being shortest, so P1 must already be a shortest A-to-B path.",
        "The same argument applies to P2, which establishes optimal substructure.",
      ],
    },
    time: "Not applicable — this is a structural property.",
    space: "Not applicable.",
    important: [
      "Always check the principle before writing a dynamic programming recurrence.",
      "Greedy algorithms need the stronger greedy-choice property in addition to optimal substructure.",
      "A counterexample is the fastest way to show the principle fails.",
    ],
    mistakes: [
      "Assuming every optimisation problem has optimal substructure.",
      "Confusing optimal substructure with overlapping subproblems — both are needed.",
      "Using a non-additive objective where subproblem costs cannot be combined.",
    ],
    practice: [
      "Show that the 0/1 knapsack problem has optimal substructure.",
      "Give a graph where two longest simple subpaths cannot be joined.",
      "State the principle of optimality for the matrix chain problem.",
    ],
  },
  {
    slug: "floyd",
    unit: 3,
    title: "Floyd Algorithm",
    intro:
      "Floyd's algorithm fills in a complete table of shortest distances between every pair of vertices, using three tidy loops.",
    definition:
      "Floyd-Warshall computes all-pairs shortest path distances in a weighted directed graph by allowing progressively more vertices to act as intermediate points.",
    explanation: [
      "Start with the adjacency matrix: d[i][j] is the direct edge weight, or infinity if no edge exists, and 0 on the diagonal.",
      "Then consider each vertex k in turn as a permitted intermediate vertex. For every pair (i, j), check whether going i -> k -> j is cheaper than the current best: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
      "After the loop over all k, d[i][j] is the shortest distance using any intermediate vertices at all. The k loop must be the outermost one; swapping the loops breaks correctness.",
      "The algorithm handles negative edge weights, provided there is no negative-weight cycle. A negative entry on the diagonal after the run signals such a cycle.",
    ],
    keyConcepts: [
      "Three nested loops with k outermost.",
      "Update rule d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
      "Handles negative weights but not negative cycles.",
      "A predecessor matrix reconstructs the paths.",
    ],
    steps: [
      "Initialise d as the weight matrix, with 0 on the diagonal and infinity where no edge exists.",
      "For k from 1 to n:",
      "  For i from 1 to n, for j from 1 to n:",
      "    Set d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
      "After all k, d holds all-pairs shortest distances.",
    ],
    pseudocode:
      "ALGORITHM Floyd(W[1..n, 1..n])\n  D <- W\n  for k <- 1 to n do\n    for i <- 1 to n do\n      for j <- 1 to n do\n        if D[i][k] + D[k][j] < D[i][j] then\n          D[i][j] <- D[i][k] + D[k][j]\n  return D",
    example: {
      title: "Dry run on 3 vertices with edges 1->2 = 4, 2->3 = 2, 1->3 = 11",
      dryRun: [
        "Initial D: row1 = [0, 4, 11], row2 = [INF, 0, 2], row3 = [INF, INF, 0].",
        "k = 1: no path improves, since nothing reaches vertex 1.",
        "k = 2: check D[1][3] against D[1][2] + D[2][3] = 4 + 2 = 6 < 11, so D[1][3] = 6.",
        "k = 3: no further improvement, since vertex 3 has no outgoing edges.",
        "Final D: row1 = [0, 4, 6], row2 = [INF, 0, 2], row3 = [INF, INF, 0].",
        "The shortest 1-to-3 distance is 6 via vertex 2, not the direct edge of weight 11.",
      ],
    },
    time: "Theta(n^3) regardless of the number of edges.",
    space: "Theta(n^2) for the distance matrix (plus another n^2 if paths are stored).",
    important: [
      "Floyd is preferable to running Dijkstra from every vertex on dense graphs with negative weights.",
      "The k loop must be outermost.",
      "A negative value on the diagonal after the run indicates a negative cycle.",
    ],
    mistakes: [
      "Putting the k loop innermost, which yields incorrect distances.",
      "Using a large integer for infinity and overflowing when two infinities are added.",
      "Forgetting to set the diagonal to zero.",
    ],
    practice: [
      "Run Floyd on a 4-vertex graph of your own.",
      "Explain how to recover the actual path using a predecessor matrix.",
      "Compare Floyd with running Dijkstra V times on a sparse graph.",
    ],
  },
  {
    slug: "lcs",
    unit: 3,
    title: "Longest Common Subsequence",
    intro:
      "How similar are two strings? One good answer is the length of the longest sequence of characters they share in order.",
    definition:
      "A subsequence keeps the order of characters but may skip some. The longest common subsequence (LCS) of two strings is the longest sequence that is a subsequence of both.",
    explanation: [
      "Let X have length m and Y have length n. Define L[i][j] as the LCS length of the first i characters of X and the first j characters of Y.",
      "If X[i] equals Y[j], the matching character must be part of an optimal solution, so L[i][j] = 1 + L[i-1][j-1].",
      "If they differ, the best we can do is drop one character from either string: L[i][j] = max(L[i-1][j], L[i][j-1]).",
      "Base cases are L[0][j] = L[i][0] = 0. Filling the (m+1) x (n+1) table takes Theta(mn) time, and the LCS string itself is recovered by walking back from L[m][n].",
    ],
    keyConcepts: [
      "Subsequence need not be contiguous, unlike a substring.",
      "Match: 1 + diagonal. Mismatch: max of left and top.",
      "Table size (m+1) x (n+1).",
      "Backtracking recovers the actual subsequence.",
    ],
    steps: [
      "Create a table L of size (m+1) x (n+1) filled with zeros in row 0 and column 0.",
      "For i from 1 to m and j from 1 to n:",
      "  If X[i] = Y[j], set L[i][j] = 1 + L[i-1][j-1].",
      "  Otherwise set L[i][j] = max(L[i-1][j], L[i][j-1]).",
      "The LCS length is L[m][n].",
      "Walk back from L[m][n], emitting characters on diagonal moves.",
    ],
    pseudocode:
      "ALGORITHM LCS(X[1..m], Y[1..n])\n  for i <- 0 to m do L[i][0] <- 0\n  for j <- 0 to n do L[0][j] <- 0\n  for i <- 1 to m do\n    for j <- 1 to n do\n      if X[i] = Y[j] then L[i][j] <- L[i-1][j-1] + 1\n      else L[i][j] <- max(L[i-1][j], L[i][j-1])\n  return L[m][n]",
    example: {
      title: "Dry run on X = AGGTAB, Y = GXTXAYB",
      dryRun: [
        "m = 6, n = 7, so the table is 7 x 8.",
        "Row for A: only Y[5] = A matches, giving L values 0,0,0,0,1,1,1.",
        "Row for G: Y[1] = G matches, so that cell becomes 1; values carry forward.",
        "Row for the second G: still 1 at the G column, then 2 after the A column is reached later.",
        "Row for T: Y[3] = T matches after a G was matched, producing 2.",
        "Row for A: Y[5] = A matches after G and T, producing 3.",
        "Row for B: Y[7] = B matches, producing 4 at L[6][7].",
        "LCS length is 4 and the subsequence is GTAB.",
      ],
    },
    time: "Theta(mn).",
    space: "Theta(mn) for the full table, reducible to Theta(min(m, n)) if only the length is needed.",
    important: [
      "The LCS need not be unique, but its length is.",
      "Longest common substring is a different problem with a different recurrence.",
      "The number of distinct subproblems is (m+1)(n+1), which is why brute force enumeration of 2^m subsequences is unnecessary.",
    ],
    mistakes: [
      "Confusing subsequence with substring.",
      "Using 1 + max(left, top) instead of 1 + diagonal on a match.",
      "Reducing space to one row and then trying to reconstruct the string, which needs the full table.",
    ],
    practice: [
      "Compute the LCS of ABCBDAB and BDCABA.",
      "Explain why the answer may not be unique.",
      "Modify the recurrence to find the longest common substring.",
    ],
  },
  {
    slug: "obst",
    unit: 3,
    title: "Optimal Binary Search Trees",
    intro:
      "If some keys are searched far more often than others, the best search tree is not the most balanced one — it is the one that keeps frequent keys near the root.",
    definition:
      "Given keys in sorted order with search probabilities, an optimal binary search tree is one that minimises the expected number of comparisons per search.",
    explanation: [
      "Any key can serve as the root. If key k is chosen as the root of the interval i..j, the left subtree holds keys i..k-1 and the right subtree holds keys k+1..j, and both must themselves be optimal — the principle of optimality in action.",
      "Choosing root k adds one comparison to every key in the interval, so the recurrence is cost[i][j] = min over k of (cost[i][k-1] + cost[k+1][j]) + sum of probabilities from i to j.",
      "The table is filled by increasing interval length. There are O(n^2) intervals and O(n) candidate roots each, giving O(n^3) time and O(n^2) space.",
      "Knuth's monotonicity observation — the optimal root of a larger interval is never to the left of the optimal root of a smaller one — reduces the running time to O(n^2).",
    ],
    keyConcepts: [
      "Every key is tried as the root of every interval.",
      "Subtrees of an optimal tree are optimal.",
      "Adding a level adds the interval probability sum to the cost.",
      "O(n^3) naive, O(n^2) with Knuth optimisation.",
    ],
    steps: [
      "Sort the keys and list their probabilities.",
      "Initialise cost[i][i] = p[i] for single keys.",
      "For increasing interval lengths, for every interval i..j:",
      "  Try every k in i..j as the root and take the minimum total cost.",
      "  Add the sum of probabilities of the interval.",
      "Record the chosen roots so the tree can be reconstructed.",
    ],
    pseudocode:
      "ALGORITHM OptimalBST(p[1..n])\n  for i <- 1 to n do C[i][i] <- p[i]\n  for len <- 2 to n do\n    for i <- 1 to n-len+1 do\n      j <- i + len - 1\n      C[i][j] <- INF\n      S <- p[i] + ... + p[j]\n      for k <- i to j do\n        left  <- (k > i) ? C[i][k-1] : 0\n        right <- (k < j) ? C[k+1][j] : 0\n        if left + right + S < C[i][j] then\n          C[i][j] <- left + right + S; R[i][j] <- k\n  return C[1][n]",
    example: {
      title: "Three keys with frequencies 34, 8, 50",
      dryRun: [
        "Keys A, B, C with frequencies 34, 8, 50 (total 92).",
        "Single intervals: C[1][1] = 34, C[2][2] = 8, C[3][3] = 50.",
        "Interval A..B (sum 42): root A gives 0 + 8 + 42 = 50; root B gives 34 + 0 + 42 = 76. Best 50, root A.",
        "Interval B..C (sum 58): root B gives 0 + 50 + 58 = 108; root C gives 8 + 0 + 58 = 66. Best 66, root C.",
        "Interval A..C (sum 92): root A gives 0 + 66 + 92 = 158; root B gives 34 + 50 + 92 = 176; root C gives 50 + 0 + 92 = 142.",
        "Minimum is 142 with root C, left subtree rooted at A with B as its right child.",
        "The frequent key C sits at the root even though the tree is unbalanced.",
      ],
    },
    time: "O(n^3) with the straightforward triple loop; O(n^2) with Knuth optimisation.",
    space: "O(n^2) for the cost and root tables.",
    important: [
      "An optimal BST is generally not height balanced.",
      "Some formulations also include unsuccessful search probabilities for the gaps between keys.",
      "The root table is essential for reconstructing the tree, not just its cost.",
    ],
    mistakes: [
      "Forgetting to add the interval probability sum at each level.",
      "Filling the table by rows instead of by increasing interval length.",
      "Assuming the median key is always the optimal root.",
    ],
    practice: [
      "Build the optimal BST for four keys with frequencies 10, 12, 16, 21.",
      "Explain the role of the root table R[i][j].",
      "State why the interval length must increase in the outer loop.",
    ],
  },
];
