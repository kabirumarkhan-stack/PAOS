import type { PaosProgram } from '../types/program';

export const programsPart1: PaosProgram[] = [
  {
    id: 'q01-q22',
    questionNumbers: [1, 22],
    questionLabel: 'Q1 & Q22',
    title: "Banker's Algorithm (total instances 10, 5, 7)",
    shortTitle: "Banker's (Total 10, 5, 7)",
    category: 'Deadlock & Banker',
    language: 'c',
    filename: 'Q01_Q22_Bankers_Algorithm_Total_Instances.c',
    problemStatement:
      "Implement Banker's algorithm. Show the safe sequence and print the available vector at each stage. There are 3 resources A, B, C - total instances of each resource are 10, 5, 7 respectively.",
    compileAndRun:
      'gcc Q01_Q22_Bankers_Algorithm_Total_Instances.c -o bankers1\n./bankers1',
    code: `/*
 * Q1 & Q22 : Banker's Algorithm
 * Resources A, B, C - total instances are 10, 5, 7.
 * Shows the Need matrix, the available vector at each stage
 * and the safe sequence.
 *
 * Compile : gcc Q01_Q22_Bankers_Algorithm_Total_Instances.c -o bankers1
 * Run     : ./bankers1
 */
#include <stdio.h>

int main()
{
    int n = 5;  /* number of processes */
    int m = 3;  /* number of resources */

    int alloc[5][3] = { {0, 1, 0},
                        {2, 0, 0},
                        {3, 0, 2},
                        {2, 1, 1},
                        {0, 0, 2} };

    int max[5][3]   = { {7, 5, 3},
                        {3, 2, 2},
                        {9, 0, 2},
                        {2, 2, 2},
                        {4, 3, 3} };

    int total[3] = {10, 5, 7};

    int need[5][3], avail[3];
    int finish[5] = {0, 0, 0, 0, 0};
    int safe[5];
    int i, j, count = 0, found, canRun;

    /* Available = Total - (sum of allocation of all processes) */
    for (j = 0; j < m; j++) {
        avail[j] = total[j];
        for (i = 0; i < n; i++)
            avail[j] = avail[j] - alloc[i][j];
    }

    /* Need = Max - Allocation */
    for (i = 0; i < n; i++)
        for (j = 0; j < m; j++)
            need[i][j] = max[i][j] - alloc[i][j];

    /* Print the table */
    printf("Process   Allocation   Max      Need\\n");
    printf("          A B C        A B C    A B C\\n");
    for (i = 0; i < n; i++) {
        printf("P%d        %d %d %d        %d %d %d    %d %d %d\\n", i,
               alloc[i][0], alloc[i][1], alloc[i][2],
               max[i][0], max[i][1], max[i][2],
               need[i][0], need[i][1], need[i][2]);
    }

    printf("\\nTotal instances          : %d %d %d\\n", total[0], total[1], total[2]);
    printf("Initial Available vector : %d %d %d\\n\\n", avail[0], avail[1], avail[2]);

    /* Safety algorithm */
    while (count < n) {
        found = 0;
        for (i = 0; i < n; i++) {
            if (finish[i] == 0) {
                /* check Need <= Available */
                canRun = 1;
                for (j = 0; j < m; j++) {
                    if (need[i][j] > avail[j]) {
                        canRun = 0;
                        break;
                    }
                }

                if (canRun == 1) {
                    /* process finishes and releases its resources */
                    for (j = 0; j < m; j++)
                        avail[j] = avail[j] + alloc[i][j];

                    finish[i] = 1;
                    safe[count] = i;
                    count++;
                    found = 1;

                    printf("Stage %d : P%d executes -> Available vector = %d %d %d\\n",
                           count, i, avail[0], avail[1], avail[2]);
                }
            }
        }

        if (found == 0) {
            printf("\\nSystem is NOT in a safe state (deadlock possible).\\n");
            return 0;
        }
    }

    printf("\\nSystem is in a SAFE state.\\n");
    printf("Safe sequence : ");
    for (i = 0; i < n; i++) {
        printf("P%d", safe[i]);
        if (i < n - 1)
            printf(" -> ");
    }
    printf("\\n");

    return 0;
}`,
    sampleOutput: `Process   Allocation   Max      Need
          A B C        A B C    A B C
P0        0 1 0        7 5 3    7 4 3
P1        2 0 0        3 2 2    1 2 2
P2        3 0 2        9 0 2    6 0 0
P3        2 1 1        2 2 2    0 1 1
P4        0 0 2        4 3 3    4 3 1

Total instances          : 10 5 7
Initial Available vector : 3 3 2

Stage 1 : P1 executes -> Available vector = 5 3 2
Stage 2 : P3 executes -> Available vector = 7 4 3
Stage 3 : P4 executes -> Available vector = 7 4 5
Stage 4 : P0 executes -> Available vector = 7 5 5
Stage 5 : P2 executes -> Available vector = 10 5 7

System is in a SAFE state.
Safe sequence : P1 -> P3 -> P4 -> P0 -> P2`,
    keyPoints: [
      'Four Coffman conditions for deadlock: Mutual exclusion, Hold and wait, No preemption, Circular wait.',
      'Available = Total - sum(Allocation) = (10, 5, 7) - (7, 2, 5) = (3, 3, 2).',
      'Need[i][j] = Max[i][j] - Allocation[i][j]. Time complexity of safety algorithm: O(m x n^2).',
      'Final Work vector equals Total (10, 5, 7) when all processes complete.',
    ],
    vivaQuestions: [
      {
        question: "Why is it called the Banker's algorithm?",
        answer:
          'Like a banker who never lends money in a way that leaves him unable to pay all customers, the OS never allocates resources in a way that could leave some process unable to finish.',
      },
      {
        question: 'Is every unsafe state a deadlock?',
        answer: 'No. An unsafe state only means deadlock may happen. Every deadlock state is unsafe.',
      },
      {
        question: 'What is the difference between deadlock prevention and avoidance?',
        answer:
          "Prevention breaks one of the four conditions by design. Avoidance allows all conditions but checks each request at run time (Banker's) and refuses requests that lead to an unsafe state.",
      },
      {
        question: 'How is Need calculated?',
        answer: 'Need = Max - Allocation, for each process and each resource.',
      },
    ],
  },
  {
    id: 'q02-q23',
    questionNumbers: [2, 23],
    questionLabel: 'Q2 & Q23',
    title: 'LRU Page Replacement',
    shortTitle: 'LRU Page Replacement',
    category: 'Page Replacement',
    language: 'c',
    filename: 'Q02_Q23_LRU_Page_Replacement.c',
    problemStatement:
      'Implement the LRU page replacement algorithm. Calculate the number of page faults using 3 page frames and 4 page frames for the reference string: 5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9',
    compileAndRun: 'gcc Q02_Q23_LRU_Page_Replacement.c -o lru\n./lru',
    code: `/*
 * Q2 & Q23 : LRU (Least Recently Used) Page Replacement
 * Reference string : 5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9
 * Page faults are calculated for 3 frames and 4 frames.
 *
 * Compile : gcc Q02_Q23_LRU_Page_Replacement.c -o lru
 * Run     : ./lru
 */
#include <stdio.h>

int lru(int pages[], int n, int nf)
{
    int frames[10], lastUsed[10];
    int i, j, k, pos, hit, faults = 0;

    for (j = 0; j < nf; j++)
        frames[j] = -1;     /* -1 means empty frame */

    printf("\\n===== LRU with %d frames =====\\n", nf);
    printf("Page\\tFrames\\t\\t\\tStatus\\n");

    for (i = 0; i < n; i++) {
        /* check if page is already in a frame */
        hit = -1;
        for (j = 0; j < nf; j++) {
            if (frames[j] == pages[i]) {
                hit = j;
                break;
            }
        }

        if (hit != -1) {
            lastUsed[hit] = i;          /* update last used time */
        } else {
            faults++;
            /* look for an empty frame first */
            pos = -1;
            for (j = 0; j < nf; j++) {
                if (frames[j] == -1) {
                    pos = j;
                    break;
                }
            }
            /* no empty frame: replace least recently used page */
            if (pos == -1) {
                pos = 0;
                for (j = 1; j < nf; j++) {
                    if (lastUsed[j] < lastUsed[pos])
                        pos = j;
                }
            }
            frames[pos] = pages[i];
            lastUsed[pos] = i;
        }

        /* print the current frames */
        printf("%d\\t", pages[i]);
        for (k = 0; k < nf; k++) {
            if (frames[k] == -1)
                printf("- ");
            else
                printf("%d ", frames[k]);
        }
        if (hit != -1)
            printf("\\t\\tHit\\n");
        else
            printf("\\t\\tFault\\n");
    }

    printf("Total page faults with %d frames = %d\\n", nf, faults);
    printf("Total page hits   with %d frames = %d\\n", nf, n - faults);
    return faults;
}

int main()
{
    int pages[] = {5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9};
    int n = 12;
    int f3, f4;

    printf("Reference string : ");
    for (int i = 0; i < n; i++)
        printf("%d ", pages[i]);
    printf("\\n");

    f3 = lru(pages, n, 3);
    f4 = lru(pages, n, 4);

    printf("\\n===== Summary =====\\n");
    printf("LRU page faults with 3 frames = %d\\n", f3);
    printf("LRU page faults with 4 frames = %d\\n", f4);
    return 0;
}`,
    sampleOutput: `Reference string : 5 6 7 8 5 6 9 5 6 7 8 9 

===== LRU with 3 frames =====
Page	Frames			Status
5	5 - - 		Fault
6	5 6 - 		Fault
7	5 6 7 		Fault
8	8 6 7 		Fault
5	8 5 7 		Fault
6	8 5 6 		Fault
9	9 5 6 		Fault
5	9 5 6 		Hit
6	9 5 6 		Hit
7	7 5 6 		Fault
8	7 8 6 		Fault
9	7 8 9 		Fault
Total page faults with 3 frames = 10
Total page hits   with 3 frames = 2

===== LRU with 4 frames =====
Page	Frames			Status
5	5 - - - 		Fault
6	5 6 - - 		Fault
7	5 6 7 - 		Fault
8	5 6 7 8 		Fault
5	5 6 7 8 		Hit
6	5 6 7 8 		Hit
9	5 6 9 8 		Fault
5	5 6 9 8 		Hit
6	5 6 9 8 		Hit
7	5 6 9 7 		Fault
8	5 6 8 7 		Fault
9	9 6 8 7 		Fault
Total page faults with 4 frames = 8
Total page hits   with 4 frames = 4

===== Summary =====
LRU page faults with 3 frames = 10
LRU page faults with 4 frames = 8`,
    keyPoints: [
      'Rule: replace the page that has not been used for the longest time in the past (locality of reference).',
      'Uses counter method: each frame tracks lastUsed[j] updated to current index i on hit or load.',
      'Result on exam string: 10 faults (2 hits) with 3 frames; 8 faults (4 hits) with 4 frames.',
      "LRU is a stack algorithm, so it never suffers from Belady's anomaly.",
    ],
    vivaQuestions: [
      {
        question: 'What is a page fault?',
        answer: 'An interrupt that occurs when a process refers to a page that is not currently in RAM.',
      },
      {
        question: 'On which principle does LRU work?',
        answer: 'Locality of reference: recently used pages are likely to be used again soon.',
      },
      {
        question: "Does LRU suffer from Belady's anomaly?",
        answer: 'No. LRU is a stack algorithm, so adding frames never increases page faults.',
      },
      {
        question: 'How can LRU be implemented?',
        answer: 'Using counters (time of last use) or a stack of page numbers. The program uses the counter method.',
      },
    ],
  },
  {
    id: 'q03-q24',
    questionNumbers: [3, 24],
    questionLabel: 'Q3 & Q24',
    title: 'Optimal Page Replacement',
    shortTitle: 'Optimal Page Replacement',
    category: 'Page Replacement',
    language: 'c',
    filename: 'Q03_Q24_Optimal_Page_Replacement.c',
    problemStatement:
      'Implement the Optimal page replacement algorithm. Calculate the number of page faults using 3 page frames and 4 page frames for the reference string: 5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9',
    compileAndRun: 'gcc Q03_Q24_Optimal_Page_Replacement.c -o optimal\n./optimal',
    code: `/*
 * Q3 & Q24 : Optimal Page Replacement
 * Reference string : 5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9
 * Page faults are calculated for 3 frames and 4 frames.
 * The page that will not be used for the longest time in future
 * is replaced.
 *
 * Compile : gcc Q03_Q24_Optimal_Page_Replacement.c -o optimal
 * Run     : ./optimal
 */
#include <stdio.h>

int optimal(int pages[], int n, int nf)
{
    int frames[10];
    int i, j, k, pos, hit, faults = 0;
    int next, farthest;

    for (j = 0; j < nf; j++)
        frames[j] = -1;     /* -1 means empty frame */

    printf("\\n===== Optimal with %d frames =====\\n", nf);
    printf("Page\\tFrames\\t\\t\\tStatus\\n");

    for (i = 0; i < n; i++) {
        /* check if page is already in a frame */
        hit = -1;
        for (j = 0; j < nf; j++) {
            if (frames[j] == pages[i]) {
                hit = j;
                break;
            }
        }

        if (hit == -1) {
            faults++;
            /* look for an empty frame first */
            pos = -1;
            for (j = 0; j < nf; j++) {
                if (frames[j] == -1) {
                    pos = j;
                    break;
                }
            }
            /* no empty frame: find page used farthest in future */
            if (pos == -1) {
                farthest = -1;
                for (j = 0; j < nf; j++) {
                    next = n;   /* n means "never used again" */
                    for (k = i + 1; k < n; k++) {
                        if (pages[k] == frames[j]) {
                            next = k;
                            break;
                        }
                    }
                    if (next > farthest) {
                        farthest = next;
                        pos = j;
                    }
                }
            }
            frames[pos] = pages[i];
        }

        /* print the current frames */
        printf("%d\\t", pages[i]);
        for (k = 0; k < nf; k++) {
            if (frames[k] == -1)
                printf("- ");
            else
                printf("%d ", frames[k]);
        }
        if (hit != -1)
            printf("\\t\\tHit\\n");
        else
            printf("\\t\\tFault\\n");
    }

    printf("Total page faults with %d frames = %d\\n", nf, faults);
    printf("Total page hits   with %d frames = %d\\n", nf, n - faults);
    return faults;
}

int main()
{
    int pages[] = {5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9};
    int n = 12;
    int f3, f4;

    printf("Reference string : ");
    for (int i = 0; i < n; i++)
        printf("%d ", pages[i]);
    printf("\\n");

    f3 = optimal(pages, n, 3);
    f4 = optimal(pages, n, 4);

    printf("\\n===== Summary =====\\n");
    printf("Optimal page faults with 3 frames = %d\\n", f3);
    printf("Optimal page faults with 4 frames = %d\\n", f4);
    return 0;
}`,
    sampleOutput: `Reference string : 5 6 7 8 5 6 9 5 6 7 8 9 

===== Optimal with 3 frames =====
Page	Frames			Status
5	5 - - 		Fault
6	5 6 - 		Fault
7	5 6 7 		Fault
8	5 6 8 		Fault
5	5 6 8 		Hit
6	5 6 8 		Hit
9	5 6 9 		Fault
5	5 6 9 		Hit
6	5 6 9 		Hit
7	7 6 9 		Fault
8	8 6 9 		Fault
9	8 6 9 		Hit
Total page faults with 3 frames = 7
Total page hits   with 3 frames = 5

===== Optimal with 4 frames =====
Page	Frames			Status
5	5 - - - 		Fault
6	5 6 - - 		Fault
7	5 6 7 - 		Fault
8	5 6 7 8 		Fault
5	5 6 7 8 		Hit
6	5 6 7 8 		Hit
9	5 6 7 9 		Fault
5	5 6 7 9 		Hit
6	5 6 7 9 		Hit
7	5 6 7 9 		Hit
8	8 6 7 9 		Fault
9	8 6 7 9 		Hit
Total page faults with 4 frames = 6
Total page hits   with 4 frames = 6

===== Summary =====
Optimal page faults with 3 frames = 7
Optimal page faults with 4 frames = 6`,
    keyPoints: [
      "Rule: replace the page that will not be used for the longest time in the future (Belady's optimal algorithm).",
      'Gives the lowest possible number of page faults: 7 faults (5 hits) with 3 frames; 6 faults (6 hits) with 4 frames.',
      'Cannot be implemented in a real OS (future references are unknown); used as a benchmark.',
      'Like LRU, Optimal is a stack algorithm and never shows Belady’s anomaly.',
    ],
    vivaQuestions: [
      {
        question: "Why can't Optimal be used in a real OS?",
        answer: 'It needs to know the future reference string, which the OS cannot know in advance.',
      },
      {
        question: 'Then why do we study it?',
        answer: 'As a benchmark: it shows the best possible result, so other algorithms are compared with it.',
      },
      {
        question: 'Which page is replaced if two pages are never used again?',
        answer: 'Either one is correct. The program replaces the first such frame.',
      },
      {
        question: 'Which is better for this string: LRU or FIFO?',
        answer:
          'With 3 frames FIFO (9) beat LRU (10); with 4 frames LRU (8) beat FIFO (10). Optimal (7 and 6) beats both.',
      },
    ],
  },
  {
    id: 'q04-q25',
    questionNumbers: [4, 25],
    questionLabel: 'Q4 & Q25',
    title: 'FIFO Page Replacement',
    shortTitle: 'FIFO Page Replacement',
    category: 'Page Replacement',
    language: 'c',
    filename: 'Q04_Q25_FIFO_Page_Replacement.c',
    problemStatement:
      'Implement the FIFO page replacement algorithm. Calculate the number of page faults using 3 page frames and 4 page frames for the reference string: 5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9',
    compileAndRun: 'gcc Q04_Q25_FIFO_Page_Replacement.c -o fifo\n./fifo',
    code: `/*
 * Q4 & Q25 : FIFO (First In First Out) Page Replacement
 * Reference string : 5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9
 * Page faults are calculated for 3 frames and 4 frames.
 * (This string shows Belady's anomaly: 4 frames give MORE faults.)
 *
 * Compile : gcc Q04_Q25_FIFO_Page_Replacement.c -o fifo
 * Run     : ./fifo
 */
#include <stdio.h>

int fifo(int pages[], int n, int nf)
{
    int frames[10];
    int i, j, k, hit, faults = 0;
    int next = 0;       /* index of the oldest page (to replace) */

    for (j = 0; j < nf; j++)
        frames[j] = -1; /* -1 means empty frame */

    printf("\\n===== FIFO with %d frames =====\\n", nf);
    printf("Page\\tFrames\\t\\t\\tStatus\\n");

    for (i = 0; i < n; i++) {
        /* check if page is already in a frame */
        hit = 0;
        for (j = 0; j < nf; j++) {
            if (frames[j] == pages[i]) {
                hit = 1;
                break;
            }
        }

        if (hit == 0) {
            faults++;
            frames[next] = pages[i];    /* replace the oldest page */
            next = (next + 1) % nf;     /* move pointer in circular way */
        }

        /* print the current frames */
        printf("%d\\t", pages[i]);
        for (k = 0; k < nf; k++) {
            if (frames[k] == -1)
                printf("- ");
            else
                printf("%d ", frames[k]);
        }
        if (hit == 1)
            printf("\\t\\tHit\\n");
        else
            printf("\\t\\tFault\\n");
    }

    printf("Total page faults with %d frames = %d\\n", nf, faults);
    printf("Total page hits   with %d frames = %d\\n", nf, n - faults);
    return faults;
}

int main()
{
    int pages[] = {5, 6, 7, 8, 5, 6, 9, 5, 6, 7, 8, 9};
    int n = 12;
    int f3, f4;

    printf("Reference string : ");
    for (int i = 0; i < n; i++)
        printf("%d ", pages[i]);
    printf("\\n");

    f3 = fifo(pages, n, 3);
    f4 = fifo(pages, n, 4);

    printf("\\n===== Summary =====\\n");
    printf("FIFO page faults with 3 frames = %d\\n", f3);
    printf("FIFO page faults with 4 frames = %d\\n", f4);
    if (f4 > f3)
        printf("Belady's anomaly: more frames gave more page faults!\\n");
    return 0;
}`,
    sampleOutput: `Reference string : 5 6 7 8 5 6 9 5 6 7 8 9 

===== FIFO with 3 frames =====
Page	Frames			Status
5	5 - - 		Fault
6	5 6 - 		Fault
7	5 6 7 		Fault
8	8 6 7 		Fault
5	8 5 7 		Fault
6	8 5 6 		Fault
9	9 5 6 		Fault
5	9 5 6 		Hit
6	9 5 6 		Hit
7	9 7 6 		Fault
8	9 7 8 		Fault
9	9 7 8 		Hit
Total page faults with 3 frames = 9
Total page hits   with 3 frames = 3

===== FIFO with 4 frames =====
Page	Frames			Status
5	5 - - - 		Fault
6	5 6 - - 		Fault
7	5 6 7 - 		Fault
8	5 6 7 8 		Fault
5	5 6 7 8 		Hit
6	5 6 7 8 		Hit
9	9 6 7 8 		Fault
5	9 5 7 8 		Fault
6	9 5 6 8 		Fault
7	9 5 6 7 		Fault
8	8 5 6 7 		Fault
9	8 9 6 7 		Fault
Total page faults with 4 frames = 10
Total page hits   with 4 frames = 2

===== Summary =====
FIFO page faults with 3 frames = 9
FIFO page faults with 4 frames = 10
Belady's anomaly: more frames gave more page faults!`,
    keyPoints: [
      'Rule: replace the oldest loaded page using a circular queue pointer: next = (next + 1) % nf.',
      'A page hit does NOT change the queue order (unlike LRU).',
      "Demonstrates Belady's anomaly on the exam string: 9 faults with 3 frames, 10 faults with 4 frames.",
    ],
    vivaQuestions: [
      {
        question: "What is Belady's anomaly?",
        answer: 'Increasing the number of frames increases the number of page faults. It occurs in FIFO.',
      },
      {
        question: "Show Belady's anomaly from this experiment.",
        answer: 'FIFO gives 9 faults with 3 frames and 10 faults with 4 frames for 5,6,7,8,5,6,9,5,6,7,8,9.',
      },
      {
        question: 'Which data structure is used for FIFO?',
        answer: 'A queue (implemented with a circular index).',
      },
      {
        question: 'Does a page hit change anything in FIFO?',
        answer: 'No. Only loading a page changes the order.',
      },
    ],
  },
  {
    id: 'q05-q26',
    questionNumbers: [5, 26],
    questionLabel: 'Q5 & Q26',
    title: 'Non-Preemptive SJF (SJT) Scheduling',
    shortTitle: 'Non-Preemptive SJF',
    category: 'CPU Scheduling',
    language: 'c',
    filename: 'Q05_Q26_SJF_NonPreemptive_Scheduling.c',
    problemStatement:
      'Implement the Non preemptive SJT scheduling algorithm. Display the Gantt chart and the turnaround time and waiting time for each process. (P1: AT 0, BT 7 | P2: AT 1, BT 1 | P3: AT 2, BT 3 | P4: AT 3, BT 4)',
    compileAndRun: 'gcc Q05_Q26_SJF_NonPreemptive_Scheduling.c -o sjf_np\n./sjf_np',
    code: `/*
 * Q5 & Q26 : Non-Preemptive SJF / SJT (Shortest Job First) Scheduling
 *
 * Process  Arrival  Burst
 *   P1        0       7
 *   P2        1       1
 *   P3        2       3
 *   P4        3       4
 *
 * At every decision point the arrived process with the smallest burst
 * time is chosen and it runs till completion.
 * (If burst times are equal, the one that arrived first is chosen.)
 *
 * Compile : gcc Q05_Q26_SJF_NonPreemptive_Scheduling.c -o sjf_np
 * Run     : ./sjf_np
 */
#include <stdio.h>

int main()
{
    int n = 4;
    int at[4] = {0, 1, 2, 3};   /* arrival time */
    int bt[4] = {7, 1, 3, 4};   /* burst time   */
    int ct[4], tat[4], wt[4];
    int done[4] = {0, 0, 0, 0};

    int gp[20], gs[20], ge[20]; /* Gantt chart: process, start, end */
    int g = 0;

    int time = 0, completed = 0;
    int i, idx, next;
    float totalTat = 0, totalWt = 0;

    while (completed < n) {
        /* pick the arrived process with the smallest burst time */
        idx = -1;
        for (i = 0; i < n; i++) {
            if (done[i] == 0 && at[i] <= time) {
                if (idx == -1 || bt[i] < bt[idx] ||
                    (bt[i] == bt[idx] && at[i] < at[idx]))
                    idx = i;
            }
        }

        if (idx == -1) {
            /* no process has arrived yet: CPU is idle */
            next = 9999;
            for (i = 0; i < n; i++)
                if (done[i] == 0 && at[i] < next)
                    next = at[i];
            gp[g] = -1; gs[g] = time; ge[g] = next; g++;
            time = next;
            continue;
        }

        /* run the chosen process completely */
        gp[g] = idx; gs[g] = time; ge[g] = time + bt[idx]; g++;
        time = time + bt[idx];
        ct[idx] = time;
        done[idx] = 1;
        completed++;
    }

    /* Gantt chart */
    printf("Gantt Chart:\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) {
        if (gp[i] == -1) printf("| IDLE  ");
        else             printf("| P%d   ", gp[i] + 1);
    }
    printf("|\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) printf("%-8d", gs[i]);
    printf("%d\\n", ge[g - 1]);

    /* TAT = CT - AT , WT = TAT - BT */
    printf("\\nProcess\\tAT\\tBT\\tCT\\tTAT\\tWT\\n");
    for (i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
        totalTat += tat[i];
        totalWt += wt[i];
        printf("P%d\\t%d\\t%d\\t%d\\t%d\\t%d\\n", i + 1, at[i], bt[i], ct[i], tat[i], wt[i]);
    }

    printf("\\nAverage Turnaround Time = %.2f\\n", totalTat / n);
    printf("Average Waiting Time    = %.2f\\n", totalWt / n);
    return 0;
}`,
    sampleOutput: `Gantt Chart:
---------------------------------
| P1   | P2   | P3   | P4   |
---------------------------------
0       7       8       11      15

Process	AT	BT	CT	TAT	WT
P1	0	7	7	7	0
P2	1	1	8	7	6
P3	2	3	11	9	6
P4	3	4	15	12	8

Average Turnaround Time = 8.75
Average Waiting Time    = 5.00`,
    keyPoints: [
      'Rule: pick the arrived process with smallest burst time; runs until completion without preemption.',
      'Gantt order: P1 (0-7) -> P2 (7-8) -> P3 (8-11) -> P4 (11-15).',
      'Formulas: TAT = CT - AT, WT = TAT - BT. Average TAT = 8.75, Average WT = 5.00.',
    ],
    vivaQuestions: [
      {
        question: 'Why does SJF give minimum average waiting time?',
        answer:
          'Running the shortest job first reduces the waiting time of all the jobs behind it more than it increases the waiting time of the long job.',
      },
      {
        question: 'What is the main practical problem with SJF?',
        answer: 'The next CPU burst length is not known in advance; it has to be predicted (exponential averaging).',
      },
      {
        question: 'What is starvation? Does SJF cause it?',
        answer: 'A process waiting indefinitely. Yes, long jobs can starve if short jobs keep arriving.',
      },
      {
        question: 'Give the formulas for TAT and WT.',
        answer: 'TAT = CT - AT and WT = TAT - BT.',
      },
    ],
  },
  {
    id: 'q06-q27',
    questionNumbers: [6, 27],
    questionLabel: 'Q6 & Q27',
    title: 'Preemptive SJF (SJT / SRTF) Scheduling',
    shortTitle: 'Preemptive SJF (SRTF)',
    category: 'CPU Scheduling',
    language: 'c',
    filename: 'Q06_Q27_SJF_Preemptive_Scheduling.c',
    problemStatement:
      'Implement the Preemptive SJT scheduling algorithm. Display the Gantt chart and the turnaround time and waiting time for each process. (P1: AT 0, BT 7 | P2: AT 1, BT 1 | P3: AT 2, BT 3 | P4: AT 3, BT 4)',
    compileAndRun: 'gcc Q06_Q27_SJF_Preemptive_Scheduling.c -o sjf_p\n./sjf_p',
    code: `/*
 * Q6 & Q27 : Preemptive SJF / SJT Scheduling
 *            (also called SRTF - Shortest Remaining Time First)
 *
 * Process  Arrival  Burst
 *   P1        0       7
 *   P2        1       1
 *   P3        2       3
 *   P4        3       4
 *
 * Every 1 time unit, the arrived process with the smallest REMAINING
 * time gets the CPU. A new shorter process can preempt the running one.
 * (If remaining times are equal, the one that arrived first is chosen.)
 *
 * Compile : gcc Q06_Q27_SJF_Preemptive_Scheduling.c -o sjf_p
 * Run     : ./sjf_p
 */
#include <stdio.h>

int main()
{
    int n = 4;
    int at[4] = {0, 1, 2, 3};   /* arrival time   */
    int bt[4] = {7, 1, 3, 4};   /* burst time     */
    int rt[4];                  /* remaining time */
    int ct[4], tat[4], wt[4];

    int gp[50], gs[50], ge[50]; /* Gantt chart: process, start, end */
    int g = 0;

    int time = 0, completed = 0;
    int i, idx;
    float totalTat = 0, totalWt = 0;

    for (i = 0; i < n; i++)
        rt[i] = bt[i];

    while (completed < n) {
        /* pick arrived process with smallest remaining time */
        idx = -1;
        for (i = 0; i < n; i++) {
            if (at[i] <= time && rt[i] > 0) {
                if (idx == -1 || rt[i] < rt[idx] ||
                    (rt[i] == rt[idx] && at[i] < at[idx]))
                    idx = i;
            }
        }

        /* add to Gantt chart (idx = -1 means CPU idle) */
        if (g > 0 && gp[g - 1] == idx) {
            ge[g - 1] = time + 1;   /* same process continues */
        } else {
            gp[g] = idx; gs[g] = time; ge[g] = time + 1; g++;
        }

        if (idx != -1) {
            rt[idx]--;              /* run for 1 time unit */
            if (rt[idx] == 0) {
                ct[idx] = time + 1;
                completed++;
            }
        }
        time++;
    }

    /* Gantt chart */
    printf("Gantt Chart:\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) {
        if (gp[i] == -1) printf("| IDLE  ");
        else             printf("| P%d   ", gp[i] + 1);
    }
    printf("|\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) printf("%-8d", gs[i]);
    printf("%d\\n", ge[g - 1]);

    /* TAT = CT - AT , WT = TAT - BT */
    printf("\\nProcess\\tAT\\tBT\\tCT\\tTAT\\tWT\\n");
    for (i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
        totalTat += tat[i];
        totalWt += wt[i];
        printf("P%d\\t%d\\t%d\\t%d\\t%d\\t%d\\n", i + 1, at[i], bt[i], ct[i], tat[i], wt[i]);
    }

    printf("\\nAverage Turnaround Time = %.2f\\n", totalTat / n);
    printf("Average Waiting Time    = %.2f\\n", totalWt / n);
    return 0;
}`,
    sampleOutput: `Gantt Chart:
-----------------------------------------
| P1   | P2   | P3   | P4   | P1   |
-----------------------------------------
0       1       2       5       9       15

Process	AT	BT	CT	TAT	WT
P1	0	7	15	15	8
P2	1	1	2	1	0
P3	2	3	5	3	0
P4	3	4	9	6	2

Average Turnaround Time = 6.25
Average Waiting Time    = 2.50`,
    keyPoints: [
      'Shortest Remaining Time First (SRTF): simulates 1 time unit at a time using remaining time rt[i].',
      'P1 is preempted at t=1 by P2 (bt=1 < remaining 6). Gantt: P1 (0-1) | P2 (1-2) | P3 (2-5) | P4 (5-9) | P1 (9-15).',
      'Average TAT = 6.25, Average WT = 2.50 (halves waiting time compared to non-preemptive SJF).',
    ],
    vivaQuestions: [
      {
        question: 'What is another name for preemptive SJF?',
        answer: 'SRTF: Shortest Remaining Time First.',
      },
      {
        question: 'When does preemption happen in SRTF?',
        answer: 'When a newly arrived process has a burst time smaller than the remaining time of the running process.',
      },
      {
        question: "Why is P1's waiting time 8 here?",
        answer: 'P1 ran 0-1, then waited from 1 to 9 (8 units) before running again. WT = TAT - BT = 15 - 7 = 8.',
      },
      {
        question: 'Which is better, SJF or SRTF?',
        answer: 'SRTF gives lower average waiting time (2.50 vs 5.00 here) but needs more context switches.',
      },
    ],
  },
  {
    id: 'q07-q28',
    questionNumbers: [7, 28],
    questionLabel: 'Q7 & Q28',
    title: 'Non-Preemptive Priority Scheduling',
    shortTitle: 'Non-Preemptive Priority',
    category: 'CPU Scheduling',
    language: 'c',
    filename: 'Q07_Q28_Priority_NonPreemptive_Scheduling.c',
    problemStatement:
      'Implement Non preemptive Priority scheduling. Display the Gantt chart and the turnaround time and waiting time for each process. (P1: AT 0, BT 7, Pr 3 | P2: AT 1, BT 1, Pr 1 | P3: AT 2, BT 3, Pr 2 | P4: AT 3, BT 4, Pr 4)',
    compileAndRun: 'gcc Q07_Q28_Priority_NonPreemptive_Scheduling.c -o prio_np\n./prio_np',
    code: `/*
 * Q7 & Q28 : Non-Preemptive Priority Scheduling
 *
 * Process  Arrival  Burst  Priority
 *   P1        0       7       3
 *   P2        1       1       1
 *   P3        2       3       2
 *   P4        3       4       4
 *
 * Lower number = higher priority (1 is the highest).
 * At every decision point the arrived process with the highest priority
 * is chosen and it runs till completion.
 * (If priorities are equal, the one that arrived first is chosen.)
 *
 * Compile : gcc Q07_Q28_Priority_NonPreemptive_Scheduling.c -o prio_np
 * Run     : ./prio_np
 */
#include <stdio.h>

int main()
{
    int n = 4;
    int at[4] = {0, 1, 2, 3};   /* arrival time */
    int bt[4] = {7, 1, 3, 4};   /* burst time   */
    int pr[4] = {3, 1, 2, 4};   /* priority     */
    int ct[4], tat[4], wt[4];
    int done[4] = {0, 0, 0, 0};

    int gp[20], gs[20], ge[20]; /* Gantt chart: process, start, end */
    int g = 0;

    int time = 0, completed = 0;
    int i, idx, next;
    float totalTat = 0, totalWt = 0;

    while (completed < n) {
        /* pick the arrived process with the highest priority */
        idx = -1;
        for (i = 0; i < n; i++) {
            if (done[i] == 0 && at[i] <= time) {
                if (idx == -1 || pr[i] < pr[idx] ||
                    (pr[i] == pr[idx] && at[i] < at[idx]))
                    idx = i;
            }
        }

        if (idx == -1) {
            /* no process has arrived yet: CPU is idle */
            next = 9999;
            for (i = 0; i < n; i++)
                if (done[i] == 0 && at[i] < next)
                    next = at[i];
            gp[g] = -1; gs[g] = time; ge[g] = next; g++;
            time = next;
            continue;
        }

        /* run the chosen process completely */
        gp[g] = idx; gs[g] = time; ge[g] = time + bt[idx]; g++;
        time = time + bt[idx];
        ct[idx] = time;
        done[idx] = 1;
        completed++;
    }

    /* Gantt chart */
    printf("Gantt Chart:\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) {
        if (gp[i] == -1) printf("| IDLE  ");
        else             printf("| P%d   ", gp[i] + 1);
    }
    printf("|\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) printf("%-8d", gs[i]);
    printf("%d\\n", ge[g - 1]);

    /* TAT = CT - AT , WT = TAT - BT */
    printf("\\nProcess\\tAT\\tBT\\tPri\\tCT\\tTAT\\tWT\\n");
    for (i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
        totalTat += tat[i];
        totalWt += wt[i];
        printf("P%d\\t%d\\t%d\\t%d\\t%d\\t%d\\t%d\\n", i + 1, at[i], bt[i], pr[i], ct[i], tat[i], wt[i]);
    }

    printf("\\nAverage Turnaround Time = %.2f\\n", totalTat / n);
    printf("Average Waiting Time    = %.2f\\n", totalWt / n);
    return 0;
}`,
    sampleOutput: `Gantt Chart:
---------------------------------
| P1   | P2   | P3   | P4   |
---------------------------------
0       7       8       11      15

Process	AT	BT	Pri	CT	TAT	WT
P1	0	7	3	7	7	0
P2	1	1	1	8	7	6
P3	2	3	2	11	9	6
P4	3	4	4	15	12	8

Average Turnaround Time = 8.75
Average Waiting Time    = 5.00`,
    keyPoints: [
      'Lower number = higher priority (1 is highest). Selected arrived process runs until completion.',
      'Gantt order: P1 (0-7) -> P2 (7-8) -> P3 (8-11) -> P4 (11-15).',
      'Starvation (indefinite blocking) of low-priority jobs is solved using Aging.',
    ],
    vivaQuestions: [
      {
        question: 'What is starvation in priority scheduling and how is it solved?',
        answer:
          'Low-priority processes may never get the CPU. It is solved by aging, which increases the priority of a process the longer it waits.',
      },
      {
        question: 'Is a lower number higher priority?',
        answer: 'It depends on the system. In this program (and in the exam data) 1 is the highest priority.',
      },
      {
        question: 'How is SJF related to priority scheduling?',
        answer: 'SJF is priority scheduling where the priority is the (predicted) next CPU burst.',
      },
      {
        question: 'Why does P2 (priority 1) wait 6 units?',
        answer: 'It arrives at 1 while P1 is running, and non-preemptive scheduling does not stop P1 until 7.',
      },
    ],
  },
  {
    id: 'q08-q29',
    questionNumbers: [8, 29],
    questionLabel: 'Q8 & Q29',
    title: 'Preemptive Priority Scheduling',
    shortTitle: 'Preemptive Priority',
    category: 'CPU Scheduling',
    language: 'c',
    filename: 'Q08_Q29_Priority_Preemptive_Scheduling.c',
    problemStatement:
      'Implement Preemptive Priority scheduling. Display the Gantt chart and the turnaround time and waiting time for each process. (P1: AT 0, BT 7, Pr 3 | P2: AT 1, BT 1, Pr 1 | P3: AT 2, BT 3, Pr 2 | P4: AT 3, BT 4, Pr 4)',
    compileAndRun: 'gcc Q08_Q29_Priority_Preemptive_Scheduling.c -o prio_p\n./prio_p',
    code: `/*
 * Q8 & Q29 : Preemptive Priority Scheduling
 *
 * Process  Arrival  Burst  Priority
 *   P1        0       7       3
 *   P2        1       1       1
 *   P3        2       3       2
 *   P4        3       4       4
 *
 * Lower number = higher priority (1 is the highest).
 * Every 1 time unit, the arrived process with the highest priority
 * gets the CPU. A newly arrived higher priority process preempts
 * the running one.
 * (If priorities are equal, the one that arrived first is chosen.)
 *
 * Compile : gcc Q08_Q29_Priority_Preemptive_Scheduling.c -o prio_p
 * Run     : ./prio_p
 */
#include <stdio.h>

int main()
{
    int n = 4;
    int at[4] = {0, 1, 2, 3};   /* arrival time   */
    int bt[4] = {7, 1, 3, 4};   /* burst time     */
    int pr[4] = {3, 1, 2, 4};   /* priority       */
    int rt[4];                  /* remaining time */
    int ct[4], tat[4], wt[4];

    int gp[50], gs[50], ge[50]; /* Gantt chart: process, start, end */
    int g = 0;

    int time = 0, completed = 0;
    int i, idx;
    float totalTat = 0, totalWt = 0;

    for (i = 0; i < n; i++)
        rt[i] = bt[i];

    while (completed < n) {
        /* pick arrived, unfinished process with highest priority */
        idx = -1;
        for (i = 0; i < n; i++) {
            if (at[i] <= time && rt[i] > 0) {
                if (idx == -1 || pr[i] < pr[idx] ||
                    (pr[i] == pr[idx] && at[i] < at[idx]))
                    idx = i;
            }
        }

        /* add to Gantt chart (idx = -1 means CPU idle) */
        if (g > 0 && gp[g - 1] == idx) {
            ge[g - 1] = time + 1;   /* same process continues */
        } else {
            gp[g] = idx; gs[g] = time; ge[g] = time + 1; g++;
        }

        if (idx != -1) {
            rt[idx]--;              /* run for 1 time unit */
            if (rt[idx] == 0) {
                ct[idx] = time + 1;
                completed++;
            }
        }
        time++;
    }

    /* Gantt chart */
    printf("Gantt Chart:\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) {
        if (gp[i] == -1) printf("| IDLE  ");
        else             printf("| P%d   ", gp[i] + 1);
    }
    printf("|\\n");
    for (i = 0; i < g; i++) printf("--------");
    printf("-\\n");
    for (i = 0; i < g; i++) printf("%-8d", gs[i]);
    printf("%d\\n", ge[g - 1]);

    /* TAT = CT - AT , WT = TAT - BT */
    printf("\\nProcess\\tAT\\tBT\\tPri\\tCT\\tTAT\\tWT\\n");
    for (i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
        totalTat += tat[i];
        totalWt += wt[i];
        printf("P%d\\t%d\\t%d\\t%d\\t%d\\t%d\\t%d\\n", i + 1, at[i], bt[i], pr[i], ct[i], tat[i], wt[i]);
    }

    printf("\\nAverage Turnaround Time = %.2f\\n", totalTat / n);
    printf("Average Waiting Time    = %.2f\\n", totalWt / n);
    return 0;
}`,
    sampleOutput: `Gantt Chart:
-----------------------------------------
| P1   | P2   | P3   | P1   | P4   |
-----------------------------------------
0       1       2       5       11      15

Process	AT	BT	Pri	CT	TAT	WT
P1	0	7	3	11	11	4
P2	1	1	1	2	1	0
P3	2	3	2	5	3	0
P4	3	4	4	15	12	8

Average Turnaround Time = 6.75
Average Waiting Time    = 3.00`,
    keyPoints: [
      'Higher priority arrival preempts running process at 1-unit time steps.',
      'Gantt order: P1 (0-1) | P2 (1-2) | P3 (2-5) | P1 (5-11) | P4 (11-15).',
      'Average TAT = 6.75, Average WT = 3.00. P4 (lowest priority 4) finishes last.',
    ],
    vivaQuestions: [
      {
        question: 'Difference between preemptive and non-preemptive priority?',
        answer:
          'In preemptive, a newly arrived higher-priority process immediately takes the CPU; in non-preemptive, it waits until the running process finishes.',
      },
      {
        question: 'What is aging?',
        answer: 'Gradually increasing the priority of processes that wait for a long time, to prevent starvation.',
      },
      {
        question: 'Why does P1 finish at 11 here but at 7 in the non-preemptive case?',
        answer: 'P1 was preempted at time 1 by P2 and then P3, so it completed its remaining 6 units from 5 to 11.',
      },
      {
        question: 'Which algorithm gave the least average waiting time on this data?',
        answer: 'SRTF, with 2.50.',
      },
    ],
  },
  {
    id: 'q09-q30',
    questionNumbers: [9, 30],
    questionLabel: 'Q9 & Q30',
    title: "Banker's Algorithm (available vector [3 3 2])",
    shortTitle: "Banker's (Avail [3 3 2])",
    category: 'Deadlock & Banker',
    language: 'c',
    filename: 'Q09_Q30_Bankers_Algorithm_Available_Vector.c',
    problemStatement:
      "Implement Banker's algorithm. Show the safe sequence and print the available vector at each stage. There are 3 resources A, B, C : the available vector is [3 3 2].",
    compileAndRun:
      'gcc Q09_Q30_Bankers_Algorithm_Available_Vector.c -o bankers2\n./bankers2',
    code: `/*
 * Q9 & Q30 : Banker's Algorithm
 * Resources A, B, C - the available vector is given as [3 3 2].
 * Shows the Need matrix, the available vector at each stage
 * and the safe sequence.
 *
 * Compile : gcc Q09_Q30_Bankers_Algorithm_Available_Vector.c -o bankers2
 * Run     : ./bankers2
 */
#include <stdio.h>

int main()
{
    int n = 5;  /* number of processes */
    int m = 3;  /* number of resources */

    int alloc[5][3] = { {0, 1, 0},
                        {2, 0, 0},
                        {3, 0, 2},
                        {2, 1, 1},
                        {0, 0, 2} };

    int max[5][3]   = { {7, 5, 3},
                        {3, 2, 2},
                        {9, 0, 2},
                        {2, 2, 2},
                        {4, 3, 3} };

    int avail[3] = {3, 3, 2};   /* given available vector */

    int need[5][3];
    int finish[5] = {0, 0, 0, 0, 0};
    int safe[5];
    int i, j, count = 0, found, canRun;

    /* Need = Max - Allocation */
    for (i = 0; i < n; i++)
        for (j = 0; j < m; j++)
            need[i][j] = max[i][j] - alloc[i][j];

    /* Print the table */
    printf("Process   Allocation   Max      Need\\n");
    printf("          A B C        A B C    A B C\\n");
    for (i = 0; i < n; i++) {
        printf("P%d        %d %d %d        %d %d %d    %d %d %d\\n", i,
               alloc[i][0], alloc[i][1], alloc[i][2],
               max[i][0], max[i][1], max[i][2],
               need[i][0], need[i][1], need[i][2]);
    }

    printf("\\nInitial Available vector : %d %d %d\\n\\n", avail[0], avail[1], avail[2]);

    /* Safety algorithm */
    while (count < n) {
        found = 0;
        for (i = 0; i < n; i++) {
            if (finish[i] == 0) {
                /* check Need <= Available */
                canRun = 1;
                for (j = 0; j < m; j++) {
                    if (need[i][j] > avail[j]) {
                        canRun = 0;
                        break;
                    }
                }

                if (canRun == 1) {
                    /* process finishes and releases its resources */
                    for (j = 0; j < m; j++)
                        avail[j] = avail[j] + alloc[i][j];

                    finish[i] = 1;
                    safe[count] = i;
                    count++;
                    found = 1;

                    printf("Stage %d : P%d executes -> Available vector = %d %d %d\\n",
                           count, i, avail[0], avail[1], avail[2]);
                }
            }
        }

        if (found == 0) {
            printf("\\nSystem is NOT in a safe state (deadlock possible).\\n");
            return 0;
        }
    }

    printf("\\nSystem is in a SAFE state.\\n");
    printf("Safe sequence : ");
    for (i = 0; i < n; i++) {
        printf("P%d", safe[i]);
        if (i < n - 1)
            printf(" -> ");
    }
    printf("\\n");

    return 0;
}`,
    sampleOutput: `Process   Allocation   Max      Need
          A B C        A B C    A B C
P0        0 1 0        7 5 3    7 4 3
P1        2 0 0        3 2 2    1 2 2
P2        3 0 2        9 0 2    6 0 0
P3        2 1 1        2 2 2    0 1 1
P4        0 0 2        4 3 3    4 3 1

Initial Available vector : 3 3 2

Stage 1 : P1 executes -> Available vector = 5 3 2
Stage 2 : P3 executes -> Available vector = 7 4 3
Stage 3 : P4 executes -> Available vector = 7 4 5
Stage 4 : P0 executes -> Available vector = 7 5 5
Stage 5 : P2 executes -> Available vector = 10 5 7

System is in a SAFE state.
Safe sequence : P1 -> P3 -> P4 -> P0 -> P2`,
    keyPoints: [
      'Available vector [3 3 2] is given directly instead of computing Total - sum(Allocation).',
      'Total instances = Available + sum(Allocation) = (3, 3, 2) + (7, 2, 5) = (10, 5, 7).',
      'Safe sequence: P1 -> P3 -> P4 -> P0 -> P2. Available progression: (3,3,2) -> (5,3,2) -> (7,4,3) -> (7,4,5) -> (7,5,5) -> (10,5,7).',
    ],
    vivaQuestions: [
      {
        question: 'If Available is given, how do you find the total instances?',
        answer: 'Total = Available + sum of Allocation of all processes. Here (3,3,2) + (7,2,5) = (10,5,7).',
      },
      {
        question: "What does 'available vector at each stage' mean?",
        answer:
          'After a process finishes in the safe sequence it releases its allocation, so Available = Available + Allocation[i].',
      },
      {
        question: 'Why can a request be refused even when resources are free?',
        answer: 'Because granting it may move the system to an unsafe state, from which deadlock may occur.',
      },
      {
        question: "Can the safe sequence be different from another student's answer?",
        answer: 'Yes. Any order that passes the Need <= Work check at every step is a correct safe sequence.',
      },
    ],
  },
  {
    id: 'q10',
    questionNumbers: [10],
    questionLabel: 'Q10',
    title: 'Producer Consumer - Mutex (2 Producers, 2 Consumers)',
    shortTitle: 'Producer Consumer (Mutex 2P/2C)',
    category: 'Synchronization',
    language: 'c',
    filename: 'Q10_Producer_Consumer_Mutex_2P_2C.c',
    requiresPthread: true,
    problemStatement:
      'Implement the Producer Consumer problem using threads and mutex. Assume 2 Producers and 2 Consumers.',
    compileAndRun: 'gcc Q10_Producer_Consumer_Mutex_2P_2C.c -o pc_mutex -pthread\n./pc_mutex',
    code: `/*
 * Q10 : Producer Consumer problem using threads and MUTEX
 *       2 Producers and 2 Consumers
 *
 * - Shared circular buffer of size 3.
 * - Each producer produces 5 items, each consumer consumes 5 items
 *   (total produced = total consumed = 10).
 * - The mutex makes sure only one thread uses the buffer at a time.
 * - If buffer is FULL the producer waits, if buffer is EMPTY the
 *   consumer waits (it unlocks the mutex, sleeps a little, tries again).
 *
 * Compile : gcc Q10_Producer_Consumer_Mutex_2P_2C.c -o pc_mutex -pthread
 * Run     : ./pc_mutex
 */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

#define SIZE 3                  /* buffer size */
#define NUM_PRODUCERS 2
#define NUM_CONSUMERS 2
#define ITEMS_PER_PRODUCER 5
#define ITEMS_PER_CONSUMER 5    /* (2 * 5) / 2 */

int buffer[SIZE];
int in = 0, out = 0, count = 0;
pthread_mutex_t mutex;

void *producer(void *arg)
{
    int id = *(int *)arg;
    int i = 0, item;

    while (i < ITEMS_PER_PRODUCER) {
        pthread_mutex_lock(&mutex);     /* enter critical section */

        if (count < SIZE) {
            item = id * 100 + (i + 1);  /* e.g. 101, 102 ... */
            buffer[in] = item;
            in = (in + 1) % SIZE;
            count++;
            printf("Producer %d produced item %d  | items in buffer = %d\\n", id, item, count);
            i++;
        } else {
            printf("Producer %d : buffer FULL, waiting...\\n", id);
        }

        pthread_mutex_unlock(&mutex);   /* leave critical section */
        usleep(100000);                 /* 0.1 second */
    }
    return NULL;
}

void *consumer(void *arg)
{
    int id = *(int *)arg;
    int i = 0, item;

    while (i < ITEMS_PER_CONSUMER) {
        pthread_mutex_lock(&mutex);     /* enter critical section */

        if (count > 0) {
            item = buffer[out];
            out = (out + 1) % SIZE;
            count--;
            printf("Consumer %d consumed item %d  | items in buffer = %d\\n", id, item, count);
            i++;
        } else {
            printf("Consumer %d : buffer EMPTY, waiting...\\n", id);
        }

        pthread_mutex_unlock(&mutex);   /* leave critical section */
        usleep(200000);                 /* 0.2 second */
    }
    return NULL;
}

int main()
{
    pthread_t p[NUM_PRODUCERS], c[NUM_CONSUMERS];
    int pid[NUM_PRODUCERS], cid[NUM_CONSUMERS];
    int i;

    pthread_mutex_init(&mutex, NULL);

    for (i = 0; i < NUM_PRODUCERS; i++) {
        pid[i] = i + 1;
        pthread_create(&p[i], NULL, producer, &pid[i]);
    }
    for (i = 0; i < NUM_CONSUMERS; i++) {
        cid[i] = i + 1;
        pthread_create(&c[i], NULL, consumer, &cid[i]);
    }

    for (i = 0; i < NUM_PRODUCERS; i++)
        pthread_join(p[i], NULL);
    for (i = 0; i < NUM_CONSUMERS; i++)
        pthread_join(c[i], NULL);

    pthread_mutex_destroy(&mutex);
    printf("\\nAll items produced and consumed. Items left in buffer = %d\\n", count);
    return 0;
}`,
    sampleOutput: `Producer 1 produced item 101  | items in buffer = 1
Consumer 1 consumed item 101  | items in buffer = 0
Producer 2 produced item 201  | items in buffer = 1
Consumer 2 consumed item 201  | items in buffer = 0
Producer 1 produced item 102  | items in buffer = 1
Producer 2 produced item 202  | items in buffer = 2
Consumer 1 consumed item 102  | items in buffer = 1
Consumer 2 consumed item 202  | items in buffer = 0
Producer 1 produced item 103  | items in buffer = 1
Producer 2 produced item 203  | items in buffer = 2
Producer 1 produced item 104  | items in buffer = 3
Producer 2 : buffer FULL, waiting...
Consumer 1 consumed item 103  | items in buffer = 2
Consumer 2 consumed item 203  | items in buffer = 1
Producer 1 produced item 105  | items in buffer = 2
Producer 2 produced item 204  | items in buffer = 3
Producer 2 : buffer FULL, waiting...
Consumer 1 consumed item 104  | items in buffer = 2
Consumer 2 consumed item 105  | items in buffer = 1
Producer 2 produced item 205  | items in buffer = 2
Consumer 1 consumed item 204  | items in buffer = 1
Consumer 2 consumed item 205  | items in buffer = 0

All items produced and consumed. Items left in buffer = 0`,
    keyPoints: [
      'Compile with -pthread! Circular buffer size = 3; 2 producers x 5 = 10 items, 2 consumers x 5 = 10 items.',
      'Mutex ensures mutual exclusion on buffer, count, in, and out.',
      'Uses busy waiting with usleep when buffer is full or empty.',
    ],
    vivaQuestions: [
      {
        question: 'What is a race condition?',
        answer: 'When the result of a program depends on the order in which threads access shared data, e.g. lost updates of count.',
      },
      {
        question: 'What is a critical section?',
        answer: 'Code that accesses shared data and must not be executed by more than one thread at a time.',
      },
      {
        question: 'What happens if we remove the mutex?',
        answer: 'Two threads may update count/in/out together, causing lost or duplicated items.',
      },
      {
        question: 'Why do we call pthread_join?',
        answer: 'So main waits for all threads; otherwise the process could exit and kill the threads before they finish.',
      },
    ],
  },
];
