import { Topic } from '@/types/dsa';

export const TOPICS: Topic[] = [
  {
    id: 'arrays',
    title: 'Arrays',
    iconName: 'LayoutGrid',
    description: 'Fundamental linear data structure storing elements in contiguous memory locations.',
    fundamentals: [
      { id: 'arr-1', title: 'Traversal', description: 'Iterating through elements using for loops, while loops, or iterators.' },
      { id: 'arr-2', title: 'Reverse Traversal', description: 'Iterating from end to start for backward processing.' },
      { id: 'arr-3', title: 'Indexing', description: 'Accessing elements in O(1) time using 0-based indices.' },
      { id: 'arr-4', title: 'Updating Elements', description: 'Modifying array elements at specific positions in O(1).' },
      { id: 'arr-5', title: 'Searching', description: 'Finding targets in unsorted or sorted arrays.' },
      { id: 'arr-6', title: 'Linear Search', description: 'Sequential element checking with O(N) time complexity.' },
      { id: 'arr-7', title: 'Maximum', description: 'Tracking the maximum element during single-pass traversal.' },
      { id: 'arr-8', title: 'Minimum', description: 'Tracking the minimum element during single-pass traversal.' },
      { id: 'arr-9', title: 'Sum', description: 'Accumulating total sum of array elements.' },
      { id: 'arr-10', title: 'Product', description: 'Calculating product of array elements with overflow caution.' },
      { id: 'arr-11', title: 'Multiple Accumulators', description: 'Maintaining multiple state variables during array traversal.' },
      { id: 'arr-12', title: 'Frequency Counting', description: 'Using fixed-size arrays or hash tables to track frequencies.' },
      { id: 'arr-13', title: 'Matrix Traversal', description: 'Row-major and column-major iteration over 2D grids.' },
      { id: 'arr-14', title: 'Two Array Traversal', description: 'Simultaneous or sequential iteration over two arrays.' },
      { id: 'arr-15', title: 'Simulation', description: 'Step-by-step array modification following problem rules.' },
      { id: 'arr-16', title: 'Prefix Basics', description: 'Understanding cumulative sums and range query concepts.' },
      { id: 'arr-17', title: 'In-place Modification', description: 'Transforming elements using O(1) extra space.' },
      { id: 'arr-18', title: 'Edge Cases', description: 'Empty array, single element, duplicates, negative numbers, overflow.' },
      { id: 'arr-19', title: 'Complexity Analysis', description: 'Evaluating Time (O(1) access, O(N) search) & Space complexities.' }
    ],
    patterns: [
      {
        id: '1.1',
        title: 'Two Pointers',
        description: 'Use two indices moving toward/away from each other to reduce O(n²) to O(n).',
        topicId: 'arrays',
        problems: [
          { id: 1, title: 'Two Sum (sorted array)', difficulty: 'Easy', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 2, title: 'Three Sum', difficulty: 'Medium', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N²)', spaceComplexity: 'O(1)' },
          { id: 3, title: 'Four Sum', difficulty: 'Medium', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N³)', spaceComplexity: 'O(1)' },
          { id: 4, title: 'Container With Most Water', difficulty: 'Medium', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 5, title: 'Trapping Rain Water', difficulty: 'Hard', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 6, title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 7, title: 'Move Zeroes to End', difficulty: 'Easy', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 8, title: 'Sort Colors (Dutch National Flag)', difficulty: 'Medium', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 9, title: 'Minimum Size Subarray Sum', difficulty: 'Medium', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 10, title: 'Squares of a Sorted Array', difficulty: 'Easy', patternId: '1.1', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' }
        ]
      },
      {
        id: '1.2',
        title: 'Sliding Window',
        description: 'Maintain a window of elements; expand/shrink to satisfy a constraint.',
        topicId: 'arrays',
        problems: [
          { id: 11, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(min(N, K))' },
          { id: 12, title: 'Maximum Sum Subarray of Size K', difficulty: 'Easy', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 13, title: 'Fruit Into Baskets (at most 2 distinct)', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 14, title: 'Minimum Window Substring', difficulty: 'Hard', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 15, title: 'Longest Subarray with Ones after Replacement', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 16, title: 'Permutation in String', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 17, title: 'Find All Anagrams in a String', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 18, title: 'Substring with Concatenation of All Words', difficulty: 'Hard', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N * L)', spaceComplexity: 'O(K)' },
          { id: 19, title: 'Max Consecutive Ones III', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 20, title: 'Number of Subarrays with Product Less Than K', difficulty: 'Medium', patternId: '1.2', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '1.3',
        title: 'Prefix Sum / Difference Array',
        description: 'Precompute cumulative sums for O(1) range queries.',
        topicId: 'arrays',
        problems: [
          { id: 21, title: 'Subarray Sum Equals K', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 22, title: 'Range Sum Query — Immutable', difficulty: 'Easy', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(1) query', spaceComplexity: 'O(N)' },
          { id: 23, title: 'Continuous Subarray Sum (multiple of k)', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(min(N, K))' },
          { id: 24, title: 'Product of Array Except Self', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 25, title: 'Find Pivot Index', difficulty: 'Easy', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 26, title: 'Count Subarrays with Equal 0s and 1s', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 27, title: 'Subarray Sums Divisible by K', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 28, title: 'Minimum Operations to Reduce X to Zero', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 29, title: 'Running Sum of 1D Array', difficulty: 'Easy', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 30, title: 'Random Pick with Weight', difficulty: 'Medium', patternId: '1.3', topicId: 'arrays', timeComplexity: 'O(log N) pick', spaceComplexity: 'O(N)' }
        ]
      },
      {
        id: '1.4',
        title: "Kadane's / Greedy on Arrays",
        description: "Track local and global maximum for maximum subarray problems.",
        topicId: 'arrays',
        problems: [
          { id: 31, title: "Maximum Subarray (Kadane's)", difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 32, title: 'Maximum Product Subarray', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 33, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 34, title: 'Best Time to Buy and Sell Stock II', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 35, title: 'Jump Game', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 36, title: 'Jump Game II (minimum jumps)', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 37, title: 'Gas Station', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 38, title: 'Candy Distribution', difficulty: 'Hard', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 39, title: 'Partition Labels', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 40, title: 'Minimum Number of Arrows to Burst Balloons', difficulty: 'Medium', patternId: '1.4', topicId: 'arrays', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '1.5',
        title: 'Sorting & Searching in Arrays',
        description: 'Sort once, then binary-search for O(n log n) solutions.',
        topicId: 'arrays',
        problems: [
          { id: 41, title: 'Merge Intervals', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 42, title: 'Insert Interval', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 43, title: 'Meeting Rooms II (min conference rooms)', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 44, title: 'Non-overlapping Intervals', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 45, title: 'Largest Number (custom sort)', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 46, title: 'Kth Largest Element in an Array', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 47, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 48, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 49, title: 'Count of Smaller Numbers After Self', difficulty: 'Hard', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 50, title: 'Find the Duplicate Number', difficulty: 'Medium', patternId: '1.5', topicId: 'arrays', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      }
    ]
  },
  {
    id: 'strings',
    title: 'Strings',
    iconName: 'Type',
    description: 'Sequences of characters requiring linear scans, sliding window, and pattern matching.',
    fundamentals: [
      { id: 'str-1', title: 'Character Traversal', description: 'Iterating through characters by index or iterator.' },
      { id: 'str-2', title: 'ASCII', description: 'Character encoding values 0-127 for standard char manipulation.' },
      { id: 'str-3', title: 'Unicode', description: 'Multi-byte character handling and code point awareness.' },
      { id: 'str-4', title: 'String Indexing', description: 'Accessing characters in O(1) time.' },
      { id: 'str-5', title: 'String Building', description: 'Using StringBuilder / array joins to avoid O(N²) string concats.' },
      { id: 'str-6', title: 'Mutable vs Immutable', description: 'Understanding memory allocation in language string primitives.' },
      { id: 'str-7', title: 'Substring', description: 'Extracting contiguous character slices efficiently.' },
      { id: 'str-8', title: 'Palindrome Basics', description: 'Comparing characters from both ends toward center.' },
      { id: 'str-9', title: 'Character Frequency', description: 'Mapping frequency of letters using int[26] or HashMaps.' },
      { id: 'str-10', title: 'Reverse String', description: 'In-place two pointer swap of character arrays.' },
      { id: 'str-11', title: 'Case Conversion', description: 'Shifting ASCII offsets between upper and lower cases.' },
      { id: 'str-12', title: 'Complexity Analysis', description: 'Understanding O(N) allocation and string comparison costs.' }
    ],
    patterns: [
      {
        id: '2.1',
        title: 'String Manipulation & Hashing',
        description: 'Count character frequencies to compare or find patterns.',
        topicId: 'strings',
        problems: [
          { id: 51, title: 'Valid Anagram', difficulty: 'Easy', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 52, title: 'Group Anagrams', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N * L log L)', spaceComplexity: 'O(N * L)' },
          { id: 53, title: 'Longest Common Prefix', difficulty: 'Easy', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(S)', spaceComplexity: 'O(1)' },
          { id: 54, title: 'Reverse Words in a String', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 55, title: 'String to Integer (atoi)', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 56, title: 'Roman to Integer', difficulty: 'Easy', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 57, title: 'Integer to Roman', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 58, title: 'Count and Say', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(2^N)', spaceComplexity: 'O(2^N)' },
          { id: 59, title: 'ZigZag Conversion', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 60, title: 'Multiply Strings', difficulty: 'Medium', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N + M)' },
          { id: 61, title: 'Longest Palindrome (by rearrangement)', difficulty: 'Easy', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 62, title: 'First Unique Character in a String', difficulty: 'Easy', patternId: '2.1', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '2.2',
        title: 'Sliding Window on Strings',
        description: 'Track character counts inside a variable-size window.',
        topicId: 'strings',
        problems: [
          { id: 63, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', patternId: '2.2', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 64, title: 'Minimum Window Substring (revisited with string focus)', difficulty: 'Hard', patternId: '2.2', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 65, title: 'Longest Substring with At Most K Distinct Characters', difficulty: 'Medium', patternId: '2.2', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 66, title: 'Longest Substring with At Most Two Distinct Characters', difficulty: 'Medium', patternId: '2.2', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 67, title: 'Longest Palindromic Substring', difficulty: 'Medium', patternId: '2.2', topicId: 'strings', timeComplexity: 'O(N²)', spaceComplexity: 'O(1)' },
          { id: 68, title: 'Palindromic Substrings (count all)', difficulty: 'Medium', patternId: '2.2', topicId: 'strings', timeComplexity: 'O(N²)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '2.3',
        title: 'Pattern Matching',
        description: 'Efficient O(n+m) substring search algorithms.',
        topicId: 'strings',
        problems: [
          { id: 69, title: 'Implement strStr() / Needle in Haystack', difficulty: 'Easy', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N + M)', spaceComplexity: 'O(M)' },
          { id: 70, title: 'Repeated Substring Pattern', difficulty: 'Easy', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 71, title: 'Shortest Palindrome (KMP)', difficulty: 'Hard', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 72, title: 'Longest Happy Prefix (KMP failure function)', difficulty: 'Hard', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 73, title: 'Find the Index of the First Occurrence in a String', difficulty: 'Easy', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 74, title: 'Wildcard Matching', difficulty: 'Hard', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N * M)' },
          { id: 75, title: 'Regular Expression Matching', difficulty: 'Hard', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N * M)' },
          { id: 76, title: 'Word Break', difficulty: 'Medium', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N² * L)', spaceComplexity: 'O(N)' },
          { id: 77, title: 'Word Break II', difficulty: 'Hard', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(2^N)', spaceComplexity: 'O(2^N)' },
          { id: 78, title: 'Decode Ways', difficulty: 'Medium', patternId: '2.3', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '2.4',
        title: 'Stack-based String Problems',
        description: 'Process characters left-to-right with a stack.',
        topicId: 'strings',
        problems: [
          { id: 79, title: 'Valid Parentheses', difficulty: 'Easy', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 80, title: 'Minimum Remove to Make Valid Parentheses', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 81, title: 'Score of Parentheses', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 82, title: 'Decode String (k[encoded_string])', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 83, title: 'Remove All Adjacent Duplicates in String', difficulty: 'Easy', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 84, title: 'Remove K Digits', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 85, title: 'Basic Calculator II', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 86, title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 87, title: 'Remove Duplicate Letters (lexicographically smallest)', difficulty: 'Medium', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 88, title: 'Largest Rectangle in Histogram (string of bars)', difficulty: 'Hard', patternId: '2.4', topicId: 'strings', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'hash-maps',
    title: 'Hash Maps',
    iconName: 'Hash',
    description: 'Key-value mapping data structures providing average O(1) insertions and lookups.',
    fundamentals: [
      { id: 'hm-1', title: 'Dictionary Basics', description: 'Understanding key-value associations and hash functions.' },
      { id: 'hm-2', title: 'Insert', description: 'Adding key-value pairs into hash tables in O(1) average time.' },
      { id: 'hm-3', title: 'Update', description: 'Modifying values of existing keys.' },
      { id: 'hm-4', title: 'Delete', description: 'Removing entries by key in O(1) average time.' },
      { id: 'hm-5', title: 'Lookup', description: 'Checking presence of keys and retrieving values.' },
      { id: 'hm-6', title: 'Frequency Counter', description: 'Counting occurrence distribution of items.' },
      { id: 'hm-7', title: 'Iteration', description: 'Traversing keys, values, or entries.' },
      { id: 'hm-8', title: 'Nested Dictionary', description: 'Storing composite key structures or nested hash maps.' },
      { id: 'hm-9', title: 'Complexity Analysis', description: 'Average O(1) vs Worst-case O(N) due to collisions.' }
    ],
    patterns: [
      {
        id: '12.1',
        title: 'HashMap / HashSet Patterns',
        description: 'O(1) lookups to avoid nested loops; track frequency, index, or pairs.',
        topicId: 'hash-maps',
        problems: [
          { id: 442, title: 'Two Sum (HashMap)', difficulty: 'Easy', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 443, title: 'Longest Consecutive Sequence', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 444, title: '4Sum II (count tuples)', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N²)', spaceComplexity: 'O(N²)' },
          { id: 445, title: 'Isomorphic Strings', difficulty: 'Easy', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 446, title: 'Word Pattern', difficulty: 'Easy', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 447, title: 'Bulls and Cows', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 448, title: 'Brick Wall (maximum bricks not cut)', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 449, title: 'Subarray Sum Equals K (revisited with HashMap)', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 450, title: 'Contiguous Array (equal 0s and 1s)', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 451, title: 'Maximum Size Subarray Sum Equals k', difficulty: 'Medium', patternId: '12.1', topicId: 'hash-maps', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'stack',
    title: 'Stack',
    iconName: 'Layers',
    description: 'LIFO (Last In First Out) data structure for expression parsing and monotonic queries.',
    fundamentals: [
      { id: 'stk-1', title: 'Push', description: 'Adding elements onto top of stack in O(1).' },
      { id: 'stk-2', title: 'Pop', description: 'Removing top element from stack in O(1).' },
      { id: 'stk-3', title: 'Peek', description: 'Inspecting top element without removal.' },
      { id: 'stk-4', title: 'Empty Stack', description: 'Checking stack size and underflow conditions.' },
      { id: 'stk-5', title: 'Applications', description: 'Function call stack, undo operations, parenthesis checking.' },
      { id: 'stk-6', title: 'Complexity', description: 'Evaluating O(1) operations & memory consumption.' }
    ],
    patterns: [
      {
        id: '4.1',
        title: 'Monotonic Stack',
        description: 'Maintain a stack in increasing/decreasing order for next-greater/smaller queries.',
        topicId: 'stack',
        problems: [
          { id: 119, title: 'Next Greater Element I', difficulty: 'Easy', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N + M)', spaceComplexity: 'O(N)' },
          { id: 120, title: 'Next Greater Element II (circular)', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 121, title: 'Daily Temperatures', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 122, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 123, title: 'Maximal Rectangle in Binary Matrix', difficulty: 'Hard', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(R * C)', spaceComplexity: 'O(C)' },
          { id: 124, title: 'Sum of Subarray Minimums', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 125, title: 'Maximum Width Ramp', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 126, title: 'Online Stock Span', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(1) amortized', spaceComplexity: 'O(N)' },
          { id: 127, title: '132 Pattern', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 128, title: 'Asteroid Collision', difficulty: 'Medium', patternId: '4.1', topicId: 'stack', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'queue',
    title: 'Queue',
    iconName: 'ListOrdered',
    description: 'FIFO (First In First Out) linear structure essential for BFS and window sliding.',
    fundamentals: [
      { id: 'que-1', title: 'Enqueue', description: 'Inserting element at rear of queue in O(1).' },
      { id: 'que-2', title: 'Dequeue', description: 'Removing element from front of queue in O(1).' },
      { id: 'que-3', title: 'Front', description: 'Retrieving front element without removal.' },
      { id: 'que-4', title: 'Rear', description: 'Retrieving last element without removal.' },
      { id: 'que-5', title: 'Circular Queue', description: 'Fixed-capacity queue reusing array wrap-around indices.' },
      { id: 'que-6', title: 'Deque', description: 'Double-ended queue supporting insertion/deletion at both ends.' },
      { id: 'que-7', title: 'Priority Queue Basics', description: 'Queue ordering elements by priority rather than arrival.' },
      { id: 'que-8', title: 'Complexity', description: 'O(1) Push/Pop vs O(log N) for Priority Queue.' }
    ],
    patterns: [
      {
        id: '4.2',
        title: 'Queue / Deque Patterns',
        description: 'Maintain a monotonic deque for sliding window max/min in O(n).',
        topicId: 'queue',
        problems: [
          { id: 129, title: 'Sliding Window Maximum', difficulty: 'Hard', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 130, title: 'First Negative in Every Window of Size K', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 131, title: 'Implement Stack using Queues', difficulty: 'Easy', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N) push / O(1) pop', spaceComplexity: 'O(N)' },
          { id: 132, title: 'Implement Queue using Stacks', difficulty: 'Easy', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(1) amortized', spaceComplexity: 'O(N)' },
          { id: 133, title: 'Design Circular Queue', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(1)', spaceComplexity: 'O(K)' },
          { id: 134, title: 'Design Circular Deque', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(1)', spaceComplexity: 'O(K)' },
          { id: 135, title: 'Max of Min for Every Window Size', difficulty: 'Hard', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 136, title: 'Shortest Subarray with Sum at Least K', difficulty: 'Hard', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 137, title: 'Jump Game VI (DP + deque)', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 138, title: 'Constrained Subsequence Sum', difficulty: 'Hard', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(K)' },
          { id: 139, title: 'Task Scheduler', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 140, title: 'Number of Recent Calls', difficulty: 'Easy', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(1) amortized', spaceComplexity: 'O(3000)' },
          { id: 141, title: 'Dota2 Senate', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 142, title: 'Reveal Cards in Increasing Order', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 143, title: 'Rotten Oranges (BFS)', difficulty: 'Medium', patternId: '4.2', topicId: 'queue', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' }
        ]
      }
    ]
  },
  {
    id: 'linked-list',
    title: 'Linked List',
    iconName: 'GitCommit',
    description: 'Dynamic structure of nodes connected by pointers for dynamic insertion and deletion.',
    fundamentals: [
      { id: 'll-1', title: 'Node', description: 'Data container holding value and pointer reference(s).' },
      { id: 'll-2', title: 'Head', description: 'Pointer reference pointing to first node of list.' },
      { id: 'll-3', title: 'Tail', description: 'Pointer reference pointing to last node (next = null).' },
      { id: 'll-4', title: 'Traversal', description: 'Iterating node-by-node using curr = curr.next.' },
      { id: 'll-5', title: 'Insertion', description: 'Updating pointer links to insert at head, tail, or middle in O(1).' },
      { id: 'll-6', title: 'Deletion', description: 'Rerouting pointers to detach nodes from linked list.' },
      { id: 'll-7', title: 'Reverse', description: 'Iteratively or recursively flipping pointer direction.' },
      { id: 'll-8', title: 'Complexity', description: 'O(1) insertion/deletion with reference vs O(N) traversal search.' }
    ],
    patterns: [
      {
        id: '3.1',
        title: 'Fast & Slow Pointers',
        description: "Floyd's Cycle Detection — two pointers at different speeds to detect cycles and midpoints.",
        topicId: 'linked-list',
        problems: [
          { id: 89, title: 'Linked List Cycle Detection', difficulty: 'Easy', patternId: '3.1', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 90, title: 'Linked List Cycle II (entry point)', difficulty: 'Medium', patternId: '3.1', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 91, title: 'Find the Middle of Linked List', difficulty: 'Easy', patternId: '3.1', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 92, title: 'Happy Number (cycle in sequence)', difficulty: 'Easy', patternId: '3.1', topicId: 'linked-list', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 93, title: 'Palindrome Linked List', difficulty: 'Easy', patternId: '3.1', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 94, title: 'Reorder List (L0→Ln→L1→Ln-1)', difficulty: 'Medium', patternId: '3.1', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '3.2',
        title: 'Reversal & Merging',
        description: 'In-place Reversal — reverse sublists or entire lists using pointer manipulation.',
        topicId: 'linked-list',
        problems: [
          { id: 95, title: 'Reverse a Linked List', difficulty: 'Easy', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 96, title: 'Reverse Linked List II (sub-list)', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 97, title: 'Reverse Nodes in k-Group', difficulty: 'Hard', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 98, title: 'Rotate List by k', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 99, title: 'Merge Two Sorted Lists', difficulty: 'Easy', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N + M)', spaceComplexity: 'O(1)' },
          { id: 100, title: 'Merge K Sorted Lists', difficulty: 'Hard', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N log K)', spaceComplexity: 'O(K)' },
          { id: 101, title: 'Sort List (merge sort on LL)', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N log N)', spaceComplexity: 'O(log N)' },
          { id: 102, title: 'Partition List around value x', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 103, title: 'Remove Nth Node from End', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 104, title: 'Delete Node in a Linked List (no head)', difficulty: 'Easy', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 105, title: 'Odd Even Linked List', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 106, title: 'Intersection of Two Linked Lists', difficulty: 'Easy', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N + M)', spaceComplexity: 'O(1)' },
          { id: 107, title: 'Flatten a Multilevel Doubly Linked List', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 108, title: 'Copy List with Random Pointer', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 109, title: 'LRU Cache (design problem)', difficulty: 'Medium', patternId: '3.2', topicId: 'linked-list', timeComplexity: 'O(1)', spaceComplexity: 'O(Capacity)' }
        ]
      },
      {
        id: '3.3',
        title: 'Advanced Linked List',
        description: 'Complex pointer configurations, cache structures, and arithmetic on linked lists.',
        topicId: 'linked-list',
        problems: [
          { id: 110, title: 'LFU Cache', difficulty: 'Hard', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(1)', spaceComplexity: 'O(Capacity)' },
          { id: 111, title: 'Design Skiplist', difficulty: 'Hard', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(log N)', spaceComplexity: 'O(N)' },
          { id: 112, title: 'Add Two Numbers (LL representation)', difficulty: 'Medium', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(max(N, M))', spaceComplexity: 'O(1)' },
          { id: 113, title: 'Add Two Numbers II (no reversal)', difficulty: 'Medium', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(N + M)', spaceComplexity: 'O(N + M)' },
          { id: 114, title: 'Swap Nodes in Pairs', difficulty: 'Medium', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 115, title: 'Remove Duplicates from Sorted List II', difficulty: 'Medium', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 116, title: 'Next Greater Node in Linked List', difficulty: 'Medium', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 117, title: 'Insert into a Sorted Circular Linked List', difficulty: 'Medium', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 118, title: 'Convert Binary Number in LL to Integer', difficulty: 'Easy', patternId: '3.3', topicId: 'linked-list', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      }
    ]
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    iconName: 'Search',
    description: 'Logarithmic search paradigm operating over sorted arrays or monotonic answer spaces.',
    fundamentals: [
      { id: 'bs-1', title: 'Search Space', description: 'Defining lower bound (low) and upper bound (high) bounds.' },
      { id: 'bs-2', title: 'Halving', description: 'Dividing search range in half each step based on predicate function.' },
      { id: 'bs-3', title: 'Lower/Upper Bound', description: 'Finding first element >= or > target value.' },
      { id: 'bs-4', title: 'Monotonic Functions', description: 'Ensuring predicate function evaluates monotonically false-then-true.' },
      { id: 'bs-5', title: 'Overflow Prevention', description: 'Calculating mid = low + (high - low) / 2 to avoid integer overflow.' },
      { id: 'bs-6', title: 'Edge Cases', description: 'Single element, duplicates, target out of range, infinite loop avoidance.' },
      { id: 'bs-7', title: 'Complexity Analysis', description: 'Evaluating O(log N) operations across search space size N.' }
    ],
    patterns: [
      {
        id: '5.1',
        title: 'Classic Binary Search',
        description: 'Repeatedly halve the search space on a monotonic function.',
        topicId: 'binary-search',
        problems: [
          { id: 144, title: 'Binary Search (basic)', difficulty: 'Easy', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 145, title: 'First Bad Version', difficulty: 'Easy', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 146, title: 'Search Insert Position', difficulty: 'Easy', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 147, title: 'Count of Range Sum (advanced)', difficulty: 'Hard', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 148, title: 'Find Peak Element', difficulty: 'Medium', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 149, title: 'Find Minimum in Rotated Sorted Array II (duplicates)', difficulty: 'Hard', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log N) avg', spaceComplexity: 'O(1)' },
          { id: 150, title: 'Search a 2D Matrix', difficulty: 'Medium', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log(R * C))', spaceComplexity: 'O(1)' },
          { id: 151, title: 'Search a 2D Matrix II', difficulty: 'Medium', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(R + C)', spaceComplexity: 'O(1)' },
          { id: 152, title: 'Kth Smallest Element in Sorted Matrix', difficulty: 'Medium', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(N log(Max-Min))', spaceComplexity: 'O(1)' },
          { id: 153, title: 'Find K Closest Elements', difficulty: 'Medium', patternId: '5.1', topicId: 'binary-search', timeComplexity: 'O(log(N-K) + K)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '5.2',
        title: 'Binary Search on Answer',
        description: 'Parametric Search — binary search on the answer space, validate with a feasibility function.',
        topicId: 'binary-search',
        problems: [
          { id: 154, title: 'Capacity to Ship Packages Within D Days', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Sum))', spaceComplexity: 'O(1)' },
          { id: 155, title: 'Split Array Largest Sum', difficulty: 'Hard', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Sum))', spaceComplexity: 'O(1)' },
          { id: 156, title: 'Koko Eating Bananas', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Max))', spaceComplexity: 'O(1)' },
          { id: 157, title: 'Minimum Number of Days to Make m Bouquets', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Max))', spaceComplexity: 'O(1)' },
          { id: 158, title: 'Magnetic Force Between Two Balls', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log N + N log(Range))', spaceComplexity: 'O(1)' },
          { id: 159, title: 'Find the Smallest Divisor Given a Threshold', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Max))', spaceComplexity: 'O(1)' },
          { id: 160, title: 'Allocate Minimum Number of Pages', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Sum))', spaceComplexity: 'O(1)' },
          { id: 161, title: 'Aggressive Cows (SPOJ classic)', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log N + N log(Range))', spaceComplexity: 'O(1)' },
          { id: 162, title: 'Painters Partition Problem', difficulty: 'Hard', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Sum))', spaceComplexity: 'O(1)' },
          { id: 163, title: 'EKO — Cutting Trees (binary search on height)', difficulty: 'Medium', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Max))', spaceComplexity: 'O(1)' },
          { id: 164, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(log(min(N, M)))', spaceComplexity: 'O(1)' },
          { id: 165, title: 'K-th Smallest Prime Fraction', difficulty: 'Hard', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log(Precision))', spaceComplexity: 'O(1)' },
          { id: 166, title: 'Find K-th Smallest Pair Distance', difficulty: 'Hard', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log N + N log(Max-Min))', spaceComplexity: 'O(1)' },
          { id: 167, title: 'Count of Pairs with Sum Less Than Target', difficulty: 'Easy', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 168, title: 'Maximum Running Time of N Computers', difficulty: 'Hard', patternId: '5.2', topicId: 'binary-search', timeComplexity: 'O(M log(Sum/N))', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '5.3',
        title: 'Bisect Tricks',
        description: 'Using binary search within dynamic programming and range structures.',
        topicId: 'binary-search',
        problems: [
          { id: 169, title: 'Longest Increasing Subsequence (O(n log n))', difficulty: 'Medium', patternId: '5.3', topicId: 'binary-search', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 170, title: 'Russian Doll Envelopes', difficulty: 'Hard', patternId: '5.3', topicId: 'binary-search', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 171, title: 'Count of Smaller Numbers After Self (BIT/BST)', difficulty: 'Hard', patternId: '5.3', topicId: 'binary-search', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 172, title: 'Minimum Operations to Make Array Increasing', difficulty: 'Easy', patternId: '5.3', topicId: 'binary-search', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 173, title: 'Maximum Profit in Job Scheduling', difficulty: 'Hard', patternId: '5.3', topicId: 'binary-search', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 174, title: 'Number of Longest Increasing Subsequences', difficulty: 'Medium', patternId: '5.3', topicId: 'binary-search', timeComplexity: 'O(N²)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'trees',
    title: 'Trees',
    iconName: 'Network',
    description: 'Hierarchical node structure branching from a root node down to leaf nodes.',
    fundamentals: [
      { id: 'tr-1', title: 'Node', description: 'Container with val, left, right references.' },
      { id: 'tr-2', title: 'Root', description: 'Topmost single entry node of tree.' },
      { id: 'tr-3', title: 'Leaf', description: 'Node with no child subtrees (left == null && right == null).' },
      { id: 'tr-4', title: 'Parent', description: 'Immediate upper node connecting to current child.' },
      { id: 'tr-5', title: 'Child', description: 'Subordinate node connected below parent.' },
      { id: 'tr-6', title: 'Height', description: 'Length of longest path from node to a leaf.' },
      { id: 'tr-7', title: 'Depth', description: 'Length of path from root to target node.' },
      { id: 'tr-8', title: 'Traversal', description: 'Pre-order, In-order, Post-order (DFS) and Level-order (BFS).' },
      { id: 'tr-9', title: 'Binary Tree', description: 'Tree where every node has at most two children.' },
      { id: 'tr-10', title: 'BST Basics', description: 'Binary Search Tree property: left < node < right.' },
      { id: 'tr-11', title: 'Complexity', description: 'O(N) traversal vs O(H) recursion stack height.' }
    ],
    patterns: [
      {
        id: '6.1',
        title: 'Tree Traversals',
        description: 'DFS (Pre/In/Post-order) & BFS (Level-order) — foundation of nearly all tree problems.',
        topicId: 'trees',
        problems: [
          { id: 175, title: 'Binary Tree Inorder Traversal (iterative)', difficulty: 'Easy', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 176, title: 'Binary Tree Preorder Traversal (iterative)', difficulty: 'Easy', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 177, title: 'Binary Tree Postorder Traversal (iterative)', difficulty: 'Easy', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 178, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(W)' },
          { id: 179, title: 'Binary Tree Zigzag Level Order', difficulty: 'Medium', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(W)' },
          { id: 180, title: 'Binary Tree Right Side View', difficulty: 'Medium', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 181, title: 'Average of Levels in Binary Tree', difficulty: 'Easy', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(W)' },
          { id: 182, title: 'N-ary Tree Level Order Traversal', difficulty: 'Medium', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(W)' },
          { id: 183, title: 'Vertical Order Traversal', difficulty: 'Hard', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 184, title: 'Boundary Traversal of Binary Tree', difficulty: 'Medium', patternId: '6.1', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' }
        ]
      },
      {
        id: '6.2',
        title: 'Binary Tree Properties',
        description: 'Tree Recursion — solve sub-problems on left/right subtrees and combine results.',
        topicId: 'trees',
        problems: [
          { id: 185, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 186, title: 'Minimum Depth of Binary Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 187, title: 'Diameter of Binary Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 188, title: 'Balanced Binary Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 189, title: 'Same Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 190, title: 'Symmetric Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 191, title: 'Invert Binary Tree', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 192, title: 'Count Complete Tree Nodes', difficulty: 'Medium', patternId: '6.2', topicId: 'trees', timeComplexity: 'O((log N)²)', spaceComplexity: 'O(log N)' },
          { id: 193, title: 'Sum of Left Leaves', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 194, title: 'Path Sum', difficulty: 'Easy', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 195, title: 'Path Sum II (all paths)', difficulty: 'Medium', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N²)', spaceComplexity: 'O(H)' },
          { id: 196, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 197, title: 'Sum Root to Leaf Numbers', difficulty: 'Medium', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 198, title: 'Flatten Binary Tree to Linked List', difficulty: 'Medium', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 199, title: 'Populating Next Right Pointers', difficulty: 'Medium', patternId: '6.2', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '6.3',
        title: 'Binary Search Trees (BST)',
        description: 'BST Property — left < root < right; enables O(log n) search, insert, delete.',
        topicId: 'trees',
        problems: [
          { id: 200, title: 'Validate Binary Search Tree', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 201, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(H + K)', spaceComplexity: 'O(H)' },
          { id: 202, title: 'Lowest Common Ancestor of BST', difficulty: 'Easy', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(H)', spaceComplexity: 'O(1)' },
          { id: 203, title: 'Lowest Common Ancestor of Binary Tree', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 204, title: 'Convert Sorted Array to BST', difficulty: 'Easy', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(log N)' },
          { id: 205, title: 'Convert BST to Greater Tree', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 206, title: 'Insert into a BST', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(H)', spaceComplexity: 'O(H)' },
          { id: 207, title: 'Delete Node in a BST', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(H)', spaceComplexity: 'O(H)' },
          { id: 208, title: 'Recover Binary Search Tree (two nodes swapped)', difficulty: 'Hard', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 209, title: 'Unique Binary Search Trees (count)', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N²)', spaceComplexity: 'O(N)' },
          { id: 210, title: 'Unique Binary Search Trees II (generate all)', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(4^N / N^(3/2))', spaceComplexity: 'O(4^N / N^(3/2))' },
          { id: 211, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 212, title: 'Binary Tree Cameras', difficulty: 'Hard', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 213, title: 'Construct BST from Preorder Traversal', difficulty: 'Medium', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 214, title: 'Two Sum IV in BST', difficulty: 'Easy', patternId: '6.3', topicId: 'trees', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' }
        ]
      }
    ]
  },
  {
    id: 'heaps',
    title: 'Heaps',
    iconName: 'Zap',
    description: 'Tree-based data structures satisfying heap invariant for O(1) min/max retrieval.',
    fundamentals: [
      { id: 'hp-1', title: 'Min Heap', description: 'Parent node value is always <= child node values.' },
      { id: 'hp-2', title: 'Max Heap', description: 'Parent node value is always >= child node values.' },
      { id: 'hp-3', title: 'Insert', description: 'Adding element at bottom and bubbling up in O(log N).' },
      { id: 'hp-4', title: 'Delete', description: 'Swapping root with last element and trickling down in O(log N).' },
      { id: 'hp-5', title: 'Heapify', description: 'Converting unsorted array into valid heap in linear O(N) time.' },
      { id: 'hp-6', title: 'Priority Queue', description: 'Abstract data type implemented using binary heaps.' },
      { id: 'hp-7', title: 'Complexity', description: 'O(1) peek min/max, O(log N) push/pop, O(N) heapify construction.' }
    ],
    patterns: [
      {
        id: '7.1',
        title: 'Top-K Pattern',
        description: 'Min-Heap of size K — maintain the K largest elements efficiently.',
        topicId: 'heaps',
        problems: [
          { id: 231, title: 'Kth Largest Element in a Stream', difficulty: 'Easy', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(log K) per add', spaceComplexity: 'O(K)' },
          { id: 232, title: 'Top K Frequent Elements', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(N)' },
          { id: 233, title: 'Top K Frequent Words', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(N)' },
          { id: 234, title: 'K Closest Points to Origin', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(K)' },
          { id: 235, title: 'Find K Pairs with Smallest Sums', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(K log K)', spaceComplexity: 'O(K)' },
          { id: 236, title: 'Kth Smallest Element in Sorted Matrix (Heap)', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(K log N)', spaceComplexity: 'O(N)' },
          { id: 237, title: 'Sort Characters By Frequency', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(N)' },
          { id: 238, title: 'Reorganize String', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(N log A)', spaceComplexity: 'O(A)' },
          { id: 239, title: 'Task Scheduler (Heap approach)', difficulty: 'Medium', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 240, title: 'Maximum Frequency Stack', difficulty: 'Hard', patternId: '7.1', topicId: 'heaps', timeComplexity: 'O(1) push/pop', spaceComplexity: 'O(N)' }
        ]
      },
      {
        id: '7.2',
        title: 'Two-Heap Pattern',
        description: 'Two Heaps — one max-heap and one min-heap to find the median dynamically.',
        topicId: 'heaps',
        problems: [
          { id: 241, title: 'Find Median from Data Stream', difficulty: 'Hard', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(log N) add, O(1) median', spaceComplexity: 'O(N)' },
          { id: 242, title: 'Sliding Window Median', difficulty: 'Hard', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(K)' },
          { id: 243, title: 'IPO (Maximize Capital)', difficulty: 'Hard', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log N + K log N)', spaceComplexity: 'O(N)' },
          { id: 244, title: 'Minimum Cost to Connect Sticks', difficulty: 'Medium', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 245, title: 'Smallest Range Covering Elements from K Lists', difficulty: 'Hard', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(K)' },
          { id: 246, title: 'Ugly Number II', difficulty: 'Medium', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 247, title: 'Super Ugly Number', difficulty: 'Medium', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(N + K)' },
          { id: 248, title: 'Meeting Rooms III (heap-based room assignment)', difficulty: 'Hard', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(M log M + M log R)', spaceComplexity: 'O(R)' },
          { id: 249, title: 'Employee Free Time', difficulty: 'Hard', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log K)', spaceComplexity: 'O(K)' },
          { id: 250, title: 'Process Tasks Using Servers', difficulty: 'Medium', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O((M + N) log N)', spaceComplexity: 'O(N)' },
          { id: 251, title: 'Single-Threaded CPU', difficulty: 'Medium', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 252, title: 'Furthest Building You Can Reach', difficulty: 'Medium', patternId: '7.2', topicId: 'heaps', timeComplexity: 'O(N log L)', spaceComplexity: 'O(L)' }
        ]
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Graphs',
    iconName: 'Share2',
    description: 'Non-linear collection of vertices (nodes) and connecting edges modeling complex networks.',
    fundamentals: [
      { id: 'gr-1', title: 'Vertices', description: 'Nodes representing entities in network graph.' },
      { id: 'gr-2', title: 'Edges', description: 'Connections between pairs of vertices.' },
      { id: 'gr-3', title: 'Directed', description: 'Edges having specific uni-directional orientation.' },
      { id: 'gr-4', title: 'Undirected', description: 'Bi-directional edges connecting two vertices.' },
      { id: 'gr-5', title: 'Weighted', description: 'Edges assigned numerical cost, distance, or weight values.' },
      { id: 'gr-6', title: 'Adjacency Matrix', description: '2D matrix V x V representing direct edge weights.' },
      { id: 'gr-7', title: 'Adjacency List', description: 'Array of lists mapping each vertex to its immediate neighbors.' },
      { id: 'gr-8', title: 'Traversal Basics', description: 'Breadth-First Search (Queue) and Depth-First Search (Stack/Recursion).' },
      { id: 'gr-9', title: 'Complexity', description: 'Time O(V + E), Space O(V + E) for list representation.' }
    ],
    patterns: [
      {
        id: '8.1',
        title: 'BFS (Shortest Path / Level-order)',
        description: 'BFS — explore nodes level by level; guarantees shortest path in unweighted graphs.',
        topicId: 'graphs',
        problems: [
          { id: 253, title: 'Number of Islands', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 254, title: 'Max Area of Island', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 255, title: 'Flood Fill', difficulty: 'Easy', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 256, title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 257, title: '01 Matrix (multi-source BFS)', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 258, title: 'Rotting Oranges', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 259, title: 'Walls and Gates (multi-source BFS)', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 260, title: 'Shortest Path in Binary Matrix', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(N²)', spaceComplexity: 'O(N²)' },
          { id: 261, title: 'Snakes and Ladders', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(N²)', spaceComplexity: 'O(N²)' },
          { id: 262, title: 'Open the Lock', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(10^4)', spaceComplexity: 'O(10^4)' },
          { id: 263, title: 'Word Ladder', difficulty: 'Hard', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(N * L²)', spaceComplexity: 'O(N * L)' },
          { id: 264, title: 'Word Ladder II (all shortest paths)', difficulty: 'Hard', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(N * L² + Paths)', spaceComplexity: 'O(N * L + Paths)' },
          { id: 265, title: 'Minimum Knight Moves', difficulty: 'Medium', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(|X| * |Y|)', spaceComplexity: 'O(|X| * |Y|)' },
          { id: 266, title: 'Bus Routes (BFS on routes)', difficulty: 'Hard', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(N + R * S)', spaceComplexity: 'O(N + R * S)' },
          { id: 267, title: 'Cut Off Trees for Golf Event', difficulty: 'Hard', patternId: '8.1', topicId: 'graphs', timeComplexity: 'O(T * R * C)', spaceComplexity: 'O(R * C)' }
        ]
      },
      {
        id: '8.2',
        title: 'DFS / Backtracking on Graphs',
        description: 'DFS with Visited Set — explore all paths; detect cycles and connected components.',
        topicId: 'graphs',
        problems: [
          { id: 268, title: 'Clone Graph', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' },
          { id: 269, title: 'Course Schedule (cycle detection)', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 270, title: 'Course Schedule II (topological sort)', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 271, title: 'Number of Connected Components in Undirected Graph', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 272, title: 'Graph Valid Tree', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 273, title: 'Redundant Connection (Union-Find)', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V * α(V))', spaceComplexity: 'O(V)' },
          { id: 274, title: 'Accounts Merge (Union-Find / DFS)', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 275, title: 'All Paths from Source to Target', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(2^V * V)', spaceComplexity: 'O(V)' },
          { id: 276, title: 'Is Graph Bipartite?', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' },
          { id: 277, title: 'Possible Bipartition', difficulty: 'Medium', patternId: '8.2', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' }
        ]
      },
      {
        id: '8.3',
        title: 'Topological Sort',
        description: "Kahn's Algorithm / DFS Post-order — linear ordering of nodes in a DAG.",
        topicId: 'graphs',
        problems: [
          { id: 278, title: 'Alien Dictionary', difficulty: 'Hard', patternId: '8.3', topicId: 'graphs', timeComplexity: 'O(C)', spaceComplexity: 'O(1)' },
          { id: 279, title: 'Sequence Reconstruction', difficulty: 'Medium', patternId: '8.3', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 280, title: 'Minimum Height Trees', difficulty: 'Medium', patternId: '8.3', topicId: 'graphs', timeComplexity: 'O(V)', spaceComplexity: 'O(V)' },
          { id: 281, title: 'Find Eventual Safe States', difficulty: 'Medium', patternId: '8.3', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)' },
          { id: 282, title: 'Parallel Courses (min semesters)', difficulty: 'Medium', patternId: '8.3', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 283, title: 'Sort Items by Groups Respecting Dependencies', difficulty: 'Hard', patternId: '8.3', topicId: 'graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' }
        ]
      }
    ]
  },
  {
    id: 'trie',
    title: 'Trie',
    iconName: 'Sparkles',
    description: 'Tree data structure for storing set of strings optimizing prefix search and autocomplete.',
    fundamentals: [
      { id: 'tri-1', title: 'Node Structure', description: 'Children map/array + isEndOfWord boolean flag.' },
      { id: 'tri-2', title: 'Children Map/Array', description: 'Array of size 26 or Map<char, TrieNode> for child references.' },
      { id: 'tri-3', title: 'IsEnd Flag', description: 'Boolean indicating node represents valid complete word end.' },
      { id: 'tri-4', title: 'Insert', description: 'Traversing/creating nodes for each character of string in O(L).' },
      { id: 'tri-5', title: 'Search', description: 'Checking whether exact string sequence exists in O(L).' },
      { id: 'tri-6', title: 'StartsWith', description: 'Checking whether any stored word starts with given prefix in O(L).' },
      { id: 'tri-7', title: 'Prefix Traversal', description: 'Collecting all words sharing common prefix.' },
      { id: 'tri-8', title: 'Complexity', description: 'O(L) time per query where L is string length.' }
    ],
    patterns: [
      {
        id: '6.5',
        title: 'Tries',
        description: 'Efficient prefix search and autocomplete in O(L) per query.',
        topicId: 'trie',
        problems: [
          { id: 225, title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', patternId: '6.5', topicId: 'trie', timeComplexity: 'O(L) per operation', spaceComplexity: 'O(N * L)' },
          { id: 226, title: 'Word Search II (Trie + DFS)', difficulty: 'Hard', patternId: '6.5', topicId: 'trie', timeComplexity: 'O(R * C * 4^L)', spaceComplexity: 'O(N * L)' },
          { id: 227, title: 'Design Add and Search Words Data Structure', difficulty: 'Medium', patternId: '6.5', topicId: 'trie', timeComplexity: 'O(26^L) worst search', spaceComplexity: 'O(N * L)' },
          { id: 228, title: 'Replace Words with Root (Trie)', difficulty: 'Medium', patternId: '6.5', topicId: 'trie', timeComplexity: 'O(S + W * L)', spaceComplexity: 'O(N * L)' },
          { id: 229, title: 'Maximum XOR of Two Numbers (Trie)', difficulty: 'Medium', patternId: '6.5', topicId: 'trie', timeComplexity: 'O(N * 32)', spaceComplexity: 'O(N * 32)' },
          { id: 230, title: 'Palindrome Pairs (Trie)', difficulty: 'Hard', patternId: '6.5', topicId: 'trie', timeComplexity: 'O(N * L²)', spaceComplexity: 'O(N * L²)' }
        ]
      }
    ]
  },
  {
    id: 'greedy',
    title: 'Greedy',
    iconName: 'Target',
    description: 'Algorithmic paradigm making locally optimal choices at each step to find global optimum.',
    fundamentals: [
      { id: 'grd-1', title: 'Greedy Choice Property', description: 'Global optimum can be arrived at by making locally optimal choices.' },
      { id: 'grd-2', title: 'Optimal Substructure', description: 'Optimal solution to problem contains optimal solutions to subproblems.' },
      { id: 'grd-3', title: 'Sorting/Priority Queue', description: 'Ordering inputs by start time, end time, ratio, or weight.' },
      { id: 'grd-4', title: 'Exchange Proofs', description: 'Proving greedy choice never performs worse than alternative choices.' },
      { id: 'grd-5', title: 'Proof of Correctness', description: 'Demonstrating induction or greedy stays ahead property.' }
    ],
    patterns: [
      {
        id: '11.1',
        title: 'Interval & Scheduling Greedy',
        description: 'Always pick the locally optimal choice; prove exchange argument.',
        topicId: 'greedy',
        problems: [
          { id: 417, title: 'Activity Selection / Non-overlapping Intervals', difficulty: 'Medium', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 418, title: 'Minimum Number of Platforms Required', difficulty: 'Medium', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 419, title: 'Job Sequencing Problem', difficulty: 'Medium', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N²)', spaceComplexity: 'O(N)' },
          { id: 420, title: 'Fractional Knapsack', difficulty: 'Easy', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 421, title: 'N meetings in one room', difficulty: 'Easy', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 422, title: 'Assign Cookies', difficulty: 'Easy', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 423, title: 'Lemonade Change', difficulty: 'Easy', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 424, title: 'Queue Reconstruction by Height', difficulty: 'Medium', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N²)', spaceComplexity: 'O(N)' },
          { id: 425, title: 'Two City Scheduling', difficulty: 'Medium', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 426, title: 'Minimum Cost to Move Chips to Same Position', difficulty: 'Easy', patternId: '11.1', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '11.2',
        title: 'String & Array Greedy',
        description: 'Greedy choices on string digits, peak values, and counts.',
        topicId: 'greedy',
        problems: [
          { id: 427, title: 'Remove K Digits (smallest number)', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 428, title: 'Largest Number After Removing k Digits (largest)', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 429, title: 'Maximum Units on a Truck', difficulty: 'Easy', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 430, title: 'Minimum Deletions to Make Character Frequencies Unique', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 431, title: 'Minimum Number of Flips to Make Binary String Alternating', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 432, title: 'Minimum Swaps to Balance Parentheses', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 433, title: 'Maximum Score from Removing Substrings', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 434, title: 'Wiggle Subsequence', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 435, title: 'Dota2 Senate (greedy queue)', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 436, title: 'Minimum Time to Make Rope Colorful', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 437, title: 'Boats to Save People', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 438, title: 'Advantage Shuffle', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 439, title: 'Maximum Performance of a Team', difficulty: 'Hard', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N log N + N log K)', spaceComplexity: 'O(N + K)' },
          { id: 440, title: 'Minimize Maximum Pair Sum in Array', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' },
          { id: 441, title: 'Earliest Deadline First Scheduling', difficulty: 'Medium', patternId: '11.2', topicId: 'greedy', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'recursion',
    title: 'Recursion',
    iconName: 'RotateCcw',
    description: 'Solving problems by having functions call smaller instances of themselves.',
    fundamentals: [
      { id: 'rec-1', title: 'Base Case', description: 'Termination condition preventing infinite recursion loops.' },
      { id: 'rec-2', title: 'Call Stack', description: 'Internal memory stack tracking active recursive frame contexts.' },
      { id: 'rec-3', title: 'Subproblems', description: 'Breaking larger problem inputs into self-similar smaller instances.' },
      { id: 'rec-4', title: 'Return Value Propagation', description: 'Passing results back up the call stack hierarchy.' },
      { id: 'rec-5', title: 'Stack Overflow Prevention', description: 'Ensuring recursion depth bounds stay within stack memory limits.' }
    ],
    patterns: [
      {
        id: '10.1',
        title: 'Subsets & Combinations',
        description: 'Explore all choices recursively; prune branches that violate constraints.',
        topicId: 'recursion',
        problems: [
          { id: 387, title: 'Subsets', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(2^N)', spaceComplexity: 'O(N)' },
          { id: 388, title: 'Subsets II (with duplicates)', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(2^N)', spaceComplexity: 'O(N)' },
          { id: 389, title: 'Combinations', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(C(N, K))', spaceComplexity: 'O(K)' },
          { id: 390, title: 'Combination Sum', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(2^T)', spaceComplexity: 'O(T)' },
          { id: 391, title: 'Combination Sum II (each number once)', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(2^N)', spaceComplexity: 'O(N)' },
          { id: 392, title: 'Combination Sum III (exactly k numbers)', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(C(9, K))', spaceComplexity: 'O(K)' },
          { id: 393, title: 'Letter Combinations of a Phone Number', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(4^N)', spaceComplexity: 'O(N)' },
          { id: 394, title: 'Generate Parentheses', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(4^N / sqrt(N))', spaceComplexity: 'O(N)' },
          { id: 395, title: 'Count Numbers with Unique Digits', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 396, title: 'Beautiful Arrangement', difficulty: 'Medium', patternId: '10.1', topicId: 'recursion', timeComplexity: 'O(K)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'backtracking',
    title: 'Backtracking',
    iconName: 'CornerUpLeft',
    description: 'Systematic depth-first search of solution space with trial-and-error state restoration.',
    fundamentals: [
      { id: 'btk-1', title: 'Choice Space', description: 'Set of candidate decisions available at current recursive step.' },
      { id: 'btk-2', title: 'Decision Tree', description: 'Implicit state space tree generated by recursive choices.' },
      { id: 'btk-3', title: 'Make Choice', description: 'Applying candidate choice to active search state.' },
      { id: 'btk-4', title: 'Recurse', description: 'Moving down decision tree to next state level.' },
      { id: 'btk-5', title: 'Undo Choice (Backtrack)', description: 'Restoring state after returning from recursive exploration.' },
      { id: 'btk-6', title: 'Pruning Conditions', description: 'Cutting off subtrees early if constraint violations occur.' }
    ],
    patterns: [
      {
        id: '10.2',
        title: 'Permutations',
        description: 'Swap elements or use a visited array to explore orderings.',
        topicId: 'backtracking',
        problems: [
          { id: 397, title: 'Permutations', difficulty: 'Medium', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' },
          { id: 398, title: 'Permutations II (with duplicates)', difficulty: 'Medium', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' },
          { id: 399, title: 'Next Permutation', difficulty: 'Medium', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 400, title: 'Permutation Sequence (kth permutation)', difficulty: 'Hard', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N²)', spaceComplexity: 'O(N)' },
          { id: 401, title: 'Palindrome Partitioning', difficulty: 'Medium', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N * 2^N)', spaceComplexity: 'O(N)' },
          { id: 402, title: 'Word Search', difficulty: 'Medium', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(R * C * 3^L)', spaceComplexity: 'O(L)' },
          { id: 403, title: 'N-Queens', difficulty: 'Hard', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' },
          { id: 404, title: 'N-Queens II (count solutions)', difficulty: 'Hard', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' },
          { id: 405, title: 'Sudoku Solver', difficulty: 'Hard', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(9^(N*N))', spaceComplexity: 'O(1)' },
          { id: 406, title: 'Remove Invalid Parentheses', difficulty: 'Hard', patternId: '10.2', topicId: 'backtracking', timeComplexity: 'O(2^N)', spaceComplexity: 'O(N)' }
        ]
      },
      {
        id: '10.3',
        title: 'Advanced Backtracking',
        description: 'Complex constraint satisfaction, state restoration, and multi-branch pruning.',
        topicId: 'backtracking',
        problems: [
          { id: 407, title: 'Expression Add Operators', difficulty: 'Hard', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(4^N)', spaceComplexity: 'O(N)' },
          { id: 408, title: 'Restore IP Addresses', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(3³)', spaceComplexity: 'O(1)' },
          { id: 409, title: 'Letter Tile Possibilities', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' },
          { id: 410, title: 'Splitting a String Into Descending Consecutive Values', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(2^N)', spaceComplexity: 'O(N)' },
          { id: 411, title: 'Number of Squareful Arrays', difficulty: 'Hard', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' },
          { id: 412, title: 'Maximum Length of a Concatenated String with Unique Characters', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(2^N)', spaceComplexity: 'O(N)' },
          { id: 413, title: 'Tiling a Rectangle with the Fewest Squares', difficulty: 'Hard', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'Exponential', spaceComplexity: 'O(N * M)' },
          { id: 414, title: 'Coloring a Border', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 415, title: 'Factor Combinations', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(2^sqrt(N))', spaceComplexity: 'O(log N)' },
          { id: 416, title: 'Construct the Lexicographically Largest Valid Sequence', difficulty: 'Medium', patternId: '10.3', topicId: 'backtracking', timeComplexity: 'O(N!)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'bit-manipulation',
    title: 'Bit Manipulation',
    iconName: 'Binary',
    description: 'Direct manipulation of individual bits in binary representations of numbers.',
    fundamentals: [
      { id: 'bm-1', title: 'Binary Representation', description: 'Understanding 2s complement, sign bits, and base-2 positional weights.' },
      { id: 'bm-2', title: 'Bitwise Operators', description: 'AND (&), OR (|), XOR (^), NOT (~).' },
      { id: 'bm-3', title: 'Shifts', description: 'Left shift (<<) for x2, Right shift (>>) for /2.' },
      { id: 'bm-4', title: 'Masking', description: 'Isolating specific bit positions using bitwise AND.' },
      { id: 'bm-5', title: 'Set Bit', description: 'n | (1 << i) to set i-th bit to 1.' },
      { id: 'bm-6', title: 'Clear Bit', description: 'n & ~(1 << i) to reset i-th bit to 0.' },
      { id: 'bm-7', title: 'Toggle Bit', description: 'n ^ (1 << i) to invert i-th bit.' },
      { id: 'bm-8', title: "Brian Kernighan's Algorithm", description: 'n & (n - 1) to clear lowest set bit in O(set bits) time.' }
    ],
    patterns: [
      {
        id: '12.3',
        title: 'Bit Manipulation',
        description: "Bit Tricks — XOR, AND/OR masks, Brian Kernighan's algorithm for O(1) bit operations.",
        topicId: 'bit-manipulation',
        problems: [
          { id: 462, title: 'Single Number', difficulty: 'Easy', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 463, title: 'Single Number II (bit counting)', difficulty: 'Medium', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 464, title: 'Single Number III (two unique)', difficulty: 'Medium', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 465, title: 'Number of 1 Bits (Hamming Weight)', difficulty: 'Easy', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 466, title: 'Counting Bits (0 to n)', difficulty: 'Easy', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 467, title: 'Reverse Bits', difficulty: 'Easy', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 468, title: 'Missing Number', difficulty: 'Easy', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 469, title: 'Sum of Two Integers (without + operator)', difficulty: 'Medium', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 470, title: 'Maximum XOR of Two Numbers in Array', difficulty: 'Medium', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 471, title: 'UTF-8 Validation', difficulty: 'Medium', patternId: '12.3', topicId: 'bit-manipulation', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      }
    ]
  },
  {
    id: 'math',
    title: 'Math',
    iconName: 'Calculator',
    description: 'Mathematical concepts including number theory, primes, combinatorics, and geometry.',
    fundamentals: [
      { id: 'mth-1', title: 'Prime Sieve', description: 'Sieve of Eratosthenes to generate primes up to N in O(N log log N).' },
      { id: 'mth-2', title: 'GCD / LCM', description: 'Euclidean algorithm for greatest common divisor in O(log(min(a,b))).' },
      { id: 'mth-3', title: 'Fast Exponentiation', description: 'Binary exponentiation for calculating a^b mod m in O(log B).' },
      { id: 'mth-4', title: 'Modular Arithmetic', description: '(a + b) mod m, (a * b) mod m properties.' },
      { id: 'mth-5', title: 'Combinatorics', description: 'Pascal triangle, nCr combinations, Catalan numbers.' },
      { id: 'mth-6', title: 'Digits Extraction', description: 'Extracting digits using % 10 and / 10 operations.' }
    ],
    patterns: [
      {
        id: '12.2',
        title: 'Math & Number Theory',
        description: 'Prime sieves, GCD/LCM, modular arithmetic, combinatorics.',
        topicId: 'math',
        problems: [
          { id: 452, title: 'Count Primes (Sieve of Eratosthenes)', difficulty: 'Medium', patternId: '12.2', topicId: 'math', timeComplexity: 'O(N log log N)', spaceComplexity: 'O(N)' },
          { id: 453, title: 'Power of Two / Three / Four', difficulty: 'Easy', patternId: '12.2', topicId: 'math', timeComplexity: 'O(1)', spaceComplexity: 'O(1)' },
          { id: 454, title: 'Excel Sheet Column Number', difficulty: 'Easy', patternId: '12.2', topicId: 'math', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 455, title: 'Happy Number (Floyd\'s cycle)', difficulty: 'Easy', patternId: '12.2', topicId: 'math', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 456, title: 'Ugly Number', difficulty: 'Easy', patternId: '12.2', topicId: 'math', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 457, title: 'Reverse Integer', difficulty: 'Medium', patternId: '12.2', topicId: 'math', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 458, title: 'Palindrome Number', difficulty: 'Easy', patternId: '12.2', topicId: 'math', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 459, title: 'Factorial Trailing Zeroes', difficulty: 'Medium', patternId: '12.2', topicId: 'math', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 460, title: 'Nth Digit', difficulty: 'Medium', patternId: '12.2', topicId: 'math', timeComplexity: 'O(log N)', spaceComplexity: 'O(1)' },
          { id: 461, title: 'Super Power (modular exponentiation)', difficulty: 'Medium', patternId: '12.2', topicId: 'math', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    iconName: 'Cpu',
    description: 'Optimization paradigm breaking problems into overlapping subproblems with memoization.',
    fundamentals: [
      { id: 'dp-1', title: 'Recursion', description: 'Expressing problem as recursive relations over subproblems.' },
      { id: 'dp-2', title: 'Memoization', description: 'Top-down caching of computed subproblem results.' },
      { id: 'dp-3', title: 'Tabulation', description: 'Bottom-up iterative filling of DP tables.' },
      { id: 'dp-4', title: 'State', description: 'Parameters uniquely identifying a subproblem.' },
      { id: 'dp-5', title: 'Transition', description: 'Mathematical equation connecting state to smaller subproblems.' },
      { id: 'dp-6', title: 'Base Case', description: 'Simplest known subproblem values initializing DP computation.' },
      { id: 'dp-7', title: 'Complexity', description: 'Time = Number of States x Transition Cost per State.' }
    ],
    patterns: [
      {
        id: '9.1',
        title: '1-D DP (Linear Recurrences)',
        description: 'State is a single index; transition from previous states.',
        topicId: 'dynamic-programming',
        problems: [
          { id: 307, title: 'Climbing Stairs', difficulty: 'Easy', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 308, title: 'House Robber', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 309, title: 'House Robber II (circular)', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 310, title: 'House Robber III (tree DP)', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 311, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 312, title: 'Fibonacci Number', difficulty: 'Easy', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 313, title: 'Tribonacci Number', difficulty: 'Easy', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 314, title: 'Coin Change (minimum coins)', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N * Amount)', spaceComplexity: 'O(Amount)' },
          { id: 315, title: 'Coin Change II (number of ways)', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N * Amount)', spaceComplexity: 'O(Amount)' },
          { id: 316, title: 'Perfect Squares', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N * sqrt(N))', spaceComplexity: 'O(N)' },
          { id: 317, title: 'Integer Break', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N²)', spaceComplexity: 'O(N)' },
          { id: 318, title: 'Decode Ways', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 319, title: 'Decode Ways II', difficulty: 'Hard', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 320, title: 'Ugly Number III', difficulty: 'Medium', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(log(High))', spaceComplexity: 'O(1)' },
          { id: 321, title: 'N-th Tribonacci Number', difficulty: 'Easy', patternId: '9.1', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '9.2',
        title: '2-D DP (Grid / Two Sequences)',
        description: 'State is two indices (i, j); fill a table row by row.',
        topicId: 'dynamic-programming',
        problems: [
          { id: 322, title: 'Unique Paths', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(R * C)', spaceComplexity: 'O(C)' },
          { id: 323, title: 'Unique Paths II (with obstacles)', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(R * C)', spaceComplexity: 'O(C)' },
          { id: 324, title: 'Minimum Path Sum in Grid', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(R * C)', spaceComplexity: 'O(C)' },
          { id: 325, title: 'Dungeon Game (reverse DP)', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 326, title: 'Maximal Square', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(R * C)', spaceComplexity: 'O(C)' },
          { id: 327, title: 'Count Square Submatrices with All Ones', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 328, title: 'Longest Common Subsequence', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(min(N, M))' },
          { id: 329, title: 'Shortest Common Supersequence', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N * M)' },
          { id: 330, title: 'Edit Distance', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N * M)' },
          { id: 331, title: 'Distinct Subsequences', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(M)' },
          { id: 332, title: 'Interleaving String', difficulty: 'Medium', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(M)' },
          { id: 333, title: 'Regular Expression Matching (DP)', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N * M)' },
          { id: 334, title: 'Wildcard Matching (DP)', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N * M)', spaceComplexity: 'O(N * M)' },
          { id: 335, title: 'Scramble String', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N^4)', spaceComplexity: 'O(N³)' },
          { id: 336, title: 'Burst Balloons (interval DP)', difficulty: 'Hard', patternId: '9.2', topicId: 'dynamic-programming', timeComplexity: 'O(N³)', spaceComplexity: 'O(N²)' }
        ]
      },
      {
        id: '9.3',
        title: 'Knapsack Variants',
        description: '0/1 Knapsack / Unbounded Knapsack — classic DP on items with weight/value.',
        topicId: 'dynamic-programming',
        problems: [
          { id: 337, title: '0/1 Knapsack Problem', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * W)', spaceComplexity: 'O(W)' },
          { id: 338, title: 'Unbounded Knapsack', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * W)', spaceComplexity: 'O(W)' },
          { id: 339, title: 'Partition Equal Subset Sum', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * Sum)', spaceComplexity: 'O(Sum)' },
          { id: 340, title: 'Target Sum (assign +/- to reach target)', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * Sum)', spaceComplexity: 'O(Sum)' },
          { id: 341, title: 'Last Stone Weight II (knapsack)', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * Sum)', spaceComplexity: 'O(Sum)' },
          { id: 342, title: 'Ones and Zeroes (2D knapsack)', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(L * M * N)', spaceComplexity: 'O(M * N)' },
          { id: 343, title: 'Profitable Schemes', difficulty: 'Hard', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * P * G)', spaceComplexity: 'O(P * G)' },
          { id: 344, title: 'Number of Dice Rolls with Target Sum', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * Target * K)', spaceComplexity: 'O(Target)' },
          { id: 345, title: 'Combination Sum IV', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(N * Target)', spaceComplexity: 'O(Target)' },
          { id: 346, title: 'Count Ways to Build Good Strings', difficulty: 'Medium', patternId: '9.3', topicId: 'dynamic-programming', timeComplexity: 'O(High)', spaceComplexity: 'O(High)' }
        ]
      },
      {
        id: '9.4',
        title: 'Interval / Range DP',
        description: 'Interval DP — solve subproblems over all intervals [i, j], merge results.',
        topicId: 'dynamic-programming',
        problems: [
          { id: 347, title: 'Matrix Chain Multiplication', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N³)', spaceComplexity: 'O(N²)' },
          { id: 348, title: 'Minimum Cost Tree from Leaf Values', difficulty: 'Medium', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N³)', spaceComplexity: 'O(N²)' },
          { id: 349, title: 'Strange Printer', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N³)', spaceComplexity: 'O(N²)' },
          { id: 350, title: 'Remove Boxes', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N^4)', spaceComplexity: 'O(N³)' },
          { id: 351, title: 'Zuma Game', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'Exponential', spaceComplexity: 'O(N)' },
          { id: 352, title: 'Minimum Cost to Merge Stones', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N³ / K)', spaceComplexity: 'O(N² * K)' },
          { id: 353, title: 'Optimal Strategy for a Game', difficulty: 'Medium', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N²)', spaceComplexity: 'O(N²)' },
          { id: 354, title: 'Palindrome Partitioning II (min cuts)', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N²)', spaceComplexity: 'O(N²)' },
          { id: 355, title: 'Palindrome Partitioning IV (3 parts)', difficulty: 'Hard', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N²)', spaceComplexity: 'O(N²)' },
          { id: 356, title: 'Maximum Coins You Can Get', difficulty: 'Medium', patternId: '9.4', topicId: 'dynamic-programming', timeComplexity: 'O(N log N)', spaceComplexity: 'O(1)' }
        ]
      },
      {
        id: '9.5',
        title: 'State-Machine DP (Stocks & Transactions)',
        description: 'Model allowed states (holding/not holding) and transitions.',
        topicId: 'dynamic-programming',
        problems: [
          { id: 357, title: 'Best Time to Buy and Sell Stock III (at most 2 transactions)', difficulty: 'Hard', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 358, title: 'Best Time to Buy and Sell Stock IV (at most k transactions)', difficulty: 'Hard', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N * K)', spaceComplexity: 'O(K)' },
          { id: 359, title: 'Best Time to Buy and Sell Stock with Cooldown', difficulty: 'Medium', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 360, title: 'Best Time to Buy and Sell Stock with Transaction Fee', difficulty: 'Medium', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 361, title: 'Paint House', difficulty: 'Medium', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 362, title: 'Paint House II (k colors)', difficulty: 'Hard', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N * K)', spaceComplexity: 'O(1)' },
          { id: 363, title: 'Paint Fence', difficulty: 'Medium', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 364, title: 'Student Attendance Record II', difficulty: 'Hard', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 365, title: 'Coin Path (min cost with k steps)', difficulty: 'Hard', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(N * K)', spaceComplexity: 'O(N)' },
          { id: 366, title: 'Number of Ways to Stay in the Same Place After Some Steps', difficulty: 'Hard', patternId: '9.5', topicId: 'dynamic-programming', timeComplexity: 'O(Steps * min(Steps, Max))', spaceComplexity: 'O(min(Steps, Max))' }
        ]
      }
    ]
  },
  {
    id: 'segment-tree',
    title: 'Segment Tree',
    iconName: 'GitBranch',
    description: 'Tree data structure enabling logarithmic range query and point/range update operations.',
    fundamentals: [
      { id: 'st-1', title: 'Node Range', description: 'Each node represents aggregated result over interval [L, R].' },
      { id: 'st-2', title: 'Build O(N)', description: 'Recursively building segment tree array of size 4N.' },
      { id: 'st-3', title: 'Query O(log N)', description: 'Range sum/min/max query by combining overlapping sub-intervals.' },
      { id: 'st-4', title: 'Point Update O(log N)', description: 'Updating single element value and bubbling up tree modifications.' },
      { id: 'st-5', title: 'Lazy Propagation', description: 'Deferring range updates until necessary to maintain O(log N) range updates.' }
    ],
    patterns: [
      {
        id: '6.4a',
        title: 'Segment Tree Range Queries',
        description: 'O(log n) range queries and point/range updates.',
        topicId: 'segment-tree',
        problems: [
          { id: 215, title: 'Range Sum Query — Mutable (Segment Tree / BIT)', difficulty: 'Medium', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(log N) update/query', spaceComplexity: 'O(N)' },
          { id: 216, title: 'Range Minimum Query', difficulty: 'Medium', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(log N) query', spaceComplexity: 'O(N)' },
          { id: 218, title: 'Number of Longest Increasing Subsequences (Segment Tree)', difficulty: 'Medium', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 219, title: 'The Skyline Problem', difficulty: 'Hard', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 220, title: 'My Calendar I, II, III', difficulty: 'Medium', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 221, title: 'Rectangle Area II (coordinate compression)', difficulty: 'Hard', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 222, title: 'Falling Squares', difficulty: 'Hard', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 223, title: 'Interval List Intersections', difficulty: 'Medium', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(N + M)', spaceComplexity: 'O(1)' },
          { id: 224, title: 'Data Stream as Disjoint Intervals', difficulty: 'Hard', patternId: '6.4a', topicId: 'segment-tree', timeComplexity: 'O(log N) add', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'fenwick-tree',
    title: 'Fenwick Tree',
    iconName: 'Activity',
    description: 'Binary Indexed Tree (BIT) supporting log-time prefix sum calculation and point updates.',
    fundamentals: [
      { id: 'ft-1', title: '1-indexed Array', description: 'BIT array initialized with 1-based indexing structure.' },
      { id: 'ft-2', title: 'LSB Calculation', description: 'Lowest set bit i & (-i) used for index parent/child jumping.' },
      { id: 'ft-3', title: 'Point Update', description: 'Adding delta to index i and propagating up via i += i & (-i) in O(log N).' },
      { id: 'ft-4', title: 'Range Query', description: 'Calculating prefix sum up to index i via i -= i & (-i) in O(log N).' },
      { id: 'ft-5', title: 'Difference Array', description: 'Range updates with point queries using dual BITs.' }
    ],
    patterns: [
      {
        id: '6.4b',
        title: 'Fenwick Tree (BIT)',
        description: 'Lightweight binary indexed tree for range sum and frequency queries.',
        topicId: 'fenwick-tree',
        problems: [
          { id: 217, title: 'Count of Range Sum (Merge Sort / BIT)', difficulty: 'Hard', patternId: '6.4b', topicId: 'fenwick-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 171, title: 'Count of Smaller Numbers After Self (revisited BIT)', difficulty: 'Hard', patternId: '6.4b', topicId: 'fenwick-tree', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' }
        ]
      }
    ]
  },
  {
    id: 'union-find',
    title: 'Union Find',
    iconName: 'Link',
    description: 'Disjoint Set Union (DSU) tracking partitioned set elements in near-constant time.',
    fundamentals: [
      { id: 'uf-1', title: 'Parent Array', description: 'Array mapping each element to its representative parent node.' },
      { id: 'uf-2', title: 'Rank/Size Array', description: 'Tracking tree depth or node count for union balancing.' },
      { id: 'uf-3', title: 'Find with Path Compression', description: 'Flattening tree structure during find operations to achieve O(alpha(N)).' },
      { id: 'uf-4', title: 'Union by Rank', description: 'Attaching smaller rank tree under root of larger rank tree.' },
      { id: 'uf-5', title: 'Connected Components', description: 'Maintaining active set component counts after merge operations.' },
      { id: 'uf-6', title: 'Cycle Detection', description: 'Identifying cycles if two endpoints already share same root.' }
    ],
    patterns: [
      {
        id: '8.4',
        title: 'Union-Find (Disjoint Set Union)',
        description: 'DSU with Path Compression + Union by Rank — near-O(1) amortised operations.',
        topicId: 'union-find',
        problems: [
          { id: 284, title: 'Find if Path Exists in Graph', difficulty: 'Easy', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(V * α(V))', spaceComplexity: 'O(V)' },
          { id: 285, title: 'Number of Provinces', difficulty: 'Medium', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(V² * α(V))', spaceComplexity: 'O(V)' },
          { id: 286, title: 'Redundant Connection II (directed)', difficulty: 'Hard', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(V * α(V))', spaceComplexity: 'O(V)' },
          { id: 287, title: 'Making a Large Island', difficulty: 'Hard', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(R * C)', spaceComplexity: 'O(R * C)' },
          { id: 288, title: 'Swim in Rising Water', difficulty: 'Hard', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(N² log N)', spaceComplexity: 'O(N²)' },
          { id: 289, title: 'Earliest Moment When Everyone Become Friends', difficulty: 'Medium', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(M log M + M * α(N))', spaceComplexity: 'O(N)' },
          { id: 290, title: 'Satisfiability of Equality Equations', difficulty: 'Medium', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(N * α(26))', spaceComplexity: 'O(1)' },
          { id: 291, title: 'Remove Max Number of Edges to Keep Graph Fully Traversable', difficulty: 'Hard', patternId: '8.4', topicId: 'union-find', timeComplexity: 'O(E * α(V))', spaceComplexity: 'O(V)' }
        ]
      }
    ]
  },
  {
    id: 'advanced-graphs',
    title: 'Advanced Graphs',
    iconName: 'GitMerge',
    description: 'Weighted shortest paths, minimum spanning trees, and network flow algorithms.',
    fundamentals: [
      { id: 'ag-1', title: 'Dijkstra Greedy Choice', description: 'Always expanding shortest tentative distance node via Priority Queue.' },
      { id: 'ag-2', title: 'PriorityQueue State', description: 'Storing (dist, node) pairs in Min-Heap.' },
      { id: 'ag-3', title: 'Bellman-Ford Negative Cycles', description: 'Relaxing all edges V-1 times to handle negative weights.' },
      { id: 'ag-4', title: 'Floyd-Warshall All Pairs DP', description: 'Computing all-pairs shortest paths in O(V³) dynamic programming.' },
      { id: 'ag-5', title: "Bridges & Cut Vertices (Tarjan's)", description: 'Finding critical connections using discovery times and low link values.' },
      { id: 'ag-6', title: 'Eulerian Paths', description: 'Traversing every graph edge exactly once.' }
    ],
    patterns: [
      {
        id: '8.5',
        title: 'Shortest Path Algorithms',
        description: 'Dijkstra / Bellman-Ford / Floyd-Warshall — weighted shortest paths.',
        topicId: 'advanced-graphs',
        problems: [
          { id: 292, title: 'Network Delay Time (Dijkstra)', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(E log V)', spaceComplexity: 'O(V + E)' },
          { id: 293, title: 'Path with Maximum Probability', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(E log V)', spaceComplexity: 'O(V + E)' },
          { id: 294, title: 'Cheapest Flights Within K Stops (Bellman-Ford)', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(K * E)', spaceComplexity: 'O(V)' },
          { id: 295, title: 'Find the City with Smallest Number of Neighbors (Floyd-Warshall)', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(V³)', spaceComplexity: 'O(V²)' },
          { id: 296, title: 'Path with Minimum Effort (Dijkstra / Binary Search)', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(R * C log(Max))', spaceComplexity: 'O(R * C)' },
          { id: 297, title: 'Number of Ways to Arrive at Destination', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(E log V)', spaceComplexity: 'O(V + E)' },
          { id: 298, title: 'Minimum Weighted Subgraph with Required Paths', difficulty: 'Hard', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(E log V)', spaceComplexity: 'O(V + E)' },
          { id: 299, title: 'Minimum Score of a Path Between Two Cities', difficulty: 'Medium', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 300, title: 'Reachable Nodes in Subdivided Graph', difficulty: 'Hard', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(E log V)', spaceComplexity: 'O(V + E)' },
          { id: 301, title: "K-th Shortest Path (Yen's Algorithm concept)", difficulty: 'Hard', patternId: '8.5', topicId: 'advanced-graphs', timeComplexity: 'O(K * V * (E + V log V))', spaceComplexity: 'O(V + E)' }
        ]
      },
      {
        id: '8.6',
        title: 'Minimum Spanning Tree',
        description: "Kruskal's / Prim's — greedily build a spanning tree with minimum total edge weight.",
        topicId: 'advanced-graphs',
        problems: [
          { id: 302, title: "Min Cost to Connect All Points (Prim's)", difficulty: 'Medium', patternId: '8.6', topicId: 'advanced-graphs', timeComplexity: 'O(V²)', spaceComplexity: 'O(V)' },
          { id: 303, title: 'Optimize Water Distribution in a Village', difficulty: 'Hard', patternId: '8.6', topicId: 'advanced-graphs', timeComplexity: 'O(E log E)', spaceComplexity: 'O(V + E)' },
          { id: 304, title: 'Critical Connections in a Network (Bridges)', difficulty: 'Hard', patternId: '8.6', topicId: 'advanced-graphs', timeComplexity: 'O(V + E)', spaceComplexity: 'O(V + E)' },
          { id: 305, title: 'Minimum Cost to Reach City with Tolls', difficulty: 'Medium', patternId: '8.6', topicId: 'advanced-graphs', timeComplexity: 'O(E log V)', spaceComplexity: 'O(V + E)' },
          { id: 306, title: 'Find Critical and Pseudo-Critical Edges in MST', difficulty: 'Hard', patternId: '8.6', topicId: 'advanced-graphs', timeComplexity: 'O(E² * α(V))', spaceComplexity: 'O(V + E)' }
        ]
      }
    ]
  },
  {
    id: 'advanced-dp',
    title: 'Advanced DP',
    iconName: 'Maximize2',
    description: 'Complex dynamic programming optimizations: Bitmask DP, Digit DP, and Tree DP.',
    fundamentals: [
      { id: 'adp-1', title: 'Subset Representation via Bitmask', description: 'Integer bits representing included elements of sub-set.' },
      { id: 'adp-2', title: 'Bitwise Operations', description: 'mask | (1 << i) and mask & ~(1 << i) state transitions.' },
      { id: 'adp-3', title: 'Digit DP', description: 'Counting integers satisfying properties by building digits left-to-right.' },
      { id: 'adp-4', title: 'Tree DP', description: 'Post-order sub-tree DP passing values up to parent nodes.' },
      { id: 'adp-5', title: 'SOS DP', description: 'Sum Over Subsets DP optimizing sub-mask iteration from O(3^N) to O(N * 2^N).' },
      { id: 'adp-6', title: 'Matrix Exponentiation', description: 'O(K³ log N) linear recurrence evaluations using matrix multiplication.' }
    ],
    patterns: [
      {
        id: '9.6',
        title: 'Bitmask DP',
        description: 'Bitmask DP — represent subsets as bitmasks; ideal for small n (≤20).',
        topicId: 'advanced-dp',
        problems: [
          { id: 367, title: 'Traveling Salesman Problem (bitmask DP)', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^N * N²)', spaceComplexity: 'O(2^N * N)' },
          { id: 368, title: 'Partition to K Equal Sum Subsets', difficulty: 'Medium', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^N * N)', spaceComplexity: 'O(2^N)' },
          { id: 369, title: 'Minimum XOR Sum of Two Arrays (assignment)', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^N * N)', spaceComplexity: 'O(2^N)' },
          { id: 370, title: 'Maximum Students Taking Exam', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(R * 2^C)', spaceComplexity: 'O(2^C)' },
          { id: 371, title: 'Stickers to Spell Word', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^T * N)', spaceComplexity: 'O(2^T)' },
          { id: 372, title: 'Shortest Path Visiting All Nodes (BFS + bitmask)', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^N * N²)', spaceComplexity: 'O(2^N * N)' },
          { id: 373, title: 'Number of Ways to Wear Different Hats to Each Other', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(H * 2^P)', spaceComplexity: 'O(2^P)' },
          { id: 374, title: 'Count Ways to Distribute Candies', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(N * K)', spaceComplexity: 'O(N * K)' },
          { id: 375, title: 'Maximize Score After N Operations', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^N * N²)', spaceComplexity: 'O(2^N)' },
          { id: 376, title: 'Find the Shortest Superstring (bitmask DP)', difficulty: 'Hard', patternId: '9.6', topicId: 'advanced-dp', timeComplexity: 'O(2^N * N²)', spaceComplexity: 'O(2^N * N)' }
        ]
      },
      {
        id: '9.7',
        title: 'DP on Trees & Graphs',
        description: 'Solve optimization problems defined on non-linear tree and graph topologies.',
        topicId: 'advanced-dp',
        problems: [
          { id: 377, title: 'Diameter of N-ary Tree', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 378, title: 'Binary Tree Maximum Path Sum (revisited)', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(N)', spaceComplexity: 'O(H)' },
          { id: 379, title: 'Maximum Sum of 3 Non-Overlapping Subarrays', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 380, title: 'Cherry Pickup', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(N³)', spaceComplexity: 'O(N³)' },
          { id: 381, title: 'Cherry Pickup II (two robots)', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(R * C²)', spaceComplexity: 'O(R * C²)' },
          { id: 382, title: 'Minimum Difficulty of a Job Schedule', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(D * N²)', spaceComplexity: 'O(D * N)' },
          { id: 383, title: 'Build Array Where You Can Find the Maximum Exactly K Comparisons', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(N * M * K * M)', spaceComplexity: 'O(N * M * K)' },
          { id: 384, title: 'Number of Music Playlists', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(L * N)', spaceComplexity: 'O(L * N)' },
          { id: 385, title: 'Count Vowels Permutation', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(N)', spaceComplexity: 'O(1)' },
          { id: 386, title: 'Minimum Cost to Cut a Stick', difficulty: 'Hard', patternId: '9.7', topicId: 'advanced-dp', timeComplexity: 'O(K³)', spaceComplexity: 'O(K²)' }
        ]
      }
    ]
  },
  {
    id: 'system-design',
    title: 'System Design & Data Structure Design',
    iconName: 'Server',
    description: 'Combining core data structures (HashMaps, Heaps, Doubly LLs, Tries) to engineer high-throughput systems.',
    fundamentals: [
      { id: 'sd-1', title: 'Interface Design', description: 'Defining clean public API contracts and method signatures.' },
      { id: 'sd-2', title: 'Data Structure Synergy', description: 'Pairing HashMaps + Doubly Linked Lists for O(1) cache lookups & evictions.' },
      { id: 'sd-3', title: 'O(1) Operations Selection', description: 'Choosing right backing storage to guarantee constant time operations.' },
      { id: 'sd-4', title: 'Capacity Management', description: 'Eviction policies (LRU, LFU, FIFO) and memory bounds.' },
      { id: 'sd-5', title: 'Memory vs Speed Tradeoffs', description: 'Balancing auxiliary index memory against execution speed.' },
      { id: 'sd-6', title: 'Concurrency & Stream Processing', description: 'Handling streaming data inputs without retaining full history.' }
    ],
    patterns: [
      {
        id: '13.1',
        title: 'Classic Design Problems',
        description: 'OOP + Right Data Structures — combine hash maps, heaps, doubly linked lists for O(1) ops.',
        topicId: 'system-design',
        problems: [
          { id: 472, title: 'Design LRU Cache', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(1) get/put', spaceComplexity: 'O(Capacity)' },
          { id: 473, title: 'Design LFU Cache', difficulty: 'Hard', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(1) get/put', spaceComplexity: 'O(Capacity)' },
          { id: 474, title: 'Design Twitter (top 10 tweets feed)', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(F log F)', spaceComplexity: 'O(U + T)' },
          { id: 475, title: 'Design a Hit Counter', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(1) hit/getHits', spaceComplexity: 'O(300)' },
          { id: 476, title: 'Design a Rate Limiter (token bucket)', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(1) allowRequest', spaceComplexity: 'O(Users)' },
          { id: 477, title: 'Design In-Memory File System', difficulty: 'Hard', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(Path Length)', spaceComplexity: 'O(Nodes)' },
          { id: 478, title: 'Design Search Autocomplete System (Trie + heap)', difficulty: 'Hard', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(P + N log 3)', spaceComplexity: 'O(N * L)' },
          { id: 479, title: 'Design a Phone Directory', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(1) get/check/release', spaceComplexity: 'O(MaxNumbers)' },
          { id: 480, title: 'Implement Trie with Count', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(L)', spaceComplexity: 'O(N * L)' },
          { id: 481, title: 'Design Underground System (check-in/check-out)', difficulty: 'Medium', patternId: '13.1', topicId: 'system-design', timeComplexity: 'O(1)', spaceComplexity: 'O(P + Routes)' }
        ]
      },
      {
        id: '13.2',
        title: 'Randomized & Probabilistic Structures',
        description: 'Reservoir Sampling / Fisher-Yates — uniform random sampling in O(1) space.',
        topicId: 'system-design',
        problems: [
          { id: 482, title: 'Shuffle an Array', difficulty: 'Medium', patternId: '13.2', topicId: 'system-design', timeComplexity: 'O(N)', spaceComplexity: 'O(N)' },
          { id: 483, title: 'Random Pick Index (reservoir sampling)', difficulty: 'Medium', patternId: '13.2', topicId: 'system-design', timeComplexity: 'O(N) pick', spaceComplexity: 'O(1)' },
          { id: 484, title: 'Linked List Random Node', difficulty: 'Medium', patternId: '13.2', topicId: 'system-design', timeComplexity: 'O(N) pick', spaceComplexity: 'O(1)' },
          { id: 485, title: 'Random Pick with Weight', difficulty: 'Medium', patternId: '13.2', topicId: 'system-design', timeComplexity: 'O(log N) pick', spaceComplexity: 'O(N)' },
          { id: 486, title: 'Insert Delete GetRandom O(1)', difficulty: 'Medium', patternId: '13.2', topicId: 'system-design', timeComplexity: 'O(1) avg', spaceComplexity: 'O(N)' },
          { id: 487, title: 'Insert Delete GetRandom O(1) — Duplicates Allowed', difficulty: 'Hard', patternId: '13.2', topicId: 'system-design', timeComplexity: 'O(1) avg', spaceComplexity: 'O(N)' }
        ]
      },
      {
        id: '13.3',
        title: 'Stream / Online Algorithms',
        description: 'Process data one element at a time without looking back.',
        topicId: 'system-design',
        problems: [
          { id: 488, title: 'Moving Average from Data Stream', difficulty: 'Easy', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(1) next', spaceComplexity: 'O(WindowSize)' },
          { id: 489, title: 'Find Median from Data Stream (revisited)', difficulty: 'Hard', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(log N) add', spaceComplexity: 'O(N)' },
          { id: 490, title: 'Kth Largest Element in a Stream (revisited)', difficulty: 'Easy', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(log K) add', spaceComplexity: 'O(K)' },
          { id: 491, title: 'Design a Stack with Increment Operation', difficulty: 'Medium', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(1) push/pop/inc', spaceComplexity: 'O(MaxCost)' },
          { id: 492, title: 'Design a Stack with getMin() / getMax()', difficulty: 'Easy', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(1) all ops', spaceComplexity: 'O(N)' },
          { id: 493, title: 'Time-Based Key-Value Store', difficulty: 'Medium', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(log N) get', spaceComplexity: 'O(Entries)' },
          { id: 494, title: 'Design an Ordered Stream', difficulty: 'Easy', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(N) total insertion', spaceComplexity: 'O(N)' },
          { id: 495, title: 'Snapshot Array', difficulty: 'Medium', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(log Snaps) get', spaceComplexity: 'O(Modifications)' },
          { id: 496, title: 'Design a Log Aggregation System', difficulty: 'Medium', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(log N) search', spaceComplexity: 'O(Logs)' },
          { id: 497, title: 'First Unique Number in Stream', difficulty: 'Medium', patternId: '13.3', topicId: 'system-design', timeComplexity: 'O(1) showFirst/add', spaceComplexity: 'O(N)' }
        ]
      },
      {
        id: '13.4',
        title: 'Advanced Design Challenges',
        description: 'High complexity multi-component data structures.',
        topicId: 'system-design',
        problems: [
          { id: 498, title: 'Word Filter (prefix + suffix search, Trie)', difficulty: 'Hard', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(L) f query', spaceComplexity: 'O(N * L²)' },
          { id: 499, title: 'Exam Room (seat assignment)', difficulty: 'Medium', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(P) seat/leave', spaceComplexity: 'O(P)' },
          { id: 500, title: 'My Calendar I / II / III', difficulty: 'Medium', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(N log N)', spaceComplexity: 'O(N)' },
          { id: 501, title: 'Range Module (add/remove/query ranges)', difficulty: 'Hard', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(log N) avg', spaceComplexity: 'O(N)' },
          { id: 502, title: "All O'one Data Structure (O(1) min/max string freq)", difficulty: 'Hard', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(1) all ops', spaceComplexity: 'O(Keys)' },
          { id: 503, title: 'Design a Food Rating System', difficulty: 'Medium', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(log N) update/highest', spaceComplexity: 'O(N)' },
          { id: 504, title: 'Stock Price Fluctuation (max/min with updates)', difficulty: 'Medium', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(log N) update/min/max', spaceComplexity: 'O(N)' },
          { id: 505, title: 'Find Servers That Handled Most Requests', difficulty: 'Hard', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(K log S)', spaceComplexity: 'O(S)' },
          { id: 506, title: 'Booking Concert Tickets in Groups', difficulty: 'Hard', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(log R) gather/scatter', spaceComplexity: 'O(R)' },
          { id: 507, title: 'Subrectangle Queries', difficulty: 'Medium', patternId: '13.4', topicId: 'system-design', timeComplexity: 'O(1) getValue, O(R*C) update', spaceComplexity: 'O(R*C)' }
        ]
      }
    ]
  }
];

// Helper functions for easy lookup and computations
export const getAllProblems = () => {
  return TOPICS.flatMap((t) => t.patterns.flatMap((p) => p.problems));
};

export const getAllPatterns = () => {
  return TOPICS.flatMap((t) => t.patterns);
};

export const getAllFundamentals = () => {
  return TOPICS.flatMap((t) => t.fundamentals);
};
