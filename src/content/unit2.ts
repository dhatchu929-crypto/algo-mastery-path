import type { Topic } from "./types";

export const unit2: Topic[] = [
  {
    slug: "max-and-min",
    unit: 2,
    title: "Finding Maximum and Minimum",
    intro:
      "Finding the largest and smallest value at the same time is the simplest place to see divide-and-conquer save real work.",
    definition:
      "Given an array of n elements, the max-min problem asks for both the largest and the smallest element using as few comparisons as possible.",
    explanation: [
      "The straightforward approach scans the array once and compares every element against the current maximum and the current minimum. That costs 2(n-1) comparisons.",
      "Divide-and-conquer splits the array into two halves, finds the maximum and minimum of each half recursively, and then combines with just two comparisons: one for the two maxima and one for the two minima.",
      "The recurrence is T(n) = 2T(n/2) + 2 with T(2) = 1, which solves to about 3n/2 - 2 comparisons. That is a 25 percent saving over the naive scan.",
      "The same saving can be obtained iteratively by processing elements in pairs: compare the pair first (one comparison), then compare the smaller against the minimum and the larger against the maximum (two more), giving three comparisons per two elements.",
    ],
    keyConcepts: [
      "Naive scan: 2(n-1) comparisons.",
      "Divide-and-conquer: about 3n/2 - 2 comparisons.",
      "Combine step costs only two comparisons.",
      "Pairing elements achieves the same bound without recursion.",
    ],
    steps: [
      "If the segment has one element, it is both the max and the min.",
      "If it has two elements, one comparison decides both.",
      "Otherwise split at the midpoint.",
      "Recursively find (max, min) of each half.",
      "Return (max of the two maxima, min of the two minima).",
    ],
    pseudocode:
      "ALGORITHM MaxMin(A, low, high)\n  if low = high then return (A[low], A[low])\n  if high = low + 1 then\n    if A[low] < A[high] then return (A[high], A[low])\n    else return (A[low], A[high])\n  mid <- (low + high) / 2\n  (max1, min1) <- MaxMin(A, low, mid)\n  (max2, min2) <- MaxMin(A, mid+1, high)\n  return (max(max1, max2), min(min1, min2))",
    example: {
      title: "Dry run on A = [22, 13, -5, -8, 15, 60, 17, 31]",
      dryRun: [
        "Split into [22, 13, -5, -8] and [15, 60, 17, 31].",
        "Left half splits into [22, 13] -> (22, 13) and [-5, -8] -> (-5, -8).",
        "Combine left: max(22, -5) = 22, min(13, -8) = -8, so (22, -8).",
        "Right half splits into [15, 60] -> (60, 15) and [17, 31] -> (31, 17).",
        "Combine right: max(60, 31) = 60, min(15, 17) = 15, so (60, 15).",
        "Final combine: max(22, 60) = 60, min(-8, 15) = -8. Answer: max = 60, min = -8.",
        "Comparison count: 3 * 8 / 2 - 2 = 10, against 14 for the naive scan.",
      ],
    },
    time: "Theta(n); about 3n/2 - 2 comparisons.",
    space: "Theta(log n) for the recursion stack; Theta(1) for the iterative pairing version.",
    important: [
      "The order of growth is linear either way — the saving is in the constant factor.",
      "A linear number of comparisons is optimal, since every element must be inspected.",
      "The pairing version is preferred in practice because it avoids recursion overhead.",
    ],
    mistakes: [
      "Comparing every element against both max and min even after the pair comparison.",
      "Handling the two-element base case incorrectly and losing one of the values.",
      "Claiming the improvement changes the asymptotic complexity.",
    ],
    practice: [
      "Count the comparisons for n = 16 with both methods.",
      "Write the iterative pairing algorithm for an odd number of elements.",
      "Prove that at least n-1 comparisons are needed to find the maximum alone.",
    ],
  },
  {
    slug: "quick-sort",
    unit: 2,
    title: "Quick Sort",
    intro:
      "Quick sort does all its work while dividing. Choose a pivot, put smaller items on the left and larger on the right, then repeat.",
    definition:
      "Quick sort is a divide-and-conquer sorting algorithm that partitions the array around a pivot so the pivot reaches its final position, then sorts the two sides recursively.",
    explanation: [
      "Partitioning is the heart of the algorithm. After a partition step, the pivot is exactly where it belongs in the sorted array, everything to its left is not greater, and everything to its right is not smaller.",
      "Because the pivot is already placed, there is no combine step at all. The recursion simply sorts the two sides.",
      "If the pivot splits the array evenly, the recurrence is T(n) = 2T(n/2) + n, giving Theta(n log n). If the pivot is always the smallest or largest element, one side is empty and the recurrence becomes T(n) = T(n-1) + n, giving Theta(n^2).",
      "Random or median-of-three pivot selection makes the quadratic case vanishingly unlikely, which is why quick sort is usually the fastest general-purpose sort in practice.",
    ],
    keyConcepts: [
      "Partition places the pivot in its final position.",
      "No combine step is needed.",
      "Average case Theta(n log n), worst case Theta(n^2).",
      "In place but not stable.",
      "Pivot choice decides the performance.",
    ],
    steps: [
      "If the segment has fewer than two elements, it is sorted.",
      "Choose a pivot.",
      "Partition the segment so smaller elements precede the pivot and larger elements follow it.",
      "Recursively sort the left part and the right part.",
    ],
    pseudocode:
      "ALGORITHM QuickSort(A, low, high)\n  if low < high then\n    p <- Partition(A, low, high)\n    QuickSort(A, low, p-1)\n    QuickSort(A, p+1, high)\n\nALGORITHM Partition(A, low, high)   // Lomuto, pivot = A[high]\n  pivot <- A[high]\n  i <- low - 1\n  for j <- low to high-1 do\n    if A[j] <= pivot then\n      i <- i + 1\n      swap A[i] and A[j]\n  swap A[i+1] and A[high]\n  return i + 1",
    example: {
      title: "Dry run on A = [10, 80, 30, 90, 40, 50, 70] with pivot 70",
      dryRun: [
        "pivot = 70, i = -1.",
        "j = 0: A[0] = 10 <= 70, i = 0, swap A[0] with itself -> [10, 80, 30, 90, 40, 50, 70].",
        "j = 1: 80 > 70, no action.",
        "j = 2: 30 <= 70, i = 1, swap A[1] and A[2] -> [10, 30, 80, 90, 40, 50, 70].",
        "j = 3: 90 > 70, no action.",
        "j = 4: 40 <= 70, i = 2, swap A[2] and A[4] -> [10, 30, 40, 90, 80, 50, 70].",
        "j = 5: 50 <= 70, i = 3, swap A[3] and A[5] -> [10, 30, 40, 50, 80, 90, 70].",
        "Finally swap A[4] and A[6] -> [10, 30, 40, 50, 70, 90, 80]; pivot index 4.",
        "Recurse on [10, 30, 40, 50] and on [90, 80].",
      ],
    },
    time: "Best and average Theta(n log n); worst case Theta(n^2).",
    space: "Theta(log n) stack on average, Theta(n) in the worst case unless tail recursion is removed.",
    important: [
      "Already sorted input is the worst case when the first or last element is used as the pivot.",
      "Quick sort is not stable because partitioning swaps distant elements.",
      "Switching to insertion sort for very small segments speeds up real implementations.",
    ],
    mistakes: [
      "Including the pivot in a recursive call, which causes infinite recursion.",
      "Using A[low] as the pivot with the Lomuto loop written for A[high].",
      "Claiming quick sort is O(n log n) in the worst case.",
    ],
    practice: [
      "Trace quick sort on [5, 3, 8, 4, 2] with the last element as pivot.",
      "Explain why median-of-three pivoting helps on nearly sorted input.",
      "Show the recurrence and solution for the fully unbalanced case.",
    ],
  },
  {
    slug: "merge-sort",
    unit: 2,
    title: "Merge Sort",
    intro:
      "Merge sort divides blindly and works hard when combining. The payoff is a guaranteed n log n running time.",
    definition:
      "Merge sort splits an array at its midpoint, sorts both halves recursively, and merges the two sorted halves into one sorted array.",
    explanation: [
      "The split does not look at the data at all, so the recursion tree is always perfectly balanced. That is why the worst case is no worse than the best case.",
      "Merging two sorted runs of total length n takes exactly linear time: compare the fronts of the two runs and move the smaller one, repeating until both are exhausted.",
      "The recurrence T(n) = 2T(n/2) + Theta(n) falls into case 2 of the Master theorem, giving Theta(n log n).",
      "Merge sort is stable if the merge takes from the left run when the fronts are equal. On arrays it needs Theta(n) auxiliary space; on linked lists the merge can relink nodes and use only Theta(1) extra node space.",
    ],
    keyConcepts: [
      "Balanced split independent of the data.",
      "Linear-time merge is the combine step.",
      "Guaranteed Theta(n log n) in all cases.",
      "Stable, but needs Theta(n) auxiliary space on arrays.",
    ],
    steps: [
      "If the segment has fewer than two elements, return.",
      "Compute mid = (low + high) / 2.",
      "Recursively merge sort the two halves.",
      "Merge the two sorted halves into a temporary array.",
      "Copy the merged result back.",
    ],
    pseudocode:
      "ALGORITHM MergeSort(A, low, high)\n  if low < high then\n    mid <- (low + high) / 2\n    MergeSort(A, low, mid)\n    MergeSort(A, mid+1, high)\n    Merge(A, low, mid, high)\n\nALGORITHM Merge(A, low, mid, high)\n  i <- low; j <- mid+1; k <- 0\n  while i <= mid and j <= high do\n    if A[i] <= A[j] then B[k++] <- A[i++]\n    else B[k++] <- A[j++]\n  copy any remaining elements of both halves into B\n  copy B back into A[low..high]",
    example: {
      title: "Dry run on A = [38, 27, 43, 3, 9, 82, 10]",
      dryRun: [
        "Split into [38, 27, 43] and [3, 9, 82, 10].",
        "[38, 27, 43] splits into [38] and [27, 43]; merging gives [27, 43], then [27, 38, 43].",
        "[3, 9, 82, 10] splits into [3, 9] and [82, 10].",
        "[3, 9] is already merged as [3, 9]; [82, 10] merges to [10, 82].",
        "Merge [3, 9] with [10, 82] -> [3, 9, 10, 82].",
        "Final merge of [27, 38, 43] and [3, 9, 10, 82]: compare 27 vs 3 -> 3; 27 vs 9 -> 9; 27 vs 10 -> 10; 27 vs 82 -> 27; 38 vs 82 -> 38; 43 vs 82 -> 43; then 82.",
        "Result: [3, 9, 10, 27, 38, 43, 82].",
      ],
    },
    time: "Theta(n log n) in the best, average and worst case.",
    space: "Theta(n) auxiliary space on arrays; Theta(log n) recursion stack.",
    important: [
      "Merge sort is the algorithm of choice when worst-case guarantees or stability matter.",
      "It is the natural choice for external sorting of data too large for memory.",
      "Allocating the temporary array once, outside the recursion, avoids repeated allocation cost.",
    ],
    mistakes: [
      "Forgetting to copy the leftover tail of one half during the merge.",
      "Computing mid as (low + high) / 2 in languages where this can overflow (use low + (high-low)/2).",
      "Breaking stability by taking from the right half when the fronts are equal.",
    ],
    practice: [
      "Count the exact number of comparisons merging [1,3,5] with [2,4,6].",
      "Explain why merge sort's worst case equals its best case.",
      "Adapt merge sort to count the number of inversions in an array.",
    ],
  },
  {
    slug: "strassen-matrix-multiplication",
    unit: 2,
    title: "Strassen Matrix Multiplication",
    intro:
      "Multiplying two matrices seems to need n^3 operations. Strassen showed that clever algebra can beat that bound.",
    definition:
      "Strassen algorithm multiplies two n x n matrices using 7 recursive multiplications of n/2 x n/2 blocks instead of 8, giving a running time of about O(n^2.81).",
    explanation: [
      "Split each matrix into four n/2 x n/2 blocks. The naive block method computes each of the four result blocks from two products, which is eight recursive multiplications and gives T(n) = 8T(n/2) + O(n^2) = Theta(n^3).",
      "Strassen defines seven products P1 to P7 out of sums and differences of the blocks, then reconstructs the four result blocks using only additions and subtractions.",
      "The new recurrence is T(n) = 7T(n/2) + O(n^2). Since log2(7) is about 2.807, the Master theorem case 1 gives T(n) = Theta(n^2.807).",
      "The method assumes n is a power of two, so matrices are padded with zero rows and columns when necessary. Because the hidden constant is large, practical implementations switch to the naive algorithm below a threshold size.",
    ],
    keyConcepts: [
      "Block decomposition into quarters.",
      "7 multiplications instead of 8, at the cost of 18 additions.",
      "Recurrence T(n) = 7T(n/2) + O(n^2).",
      "Exponent log2(7) ~= 2.807.",
    ],
    steps: [
      "Pad the matrices so n is a power of two.",
      "Split A and B into four blocks each: A11, A12, A21, A22 and B11, B12, B21, B22.",
      "Compute the seven products P1..P7 from sums and differences of blocks.",
      "Combine them into C11, C12, C21, C22 using additions and subtractions.",
      "Assemble the blocks into the result and strip any padding.",
    ],
    pseudocode:
      "P1 <- (A11 + A22)(B11 + B22)\nP2 <- (A21 + A22) B11\nP3 <- A11 (B12 - B22)\nP4 <- A22 (B21 - B11)\nP5 <- (A11 + A12) B22\nP6 <- (A21 - A11)(B11 + B12)\nP7 <- (A12 - A22)(B21 + B22)\nC11 <- P1 + P4 - P5 + P7\nC12 <- P3 + P5\nC21 <- P2 + P4\nC22 <- P1 + P3 - P2 + P6",
    example: {
      title: "Counting operations for n = 2 and comparing growth",
      dryRun: [
        "For 2 x 2 matrices the blocks are single numbers.",
        "Naive method: 8 multiplications and 4 additions.",
        "Strassen: 7 multiplications and 18 additions.",
        "For n = 1024 the naive count is 1024^3 ~= 1.07 x 10^9 multiplications.",
        "Strassen needs about 1024^2.807 ~= 2.2 x 10^8, roughly five times fewer.",
        "Because additions are cheap compared with recursive multiplications at large n, the saving is real.",
      ],
    },
    time: "Theta(n^log2 7) = Theta(n^2.807), against Theta(n^3) for the naive method.",
    space: "Theta(n^2) for the temporary block sums at each level.",
    important: [
      "The gain comes from trading one multiplication for extra additions at every level.",
      "Strassen is less numerically stable than the naive algorithm.",
      "The theoretical record for matrix multiplication is lower still, but those algorithms are impractical.",
    ],
    mistakes: [
      "Forgetting to pad non-power-of-two matrices.",
      "Mixing up the signs when reconstructing C11 and C22.",
      "Using Strassen on small matrices where the overhead dominates.",
    ],
    practice: [
      "Verify the Strassen formulas on two specific 2 x 2 matrices.",
      "Solve T(n) = 7T(n/2) + n^2 with the Master theorem.",
      "Explain why 8 recursive multiplications give exactly n^3.",
    ],
  },
  {
    slug: "closest-pair",
    unit: 2,
    title: "Closest Pair",
    intro:
      "Given points scattered on a plane, which two are nearest each other? Brute force is quadratic; divide-and-conquer is n log n.",
    definition:
      "The closest pair problem asks for the two points, among n points in the plane, whose Euclidean distance is smallest.",
    explanation: [
      "Brute force compares all n(n-1)/2 pairs, which is Theta(n^2). The divide-and-conquer approach first sorts the points by x-coordinate, then splits them by a vertical line into two halves of n/2 points each.",
      "It solves both halves recursively, obtaining minimum distances dl and dr, and sets d = min(dl, dr). The only pairs not yet considered are those straddling the dividing line.",
      "Such a pair must lie within distance d of the line, so only a vertical strip of width 2d needs checking. Sorting the strip points by y-coordinate and scanning it, each point needs to be compared with at most a constant number of following points — commonly stated as 7.",
      "The strip check therefore costs O(n) per level. With the y-ordering maintained by merging instead of re-sorting, the recurrence is T(n) = 2T(n/2) + O(n), giving Theta(n log n).",
    ],
    keyConcepts: [
      "Sort by x once, split by a vertical line.",
      "d = min(dl, dr) from the two halves.",
      "Only the strip of width 2d can contain a closer pair.",
      "Each strip point needs at most 7 comparisons.",
    ],
    steps: [
      "Sort the points by x-coordinate.",
      "If there are three or fewer points, solve by brute force.",
      "Split at the median x into left and right halves.",
      "Recursively compute dl and dr; set d = min(dl, dr).",
      "Collect points within distance d of the dividing line into a strip.",
      "Sort the strip by y and compare each point with the next few points.",
      "Return the smallest distance found.",
    ],
    pseudocode:
      "ALGORITHM ClosestPair(Px sorted by x)\n  if |P| <= 3 then return BruteForce(P)\n  mid <- |P| / 2; L <- Px[0..mid-1]; R <- Px[mid..]\n  dl <- ClosestPair(L); dr <- ClosestPair(R)\n  d <- min(dl, dr)\n  strip <- points with |x - Px[mid].x| < d, sorted by y\n  for i in strip do\n    for j in strip, j > i and (strip[j].y - strip[i].y) < d do\n      d <- min(d, dist(strip[i], strip[j]))\n  return d",
    example: {
      title: "Dry run on P = [(2,3), (12,30), (40,50), (5,1), (12,10), (3,4)]",
      dryRun: [
        "Sort by x: (2,3), (3,4), (5,1), (12,10), (12,30), (40,50).",
        "Left half: (2,3), (3,4), (5,1). Brute force gives dl = dist((2,3),(3,4)) = sqrt(2) ~= 1.414.",
        "Right half: (12,10), (12,30), (40,50). Brute force gives dr = 20 (between (12,10) and (12,30)).",
        "d = min(1.414, 20) = 1.414. Dividing line is x = 12.",
        "Strip: points with |x - 12| < 1.414, which is only (12,10) and (12,30).",
        "Their y-difference is 20, which is not less than d, so no comparison improves d.",
        "Answer: the closest pair is (2,3) and (3,4) at distance about 1.414.",
      ],
    },
    time: "Theta(n log n) with the merge-based y ordering; Theta(n log^2 n) if the strip is re-sorted each time.",
    space: "Theta(n) for the sorted copies and the strip.",
    important: [
      "The constant 7 comes from a packing argument: only finitely many points can fit in a d x 2d rectangle without being closer than d.",
      "Brute force is still the right choice for very small point sets.",
      "The same technique generalises to higher dimensions with a worse constant.",
    ],
    mistakes: [
      "Comparing every pair inside the strip, which reintroduces quadratic behaviour.",
      "Forgetting the y-sorted order that makes the constant-bound scan valid.",
      "Using squared distances in one place and true distances in another.",
    ],
    practice: [
      "Run the algorithm on eight points of your own choice.",
      "Explain why points outside the strip cannot form a closer pair.",
      "Show that re-sorting the strip by y at each level gives n log^2 n.",
    ],
  },
  {
    slug: "convex-hull",
    unit: 2,
    title: "Convex Hull",
    intro:
      "Stretch a rubber band around a set of nails on a board. The shape it snaps into is the convex hull.",
    definition:
      "The convex hull of a set of points is the smallest convex polygon that contains all of them. QuickHull computes it by divide-and-conquer.",
    explanation: [
      "The leftmost point P1 and the rightmost point P2 are always hull vertices. The line P1P2 divides the remaining points into an upper set and a lower set, and each is processed independently.",
      "For the upper set, find the point Pmax that is farthest from the line P1P2. Pmax is a hull vertex. Points inside the triangle P1-Pmax-P2 can never be on the hull and are discarded.",
      "Recurse on the points to the left of P1Pmax and on the points to the left of PmaxP2. The same procedure handles the lower set, and the two chains are joined into the hull polygon.",
      "Deciding which side of a directed line a point lies on is done with the cross product sign, so no trigonometry is needed. Average time is O(n log n); the worst case, like quick sort, is O(n^2).",
    ],
    keyConcepts: [
      "Extreme x-coordinate points are guaranteed hull vertices.",
      "The farthest point from the dividing line is a hull vertex.",
      "Points inside the formed triangle are discarded.",
      "Orientation test uses the sign of a cross product.",
    ],
    steps: [
      "Find the leftmost point P1 and rightmost point P2.",
      "Split the remaining points into those above and those below line P1P2.",
      "For a set, find the point Pmax farthest from the line.",
      "Discard points inside triangle P1-Pmax-P2.",
      "Recurse on the outer subsets on both sides of Pmax.",
      "Concatenate the upper and lower hull chains.",
    ],
    pseudocode:
      "ALGORITHM QuickHull(S, P1, P2)\n  if S is empty then return empty\n  Pmax <- point in S with maximum distance from line P1P2\n  S1 <- points of S strictly left of line P1-Pmax\n  S2 <- points of S strictly left of line Pmax-P2\n  return QuickHull(S1, P1, Pmax) + [Pmax] + QuickHull(S2, Pmax, P2)",
    example: {
      title: "Dry run on P = [(0,0), (1,1), (2,2), (4,4), (0,4), (4,0), (1,2), (3,1)]",
      dryRun: [
        "Leftmost points have x = 0: take P1 = (0,0); rightmost x = 4: take P2 = (4,4).",
        "Line P1P2 is the diagonal y = x. Points above it: (0,4), (1,2). Points below: (4,0), (3,1).",
        "Upper set: the farthest point from y = x is (0,4), so it is a hull vertex.",
        "Triangle (0,0)-(0,4)-(4,4) contains (1,2), so (1,2) is discarded.",
        "Lower set: the farthest point is (4,0), so it is a hull vertex; (3,1) lies inside the triangle and is discarded.",
        "Collinear interior points (1,1), (2,2) lie on the diagonal and are not vertices.",
        "Hull: (0,0), (0,4), (4,4), (4,0) — the bounding square.",
      ],
    },
    time: "Average O(n log n); worst case O(n^2).",
    space: "O(n) for the point subsets and O(log n) recursion depth on average.",
    important: [
      "Brute force checks whether each point is inside the hull of others and costs O(n^3).",
      "Graham scan gives a guaranteed O(n log n) hull using an angular sort.",
      "Convex hulls are the first step of many geometric algorithms, including diameter and width computations.",
    ],
    mistakes: [
      "Forgetting that collinear points on a hull edge are usually not reported as vertices.",
      "Using the wrong sign convention in the orientation test and losing half the hull.",
      "Failing to output the hull in a consistent cyclic order.",
    ],
    practice: [
      "Compute the hull of ten points of your own choice by hand.",
      "Write the cross-product orientation test and explain its three outcomes.",
      "Describe an input that makes QuickHull take quadratic time.",
    ],
  },
];
