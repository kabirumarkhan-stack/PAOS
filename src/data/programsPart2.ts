import type { PaosProgram } from '../types/program';

export const programsPart2: PaosProgram[] = [
  {
    id: 'q11',
    questionNumbers: [11],
    questionLabel: 'Q11',
    title: 'Producer Consumer - Semaphores (2 Producers, 2 Consumers)',
    shortTitle: 'Producer Consumer (Sem 2P/2C)',
    category: 'Synchronization',
    language: 'c',
    filename: 'Q11_Producer_Consumer_Semaphore_2P_2C.c',
    requiresPthread: true,
    problemStatement:
      'Implement the Producer Consumer problem using threads and semaphores. Assume 2 Producers and 2 Consumers.',
    compileAndRun: 'gcc Q11_Producer_Consumer_Semaphore_2P_2C.c -o pc_sem -pthread\n./pc_sem',
    code: `/*
 * Q11 : Producer Consumer problem using threads and SEMAPHORES
 *       2 Producers and 2 Consumers
 *
 * Semaphores used:
 *   empty = number of empty slots (starts at SIZE)
 *   full  = number of filled slots (starts at 0)
 *   mutex = binary semaphore for the critical section (starts at 1)
 *
 * - Producer waits on 'empty' (blocks when buffer is FULL).
 * - Consumer waits on 'full' (blocks when buffer is EMPTY).
 * - Each producer produces 5 items, each consumer consumes 5 items.
 *
 * Compile : gcc Q11_Producer_Consumer_Semaphore_2P_2C.c -o pc_sem -pthread
 * Run     : ./pc_sem
 */
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>
#include <unistd.h>

#define SIZE 3                  /* buffer size */
#define NUM_PRODUCERS 2
#define NUM_CONSUMERS 2
#define ITEMS_PER_PRODUCER 5
#define ITEMS_PER_CONSUMER 5    /* (2 * 5) / 2 */

int buffer[SIZE];
int in = 0, out = 0, count = 0;
sem_t empty, full, mutex;

void *producer(void *arg)
{
    int id = *(int *)arg;
    int i, item;

    for (i = 0; i < ITEMS_PER_PRODUCER; i++) {
        item = id * 100 + (i + 1);      /* e.g. 101, 102 ... */

        sem_wait(&empty);               /* wait for an empty slot */
        sem_wait(&mutex);               /* enter critical section */

        buffer[in] = item;
        in = (in + 1) % SIZE;
        count++;
        printf("Producer %d produced item %d  | items in buffer = %d\\n", id, item, count);

        sem_post(&mutex);               /* leave critical section */
        sem_post(&full);                /* one more full slot */

        usleep(100000);                 /* 0.1 second */
    }
    return NULL;
}

void *consumer(void *arg)
{
    int id = *(int *)arg;
    int i, item;

    for (i = 0; i < ITEMS_PER_CONSUMER; i++) {
        sem_wait(&full);                /* wait for a full slot */
        sem_wait(&mutex);               /* enter critical section */

        item = buffer[out];
        out = (out + 1) % SIZE;
        count--;
        printf("Consumer %d consumed item %d  | items in buffer = %d\\n", id, item, count);

        sem_post(&mutex);               /* leave critical section */
        sem_post(&empty);               /* one more empty slot */

        usleep(200000);                 /* 0.2 second */
    }
    return NULL;
}

int main()
{
    pthread_t p[NUM_PRODUCERS], c[NUM_CONSUMERS];
    int pid[NUM_PRODUCERS], cid[NUM_CONSUMERS];
    int i;

    sem_init(&empty, 0, SIZE);
    sem_init(&full, 0, 0);
    sem_init(&mutex, 0, 1);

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

    sem_destroy(&empty);
    sem_destroy(&full);
    sem_destroy(&mutex);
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
Consumer 2 consumed item 103  | items in buffer = 2
Consumer 1 consumed item 203  | items in buffer = 1
Producer 2 produced item 204  | items in buffer = 2
Producer 1 produced item 105  | items in buffer = 3
Consumer 1 consumed item 104  | items in buffer = 2
Consumer 2 consumed item 204  | items in buffer = 1
Producer 2 produced item 205  | items in buffer = 2
Consumer 1 consumed item 105  | items in buffer = 1
Consumer 2 consumed item 205  | items in buffer = 0

All items produced and consumed. Items left in buffer = 0`,
    keyPoints: [
      'Initial semaphore values: empty = SIZE (3), full = 0, mutex = 1.',
      'Order matters: producer must call sem_wait(&empty) before sem_wait(&mutex) to avoid deadlock.',
      'No busy waiting: sem_wait blocks the thread until the semaphore becomes positive.',
    ],
    vivaQuestions: [
      {
        question: 'What are the initial values of empty, full and mutex?',
        answer: 'empty = buffer size (3), full = 0, mutex = 1.',
      },
      {
        question: 'What is the difference between binary and counting semaphores?',
        answer: 'A binary semaphore is 0/1 (used like a lock); a counting semaphore can have any non-negative value.',
      },
      {
        question: 'What happens if wait(mutex) is called before wait(empty) in the producer?',
        answer: 'Deadlock when the buffer is full: the producer sleeps holding mutex, so consumers can never enter.',
      },
      {
        question: 'Why is busy waiting not needed here?',
        answer: 'sem_wait blocks the thread until the semaphore becomes positive.',
      },
    ],
  },
  {
    id: 'q12',
    questionNumbers: [12],
    questionLabel: 'Q12',
    title: 'Reader Writer - Mutex (3 Readers, 1 Writer)',
    shortTitle: 'Reader Writer (Mutex 3R/1W)',
    category: 'Synchronization',
    language: 'c',
    filename: 'Q12_Reader_Writer_Mutex_3R_1W.c',
    requiresPthread: true,
    problemStatement:
      'Implement the Reader Writer problem using threads and mutex. Assume 3 Readers and 1 Writer.',
    compileAndRun: 'gcc Q12_Reader_Writer_Mutex_3R_1W.c -o rw_mutex -pthread\n./rw_mutex',
    code: `/*
 * Q12 : Reader Writer problem using threads and MUTEX
 *       3 Readers and 1 Writer
 *
 * Rules:
 * - Many readers can read at the same time.
 * - When the writer is writing, no reader (and no other writer)
 *   can enter.
 *
 * How it works (only one mutex is used):
 * - Reader: locks mutex, increases readcount, unlocks, reads,
 *           then locks mutex again and decreases readcount.
 * - Writer: locks mutex and waits until readcount becomes 0,
 *           then writes WHILE holding the mutex, so no reader can
 *           enter during writing.
 * - Each reader reads 2 times and the writer writes 2 times.
 *
 * Compile : gcc Q12_Reader_Writer_Mutex_3R_1W.c -o rw_mutex -pthread
 * Run     : ./rw_mutex
 */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

#define NUM_READERS 3
#define NUM_WRITERS 1
#define TIMES 2                 /* each thread reads/writes 2 times */

int data = 0;                   /* shared data */
int readcount = 0;              /* number of readers reading now */
pthread_mutex_t mutex;

void *reader(void *arg)
{
    int id = *(int *)arg;
    int i;

    for (i = 0; i < TIMES; i++) {
        /* entry section */
        pthread_mutex_lock(&mutex);
        readcount++;
        pthread_mutex_unlock(&mutex);

        /* reading (many readers can be here together) */
        printf("Reader %d is reading data = %d  | readers reading = %d\\n", id, data, readcount);
        usleep(200000);

        /* exit section */
        pthread_mutex_lock(&mutex);
        readcount--;
        printf("Reader %d finished reading\\n", id);
        pthread_mutex_unlock(&mutex);

        usleep(300000);
    }
    return NULL;
}

void *writer(void *arg)
{
    int id = *(int *)arg;
    int i;

    for (i = 0; i < TIMES; i++) {
        pthread_mutex_lock(&mutex);

        /* wait until no reader is reading */
        while (readcount > 0) {
            pthread_mutex_unlock(&mutex);
            usleep(50000);
            pthread_mutex_lock(&mutex);
        }

        /* writing (mutex is held, so nobody else can enter) */
        data = data + 10;
        printf("Writer %d is writing data = %d  | readers reading = %d\\n", id, data, readcount);
        usleep(200000);
        printf("Writer %d finished writing\\n", id);

        pthread_mutex_unlock(&mutex);
        usleep(300000);
    }
    return NULL;
}

int main()
{
    pthread_t r[NUM_READERS], w[NUM_WRITERS];
    int rid[NUM_READERS], wid[NUM_WRITERS];
    int i;

    pthread_mutex_init(&mutex, NULL);

    for (i = 0; i < NUM_WRITERS; i++) {
        wid[i] = i + 1;
        pthread_create(&w[i], NULL, writer, &wid[i]);
    }
    for (i = 0; i < NUM_READERS; i++) {
        rid[i] = i + 1;
        pthread_create(&r[i], NULL, reader, &rid[i]);
    }

    for (i = 0; i < NUM_WRITERS; i++)
        pthread_join(w[i], NULL);
    for (i = 0; i < NUM_READERS; i++)
        pthread_join(r[i], NULL);

    pthread_mutex_destroy(&mutex);
    printf("\\nAll readers and writers finished. Final data = %d\\n", data);
    return 0;
}`,
    sampleOutput: `Writer 1 is writing data = 10  | readers reading = 0
Writer 1 finished writing
Reader 1 is reading data = 10  | readers reading = 1
Reader 2 is reading data = 10  | readers reading = 2
Reader 3 is reading data = 10  | readers reading = 3
Reader 1 finished reading
Reader 2 finished reading
Reader 3 finished reading
Writer 1 is writing data = 20  | readers reading = 0
Writer 1 finished writing
Reader 2 is reading data = 20  | readers reading = 1
Reader 3 is reading data = 20  | readers reading = 2
Reader 1 is reading data = 20  | readers reading = 3
Reader 2 finished reading
Reader 1 finished reading
Reader 3 finished reading

All readers and writers finished. Final data = 20`,
    keyPoints: [
      'First readers-writers (readers preference) using one mutex and shared counter readcount.',
      'Only the thread that locked a pthread mutex can unlock it (ownership rule).',
      'Many readers can read concurrently (readers reading = 1, 2, 3), while writer writes exclusively with readcount = 0.',
    ],
    vivaQuestions: [
      {
        question: 'Why can many readers read at the same time?',
        answer: 'Reading does not change the data, so concurrent reads cannot corrupt it.',
      },
      {
        question: 'Why must a writer have exclusive access?',
        answer: 'Otherwise readers or another writer could see or create an inconsistent, half-written value.',
      },
      {
        question: 'What is readcount used for?',
        answer: 'It counts readers currently reading; the writer waits until it becomes 0.',
      },
      {
        question: 'Which variation is implemented and who can starve?',
        answer: 'First readers-writers (readers preference). The writer can starve if readers keep coming.',
      },
    ],
  },
  {
    id: 'q13',
    questionNumbers: [13],
    questionLabel: 'Q13',
    title: 'Reader Writer - Semaphores (2 Readers, 2 Writers)',
    shortTitle: 'Reader Writer (Sem 2R/2W)',
    category: 'Synchronization',
    language: 'c',
    filename: 'Q13_Reader_Writer_Semaphore_2R_2W.c',
    requiresPthread: true,
    problemStatement:
      'Implement the Reader Writer problem using threads and semaphores. Assume 2 Readers and 2 Writers.',
    compileAndRun: 'gcc Q13_Reader_Writer_Semaphore_2R_2W.c -o rw_sem -pthread\n./rw_sem',
    code: `/*
 * Q13 : Reader Writer problem using threads and SEMAPHORES
 *       2 Readers and 2 Writers
 *
 * Rules:
 * - Many readers can read at the same time.
 * - Only one writer can write at a time, and no reader can read
 *   while a writer is writing.
 *
 * Semaphores used:
 *   mutex = protects readcount (starts at 1)
 *   wrt   = gives exclusive access to the data (starts at 1)
 *           - First reader locks 'wrt' (blocks writers),
 *             last reader unlocks 'wrt'.
 * - Each reader reads 2 times and each writer writes 2 times.
 *
 * Compile : gcc Q13_Reader_Writer_Semaphore_2R_2W.c -o rw_sem -pthread
 * Run     : ./rw_sem
 */
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>
#include <unistd.h>

#define NUM_READERS 2
#define NUM_WRITERS 2
#define TIMES 2                 /* each thread reads/writes 2 times */

int data = 0;                   /* shared data */
int readcount = 0;              /* number of readers reading now */
sem_t mutex, wrt;

void *reader(void *arg)
{
    int id = *(int *)arg;
    int i;

    for (i = 0; i < TIMES; i++) {
        /* entry section */
        sem_wait(&mutex);
        readcount++;
        if (readcount == 1)
            sem_wait(&wrt);     /* first reader blocks writers */
        sem_post(&mutex);

        /* reading */
        printf("Reader %d is reading data = %d  | readers reading = %d\\n", id, data, readcount);
        usleep(200000);

        /* exit section */
        sem_wait(&mutex);
        readcount--;
        printf("Reader %d finished reading\\n", id);
        if (readcount == 0)
            sem_post(&wrt);     /* last reader allows writers */
        sem_post(&mutex);

        usleep(300000);
    }
    return NULL;
}

void *writer(void *arg)
{
    int id = *(int *)arg;
    int i;

    for (i = 0; i < TIMES; i++) {
        sem_wait(&wrt);         /* get exclusive access */

        data = data + 10;
        printf("Writer %d is writing data = %d\\n", id, data);
        usleep(200000);
        printf("Writer %d finished writing\\n", id);

        sem_post(&wrt);         /* release access */
        usleep(300000);
    }
    return NULL;
}

int main()
{
    pthread_t r[NUM_READERS], w[NUM_WRITERS];
    int rid[NUM_READERS], wid[NUM_WRITERS];
    int i;

    sem_init(&mutex, 0, 1);
    sem_init(&wrt, 0, 1);

    for (i = 0; i < NUM_WRITERS; i++) {
        wid[i] = i + 1;
        pthread_create(&w[i], NULL, writer, &wid[i]);
    }
    for (i = 0; i < NUM_READERS; i++) {
        rid[i] = i + 1;
        pthread_create(&r[i], NULL, reader, &rid[i]);
    }

    for (i = 0; i < NUM_WRITERS; i++)
        pthread_join(w[i], NULL);
    for (i = 0; i < NUM_READERS; i++)
        pthread_join(r[i], NULL);

    sem_destroy(&mutex);
    sem_destroy(&wrt);
    printf("\\nAll readers and writers finished. Final data = %d\\n", data);
    return 0;
}`,
    sampleOutput: `Writer 1 is writing data = 10
Writer 1 finished writing
Writer 2 is writing data = 20
Writer 2 finished writing
Reader 1 is reading data = 20  | readers reading = 1
Reader 2 is reading data = 20  | readers reading = 2
Reader 2 finished reading
Reader 1 finished reading
Writer 1 is writing data = 30
Writer 1 finished writing
Writer 2 is writing data = 40
Writer 2 finished writing
Reader 1 is reading data = 40  | readers reading = 1
Reader 2 is reading data = 40  | readers reading = 2
Reader 2 finished reading
Reader 1 finished reading

All readers and writers finished. Final data = 40`,
    keyPoints: [
      'Classic semaphore solution: mutex = 1 (protects readcount), wrt = 1 (exclusive data access).',
      'First reader locks wrt (readcount == 1); last reader unlocks wrt (readcount == 0).',
      'Final data = 40 because each of the 2 writers adds 10 twice.',
    ],
    vivaQuestions: [
      {
        question: 'Why does only the first reader call wait(wrt)?',
        answer:
          'Readers enter as a group: the first one locks writers out for the whole group, others just increase readcount.',
      },
      {
        question: 'Why does only the last reader call signal(wrt)?',
        answer: 'Writers may enter only when no reader is reading, i.e. when readcount becomes 0.',
      },
      {
        question: 'What is the purpose of mutex here?',
        answer: 'To protect readcount from a race condition between readers.',
      },
      {
        question: 'Can a writer starve in this solution?',
        answer: 'Yes; if readers keep arriving, readcount never becomes 0 (readers-preference solution).',
      },
    ],
  },
  {
    id: 'q14',
    questionNumbers: [14],
    questionLabel: 'Q14',
    title: 'AWK - Employee Gross Salary Report',
    shortTitle: 'AWK Employee Salary Report',
    category: 'AWK Scripts',
    language: 'awk',
    filename: 'Q14_Awk_Salary_Report.awk',
    problemStatement:
      'Write an awk script to prepare a report in the format: Roll No. Name BS DA HRA GS. Data file record: Empno:Name:Basic salary:DA:HRA. GS = BS + DA + HRA where DA = 0.5*BS and HRA = 0.3*BS. Calculate the gross salary and display the calculations.',
    compileAndRun: 'awk -f Q14_Awk_Salary_Report.awk Q14_employee_data.txt',
    code: `# Q14 : AWK script - Employee Gross Salary Report
#
# Data file record format : Empno:Name:Basic salary:DA:HRA
# Formulas : DA  = 0.5 * BS
#            HRA = 0.3 * BS
#            GS  = BS + DA + HRA
#
# Run : awk -f Q14_Awk_Salary_Report.awk Q14_employee_data.txt

BEGIN {
    FS = ":"
    printf "%-10s %-12s %10s %10s %10s %10s\\n", "Roll No.", "Name", "BS", "DA", "HRA", "GS"
    print "-------------------------------------------------------------------"
}

NF == 0 { next }        # skip empty lines

{
    bs  = $3
    da  = 0.5 * bs
    hra = 0.3 * bs
    gs  = bs + da + hra

    printf "%-10s %-12s %10.2f %10.2f %10.2f %10.2f\\n", $1, $2, bs, da, hra, gs

    # save the calculation to show at the end
    count++
    calc[count] = sprintf("%s : DA = 0.5 x %.2f = %.2f, HRA = 0.3 x %.2f = %.2f, GS = %.2f + %.2f + %.2f = %.2f", $2, bs, da, bs, hra, bs, da, hra, gs)
}

END {
    print "-------------------------------------------------------------------"
    print "\\nCalculations:"
    for (i = 1; i <= count; i++)
        print calc[i]
    print "\\nTotal employees = " count
}`,
    dataFile: {
      filename: 'Q14_employee_data.txt',
      content: `101:Amit:20000:10000:6000
102:Priya:35000:17500:10500
103:Rahul:15000:7500:4500
104:Sneha:42000:21000:12600
105:Karan:28500:14250:8550`,
    },
    sampleOutput: `Roll No.   Name                 BS         DA        HRA         GS
-------------------------------------------------------------------
101        Amit           20000.00   10000.00    6000.00   36000.00
102        Priya          35000.00   17500.00   10500.00   63000.00
103        Rahul          15000.00    7500.00    4500.00   27000.00
104        Sneha          42000.00   21000.00   12600.00   75600.00
105        Karan          28500.00   14250.00    8550.00   51300.00
-------------------------------------------------------------------

Calculations:
Amit : DA = 0.5 x 20000.00 = 10000.00, HRA = 0.3 x 20000.00 = 6000.00, GS = 20000.00 + 10000.00 + 6000.00 = 36000.00
Priya : DA = 0.5 x 35000.00 = 17500.00, HRA = 0.3 x 35000.00 = 10500.00, GS = 35000.00 + 17500.00 + 10500.00 = 63000.00
Rahul : DA = 0.5 x 15000.00 = 7500.00, HRA = 0.3 x 15000.00 = 4500.00, GS = 15000.00 + 7500.00 + 4500.00 = 27000.00
Sneha : DA = 0.5 x 42000.00 = 21000.00, HRA = 0.3 x 42000.00 = 12600.00, GS = 42000.00 + 21000.00 + 12600.00 = 75600.00
Karan : DA = 0.5 x 28500.00 = 14250.00, HRA = 0.3 x 28500.00 = 8550.00, GS = 28500.00 + 14250.00 + 8550.00 = 51300.00

Total employees = 5`,
    keyPoints: [
      'Save both Q14_Awk_Salary_Report.awk and Q14_employee_data.txt in the same folder.',
      'BEGIN sets FS = ":" and prints column headers; NF == 0 skips blank lines.',
      'Calculates DA = 0.5 * BS, HRA = 0.3 * BS, GS = BS + DA + HRA directly from $3.',
    ],
    vivaQuestions: [
      {
        question: 'What is the use of BEGIN and END in awk?',
        answer: 'BEGIN runs once before reading input (headings, FS). END runs once after all input (totals).',
      },
      {
        question: 'How do you change the field separator?',
        answer: 'FS = ":" inside BEGIN, or the -F: option on the command line.',
      },
      {
        question: 'What is the difference between NR and NF?',
        answer: 'NR is the current line number; NF is the number of fields in the current line.',
      },
      {
        question: 'What is the difference between print and printf?',
        answer: 'print adds a newline and uses OFS; printf uses a format string and gives exact control.',
      },
    ],
  },
  {
    id: 'q15',
    questionNumbers: [15],
    questionLabel: 'Q15',
    title: 'AWK - Student Result Report',
    shortTitle: 'AWK Student Result Report',
    category: 'AWK Scripts',
    language: 'awk',
    filename: 'Q15_Awk_Student_Result.awk',
    problemStatement:
      'Write an awk script to prepare a report in the format: Roll No. Name Total marks Class. Data file record: Rollno:Name:Sub1:Sub2:Sub3:Sub4:Sub5. Passing marks are 40 out of 100. Classify students as Distinction, First Class, Pass Class, Fail.',
    compileAndRun: 'awk -f Q15_Awk_Student_Result.awk Q15_student_data.txt',
    code: `# Q15 : AWK script - Student Result Report
#
# Data file record format : Rollno:Name:Sub1:Sub2:Sub3:Sub4:Sub5
# Each subject is out of 100, minimum passing marks = 40.
#
# Class rules:
#   Fail        : marks < 40 in ANY subject
#   Distinction : percentage >= 75
#   First Class : percentage >= 60
#   Pass Class  : percentage >= 40 (passed in all subjects)
#
# Run : awk -f Q15_Awk_Student_Result.awk Q15_student_data.txt

BEGIN {
    FS = ":"
    printf "%-10s %-12s %-12s %-10s %-12s\\n", "Roll No.", "Name", "Total marks", "Percent", "Class"
    print "-------------------------------------------------------------"
}

NF == 0 { next }        # skip empty lines

{
    total = 0
    fail = 0
    for (i = 3; i <= 7; i++) {
        total = total + $i
        if ($i < 40)
            fail = 1
    }
    per = total / 5

    if (fail == 1)
        result = "Fail"
    else if (per >= 75)
        result = "Distinction"
    else if (per >= 60)
        result = "First Class"
    else
        result = "Pass Class"

    printf "%-10s %-12s %-12d %-10.2f %-12s\\n", $1, $2, total, per, result
    classCount[result]++
    students++
}

END {
    print "-------------------------------------------------------------"
    print "Total students : " students
    print "Distinction    : " classCount["Distinction"] + 0
    print "First Class    : " classCount["First Class"] + 0
    print "Pass Class     : " classCount["Pass Class"] + 0
    print "Fail           : " classCount["Fail"] + 0
}`,
    dataFile: {
      filename: 'Q15_student_data.txt',
      content: `1:Amit:85:90:78:88:92
2:Priya:65:70:60:72:68
3:Rahul:45:50:42:48:55
4:Sneha:90:95:35:88:92
5:Karan:40:40:40:40:40
6:Neha:30:25:38:20:35`,
    },
    sampleOutput: `Roll No.   Name         Total marks  Percent    Class       
-------------------------------------------------------------
1          Amit         433          86.60      Distinction 
2          Priya        335          67.00      First Class 
3          Rahul        240          48.00      Pass Class  
4          Sneha        400          80.00      Fail        
5          Karan        200          40.00      Pass Class  
6          Neha         148          29.60      Fail        
-------------------------------------------------------------
Total students : 6
Distinction    : 1
First Class    : 1
Pass Class     : 2
Fail           : 2`,
    keyPoints: [
      'Checks fail = 1 if any subject ($3..$7) is below 40 before checking percentage bands.',
      'Sneha (80% overall, 35 in Sub3) tests that a single failing subject marks the student Fail.',
      'Uses associative array classCount[result]++ to tally totals in END.',
    ],
    vivaQuestions: [
      {
        question: 'How does the script access Sub1 to Sub5?',
        answer: 'With a loop i = 3 to 7 and $i, which gives field number i.',
      },
      {
        question: 'Why is the Fail check done first?',
        answer: "A student failing any subject must be 'Fail' regardless of percentage.",
      },
      {
        question: 'What is an associative array in awk?',
        answer: 'An array whose index can be a string, e.g. classCount["Fail"].',
      },
      {
        question: 'How is percentage calculated?',
        answer: 'percent = total / 5, since there are 5 subjects of 100 marks each.',
      },
    ],
  },
  {
    id: 'q16',
    questionNumbers: [16],
    questionLabel: 'Q16',
    title: 'Producer Consumer - Mutex (2 Producers, 1 Consumer)',
    shortTitle: 'Producer Consumer (Mutex 2P/1C)',
    category: 'Synchronization',
    language: 'c',
    filename: 'Q16_Producer_Consumer_Mutex_2P_1C.c',
    requiresPthread: true,
    problemStatement:
      'Implement the Producer Consumer problem using threads and mutex. Assume 2 Producers and 1 Consumer.',
    compileAndRun: 'gcc Q16_Producer_Consumer_Mutex_2P_1C.c -o pc_mutex2 -pthread\n./pc_mutex2',
    code: `/*
 * Q16 : Producer Consumer problem using threads and MUTEX
 *       2 Producers and 1 Consumer
 *
 * - Shared circular buffer of size 3.
 * - Each producer produces 5 items, the single consumer consumes all
 *   10 items (total produced = total consumed = 10).
 * - The mutex makes sure only one thread uses the buffer at a time.
 * - If buffer is FULL the producer waits, if buffer is EMPTY the
 *   consumer waits (it unlocks the mutex, sleeps a little, tries again).
 *
 * Compile : gcc Q16_Producer_Consumer_Mutex_2P_1C.c -o pc_mutex2 -pthread
 * Run     : ./pc_mutex2
 */
#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

#define SIZE 3                  /* buffer size */
#define NUM_PRODUCERS 2
#define NUM_CONSUMERS 1
#define ITEMS_PER_PRODUCER 5
#define ITEMS_PER_CONSUMER 10   /* (2 * 5) / 1 */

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
        usleep(150000);                 /* 0.15 second */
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
Producer 2 produced item 201  | items in buffer = 2
Consumer 1 consumed item 101  | items in buffer = 1
Producer 2 produced item 202  | items in buffer = 2
Producer 1 produced item 102  | items in buffer = 3
Consumer 1 consumed item 201  | items in buffer = 2
Producer 2 produced item 203  | items in buffer = 3
Producer 1 : buffer FULL, waiting...
Consumer 1 consumed item 202  | items in buffer = 2
Producer 1 produced item 103  | items in buffer = 3
...
Consumer 1 consumed item 104  | items in buffer = 1
Consumer 1 consumed item 105  | items in buffer = 0

All items produced and consumed. Items left in buffer = 0`,
    keyPoints: [
      '2 producers produce 5 items each (10 total); 1 consumer consumes all 10 items.',
      'Buffer fills faster because 2 producers insert every 0.1s while 1 consumer removes every 0.15s.',
      'Balanced item counts prevent the consumer from hanging forever.',
    ],
    vivaQuestions: [
      {
        question: 'Why does the buffer become full often in this program?',
        answer: 'Two producers add items but only one consumer removes them, and the consumer is slower.',
      },
      {
        question: 'Is mutual exclusion guaranteed?',
        answer: 'Yes, every access to buffer, count, in and out is between lock and unlock of the same mutex.',
      },
      {
        question: 'What is busy waiting? How can it be avoided?',
        answer:
          'Repeatedly checking a condition while waiting. It can be avoided with semaphores or condition variables (pthread_cond_wait / pthread_cond_signal).',
      },
      {
        question: 'What would happen if the consumer tried to consume 11 items?',
        answer: 'Only 10 are produced, so it would wait forever and the program would not terminate.',
      },
    ],
  },
  {
    id: 'q17',
    questionNumbers: [17],
    questionLabel: 'Q17',
    title: 'Shell - Palindrome String',
    shortTitle: 'Shell Palindrome Check',
    category: 'Shell Scripts',
    language: 'bash',
    filename: 'Q17_Shell_Palindrome.sh',
    problemStatement: 'Write a shell program to check if entered string is palindrome or not.',
    compileAndRun: 'bash Q17_Shell_Palindrome.sh',
    code: `#!/bin/bash
# Q17 : Shell program to check if the entered string is a palindrome
#
# Run : bash Q17_Shell_Palindrome.sh
# (The check is case-sensitive: "Madam" is not a palindrome but "madam" is.)

echo -n "Enter a string: "
read -r str

len=\${#str}
rev=""

# build the reverse string, one character at a time from the end
i=\$((len - 1))
while [ \$i -ge 0 ]
do
    rev="\$rev\${str:\$i:1}"
    i=\$((i - 1))
done

echo "Original string : \$str"
echo "Reversed string : \$rev"

if [ "\$str" == "\$rev" ]
then
    echo "\\"\$str\\" is a PALINDROME"
else
    echo "\\"\$str\\" is NOT a palindrome"
fi`,
    sampleOutput: `Input: madam
Enter a string: Original string : madam
Reversed string : madam
"madam" is a PALINDROME

Input: hello
Enter a string: Original string : hello
Reversed string : olleh
"hello" is NOT a palindrome`,
    keyPoints: [
      'Uses ${#str} for string length and ${str:$i:1} to extract each character from right to left.',
      'Uses read -r to preserve backslashes and quotes "$str" inside [ ... ] to preserve spaces.',
      'Case-sensitive comparison: "madam" is a palindrome, "Madam" is not.',
    ],
    vivaQuestions: [
      {
        question: 'What is ${#str}?',
        answer: 'The length (number of characters) of the variable str.',
      },
      {
        question: 'What does ${str:$i:1} return?',
        answer: 'One character of str at index i (indexes start from 0).',
      },
      {
        question: 'Why use == inside [ ] for strings and not -eq?',
        answer: '-eq compares integers; == compares strings.',
      },
      {
        question: 'How could you make the check case-insensitive?',
        answer: "Convert to lower case first, e.g. str=$(echo \"$str\" | tr 'A-Z' 'a-z').",
      },
    ],
  },
  {
    id: 'q18',
    questionNumbers: [18],
    questionLabel: 'Q18',
    title: 'Shell - Arithmetic Operations using Switch Case',
    shortTitle: 'Shell Arithmetic Switch Case',
    category: 'Shell Scripts',
    language: 'bash',
    filename: 'Q18_Shell_Arithmetic_Switch_Case.sh',
    problemStatement: 'Write a shell program to perform arithmetic operations using switch case statement.',
    compileAndRun: 'bash Q18_Shell_Arithmetic_Switch_Case.sh',
    code: `#!/bin/bash
# Q18 : Shell program to perform arithmetic operations using switch case
#
# Run : bash Q18_Shell_Arithmetic_Switch_Case.sh
# (Works with integers. Division gives the integer quotient.)

echo -n "Enter first number : "
read a
echo -n "Enter second number: "
read b

choice=0
while [ \$choice -ne 6 ]
do
    echo ""
    echo "----- MENU -----"
    echo "1. Addition"
    echo "2. Subtraction"
    echo "3. Multiplication"
    echo "4. Division"
    echo "5. Modulus (Remainder)"
    echo "6. Exit"
    echo -n "Enter your choice: "
    read choice

    case \$choice in
        1)
            res=\$((a + b))
            echo "\$a + \$b = \$res"
            ;;
        2)
            res=\$((a - b))
            echo "\$a - \$b = \$res"
            ;;
        3)
            res=\$((a * b))
            echo "\$a * \$b = \$res"
            ;;
        4)
            if [ \$b -eq 0 ]
            then
                echo "Error: Division by zero is not allowed"
            else
                res=\$((a / b))
                echo "\$a / \$b = \$res"
            fi
            ;;
        5)
            if [ \$b -eq 0 ]
            then
                echo "Error: Modulus by zero is not allowed"
            else
                res=\$((a % b))
                echo "\$a % \$b = \$res"
            fi
            ;;
        6)
            echo "Exiting..."
            ;;
        *)
            echo "Invalid choice! Please enter 1 to 6."
            choice=0
            ;;
    esac
done`,
    sampleOutput: `Input: a = 17, b = 5, then choices 1 2 3 4 5 6 (menu text not repeated here)
Result -> 17 + 5 = 22
Result -> 17 - 5 = 12
Result -> 17 * 5 = 85
Result -> 17 / 5 = 3
Result -> 17 % 5 = 2
Result -> Exiting...

Input: a = 8, b = 0, then choices 4 5 9 6
Result -> Error: Division by zero is not allowed
Result -> Error: Modulus by zero is not allowed
Result -> Invalid choice! Please enter 1 to 6.
Result -> Exiting...`,
    keyPoints: [
      'Uses bash case ... esac menu loop with $(( ... )) integer arithmetic.',
      'Guards division and modulus against divisor b == 0.',
      '*) handles default invalid menu selections cleanly.',
    ],
    vivaQuestions: [
      {
        question: 'What is the use of ;; in a case statement?',
        answer: 'It ends a branch, like break in a C switch.',
      },
      {
        question: 'What does *) mean?',
        answer: 'It is the default branch; it matches any value not matched above.',
      },
      {
        question: 'Why check b = 0 before dividing?',
        answer: 'Division or modulus by zero is an error and stops the arithmetic expansion.',
      },
      {
        question: 'What is esac?',
        answer: "The keyword that closes a case statement ('case' spelled backwards).",
      },
    ],
  },
  {
    id: 'q19',
    questionNumbers: [19],
    questionLabel: 'Q19',
    title: 'Shell - Substring Occurrences and Positions',
    shortTitle: 'Shell Substring Occurrences',
    category: 'Shell Scripts',
    language: 'bash',
    filename: 'Q19_Shell_Substring_Occurrences.sh',
    problemStatement:
      'Write a shell script to check whether entered substring is present in given string or not. Print the number of occurrences and the position of each occurrence.',
    compileAndRun: 'bash Q19_Shell_Substring_Occurrences.sh',
    code: `#!/bin/bash
# Q19 : Shell script to check whether the entered substring is present in
#       the given string. Prints the number of occurrences and the
#       position of each occurrence (positions start from 1).
#
# Run : bash Q19_Shell_Substring_Occurrences.sh

echo -n "Enter the main string: "
read -r str
echo -n "Enter the substring  : "
read -r sub

len=\${#str}
slen=\${#sub}
count=0

if [ \$slen -eq 0 ]
then
    echo "Substring is empty!"
    exit 1
fi

# compare every part of str (of length slen) with sub
i=0
while [ \$i -le \$((len - slen)) ]
do
    part=\${str:\$i:\$slen}
    if [ "\$part" == "\$sub" ]
    then
        count=\$((count + 1))
        echo "Occurrence \$count found at position \$((i + 1))"
    fi
    i=\$((i + 1))
done

if [ \$count -eq 0 ]
then
    echo "Substring \\"\$sub\\" is NOT present in the string."
else
    echo "Substring \\"\$sub\\" is present."
    echo "Number of occurrences = \$count"
fi`,
    sampleOutput: `Input: string = abcabcabc, substring = abc
Enter the main string: Enter the substring  : Occurrence 1 found at position 1
Occurrence 2 found at position 4
Occurrence 3 found at position 7
Substring "abc" is present.
Number of occurrences = 3

Input: string = hello world, substring = xyz
Enter the main string: Enter the substring  : Substring "xyz" is NOT present in the string.`,
    keyPoints: [
      'Slides a window of size slen across str from i = 0 to len - slen.',
      'Reports 1-based positions (i + 1) and counts overlapping matches too (e.g., "aa" in "aaaa" -> 1, 2, 3).',
      'Exits with status 1 if substring is empty.',
    ],
    vivaQuestions: [
      {
        question: 'How do you extract a substring in bash?',
        answer: '${str:pos:len}, e.g. ${str:2:3} gives 3 characters from index 2.',
      },
      {
        question: 'Why does the loop run till len - slen?',
        answer: 'After that, fewer than slen characters remain, so no complete match is possible.',
      },
      {
        question: 'Does the script count overlapping occurrences?',
        answer: 'Yes, because it moves the window one character at a time.',
      },
      {
        question: 'Name another way to count occurrences.',
        answer: 'echo "$str" | grep -o "$sub" | wc -l (does not count overlaps).',
      },
    ],
  },
  {
    id: 'q20',
    questionNumbers: [20],
    questionLabel: 'Q20',
    title: 'Shell - Selection Sort',
    shortTitle: 'Shell Selection Sort',
    category: 'Shell Scripts',
    language: 'bash',
    filename: 'Q20_Shell_Selection_Sort.sh',
    problemStatement: 'Write a shell program to perform selection sort.',
    compileAndRun: 'bash Q20_Shell_Selection_Sort.sh',
    code: `#!/bin/bash
# Q20 : Shell program to perform selection sort (ascending order)
#
# Run : bash Q20_Shell_Selection_Sort.sh

echo -n "Enter number of elements: "
read n

echo "Enter \$n numbers (one per line):"
for ((i = 0; i < n; i++))
do
    read arr[\$i]
done

echo "Array before sorting: \${arr[*]}"

# selection sort
for ((i = 0; i < n - 1; i++))
do
    min=\$i
    # find the smallest element in the remaining array
    for ((j = i + 1; j < n; j++))
    do
        if [ \${arr[\$j]} -lt \${arr[\$min]} ]
        then
            min=\$j
        fi
    done

    # swap arr[i] and arr[min]
    if [ \$min -ne \$i ]
    then
        temp=\${arr[\$i]}
        arr[\$i]=\${arr[\$min]}
        arr[\$min]=\$temp
    fi
    echo "Pass \$((i + 1)): \${arr[*]}"
done

echo "Array after sorting : \${arr[*]}"`,
    sampleOutput: `Input: n = 6, numbers = 64 25 -3 12 22 11
Enter number of elements: Enter 6 numbers (one per line):
Array before sorting: 64 25 -3 12 22 11
Pass 1: -3 25 64 12 22 11
Pass 2: -3 11 64 12 22 25
Pass 3: -3 11 12 64 22 25
Pass 4: -3 11 12 22 64 25
Pass 5: -3 11 12 22 25 64
Array after sorting : -3 11 12 22 25 64`,
    keyPoints: [
      'Selects the minimum element from the unsorted suffix and swaps it into index i.',
      'Time complexity: O(n^2) in best/average/worst cases; at most n - 1 swaps; O(1) extra space.',
      'Supports negative numbers; change -lt to -gt for descending order.',
    ],
    vivaQuestions: [
      {
        question: 'What is the time complexity of selection sort?',
        answer: 'O(n^2) in all cases.',
      },
      {
        question: 'How many passes are needed for n elements?',
        answer: 'n - 1 passes.',
      },
      {
        question: 'How is it different from bubble sort?',
        answer: 'Bubble sort swaps adjacent elements many times; selection sort makes at most one swap per pass.',
      },
      {
        question: 'Which comparison operator is used for numbers in [ ]?',
        answer: '-lt (less than), because < would mean input redirection.',
      },
    ],
  },
  {
    id: 'q21',
    questionNumbers: [21],
    questionLabel: 'Q21',
    title: 'Producer Consumer - Semaphores (1 Producer, 2 Consumers)',
    shortTitle: 'Producer Consumer (Sem 1P/2C)',
    category: 'Synchronization',
    language: 'c',
    filename: 'Q21_Producer_Consumer_Semaphore_1P_2C.c',
    requiresPthread: true,
    problemStatement:
      'Implement the Producer Consumer problem using threads and semaphores. Assume 1 Producer and 2 Consumers.',
    compileAndRun: 'gcc Q21_Producer_Consumer_Semaphore_1P_2C.c -o pc_sem2 -pthread\n./pc_sem2',
    code: `/*
 * Q21 : Producer Consumer problem using threads and SEMAPHORES
 *       1 Producer and 2 Consumers
 *
 * Semaphores used:
 *   empty = number of empty slots (starts at SIZE)
 *   full  = number of filled slots (starts at 0)
 *   mutex = binary semaphore for the critical section (starts at 1)
 *
 * - Producer waits on 'empty' (blocks when buffer is FULL).
 * - Consumer waits on 'full' (blocks when buffer is EMPTY).
 * - The producer produces 10 items, each consumer consumes 5 items.
 *
 * Compile : gcc Q21_Producer_Consumer_Semaphore_1P_2C.c -o pc_sem2 -pthread
 * Run     : ./pc_sem2
 */
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>
#include <unistd.h>

#define SIZE 3                  /* buffer size */
#define NUM_PRODUCERS 1
#define NUM_CONSUMERS 2
#define ITEMS_PER_PRODUCER 10
#define ITEMS_PER_CONSUMER 5    /* (1 * 10) / 2 */

int buffer[SIZE];
int in = 0, out = 0, count = 0;
sem_t empty, full, mutex;

void *producer(void *arg)
{
    int id = *(int *)arg;
    int i, item;

    for (i = 0; i < ITEMS_PER_PRODUCER; i++) {
        item = id * 100 + (i + 1);      /* e.g. 101, 102 ... */

        sem_wait(&empty);               /* wait for an empty slot */
        sem_wait(&mutex);               /* enter critical section */

        buffer[in] = item;
        in = (in + 1) % SIZE;
        count++;
        printf("Producer %d produced item %d  | items in buffer = %d\\n", id, item, count);

        sem_post(&mutex);               /* leave critical section */
        sem_post(&full);                /* one more full slot */

        usleep(100000);                 /* 0.1 second */
    }
    return NULL;
}

void *consumer(void *arg)
{
    int id = *(int *)arg;
    int i, item;

    for (i = 0; i < ITEMS_PER_CONSUMER; i++) {
        sem_wait(&full);                /* wait for a full slot */
        sem_wait(&mutex);               /* enter critical section */

        item = buffer[out];
        out = (out + 1) % SIZE;
        count--;
        printf("Consumer %d consumed item %d  | items in buffer = %d\\n", id, item, count);

        sem_post(&mutex);               /* leave critical section */
        sem_post(&empty);               /* one more empty slot */

        usleep(300000);                 /* 0.3 second */
    }
    return NULL;
}

int main()
{
    pthread_t p[NUM_PRODUCERS], c[NUM_CONSUMERS];
    int pid[NUM_PRODUCERS], cid[NUM_CONSUMERS];
    int i;

    sem_init(&empty, 0, SIZE);
    sem_init(&full, 0, 0);
    sem_init(&mutex, 0, 1);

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

    sem_destroy(&empty);
    sem_destroy(&full);
    sem_destroy(&mutex);
    printf("\\nAll items produced and consumed. Items left in buffer = %d\\n", count);
    return 0;
}`,
    sampleOutput: `Producer 1 produced item 101  | items in buffer = 1
Consumer 1 consumed item 101  | items in buffer = 0
Producer 1 produced item 102  | items in buffer = 1
Consumer 2 consumed item 102  | items in buffer = 0
Producer 1 produced item 103  | items in buffer = 1
Consumer 1 consumed item 103  | items in buffer = 0
Producer 1 produced item 104  | items in buffer = 1
Consumer 2 consumed item 104  | items in buffer = 0
...
Producer 1 produced item 110  | items in buffer = 3
Consumer 2 consumed item 108  | items in buffer = 2
Consumer 1 consumed item 109  | items in buffer = 1
Consumer 2 consumed item 110  | items in buffer = 0

All items produced and consumed. Items left in buffer = 0`,
    keyPoints: [
      '1 producer generates 10 items (101-110); 2 consumers each consume 5 items (1 x 10 = 2 x 5).',
      'mutex prevents the two consumers from taking the same item or corrupting out/count.',
      'Producer sleeps 0.1s while consumers sleep 0.3s, so the buffer occasionally fills and blocks the producer on sem_wait(&empty).',
    ],
    vivaQuestions: [
      {
        question: 'Can two consumers take the same item?',
        answer: 'No. Removing an item is inside wait(mutex) ... signal(mutex).',
      },
      {
        question: 'Which semaphore stops consumers when the buffer is empty?',
        answer: 'full (initial value 0).',
      },
      {
        question: 'Which semaphore stops the producer when the buffer is full?',
        answer: 'empty (initial value = SIZE).',
      },
      {
        question: 'What does sem_post(&full) do after the producer adds an item?',
        answer: 'Increments full, telling consumers that one more item is available, and wakes a waiting consumer.',
      },
    ],
  },
];
