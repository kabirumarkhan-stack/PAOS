import type { PaosProgram } from '../types/program';

export const DSA_PROGRAMS: PaosProgram[] = [
  {
    "id": "dsa-q01",
    "questionNumbers": [
      1
    ],
    "questionLabel": "Q1",
    "title": "Reverse a String using Stack & Palindrome Check",
    "shortTitle": "Reverse a String using Stack & Palindrome Check",
    "category": "Stacks",
    "language": "c",
    "filename": "Q01_Reverse_String_Palindrome_Stack.c",
    "problemStatement": "Write a C program to reverse a given string using a stack and check whether the string is a palindrome.",
    "compileAndRun": "gcc Q01_Reverse_String_Palindrome_Stack.c -o q01 && ./q01",
    "code": "#include <stdio.h>\n#include <string.h>\n\n#define MAX 100\n\nchar stack[MAX];\nint top = -1;\n\n/* Push a character onto the stack */\nvoid push(char ch)\n{\n    if (top == MAX - 1) {\n        printf(\"Stack Overflow\\n\");\n        return;\n    }\n    top++;\n    stack[top] = ch;\n}\n\n/* Pop a character from the stack */\nchar pop()\n{\n    char ch;\n\n    if (top == -1) {\n        printf(\"Stack Underflow\\n\");\n        return '\\0';\n    }\n    ch = stack[top];\n    top--;\n    return ch;\n}\n\nint main()\n{\n    char str[MAX], reversed[MAX];\n    int i, length;\n\n    printf(\"Enter a string: \");\n    scanf(\"%s\", str);\n\n    length = strlen(str);\n\n    /* Step 1: push every character onto the stack */\n    for (i = 0; i < length; i++) {\n        push(str[i]);\n    }\n\n    /* Step 2: pop characters - they come out in reverse order */\n    for (i = 0; i < length; i++) {\n        reversed[i] = pop();\n    }\n    reversed[length] = '\\0';\n\n    printf(\"Reversed string: %s\\n\", reversed);\n\n    /* Step 3: compare original and reversed strings */\n    if (strcmp(str, reversed) == 0) {\n        printf(\"%s is a Palindrome\\n\", str);\n    } else {\n        printf(\"%s is NOT a Palindrome\\n\", str);\n    }\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in reverse a string using stack & palindrome check.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q02",
    "questionNumbers": [
      2
    ],
    "questionLabel": "Q2",
    "title": "Decimal to Binary Conversion using Stack",
    "shortTitle": "Decimal to Binary Conversion using Stack",
    "category": "Stacks",
    "language": "c",
    "filename": "Q02_Decimal_to_Binary_Stack.c",
    "problemStatement": "Write a C program to convert a given non-negative decimal number into its binary equivalent using a stack. Display the stack contents before generating the binary number.",
    "compileAndRun": "gcc Q02_Decimal_to_Binary_Stack.c -o q02 && ./q02",
    "code": "#include <stdio.h>\n\n#define MAX 32\n\nint stack[MAX];\nint top = -1;\n\nvoid push(int value)\n{\n    if (top == MAX - 1) {\n        printf(\"Stack Overflow\\n\");\n        return;\n    }\n    top++;\n    stack[top] = value;\n}\n\nint pop()\n{\n    int value;\n\n    if (top == -1) {\n        printf(\"Stack Underflow\\n\");\n        return -1;\n    }\n    value = stack[top];\n    top--;\n    return value;\n}\n\nint isEmpty()\n{\n    return top == -1;\n}\n\n/* Show the stack from top to bottom */\nvoid displayStack()\n{\n    int i;\n\n    printf(\"Stack contents (top to bottom):\\n\");\n    for (i = top; i >= 0; i--) {\n        printf(\"    | %d |\\n\", stack[i]);\n    }\n    printf(\"    +---+\\n\");\n}\n\nint main()\n{\n    int number, temp;\n\n    printf(\"Enter a non-negative decimal number: \");\n    scanf(\"%d\", &number);\n\n    if (number < 0) {\n        printf(\"Invalid input. Number must be non-negative.\\n\");\n        return 0;\n    }\n\n    temp = number;\n\n    if (temp == 0) {\n        push(0);\n    }\n\n    /* Push remainders of repeated division by 2 */\n    while (temp > 0) {\n        push(temp % 2);\n        temp = temp / 2;\n    }\n\n    displayStack();\n\n    /* Popping gives the bits from most significant to least */\n    printf(\"Binary equivalent of %d is: \", number);\n    while (!isEmpty()) {\n        printf(\"%d\", pop());\n    }\n    printf(\"\\n\");\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in decimal to binary conversion using stack.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q03",
    "questionNumbers": [
      3
    ],
    "questionLabel": "Q3",
    "title": "Infix to Postfix Conversion using Stack",
    "shortTitle": "Infix to Postfix Conversion using Stack",
    "category": "Stacks",
    "language": "c",
    "filename": "Q03_Infix_to_Postfix.c",
    "problemStatement": "Write a C program to convert a given infix expression into a postfix expression using a stack.",
    "compileAndRun": "gcc Q03_Infix_to_Postfix.c -o q03 && ./q03",
    "code": "#include <stdio.h>\n#include <ctype.h>\n\n#define MAX 100\n\nchar stack[MAX];\nint top = -1;\n\nvoid push(char ch)\n{\n    top++;\n    stack[top] = ch;\n}\n\nchar pop()\n{\n    char ch = stack[top];\n    top--;\n    return ch;\n}\n\nchar peek()\n{\n    return stack[top];\n}\n\nint isEmpty()\n{\n    return top == -1;\n}\n\n/* Higher number means higher priority */\nint precedence(char op)\n{\n    if (op == '^') {\n        return 3;\n    } else if (op == '*' || op == '/') {\n        return 2;\n    } else if (op == '+' || op == '-') {\n        return 1;\n    }\n    return 0;    /* for '(' */\n}\n\nvoid infixToPostfix(char infix[], char postfix[])\n{\n    int i, k = 0;\n    char ch;\n\n    for (i = 0; infix[i] != '\\0'; i++) {\n        ch = infix[i];\n\n        if (isalnum(ch)) {\n            /* Operand goes directly to the output */\n            postfix[k++] = ch;\n        } else if (ch == '(') {\n            push(ch);\n        } else if (ch == ')') {\n            /* Pop until the matching '(' */\n            while (!isEmpty() && peek() != '(') {\n                postfix[k++] = pop();\n            }\n            pop();    /* discard '(' */\n        } else {\n            /* Operator: pop operators of higher (or equal) precedence.\n               '^' is right-associative, so equal '^' is not popped. */\n            while (!isEmpty() &&\n                   (precedence(peek()) > precedence(ch) ||\n                   (precedence(peek()) == precedence(ch) && ch != '^'))) {\n                postfix[k++] = pop();\n            }\n            push(ch);\n        }\n    }\n\n    /* Pop all remaining operators */\n    while (!isEmpty()) {\n        postfix[k++] = pop();\n    }\n    postfix[k] = '\\0';\n}\n\nint main()\n{\n    char infix[MAX], postfix[MAX];\n\n    printf(\"Enter infix expression: \");\n    scanf(\"%s\", infix);\n\n    infixToPostfix(infix, postfix);\n\n    printf(\"Postfix expression: %s\\n\", postfix);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in infix to postfix conversion using stack.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q04",
    "questionNumbers": [
      4
    ],
    "questionLabel": "Q4",
    "title": "Infix to Prefix Conversion using Stack",
    "shortTitle": "Infix to Prefix Conversion using Stack",
    "category": "Stacks",
    "language": "c",
    "filename": "Q04_Infix_to_Prefix.c",
    "problemStatement": "Write a C program to convert a given infix expression into a prefix expression using a stack.",
    "compileAndRun": "gcc Q04_Infix_to_Prefix.c -o q04 && ./q04",
    "code": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\n#define MAX 100\n\nchar stack[MAX];\nint top = -1;\n\nvoid push(char ch)\n{\n    top++;\n    stack[top] = ch;\n}\n\nchar pop()\n{\n    char ch = stack[top];\n    top--;\n    return ch;\n}\n\nchar peek()\n{\n    return stack[top];\n}\n\nint isEmpty()\n{\n    return top == -1;\n}\n\nint precedence(char op)\n{\n    if (op == '^') {\n        return 3;\n    } else if (op == '*' || op == '/') {\n        return 2;\n    } else if (op == '+' || op == '-') {\n        return 1;\n    }\n    return 0;\n}\n\n/* Reverse a string in place */\nvoid reverse(char str[])\n{\n    int i, j;\n    char temp;\n\n    for (i = 0, j = strlen(str) - 1; i < j; i++, j--) {\n        temp = str[i];\n        str[i] = str[j];\n        str[j] = temp;\n    }\n}\n\nvoid infixToPrefix(char infix[], char prefix[])\n{\n    char expr[MAX];\n    int i, k = 0;\n    char ch;\n\n    /* Step 1: reverse the infix expression and swap brackets */\n    strcpy(expr, infix);\n    reverse(expr);\n    for (i = 0; expr[i] != '\\0'; i++) {\n        if (expr[i] == '(') {\n            expr[i] = ')';\n        } else if (expr[i] == ')') {\n            expr[i] = '(';\n        }\n    }\n\n    /* Step 2: convert the reversed expression (like postfix) */\n    for (i = 0; expr[i] != '\\0'; i++) {\n        ch = expr[i];\n\n        if (isalnum(ch)) {\n            prefix[k++] = ch;\n        } else if (ch == '(') {\n            push(ch);\n        } else if (ch == ')') {\n            while (!isEmpty() && peek() != '(') {\n                prefix[k++] = pop();\n            }\n            pop();    /* discard '(' */\n        } else {\n            /* Pop only strictly higher precedence operators\n               (for '^' also pop equal, as it is right-associative) */\n            while (!isEmpty() &&\n                   (precedence(peek()) > precedence(ch) ||\n                   (precedence(peek()) == precedence(ch) && ch == '^'))) {\n                prefix[k++] = pop();\n            }\n            push(ch);\n        }\n    }\n\n    while (!isEmpty()) {\n        prefix[k++] = pop();\n    }\n    prefix[k] = '\\0';\n\n    /* Step 3: reverse the result to get prefix */\n    reverse(prefix);\n}\n\nint main()\n{\n    char infix[MAX], prefix[MAX];\n\n    printf(\"Enter infix expression: \");\n    scanf(\"%s\", infix);\n\n    infixToPrefix(infix, prefix);\n\n    printf(\"Prefix expression: %s\\n\", prefix);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in infix to prefix conversion using stack.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q05",
    "questionNumbers": [
      5
    ],
    "questionLabel": "Q5",
    "title": "Evaluation of Postfix Expression",
    "shortTitle": "Evaluation of Postfix Expression",
    "category": "Stacks",
    "language": "c",
    "filename": "Q05_Postfix_Evaluation.c",
    "problemStatement": "Write a C program to evaluate a given postfix expression using a stack.",
    "compileAndRun": "gcc Q05_Postfix_Evaluation.c -o q05 && ./q05",
    "code": "#include <stdio.h>\n#include <ctype.h>\n\n#define MAX 100\n\nint stack[MAX];\nint top = -1;\n\nvoid push(int value)\n{\n    top++;\n    stack[top] = value;\n}\n\nint pop()\n{\n    int value = stack[top];\n    top--;\n    return value;\n}\n\n/* Calculate base raised to power exp */\nint power(int base, int exp)\n{\n    int result = 1, i;\n\n    for (i = 0; i < exp; i++) {\n        result = result * base;\n    }\n    return result;\n}\n\nint evaluatePostfix(char postfix[])\n{\n    int i, operand1, operand2, result;\n    char ch;\n\n    /* Scan the expression from LEFT to RIGHT */\n    for (i = 0; postfix[i] != '\\0'; i++) {\n        ch = postfix[i];\n\n        if (isdigit(ch)) {\n            push(ch - '0');    /* convert character to number */\n        } else {\n            /* First pop is the RIGHT operand */\n            operand2 = pop();\n            operand1 = pop();\n\n            switch (ch) {\n                case '+': result = operand1 + operand2; break;\n                case '-': result = operand1 - operand2; break;\n                case '*': result = operand1 * operand2; break;\n                case '/': result = operand1 / operand2; break;\n                case '^': result = power(operand1, operand2); break;\n                default:\n                    printf(\"Invalid operator %c\\n\", ch);\n                    return 0;\n            }\n            push(result);\n        }\n    }\n\n    return pop();\n}\n\nint main()\n{\n    char postfix[MAX];\n\n    printf(\"Enter postfix expression (single-digit operands): \");\n    scanf(\"%s\", postfix);\n\n    printf(\"Result = %d\\n\", evaluatePostfix(postfix));\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in evaluation of postfix expression.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q06",
    "questionNumbers": [
      6
    ],
    "questionLabel": "Q6",
    "title": "Evaluation of Prefix Expression",
    "shortTitle": "Evaluation of Prefix Expression",
    "category": "Stacks",
    "language": "c",
    "filename": "Q06_Prefix_Evaluation.c",
    "problemStatement": "Write a C program to evaluate a given prefix expression using a stack.",
    "compileAndRun": "gcc Q06_Prefix_Evaluation.c -o q06 && ./q06",
    "code": "#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\n#define MAX 100\n\nint stack[MAX];\nint top = -1;\n\nvoid push(int value)\n{\n    top++;\n    stack[top] = value;\n}\n\nint pop()\n{\n    int value = stack[top];\n    top--;\n    return value;\n}\n\nint power(int base, int exp)\n{\n    int result = 1, i;\n\n    for (i = 0; i < exp; i++) {\n        result = result * base;\n    }\n    return result;\n}\n\nint evaluatePrefix(char prefix[])\n{\n    int i, operand1, operand2, result;\n    char ch;\n\n    /* Scan the expression from RIGHT to LEFT */\n    for (i = strlen(prefix) - 1; i >= 0; i--) {\n        ch = prefix[i];\n\n        if (isdigit(ch)) {\n            push(ch - '0');\n        } else {\n            /* First pop is the LEFT operand */\n            operand1 = pop();\n            operand2 = pop();\n\n            switch (ch) {\n                case '+': result = operand1 + operand2; break;\n                case '-': result = operand1 - operand2; break;\n                case '*': result = operand1 * operand2; break;\n                case '/': result = operand1 / operand2; break;\n                case '^': result = power(operand1, operand2); break;\n                default:\n                    printf(\"Invalid operator %c\\n\", ch);\n                    return 0;\n            }\n            push(result);\n        }\n    }\n\n    return pop();\n}\n\nint main()\n{\n    char prefix[MAX];\n\n    printf(\"Enter prefix expression (single-digit operands): \");\n    scanf(\"%s\", prefix);\n\n    printf(\"Result = %d\\n\", evaluatePrefix(prefix));\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in evaluation of prefix expression.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q07",
    "questionNumbers": [
      7
    ],
    "questionLabel": "Q7",
    "title": "Customer Service Token System using Circular Queue",
    "shortTitle": "Customer Service Token System using Circular Queue",
    "category": "Queues",
    "language": "c",
    "filename": "Q07_Circular_Queue_Token_System.c",
    "problemStatement": "Write a C program to implement a Customer Service Token Management System using a circular queue. Perform token generation, customer servicing, and display of pending tokens.",
    "compileAndRun": "gcc Q07_Circular_Queue_Token_System.c -o q07 && ./q07",
    "code": "#include <stdio.h>\n\n#define SIZE 5\n\nint queue[SIZE];\nint front = -1;\nint rear = -1;\nint nextToken = 101;    /* first token number */\n\nint isFull()\n{\n    return (rear + 1) % SIZE == front;\n}\n\nint isEmpty()\n{\n    return front == -1;\n}\n\n/* Enqueue: give a new token to an arriving customer */\nvoid generateToken()\n{\n    if (isFull()) {\n        printf(\"Queue is full! Please wait.\\n\");\n        return;\n    }\n\n    if (isEmpty()) {\n        front = 0;\n    }\n    rear = (rear + 1) % SIZE;\n    queue[rear] = nextToken;\n\n    printf(\"Token %d generated.\\n\", nextToken);\n    nextToken++;\n}\n\n/* Dequeue: serve the customer at the front */\nvoid serveCustomer()\n{\n    if (isEmpty()) {\n        printf(\"No customers waiting.\\n\");\n        return;\n    }\n\n    printf(\"Now serving token %d\\n\", queue[front]);\n\n    if (front == rear) {\n        /* That was the only customer - queue becomes empty */\n        front = -1;\n        rear = -1;\n    } else {\n        front = (front + 1) % SIZE;\n    }\n}\n\nvoid displayPending()\n{\n    int i;\n\n    if (isEmpty()) {\n        printf(\"No pending tokens.\\n\");\n        return;\n    }\n\n    printf(\"Pending tokens: \");\n    i = front;\n    while (1) {\n        printf(\"%d \", queue[i]);\n        if (i == rear) {\n            break;\n        }\n        i = (i + 1) % SIZE;\n    }\n    printf(\"\\n\");\n}\n\nint main()\n{\n    int choice;\n\n    printf(\"--- Customer Service Token System ---\\n\");\n    printf(\"1. Generate Token\\n\");\n    printf(\"2. Serve Customer\\n\");\n    printf(\"3. Display Pending Tokens\\n\");\n    printf(\"4. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1: generateToken(); break;\n            case 2: serveCustomer(); break;\n            case 3: displayPending(); break;\n            case 4: printf(\"Exiting...\\n\"); break;\n            default: printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 4);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in customer service token system using circular queue.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q08",
    "questionNumbers": [
      8
    ],
    "questionLabel": "Q8",
    "title": "Singly Linked List - Insert/Delete at Beginning and End",
    "shortTitle": "Singly Linked List - Insert/Delete at Beginning and End",
    "category": "Linked Lists",
    "language": "c",
    "filename": "Q08_SLL_Insert_Delete_Begin_End.c",
    "problemStatement": "Write a C program to create a menu-driven singly linked list and perform insertion and deletion at the beginning and end of the list.",
    "compileAndRun": "gcc Q08_SLL_Insert_Delete_Begin_End.c -o q08 && ./q08",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nstruct Node *head = NULL;\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->next = NULL;\n    return newNode;\n}\n\nvoid insertAtBeginning(int value)\n{\n    struct Node *newNode = createNode(value);\n\n    newNode->next = head;    /* new node points to old first node */\n    head = newNode;          /* head now points to new node */\n    printf(\"%d inserted at beginning.\\n\", value);\n}\n\nvoid insertAtEnd(int value)\n{\n    struct Node *newNode = createNode(value);\n    struct Node *temp;\n\n    if (head == NULL) {\n        head = newNode;\n    } else {\n        temp = head;\n        while (temp->next != NULL) {    /* go to the last node */\n            temp = temp->next;\n        }\n        temp->next = newNode;\n    }\n    printf(\"%d inserted at end.\\n\", value);\n}\n\nvoid deleteFromBeginning()\n{\n    struct Node *temp;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n    temp = head;\n    head = head->next;\n    printf(\"%d deleted from beginning.\\n\", temp->data);\n    free(temp);\n}\n\nvoid deleteFromEnd()\n{\n    struct Node *temp, *prev;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n\n    if (head->next == NULL) {    /* only one node */\n        printf(\"%d deleted from end.\\n\", head->data);\n        free(head);\n        head = NULL;\n        return;\n    }\n\n    temp = head;\n    prev = NULL;\n    while (temp->next != NULL) {\n        prev = temp;\n        temp = temp->next;\n    }\n    prev->next = NULL;    /* second-last node becomes last */\n    printf(\"%d deleted from end.\\n\", temp->data);\n    free(temp);\n}\n\nvoid display()\n{\n    struct Node *temp = head;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n    printf(\"List: \");\n    while (temp != NULL) {\n        printf(\"%d -> \", temp->data);\n        temp = temp->next;\n    }\n    printf(\"NULL\\n\");\n}\n\nint main()\n{\n    int choice, value;\n\n    printf(\"--- Singly Linked List Menu ---\\n\");\n    printf(\"1. Insert at Beginning\\n\");\n    printf(\"2. Insert at End\\n\");\n    printf(\"3. Delete from Beginning\\n\");\n    printf(\"4. Delete from End\\n\");\n    printf(\"5. Display\\n\");\n    printf(\"6. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1:\n                printf(\"Enter value: \");\n                scanf(\"%d\", &value);\n                insertAtBeginning(value);\n                break;\n            case 2:\n                printf(\"Enter value: \");\n                scanf(\"%d\", &value);\n                insertAtEnd(value);\n                break;\n            case 3:\n                deleteFromBeginning();\n                break;\n            case 4:\n                deleteFromEnd();\n                break;\n            case 5:\n                display();\n                break;\n            case 6:\n                printf(\"Exiting...\\n\");\n                break;\n            default:\n                printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 6);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in singly linked list - insert/delete at beginning and end.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q09",
    "questionNumbers": [
      9
    ],
    "questionLabel": "Q9",
    "title": "Singly Linked List - Insert at Position, Search, Delete Element",
    "shortTitle": "Singly Linked List - Insert at Position, Search, Delete Element",
    "category": "Linked Lists",
    "language": "c",
    "filename": "Q09_SLL_Position_Search_Delete.c",
    "problemStatement": "Write a C program to create a singly linked list and perform insertion at a given position, searching, and deletion of a given element.",
    "compileAndRun": "gcc Q09_SLL_Position_Search_Delete.c -o q09 && ./q09",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nstruct Node *head = NULL;\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->next = NULL;\n    return newNode;\n}\n\n/* Build the initial list by adding n values at the end */\nvoid createList(int n)\n{\n    int i, value;\n    struct Node *newNode, *last = NULL;\n\n    for (i = 1; i <= n; i++) {\n        printf(\"Enter value %d: \", i);\n        scanf(\"%d\", &value);\n        newNode = createNode(value);\n\n        if (head == NULL) {\n            head = newNode;\n        } else {\n            last->next = newNode;\n        }\n        last = newNode;\n    }\n}\n\n/* Positions start from 1 */\nvoid insertAtPosition(int value, int position)\n{\n    struct Node *newNode, *temp;\n    int i;\n\n    if (position < 1) {\n        printf(\"Invalid position.\\n\");\n        return;\n    }\n\n    newNode = createNode(value);\n\n    if (position == 1) {\n        newNode->next = head;\n        head = newNode;\n        printf(\"%d inserted at position %d.\\n\", value, position);\n        return;\n    }\n\n    /* Move temp to the node just before the given position */\n    temp = head;\n    for (i = 1; i < position - 1 && temp != NULL; i++) {\n        temp = temp->next;\n    }\n\n    if (temp == NULL) {\n        printf(\"Position out of range.\\n\");\n        free(newNode);\n        return;\n    }\n\n    newNode->next = temp->next;\n    temp->next = newNode;\n    printf(\"%d inserted at position %d.\\n\", value, position);\n}\n\nvoid search(int key)\n{\n    struct Node *temp = head;\n    int position = 1;\n\n    while (temp != NULL) {\n        if (temp->data == key) {\n            printf(\"%d found at position %d.\\n\", key, position);\n            return;\n        }\n        temp = temp->next;\n        position++;\n    }\n    printf(\"%d not found in the list.\\n\", key);\n}\n\nvoid deleteElement(int key)\n{\n    struct Node *temp = head, *prev = NULL;\n\n    /* Find the node and remember the one before it */\n    while (temp != NULL && temp->data != key) {\n        prev = temp;\n        temp = temp->next;\n    }\n\n    if (temp == NULL) {\n        printf(\"%d not found in the list.\\n\", key);\n        return;\n    }\n\n    if (prev == NULL) {\n        head = temp->next;    /* deleting the first node */\n    } else {\n        prev->next = temp->next;\n    }\n    free(temp);\n    printf(\"%d deleted.\\n\", key);\n}\n\nvoid display()\n{\n    struct Node *temp = head;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n    printf(\"List: \");\n    while (temp != NULL) {\n        printf(\"%d -> \", temp->data);\n        temp = temp->next;\n    }\n    printf(\"NULL\\n\");\n}\n\nint main()\n{\n    int n, choice, value, position;\n\n    printf(\"How many elements to create the list with? \");\n    scanf(\"%d\", &n);\n    createList(n);\n    display();\n\n    printf(\"\\n1. Insert at Position\\n\");\n    printf(\"2. Search Element\\n\");\n    printf(\"3. Delete Element\\n\");\n    printf(\"4. Display\\n\");\n    printf(\"5. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1:\n                printf(\"Enter value and position: \");\n                scanf(\"%d %d\", &value, &position);\n                insertAtPosition(value, position);\n                break;\n            case 2:\n                printf(\"Enter element to search: \");\n                scanf(\"%d\", &value);\n                search(value);\n                break;\n            case 3:\n                printf(\"Enter element to delete: \");\n                scanf(\"%d\", &value);\n                deleteElement(value);\n                break;\n            case 4:\n                display();\n                break;\n            case 5:\n                printf(\"Exiting...\\n\");\n                break;\n            default:\n                printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 5);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in singly linked list - insert at position, search, delete element.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q10",
    "questionNumbers": [
      10
    ],
    "questionLabel": "Q10",
    "title": "Doubly Linked List - Insertion, Deletion, Forward & Reverse Display",
    "shortTitle": "Doubly Linked List - Insertion, Deletion, Forward & Reverse Display",
    "category": "Linked Lists",
    "language": "c",
    "filename": "Q10_DLL_Insert_Delete_Forward_Reverse.c",
    "problemStatement": "Write a C program to implement a doubly linked list with insertion and deletion operations. Display the list in forward and reverse directions.",
    "compileAndRun": "gcc Q10_DLL_Insert_Delete_Forward_Reverse.c -o q10 && ./q10",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *prev;\n    struct Node *next;\n};\n\nstruct Node *head = NULL;\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->prev = NULL;\n    newNode->next = NULL;\n    return newNode;\n}\n\nvoid insertAtBeginning(int value)\n{\n    struct Node *newNode = createNode(value);\n\n    if (head != NULL) {\n        newNode->next = head;\n        head->prev = newNode;\n    }\n    head = newNode;\n    printf(\"%d inserted at beginning.\\n\", value);\n}\n\nvoid insertAtEnd(int value)\n{\n    struct Node *newNode = createNode(value);\n    struct Node *temp;\n\n    if (head == NULL) {\n        head = newNode;\n    } else {\n        temp = head;\n        while (temp->next != NULL) {\n            temp = temp->next;\n        }\n        temp->next = newNode;\n        newNode->prev = temp;\n    }\n    printf(\"%d inserted at end.\\n\", value);\n}\n\nvoid deleteFromBeginning()\n{\n    struct Node *temp;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n    temp = head;\n    head = head->next;\n    if (head != NULL) {\n        head->prev = NULL;\n    }\n    printf(\"%d deleted from beginning.\\n\", temp->data);\n    free(temp);\n}\n\nvoid deleteFromEnd()\n{\n    struct Node *temp;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n\n    temp = head;\n    while (temp->next != NULL) {\n        temp = temp->next;\n    }\n\n    if (temp->prev == NULL) {    /* only one node */\n        head = NULL;\n    } else {\n        temp->prev->next = NULL;\n    }\n    printf(\"%d deleted from end.\\n\", temp->data);\n    free(temp);\n}\n\nvoid displayForward()\n{\n    struct Node *temp = head;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n    printf(\"Forward : NULL <-> \");\n    while (temp != NULL) {\n        printf(\"%d <-> \", temp->data);\n        temp = temp->next;\n    }\n    printf(\"NULL\\n\");\n}\n\nvoid displayReverse()\n{\n    struct Node *temp = head;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n\n    /* Go to the last node, then walk back using prev */\n    while (temp->next != NULL) {\n        temp = temp->next;\n    }\n    printf(\"Reverse : NULL <-> \");\n    while (temp != NULL) {\n        printf(\"%d <-> \", temp->data);\n        temp = temp->prev;\n    }\n    printf(\"NULL\\n\");\n}\n\nint main()\n{\n    int choice, value;\n\n    printf(\"--- Doubly Linked List Menu ---\\n\");\n    printf(\"1. Insert at Beginning\\n\");\n    printf(\"2. Insert at End\\n\");\n    printf(\"3. Delete from Beginning\\n\");\n    printf(\"4. Delete from End\\n\");\n    printf(\"5. Display Forward\\n\");\n    printf(\"6. Display Reverse\\n\");\n    printf(\"7. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1:\n                printf(\"Enter value: \");\n                scanf(\"%d\", &value);\n                insertAtBeginning(value);\n                break;\n            case 2:\n                printf(\"Enter value: \");\n                scanf(\"%d\", &value);\n                insertAtEnd(value);\n                break;\n            case 3:\n                deleteFromBeginning();\n                break;\n            case 4:\n                deleteFromEnd();\n                break;\n            case 5:\n                displayForward();\n                break;\n            case 6:\n                displayReverse();\n                break;\n            case 7:\n                printf(\"Exiting...\\n\");\n                break;\n            default:\n                printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 7);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in doubly linked list - insertion, deletion, forward & reverse display.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q11",
    "questionNumbers": [
      11
    ],
    "questionLabel": "Q11",
    "title": "Circular Linked List - Insertion, Deletion and Display",
    "shortTitle": "Circular Linked List - Insertion, Deletion and Display",
    "category": "Linked Lists",
    "language": "c",
    "filename": "Q11_Circular_Linked_List.c",
    "problemStatement": "Write a C program to implement a circular linked list with insertion, deletion, and display operations.",
    "compileAndRun": "gcc Q11_Circular_Linked_List.c -o q11 && ./q11",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nstruct Node *head = NULL;\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->next = NULL;\n    return newNode;\n}\n\n/* Returns the last node (the one whose next is head) */\nstruct Node* getLastNode()\n{\n    struct Node *temp = head;\n\n    while (temp->next != head) {\n        temp = temp->next;\n    }\n    return temp;\n}\n\nvoid insertAtBeginning(int value)\n{\n    struct Node *newNode = createNode(value);\n    struct Node *last;\n\n    if (head == NULL) {\n        head = newNode;\n        newNode->next = head;    /* points to itself */\n    } else {\n        last = getLastNode();\n        newNode->next = head;\n        last->next = newNode;\n        head = newNode;\n    }\n    printf(\"%d inserted at beginning.\\n\", value);\n}\n\nvoid insertAtEnd(int value)\n{\n    struct Node *newNode = createNode(value);\n    struct Node *last;\n\n    if (head == NULL) {\n        head = newNode;\n        newNode->next = head;\n    } else {\n        last = getLastNode();\n        last->next = newNode;\n        newNode->next = head;    /* new last node points back to head */\n    }\n    printf(\"%d inserted at end.\\n\", value);\n}\n\nvoid deleteFromBeginning()\n{\n    struct Node *temp, *last;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n\n    temp = head;\n    if (head->next == head) {    /* only one node */\n        head = NULL;\n    } else {\n        last = getLastNode();\n        head = head->next;\n        last->next = head;\n    }\n    printf(\"%d deleted from beginning.\\n\", temp->data);\n    free(temp);\n}\n\nvoid deleteFromEnd()\n{\n    struct Node *temp, *prev;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n\n    if (head->next == head) {    /* only one node */\n        printf(\"%d deleted from end.\\n\", head->data);\n        free(head);\n        head = NULL;\n        return;\n    }\n\n    temp = head;\n    prev = NULL;\n    while (temp->next != head) {\n        prev = temp;\n        temp = temp->next;\n    }\n    prev->next = head;\n    printf(\"%d deleted from end.\\n\", temp->data);\n    free(temp);\n}\n\nvoid display()\n{\n    struct Node *temp = head;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n\n    printf(\"List: \");\n    do {\n        printf(\"%d -> \", temp->data);\n        temp = temp->next;\n    } while (temp != head);\n    printf(\"(back to %d)\\n\", head->data);\n}\n\nint main()\n{\n    int choice, value;\n\n    printf(\"--- Circular Linked List Menu ---\\n\");\n    printf(\"1. Insert at Beginning\\n\");\n    printf(\"2. Insert at End\\n\");\n    printf(\"3. Delete from Beginning\\n\");\n    printf(\"4. Delete from End\\n\");\n    printf(\"5. Display\\n\");\n    printf(\"6. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1:\n                printf(\"Enter value: \");\n                scanf(\"%d\", &value);\n                insertAtBeginning(value);\n                break;\n            case 2:\n                printf(\"Enter value: \");\n                scanf(\"%d\", &value);\n                insertAtEnd(value);\n                break;\n            case 3:\n                deleteFromBeginning();\n                break;\n            case 4:\n                deleteFromEnd();\n                break;\n            case 5:\n                display();\n                break;\n            case 6:\n                printf(\"Exiting...\\n\");\n                break;\n            default:\n                printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 6);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in circular linked list - insertion, deletion and display.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q12",
    "questionNumbers": [
      12
    ],
    "questionLabel": "Q12",
    "title": "Generalized Linked List (GLL)",
    "shortTitle": "Generalized Linked List (GLL)",
    "category": "Linked Lists",
    "language": "c",
    "filename": "Q12_Generalized_Linked_List.c",
    "problemStatement": "Write a C program to create and display a Generalized Linked List containing integers and nested sublists. Demonstrate using (10, (20, 30), 40, (50, 60)).",
    "compileAndRun": "gcc Q12_Generalized_Linked_List.c -o q12 && ./q12",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\n/*\n * Each node is either an ATOM (holds an integer)\n * or a SUBLIST (points to another list).\n * flag = 0 -> atom, flag = 1 -> sublist\n */\nstruct Node {\n    int flag;\n    int data;              /* used when flag == 0 */\n    struct Node *down;     /* used when flag == 1 */\n    struct Node *next;\n};\n\nstruct Node* createAtom(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->flag = 0;\n    newNode->data = value;\n    newNode->down = NULL;\n    newNode->next = NULL;\n    return newNode;\n}\n\nstruct Node* createSublist(struct Node *sublist)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->flag = 1;\n    newNode->data = 0;\n    newNode->down = sublist;\n    newNode->next = NULL;\n    return newNode;\n}\n\n/* Recursively print a generalized list */\nvoid display(struct Node *list)\n{\n    struct Node *temp = list;\n\n    printf(\"(\");\n    while (temp != NULL) {\n        if (temp->flag == 0) {\n            printf(\"%d\", temp->data);\n        } else {\n            display(temp->down);    /* print the nested list */\n        }\n\n        if (temp->next != NULL) {\n            printf(\", \");\n        }\n        temp = temp->next;\n    }\n    printf(\")\");\n}\n\nint main()\n{\n    struct Node *sub1, *sub2, *head;\n    struct Node *n1, *n2, *n3, *n4;\n\n    /* Sublist (20, 30) */\n    sub1 = createAtom(20);\n    sub1->next = createAtom(30);\n\n    /* Sublist (50, 60) */\n    sub2 = createAtom(50);\n    sub2->next = createAtom(60);\n\n    /* Main list (10, (20, 30), 40, (50, 60)) */\n    n1 = createAtom(10);\n    n2 = createSublist(sub1);\n    n3 = createAtom(40);\n    n4 = createSublist(sub2);\n\n    n1->next = n2;\n    n2->next = n3;\n    n3->next = n4;\n    head = n1;\n\n    printf(\"Generalized Linked List: \");\n    display(head);\n    printf(\"\\n\");\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in generalized linked list (gll).",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q13",
    "questionNumbers": [
      13
    ],
    "questionLabel": "Q13",
    "title": "Binary Tree - Inorder, Preorder and Postorder Traversals",
    "shortTitle": "Binary Tree - Inorder, Preorder and Postorder Traversals",
    "category": "Trees",
    "language": "c",
    "filename": "Q13_Binary_Tree_Traversals.c",
    "problemStatement": "Write a C program to create a binary tree and perform inorder, preorder, and postorder traversals.",
    "compileAndRun": "gcc Q13_Binary_Tree_Traversals.c -o q13 && ./q13",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    return newNode;\n}\n\n/* Build the tree recursively. Enter -1 when there is no node. */\nstruct Node* createTree()\n{\n    int value;\n    struct Node *root;\n\n    scanf(\"%d\", &value);\n    if (value == -1) {\n        return NULL;\n    }\n\n    root = createNode(value);\n\n    printf(\"Enter left child of %d (-1 for none): \", value);\n    root->left = createTree();\n\n    printf(\"Enter right child of %d (-1 for none): \", value);\n    root->right = createTree();\n\n    return root;\n}\n\n/* Left - Root - Right */\nvoid inorder(struct Node *root)\n{\n    if (root != NULL) {\n        inorder(root->left);\n        printf(\"%d \", root->data);\n        inorder(root->right);\n    }\n}\n\n/* Root - Left - Right */\nvoid preorder(struct Node *root)\n{\n    if (root != NULL) {\n        printf(\"%d \", root->data);\n        preorder(root->left);\n        preorder(root->right);\n    }\n}\n\n/* Left - Right - Root */\nvoid postorder(struct Node *root)\n{\n    if (root != NULL) {\n        postorder(root->left);\n        postorder(root->right);\n        printf(\"%d \", root->data);\n    }\n}\n\nint main()\n{\n    struct Node *root;\n\n    printf(\"Enter root value (-1 for none): \");\n    root = createTree();\n\n    printf(\"\\nInorder   traversal: \");\n    inorder(root);\n\n    printf(\"\\nPreorder  traversal: \");\n    preorder(root);\n\n    printf(\"\\nPostorder traversal: \");\n    postorder(root);\n    printf(\"\\n\");\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in binary tree - inorder, preorder and postorder traversals.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q14",
    "questionNumbers": [
      14
    ],
    "questionLabel": "Q14",
    "title": "Binary Search Tree - Searching and Inorder Traversal",
    "shortTitle": "Binary Search Tree - Searching and Inorder Traversal",
    "category": "Trees",
    "language": "c",
    "filename": "Q14_BST_Search_Inorder.c",
    "problemStatement": "Write a C program to create a Binary Search Tree and perform searching and inorder traversal.",
    "compileAndRun": "gcc Q14_BST_Search_Inorder.c -o q14 && ./q14",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    return newNode;\n}\n\n/* Smaller values go left, larger values go right */\nstruct Node* insert(struct Node *root, int value)\n{\n    if (root == NULL) {\n        return createNode(value);\n    }\n\n    if (value < root->data) {\n        root->left = insert(root->left, value);\n    } else if (value > root->data) {\n        root->right = insert(root->right, value);\n    }\n    /* duplicates are ignored */\n    return root;\n}\n\n/* Returns 1 if key is found, otherwise 0 */\nint search(struct Node *root, int key)\n{\n    while (root != NULL) {\n        if (key == root->data) {\n            return 1;\n        } else if (key < root->data) {\n            root = root->left;\n        } else {\n            root = root->right;\n        }\n    }\n    return 0;\n}\n\nvoid inorder(struct Node *root)\n{\n    if (root != NULL) {\n        inorder(root->left);\n        printf(\"%d \", root->data);\n        inorder(root->right);\n    }\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int n, i, value, key;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter %d elements: \", n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &value);\n        root = insert(root, value);\n    }\n\n    printf(\"Inorder traversal (sorted): \");\n    inorder(root);\n    printf(\"\\n\");\n\n    while (1) {\n        printf(\"Enter element to search (-1 to stop): \");\n        scanf(\"%d\", &key);\n        if (key == -1) {\n            break;\n        }\n\n        if (search(root, key)) {\n            printf(\"%d is FOUND in the BST.\\n\", key);\n        } else {\n            printf(\"%d is NOT FOUND in the BST.\\n\", key);\n        }\n    }\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in binary search tree - searching and inorder traversal.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q15",
    "questionNumbers": [
      15
    ],
    "questionLabel": "Q15",
    "title": "Binary Search Tree - Deletion (Leaf, One Child, Two Children)",
    "shortTitle": "Binary Search Tree - Deletion (Leaf, One Child, Two Children)",
    "category": "Trees",
    "language": "c",
    "filename": "Q15_BST_Deletion.c",
    "problemStatement": "Write a C program to create a Binary Search Tree and delete a given node. Demonstrate deletion of a leaf node, a node with one child, and a node with two children.",
    "compileAndRun": "gcc Q15_BST_Deletion.c -o q15 && ./q15",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    return newNode;\n}\n\nstruct Node* insert(struct Node *root, int value)\n{\n    if (root == NULL) {\n        return createNode(value);\n    }\n    if (value < root->data) {\n        root->left = insert(root->left, value);\n    } else if (value > root->data) {\n        root->right = insert(root->right, value);\n    }\n    return root;\n}\n\n/* Leftmost node of a subtree = smallest value */\nstruct Node* findMin(struct Node *root)\n{\n    while (root->left != NULL) {\n        root = root->left;\n    }\n    return root;\n}\n\nstruct Node* deleteNode(struct Node *root, int key)\n{\n    struct Node *temp;\n\n    if (root == NULL) {\n        printf(\"%d not found.\\n\", key);\n        return NULL;\n    }\n\n    if (key < root->data) {\n        root->left = deleteNode(root->left, key);\n    } else if (key > root->data) {\n        root->right = deleteNode(root->right, key);\n    } else {\n        /* Case 1: leaf node */\n        if (root->left == NULL && root->right == NULL) {\n            printf(\"%d is a LEAF node. Simply removed.\\n\", key);\n            free(root);\n            return NULL;\n        }\n\n        /* Case 2: only one child */\n        if (root->left == NULL) {\n            printf(\"%d has ONE child. Child takes its place.\\n\", key);\n            temp = root->right;\n            free(root);\n            return temp;\n        }\n        if (root->right == NULL) {\n            printf(\"%d has ONE child. Child takes its place.\\n\", key);\n            temp = root->left;\n            free(root);\n            return temp;\n        }\n\n        /* Case 3: two children - copy inorder successor, then delete it */\n        temp = findMin(root->right);\n        printf(\"%d has TWO children. Replaced by inorder successor %d.\\n\",\n               key, temp->data);\n        root->data = temp->data;\n        root->right = deleteNode(root->right, temp->data);\n    }\n    return root;\n}\n\nvoid inorder(struct Node *root)\n{\n    if (root != NULL) {\n        inorder(root->left);\n        printf(\"%d \", root->data);\n        inorder(root->right);\n    }\n}\n\nvoid preorder(struct Node *root)\n{\n    if (root != NULL) {\n        printf(\"%d \", root->data);\n        preorder(root->left);\n        preorder(root->right);\n    }\n}\n\nvoid showTree(struct Node *root)\n{\n    printf(\"Inorder : \");\n    inorder(root);\n    printf(\"\\nPreorder: \");\n    preorder(root);\n    printf(\"\\n\");\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int n, i, value, key;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter %d elements: \", n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &value);\n        root = insert(root, value);\n    }\n    showTree(root);\n\n    while (1) {\n        printf(\"\\nEnter element to delete (-1 to stop): \");\n        scanf(\"%d\", &key);\n        if (key == -1) {\n            break;\n        }\n        root = deleteNode(root, key);\n        showTree(root);\n    }\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in binary search tree - deletion (leaf, one child, two children).",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q16",
    "questionNumbers": [
      16
    ],
    "questionLabel": "Q16",
    "title": "Inorder Threaded Binary Tree - Traversal without Recursion or Stack",
    "shortTitle": "Inorder Threaded Binary Tree - Traversal without Recursion or Stack",
    "category": "Trees",
    "language": "c",
    "filename": "Q16_Threaded_Binary_Tree.c",
    "problemStatement": "Write a C program to create an inorder Threaded Binary Tree and perform inorder traversal without recursion or a stack.",
    "compileAndRun": "gcc Q16_Threaded_Binary_Tree.c -o q16 && ./q16",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\n/*\n * leftThread  = 1 : left  points to inorder PREDECESSOR (not a child)\n * rightThread = 1 : right points to inorder SUCCESSOR   (not a child)\n */\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n    int leftThread;\n    int rightThread;\n};\n\n/* Insert a value (BST order) into the threaded tree */\nstruct Node* insert(struct Node *root, int value)\n{\n    struct Node *ptr = root, *parent = NULL, *newNode;\n\n    /* Find the parent of the new node */\n    while (ptr != NULL) {\n        if (value == ptr->data) {\n            printf(\"Duplicate value %d ignored.\\n\", value);\n            return root;\n        }\n        parent = ptr;\n\n        if (value < ptr->data) {\n            if (ptr->leftThread == 0) {\n                ptr = ptr->left;\n            } else {\n                break;\n            }\n        } else {\n            if (ptr->rightThread == 0) {\n                ptr = ptr->right;\n            } else {\n                break;\n            }\n        }\n    }\n\n    newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->leftThread = 1;\n    newNode->rightThread = 1;\n\n    if (parent == NULL) {\n        /* First node: no predecessor or successor */\n        newNode->left = NULL;\n        newNode->right = NULL;\n        root = newNode;\n    } else if (value < parent->data) {\n        /* New node becomes LEFT child of parent */\n        newNode->left = parent->left;     /* parent's old predecessor */\n        newNode->right = parent;          /* successor is the parent */\n        parent->leftThread = 0;\n        parent->left = newNode;\n    } else {\n        /* New node becomes RIGHT child of parent */\n        newNode->left = parent;           /* predecessor is the parent */\n        newNode->right = parent->right;   /* parent's old successor */\n        parent->rightThread = 0;\n        parent->right = newNode;\n    }\n    return root;\n}\n\n/* Go to the leftmost node of a subtree */\nstruct Node* leftMost(struct Node *node)\n{\n    if (node == NULL) {\n        return NULL;\n    }\n    while (node->leftThread == 0) {\n        node = node->left;\n    }\n    return node;\n}\n\n/* Inorder traversal WITHOUT recursion and WITHOUT stack */\nvoid inorder(struct Node *root)\n{\n    struct Node *current = leftMost(root);\n\n    while (current != NULL) {\n        printf(\"%d \", current->data);\n\n        if (current->rightThread == 1) {\n            current = current->right;            /* follow the thread */\n        } else {\n            current = leftMost(current->right);  /* go to right subtree */\n        }\n    }\n    printf(\"\\n\");\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int n, i, value;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter %d elements: \", n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &value);\n        root = insert(root, value);\n    }\n\n    printf(\"Inorder traversal of threaded binary tree: \");\n    inorder(root);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in inorder threaded binary tree - traversal without recursion or stack.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q17",
    "questionNumbers": [
      17
    ],
    "questionLabel": "Q17",
    "title": "Binary Search Tree - Insertion, Searching and Preorder Traversal",
    "shortTitle": "Binary Search Tree - Insertion, Searching and Preorder Traversal",
    "category": "Trees",
    "language": "c",
    "filename": "Q17_BST_Insert_Search_Preorder.c",
    "problemStatement": "Write a C program to create a Binary Search Tree and perform insertion, searching, and preorder traversal.",
    "compileAndRun": "gcc Q17_BST_Insert_Search_Preorder.c -o q17 && ./q17",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n};\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    return newNode;\n}\n\nstruct Node* insert(struct Node *root, int value)\n{\n    if (root == NULL) {\n        printf(\"%d inserted.\\n\", value);\n        return createNode(value);\n    }\n\n    if (value < root->data) {\n        root->left = insert(root->left, value);\n    } else if (value > root->data) {\n        root->right = insert(root->right, value);\n    } else {\n        printf(\"%d already exists.\\n\", value);\n    }\n    return root;\n}\n\nint search(struct Node *root, int key)\n{\n    while (root != NULL) {\n        if (key == root->data) {\n            return 1;\n        } else if (key < root->data) {\n            root = root->left;\n        } else {\n            root = root->right;\n        }\n    }\n    return 0;\n}\n\n/* Root - Left - Right */\nvoid preorder(struct Node *root)\n{\n    if (root != NULL) {\n        printf(\"%d \", root->data);\n        preorder(root->left);\n        preorder(root->right);\n    }\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int choice, value;\n\n    printf(\"--- BST Menu ---\\n\");\n    printf(\"1. Insert\\n\");\n    printf(\"2. Search\\n\");\n    printf(\"3. Preorder Traversal\\n\");\n    printf(\"4. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1:\n                printf(\"Enter value to insert: \");\n                scanf(\"%d\", &value);\n                root = insert(root, value);\n                break;\n            case 2:\n                printf(\"Enter value to search: \");\n                scanf(\"%d\", &value);\n                if (search(root, value)) {\n                    printf(\"%d is FOUND.\\n\", value);\n                } else {\n                    printf(\"%d is NOT FOUND.\\n\", value);\n                }\n                break;\n            case 3:\n                printf(\"Preorder: \");\n                preorder(root);\n                printf(\"\\n\");\n                break;\n            case 4:\n                printf(\"Exiting...\\n\");\n                break;\n            default:\n                printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 4);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in binary search tree - insertion, searching and preorder traversal.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q18",
    "questionNumbers": [
      18
    ],
    "questionLabel": "Q18",
    "title": "Doubly Linked List - Insert at Position, Search, Delete Element",
    "shortTitle": "Doubly Linked List - Insert at Position, Search, Delete Element",
    "category": "Linked Lists",
    "language": "c",
    "filename": "Q18_DLL_Position_Search_Delete.c",
    "problemStatement": "Write a C program to create a doubly linked list and perform insertion at a given position, searching, and deletion of a given element.",
    "compileAndRun": "gcc Q18_DLL_Position_Search_Delete.c -o q18 && ./q18",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *prev;\n    struct Node *next;\n};\n\nstruct Node *head = NULL;\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->prev = NULL;\n    newNode->next = NULL;\n    return newNode;\n}\n\n/* Build the initial list by adding n values at the end */\nvoid createList(int n)\n{\n    int i, value;\n    struct Node *newNode, *last = NULL;\n\n    for (i = 1; i <= n; i++) {\n        printf(\"Enter value %d: \", i);\n        scanf(\"%d\", &value);\n        newNode = createNode(value);\n\n        if (head == NULL) {\n            head = newNode;\n        } else {\n            last->next = newNode;\n            newNode->prev = last;\n        }\n        last = newNode;\n    }\n}\n\n/* Positions start from 1 */\nvoid insertAtPosition(int value, int position)\n{\n    struct Node *newNode, *temp;\n    int i;\n\n    if (position < 1) {\n        printf(\"Invalid position.\\n\");\n        return;\n    }\n\n    newNode = createNode(value);\n\n    if (position == 1) {\n        newNode->next = head;\n        if (head != NULL) {\n            head->prev = newNode;\n        }\n        head = newNode;\n        printf(\"%d inserted at position %d.\\n\", value, position);\n        return;\n    }\n\n    /* Move temp to the node just before the given position */\n    temp = head;\n    for (i = 1; i < position - 1 && temp != NULL; i++) {\n        temp = temp->next;\n    }\n\n    if (temp == NULL) {\n        printf(\"Position out of range.\\n\");\n        free(newNode);\n        return;\n    }\n\n    /* Link the new node between temp and temp->next */\n    newNode->next = temp->next;\n    newNode->prev = temp;\n    if (temp->next != NULL) {\n        temp->next->prev = newNode;\n    }\n    temp->next = newNode;\n    printf(\"%d inserted at position %d.\\n\", value, position);\n}\n\nvoid search(int key)\n{\n    struct Node *temp = head;\n    int position = 1;\n\n    while (temp != NULL) {\n        if (temp->data == key) {\n            printf(\"%d found at position %d.\\n\", key, position);\n            return;\n        }\n        temp = temp->next;\n        position++;\n    }\n    printf(\"%d not found in the list.\\n\", key);\n}\n\nvoid deleteElement(int key)\n{\n    struct Node *temp = head;\n\n    while (temp != NULL && temp->data != key) {\n        temp = temp->next;\n    }\n\n    if (temp == NULL) {\n        printf(\"%d not found in the list.\\n\", key);\n        return;\n    }\n\n    if (temp->prev == NULL) {\n        head = temp->next;              /* deleting first node */\n    } else {\n        temp->prev->next = temp->next;\n    }\n\n    if (temp->next != NULL) {\n        temp->next->prev = temp->prev;\n    }\n\n    free(temp);\n    printf(\"%d deleted.\\n\", key);\n}\n\nvoid display()\n{\n    struct Node *temp = head;\n\n    if (head == NULL) {\n        printf(\"List is empty.\\n\");\n        return;\n    }\n    printf(\"List: NULL <-> \");\n    while (temp != NULL) {\n        printf(\"%d <-> \", temp->data);\n        temp = temp->next;\n    }\n    printf(\"NULL\\n\");\n}\n\nint main()\n{\n    int n, choice, value, position;\n\n    printf(\"How many elements to create the list with? \");\n    scanf(\"%d\", &n);\n    createList(n);\n    display();\n\n    printf(\"\\n1. Insert at Position\\n\");\n    printf(\"2. Search Element\\n\");\n    printf(\"3. Delete Element\\n\");\n    printf(\"4. Display\\n\");\n    printf(\"5. Exit\\n\");\n\n    do {\n        printf(\"\\nEnter your choice: \");\n        scanf(\"%d\", &choice);\n\n        switch (choice) {\n            case 1:\n                printf(\"Enter value and position: \");\n                scanf(\"%d %d\", &value, &position);\n                insertAtPosition(value, position);\n                break;\n            case 2:\n                printf(\"Enter element to search: \");\n                scanf(\"%d\", &value);\n                search(value);\n                break;\n            case 3:\n                printf(\"Enter element to delete: \");\n                scanf(\"%d\", &value);\n                deleteElement(value);\n                break;\n            case 4:\n                display();\n                break;\n            case 5:\n                printf(\"Exiting...\\n\");\n                break;\n            default:\n                printf(\"Invalid choice!\\n\");\n        }\n    } while (choice != 5);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in doubly linked list - insert at position, search, delete element.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q19",
    "questionNumbers": [
      19
    ],
    "questionLabel": "Q19",
    "title": "AVL Tree - LL and RR Rotations",
    "shortTitle": "AVL Tree - LL and RR Rotations",
    "category": "AVL Trees",
    "language": "c",
    "filename": "Q19_AVL_LL_RR_Rotations.c",
    "problemStatement": "Write a C program to implement an AVL Tree and demonstrate LL and RR rotations using suitable input sequences.",
    "compileAndRun": "gcc Q19_AVL_LL_RR_Rotations.c -o q19 && ./q19",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n    int height;\n};\n\nint height(struct Node *node)\n{\n    if (node == NULL) {\n        return 0;\n    }\n    return node->height;\n}\n\nint max(int a, int b)\n{\n    return (a > b) ? a : b;\n}\n\n/* Balance factor = height(left) - height(right) */\nint getBalance(struct Node *node)\n{\n    if (node == NULL) {\n        return 0;\n    }\n    return height(node->left) - height(node->right);\n}\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    newNode->height = 1;    /* a new node is a leaf */\n    return newNode;\n}\n\n/*      y               x\n *     / \\             / \\\n *    x   T3   ==>   T1   y\n *   / \\                 / \\\n *  T1  T2              T2  T3\n */\nstruct Node* rightRotate(struct Node *y)\n{\n    struct Node *x = y->left;\n    struct Node *T2 = x->right;\n\n    x->right = y;\n    y->left = T2;\n\n    y->height = 1 + max(height(y->left), height(y->right));\n    x->height = 1 + max(height(x->left), height(x->right));\n\n    return x;    /* x is the new root of this subtree */\n}\n\n/*    x                   y\n *   / \\                 / \\\n *  T1  y      ==>      x   T3\n *     / \\             / \\\n *    T2  T3          T1  T2\n */\nstruct Node* leftRotate(struct Node *x)\n{\n    struct Node *y = x->right;\n    struct Node *T2 = y->left;\n\n    y->left = x;\n    x->right = T2;\n\n    x->height = 1 + max(height(x->left), height(x->right));\n    y->height = 1 + max(height(y->left), height(y->right));\n\n    return y;\n}\n\nstruct Node* insert(struct Node *node, int value)\n{\n    int balance;\n\n    /* 1. Normal BST insertion */\n    if (node == NULL) {\n        return createNode(value);\n    }\n    if (value < node->data) {\n        node->left = insert(node->left, value);\n    } else if (value > node->data) {\n        node->right = insert(node->right, value);\n    } else {\n        return node;    /* duplicates not allowed */\n    }\n\n    /* 2. Update height of this node */\n    node->height = 1 + max(height(node->left), height(node->right));\n\n    /* 3. Check balance and fix with rotations */\n    balance = getBalance(node);\n\n    /* LL case: inserted into left subtree of left child */\n    if (balance > 1 && value < node->left->data) {\n        printf(\"  LL imbalance at node %d -> Right Rotation\\n\", node->data);\n        return rightRotate(node);\n    }\n\n    /* RR case: inserted into right subtree of right child */\n    if (balance < -1 && value > node->right->data) {\n        printf(\"  RR imbalance at node %d -> Left Rotation\\n\", node->data);\n        return leftRotate(node);\n    }\n\n    /* LR case: inserted into right subtree of left child */\n    if (balance > 1 && value > node->left->data) {\n        printf(\"  LR imbalance at node %d -> Left-Right Rotation\\n\", node->data);\n        node->left = leftRotate(node->left);\n        return rightRotate(node);\n    }\n\n    /* RL case: inserted into left subtree of right child */\n    if (balance < -1 && value < node->right->data) {\n        printf(\"  RL imbalance at node %d -> Right-Left Rotation\\n\", node->data);\n        node->right = rightRotate(node->right);\n        return leftRotate(node);\n    }\n\n    return node;\n}\n\nvoid preorder(struct Node *root)\n{\n    if (root != NULL) {\n        printf(\"%d \", root->data);\n        preorder(root->left);\n        preorder(root->right);\n    }\n}\n\nvoid inorder(struct Node *root)\n{\n    if (root != NULL) {\n        inorder(root->left);\n        printf(\"%d \", root->data);\n        inorder(root->right);\n    }\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int n, i, value;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter %d elements: \", n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &value);\n        printf(\"Inserting %d\\n\", value);\n        root = insert(root, value);\n    }\n\n    printf(\"\\nRoot of AVL tree: %d\\n\", root->data);\n    printf(\"Preorder : \");\n    preorder(root);\n    printf(\"\\nInorder  : \");\n    inorder(root);\n    printf(\"\\n\");\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in avl tree - ll and rr rotations.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q20",
    "questionNumbers": [
      20
    ],
    "questionLabel": "Q20",
    "title": "AVL Tree - LR and RL Rotations",
    "shortTitle": "AVL Tree - LR and RL Rotations",
    "category": "AVL Trees",
    "language": "c",
    "filename": "Q20_AVL_LR_RL_Rotations.c",
    "problemStatement": "Write a C program to implement an AVL Tree and demonstrate LR and RL rotations using suitable input sequences.",
    "compileAndRun": "gcc Q20_AVL_LR_RL_Rotations.c -o q20 && ./q20",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n    int height;\n};\n\nint height(struct Node *node)\n{\n    if (node == NULL) {\n        return 0;\n    }\n    return node->height;\n}\n\nint max(int a, int b)\n{\n    return (a > b) ? a : b;\n}\n\n/* Balance factor = height(left) - height(right) */\nint getBalance(struct Node *node)\n{\n    if (node == NULL) {\n        return 0;\n    }\n    return height(node->left) - height(node->right);\n}\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    newNode->height = 1;    /* a new node is a leaf */\n    return newNode;\n}\n\n/*      y               x\n *     / \\             / \\\n *    x   T3   ==>   T1   y\n *   / \\                 / \\\n *  T1  T2              T2  T3\n */\nstruct Node* rightRotate(struct Node *y)\n{\n    struct Node *x = y->left;\n    struct Node *T2 = x->right;\n\n    x->right = y;\n    y->left = T2;\n\n    y->height = 1 + max(height(y->left), height(y->right));\n    x->height = 1 + max(height(x->left), height(x->right));\n\n    return x;    /* x is the new root of this subtree */\n}\n\n/*    x                   y\n *   / \\                 / \\\n *  T1  y      ==>      x   T3\n *     / \\             / \\\n *    T2  T3          T1  T2\n */\nstruct Node* leftRotate(struct Node *x)\n{\n    struct Node *y = x->right;\n    struct Node *T2 = y->left;\n\n    y->left = x;\n    x->right = T2;\n\n    x->height = 1 + max(height(x->left), height(x->right));\n    y->height = 1 + max(height(y->left), height(y->right));\n\n    return y;\n}\n\nstruct Node* insert(struct Node *node, int value)\n{\n    int balance;\n\n    /* 1. Normal BST insertion */\n    if (node == NULL) {\n        return createNode(value);\n    }\n    if (value < node->data) {\n        node->left = insert(node->left, value);\n    } else if (value > node->data) {\n        node->right = insert(node->right, value);\n    } else {\n        return node;    /* duplicates not allowed */\n    }\n\n    /* 2. Update height of this node */\n    node->height = 1 + max(height(node->left), height(node->right));\n\n    /* 3. Check balance and fix with rotations */\n    balance = getBalance(node);\n\n    /* LL case: inserted into left subtree of left child */\n    if (balance > 1 && value < node->left->data) {\n        printf(\"  LL imbalance at node %d -> Right Rotation\\n\", node->data);\n        return rightRotate(node);\n    }\n\n    /* RR case: inserted into right subtree of right child */\n    if (balance < -1 && value > node->right->data) {\n        printf(\"  RR imbalance at node %d -> Left Rotation\\n\", node->data);\n        return leftRotate(node);\n    }\n\n    /* LR case: inserted into right subtree of left child */\n    if (balance > 1 && value > node->left->data) {\n        printf(\"  LR imbalance at node %d -> Left-Right Rotation\\n\", node->data);\n        node->left = leftRotate(node->left);\n        return rightRotate(node);\n    }\n\n    /* RL case: inserted into left subtree of right child */\n    if (balance < -1 && value < node->right->data) {\n        printf(\"  RL imbalance at node %d -> Right-Left Rotation\\n\", node->data);\n        node->right = rightRotate(node->right);\n        return leftRotate(node);\n    }\n\n    return node;\n}\n\nvoid preorder(struct Node *root)\n{\n    if (root != NULL) {\n        printf(\"%d \", root->data);\n        preorder(root->left);\n        preorder(root->right);\n    }\n}\n\nvoid inorder(struct Node *root)\n{\n    if (root != NULL) {\n        inorder(root->left);\n        printf(\"%d \", root->data);\n        inorder(root->right);\n    }\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int n, i, value;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter %d elements: \", n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &value);\n        printf(\"Inserting %d\\n\", value);\n        root = insert(root, value);\n    }\n\n    printf(\"\\nRoot of AVL tree: %d\\n\", root->data);\n    printf(\"Preorder : \");\n    preorder(root);\n    printf(\"\\nInorder  : \");\n    inorder(root);\n    printf(\"\\n\");\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in avl tree - lr and rl rotations.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q21",
    "questionNumbers": [
      21
    ],
    "questionLabel": "Q21",
    "title": "AVL Tree - Creation with Inorder Traversal and Balance Factors",
    "shortTitle": "AVL Tree - Creation with Inorder Traversal and Balance Factors",
    "category": "AVL Trees",
    "language": "c",
    "filename": "Q21_AVL_Inorder_Balance_Factor.c",
    "problemStatement": "Write a C program to create an AVL Tree by inserting given elements. Display the inorder traversal and balance factor of each node.",
    "compileAndRun": "gcc Q21_AVL_Inorder_Balance_Factor.c -o q21 && ./q21",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *left;\n    struct Node *right;\n    int height;\n};\n\nint height(struct Node *node)\n{\n    if (node == NULL) {\n        return 0;\n    }\n    return node->height;\n}\n\nint max(int a, int b)\n{\n    return (a > b) ? a : b;\n}\n\n/* Balance factor = height(left) - height(right) */\nint getBalance(struct Node *node)\n{\n    if (node == NULL) {\n        return 0;\n    }\n    return height(node->left) - height(node->right);\n}\n\nstruct Node* createNode(int value)\n{\n    struct Node *newNode = (struct Node*) malloc(sizeof(struct Node));\n    newNode->data = value;\n    newNode->left = NULL;\n    newNode->right = NULL;\n    newNode->height = 1;    /* a new node is a leaf */\n    return newNode;\n}\n\n/*      y               x\n *     / \\             / \\\n *    x   T3   ==>   T1   y\n *   / \\                 / \\\n *  T1  T2              T2  T3\n */\nstruct Node* rightRotate(struct Node *y)\n{\n    struct Node *x = y->left;\n    struct Node *T2 = x->right;\n\n    x->right = y;\n    y->left = T2;\n\n    y->height = 1 + max(height(y->left), height(y->right));\n    x->height = 1 + max(height(x->left), height(x->right));\n\n    return x;    /* x is the new root of this subtree */\n}\n\n/*    x                   y\n *   / \\                 / \\\n *  T1  y      ==>      x   T3\n *     / \\             / \\\n *    T2  T3          T1  T2\n */\nstruct Node* leftRotate(struct Node *x)\n{\n    struct Node *y = x->right;\n    struct Node *T2 = y->left;\n\n    y->left = x;\n    x->right = T2;\n\n    x->height = 1 + max(height(x->left), height(x->right));\n    y->height = 1 + max(height(y->left), height(y->right));\n\n    return y;\n}\n\nstruct Node* insert(struct Node *node, int value)\n{\n    int balance;\n\n    /* 1. Normal BST insertion */\n    if (node == NULL) {\n        return createNode(value);\n    }\n    if (value < node->data) {\n        node->left = insert(node->left, value);\n    } else if (value > node->data) {\n        node->right = insert(node->right, value);\n    } else {\n        return node;    /* duplicates not allowed */\n    }\n\n    /* 2. Update height of this node */\n    node->height = 1 + max(height(node->left), height(node->right));\n\n    /* 3. Check balance and fix with rotations */\n    balance = getBalance(node);\n\n    /* LL case: inserted into left subtree of left child */\n    if (balance > 1 && value < node->left->data) {\n        printf(\"  LL imbalance at node %d -> Right Rotation\\n\", node->data);\n        return rightRotate(node);\n    }\n\n    /* RR case: inserted into right subtree of right child */\n    if (balance < -1 && value > node->right->data) {\n        printf(\"  RR imbalance at node %d -> Left Rotation\\n\", node->data);\n        return leftRotate(node);\n    }\n\n    /* LR case: inserted into right subtree of left child */\n    if (balance > 1 && value > node->left->data) {\n        printf(\"  LR imbalance at node %d -> Left-Right Rotation\\n\", node->data);\n        node->left = leftRotate(node->left);\n        return rightRotate(node);\n    }\n\n    /* RL case: inserted into left subtree of right child */\n    if (balance < -1 && value < node->right->data) {\n        printf(\"  RL imbalance at node %d -> Right-Left Rotation\\n\", node->data);\n        node->right = rightRotate(node->right);\n        return leftRotate(node);\n    }\n\n    return node;\n}\n\n/* Inorder traversal showing the balance factor of every node */\nvoid inorderWithBalance(struct Node *root)\n{\n    if (root != NULL) {\n        inorderWithBalance(root->left);\n        printf(\"Node %3d   Height %d   Balance Factor %2d\\n\",\n               root->data, root->height, getBalance(root));\n        inorderWithBalance(root->right);\n    }\n}\n\nint main()\n{\n    struct Node *root = NULL;\n    int n, i, value;\n\n    printf(\"Enter number of elements: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter %d elements: \", n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &value);\n        printf(\"Inserting %d\\n\", value);\n        root = insert(root, value);\n    }\n\n    printf(\"\\nRoot of AVL tree: %d\\n\", root->data);\n    printf(\"Inorder traversal with balance factors:\\n\");\n    inorderWithBalance(root);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in avl tree - creation with inorder traversal and balance factors.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q22",
    "questionNumbers": [
      22
    ],
    "questionLabel": "Q22",
    "title": "Graph using Adjacency Matrix - Breadth First Search (BFS)",
    "shortTitle": "Graph using Adjacency Matrix - Breadth First Search (BFS)",
    "category": "Graphs",
    "language": "c",
    "filename": "Q22_Graph_BFS.c",
    "problemStatement": "Write a C program to represent an undirected graph using an adjacency matrix and perform Breadth First Search (BFS) from a given starting vertex.",
    "compileAndRun": "gcc Q22_Graph_BFS.c -o q22 && ./q22",
    "code": "#include <stdio.h>\n\n#define MAX 20\n\nint adj[MAX][MAX];     /* adjacency matrix */\nint visited[MAX];\nint queue[MAX];\nint front = -1, rear = -1;\n\nvoid enqueue(int vertex)\n{\n    if (front == -1) {\n        front = 0;\n    }\n    rear++;\n    queue[rear] = vertex;\n}\n\nint dequeue()\n{\n    int vertex = queue[front];\n    front++;\n    return vertex;\n}\n\nint isQueueEmpty()\n{\n    return front == -1 || front > rear;\n}\n\nvoid bfs(int start, int n)\n{\n    int vertex, i;\n\n    visited[start] = 1;\n    enqueue(start);\n\n    printf(\"BFS traversal: \");\n    while (!isQueueEmpty()) {\n        vertex = dequeue();\n        printf(\"%d \", vertex);\n\n        /* Visit all unvisited neighbours of this vertex */\n        for (i = 0; i < n; i++) {\n            if (adj[vertex][i] == 1 && visited[i] == 0) {\n                visited[i] = 1;\n                enqueue(i);\n            }\n        }\n    }\n    printf(\"\\n\");\n}\n\nint main()\n{\n    int n, edges, i, j, u, v, start;\n\n    printf(\"Enter number of vertices: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter number of edges: \");\n    scanf(\"%d\", &edges);\n\n    /* Start with no edges */\n    for (i = 0; i < n; i++) {\n        visited[i] = 0;\n        for (j = 0; j < n; j++) {\n            adj[i][j] = 0;\n        }\n    }\n\n    printf(\"Enter each edge as: u v (vertices 0 to %d)\\n\", n - 1);\n    for (i = 0; i < edges; i++) {\n        scanf(\"%d %d\", &u, &v);\n        adj[u][v] = 1;\n        adj[v][u] = 1;    /* undirected graph */\n    }\n\n    printf(\"\\nAdjacency Matrix:\\n\");\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            printf(\"%d \", adj[i][j]);\n        }\n        printf(\"\\n\");\n    }\n\n    printf(\"\\nEnter starting vertex: \");\n    scanf(\"%d\", &start);\n\n    bfs(start, n);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in graph using adjacency matrix - breadth first search (bfs).",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q23",
    "questionNumbers": [
      23
    ],
    "questionLabel": "Q23",
    "title": "Graph using Adjacency Matrix - Depth First Search (DFS)",
    "shortTitle": "Graph using Adjacency Matrix - Depth First Search (DFS)",
    "category": "Graphs",
    "language": "c",
    "filename": "Q23_Graph_DFS.c",
    "problemStatement": "Write a C program to represent an undirected graph using an adjacency matrix and perform Depth First Search (DFS) from a given starting vertex.",
    "compileAndRun": "gcc Q23_Graph_DFS.c -o q23 && ./q23",
    "code": "#include <stdio.h>\n\n#define MAX 20\n\nint adj[MAX][MAX];     /* adjacency matrix */\nint visited[MAX];\nint n;                 /* number of vertices */\n\n/* Recursive DFS: go as deep as possible before backtracking */\nvoid dfs(int vertex)\n{\n    int i;\n\n    visited[vertex] = 1;\n    printf(\"%d \", vertex);\n\n    for (i = 0; i < n; i++) {\n        if (adj[vertex][i] == 1 && visited[i] == 0) {\n            dfs(i);\n        }\n    }\n}\n\nint main()\n{\n    int edges, i, j, u, v, start;\n\n    printf(\"Enter number of vertices: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter number of edges: \");\n    scanf(\"%d\", &edges);\n\n    for (i = 0; i < n; i++) {\n        visited[i] = 0;\n        for (j = 0; j < n; j++) {\n            adj[i][j] = 0;\n        }\n    }\n\n    printf(\"Enter each edge as: u v (vertices 0 to %d)\\n\", n - 1);\n    for (i = 0; i < edges; i++) {\n        scanf(\"%d %d\", &u, &v);\n        adj[u][v] = 1;\n        adj[v][u] = 1;    /* undirected graph */\n    }\n\n    printf(\"\\nAdjacency Matrix:\\n\");\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            printf(\"%d \", adj[i][j]);\n        }\n        printf(\"\\n\");\n    }\n\n    printf(\"\\nEnter starting vertex: \");\n    scanf(\"%d\", &start);\n\n    printf(\"DFS traversal: \");\n    dfs(start);\n    printf(\"\\n\");\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in graph using adjacency matrix - depth first search (dfs).",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q24",
    "questionNumbers": [
      24
    ],
    "questionLabel": "Q24",
    "title": "Minimum Spanning Tree using Prim's Algorithm",
    "shortTitle": "Minimum Spanning Tree using Prim's Algorithm",
    "category": "Graphs",
    "language": "c",
    "filename": "Q24_Prims_MST.c",
    "problemStatement": "Write a C program to find the Minimum Spanning Tree of a connected, weighted, undirected graph using Prim's algorithm. Display the selected edges and total cost.",
    "compileAndRun": "gcc Q24_Prims_MST.c -o q24 && ./q24",
    "code": "#include <stdio.h>\n\n#define MAX 20\n#define INFINITY 9999\n\nint main()\n{\n    int cost[MAX][MAX];\n    int key[MAX];        /* cheapest edge weight to reach each vertex */\n    int parent[MAX];     /* vertex from which it is reached */\n    int inMST[MAX];      /* 1 if vertex is already in the tree */\n    int n, i, j, count, u, minKey, totalCost = 0;\n\n    printf(\"Enter number of vertices: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter the cost matrix (0 means no edge):\\n\");\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &cost[i][j]);\n            if (cost[i][j] == 0) {\n                cost[i][j] = INFINITY;\n            }\n        }\n    }\n\n    /* Initially nothing is in the tree */\n    for (i = 0; i < n; i++) {\n        key[i] = INFINITY;\n        parent[i] = -1;\n        inMST[i] = 0;\n    }\n    key[0] = 0;    /* start from vertex 0 */\n\n    for (count = 0; count < n; count++) {\n        /* Pick the vertex not in MST with the smallest key */\n        minKey = INFINITY;\n        u = -1;\n        for (i = 0; i < n; i++) {\n            if (inMST[i] == 0 && key[i] < minKey) {\n                minKey = key[i];\n                u = i;\n            }\n        }\n\n        inMST[u] = 1;\n\n        /* Update keys of the neighbours of u */\n        for (j = 0; j < n; j++) {\n            if (inMST[j] == 0 && cost[u][j] < key[j]) {\n                key[j] = cost[u][j];\n                parent[j] = u;\n            }\n        }\n    }\n\n    printf(\"\\nEdges in the Minimum Spanning Tree:\\n\");\n    printf(\"Edge      Weight\\n\");\n    for (i = 1; i < n; i++) {\n        printf(\"%d - %d     %d\\n\", parent[i], i, cost[parent[i]][i]);\n        totalCost = totalCost + cost[parent[i]][i];\n    }\n    printf(\"Total cost of MST = %d\\n\", totalCost);\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in minimum spanning tree using prim's algorithm.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  },
  {
    "id": "dsa-q25",
    "questionNumbers": [
      25
    ],
    "questionLabel": "Q25",
    "title": "Single Source Shortest Paths using Dijkstra's Algorithm",
    "shortTitle": "Single Source Shortest Paths using Dijkstra's Algorithm",
    "category": "Graphs",
    "language": "c",
    "filename": "Q25_Dijkstra_Shortest_Path.c",
    "problemStatement": "Write a C program to find the shortest paths from a given source vertex to all other vertices in a graph with non-negative edge weights using Dijkstra's algorithm. Display the shortest distances.",
    "compileAndRun": "gcc Q25_Dijkstra_Shortest_Path.c -o q25 && ./q25",
    "code": "#include <stdio.h>\n\n#define MAX 20\n#define INFINITY 9999\n\nint main()\n{\n    int cost[MAX][MAX];\n    int dist[MAX];       /* shortest known distance from source */\n    int visited[MAX];    /* 1 if shortest distance is final */\n    int n, i, j, count, u, source, minDist;\n\n    printf(\"Enter number of vertices: \");\n    scanf(\"%d\", &n);\n\n    printf(\"Enter the cost matrix (0 means no edge):\\n\");\n    for (i = 0; i < n; i++) {\n        for (j = 0; j < n; j++) {\n            scanf(\"%d\", &cost[i][j]);\n            if (cost[i][j] == 0 && i != j) {\n                cost[i][j] = INFINITY;\n            }\n        }\n    }\n\n    printf(\"Enter source vertex: \");\n    scanf(\"%d\", &source);\n\n    for (i = 0; i < n; i++) {\n        dist[i] = INFINITY;\n        visited[i] = 0;\n    }\n    dist[source] = 0;\n\n    for (count = 0; count < n; count++) {\n        /* Pick the unvisited vertex with the smallest distance */\n        minDist = INFINITY;\n        u = -1;\n        for (i = 0; i < n; i++) {\n            if (visited[i] == 0 && dist[i] < minDist) {\n                minDist = dist[i];\n                u = i;\n            }\n        }\n\n        if (u == -1) {\n            break;    /* remaining vertices are unreachable */\n        }\n        visited[u] = 1;\n\n        /* Relax all edges going out of u */\n        for (j = 0; j < n; j++) {\n            if (visited[j] == 0 && cost[u][j] != INFINITY &&\n                dist[u] + cost[u][j] < dist[j]) {\n                dist[j] = dist[u] + cost[u][j];\n            }\n        }\n    }\n\n    printf(\"\\nShortest distances from vertex %d:\\n\", source);\n    printf(\"Vertex    Distance\\n\");\n    for (i = 0; i < n; i++) {\n        if (dist[i] == INFINITY) {\n            printf(\"%d         Unreachable\\n\", i);\n        } else {\n            printf(\"%d         %d\\n\", i, dist[i]);\n        }\n    }\n\n    return 0;\n}",
    "sampleOutput": "Enter input as prompted by the program, then verify the traversal, result, or transformed output shown on screen.",
    "keyPoints": [
      "Understand the core data structure used in single source shortest paths using dijkstra's algorithm.",
      "Trace insertion, deletion, or traversal operations with a small test case.",
      "Check edge cases such as empty input, end conditions, and overflow."
    ],
    "vivaQuestions": [
      {
        "question": "What data structure does this program use?",
        "answer": "It uses the data structure demonstrated by the question and applies its insertion, traversal, or search operations."
      },
      {
        "question": "What is the time complexity of the main operation?",
        "answer": "The complexity depends on the operation and data structure. Trace the implementation and identify whether it performs linear, logarithmic, or constant-time work."
      }
    ]
  }
];

export const DSA_CATEGORIES = [
  'All',
  'Stacks',
  'Queues',
  'Linked Lists',
  'Trees',
  'AVL Trees',
  'Graphs',
] as const;

export function findDsaProgramByQuestionNumber(questionNumber: number) {
  return DSA_PROGRAMS.find((program) =>
    program.questionNumbers.includes(questionNumber),
  );
}
