export interface SolvedStep {
  title: string;
  detail: string;
}

export interface PracticeQuestion {
  id: string;
  prompt: string;
  placeholder: string;
  acceptedAnswers: string[];
  correctAnswerDisplay: string;
  explanation: string;
}

export interface Topic {
  id: string;
  order: number;
  title: string;
  explanation: string;
  hindiFriendlyNote: string;
  formulas: string[];
  example: {
    question: string;
    steps: SolvedStep[];
    finalAnswer: string;
  };
  practiceQuestions: PracticeQuestion[];
}

export interface Unit {
  id: string;
  title: string;
  subtitle: string;
  topics: Topic[];
}

/**
 * Sample Engineering Mathematics-I units, topics, worked examples, and practice questions.
 * Clearly marked as sample MVP content; Unit 1 Topic 1 matches MathsPath-Wireframe.html.
 */
export const SAMPLE_UNITS: Unit[] = [
  {
    id: 'unit-1-differential',
    title: 'Unit 1: Differential Calculus',
    subtitle: 'Sample syllabus • Derivatives, rules, and higher-order derivatives',
    topics: [
      {
        id: 'diff-power-rule',
        order: 1,
        title: 'Power Rule of Differentiation',
        explanation:
          'To differentiate a power of x, bring the exponent down in front as a multiplier and reduce the exponent by 1. The derivative of a constant is 0, and sums or differences can be differentiated term by term.',
        hindiFriendlyNote:
          'Power (n) ko aage multiply mein lao aur power mein se 1 minus (n - 1) kar do. Kisi bhi constant number (jaise 7) ka derivative hamesha 0 hota hai.',
        formulas: [
          'd/dx (x^n) = n · x^(n - 1)',
          'd/dx (c · x^n) = c · n · x^(n - 1)',
          'd/dx (c) = 0   (where c is a constant)',
        ],
        example: {
          question: "Find f'(x) for f(x) = x³ + 2x² - 5x",
          steps: [
            {
              title: 'Differentiate the first term (x³)',
              detail: 'Bring down 3 and reduce the power by 1: x³ becomes 3x².',
            },
            {
              title: 'Differentiate the second term (2x²)',
              detail: 'Multiply 2 by 2 and reduce the power by 1: 2x² becomes 4x.',
            },
            {
              title: 'Differentiate the last term (-5x)',
              detail: 'Since d/dx(x) = 1, the term -5x becomes -5.',
            },
          ],
          finalAnswer: "f'(x) = 3x² + 4x - 5",
        },
        practiceQuestions: [
          {
            id: 'diff-power-q1',
            prompt: 'Find the derivative of f(x) = x³ + 2x² - 5x',
            placeholder: 'Type your answer, e.g. 3x^2 + 4x - 5',
            acceptedAnswers: ['3x^2+4x-5', '4x+3x^2-5', '-5+3x^2+4x'],
            correctAnswerDisplay: '3x² + 4x - 5',
            explanation:
              'Differentiate term by term: d/dx(x³) = 3x², d/dx(2x²) = 4x, and d/dx(-5x) = -5.',
          },
          {
            id: 'diff-power-q2',
            prompt: 'Find the derivative of g(x) = 4x³ - 3x² + 7',
            placeholder: 'Type your answer, e.g. 12x^2 - 6x',
            acceptedAnswers: ['12x^2-6x', '-6x+12x^2', '12x^2-6x+0'],
            correctAnswerDisplay: '12x² - 6x',
            explanation:
              'd/dx(4x³) = 12x², d/dx(-3x²) = -6x, and the derivative of the constant 7 is 0.',
          },
        ],
      },
      {
        id: 'diff-product-quotient',
        order: 2,
        title: 'Product & Quotient Rules',
        explanation:
          'When two functions of x are multiplied, differentiate one at a time while keeping the other fixed, then add the results. When dividing two functions, use the Quotient Rule.',
        hindiFriendlyNote:
          'Jab do functions multiply ho rahe hon (u · v), tab pehle ka derivative × doosra + pehla × doosre ka derivative likhte hain.',
        formulas: [
          "Product Rule: d/dx [u · v] = u'v + uv'",
          "Quotient Rule: d/dx [u / v] = (u'v - uv') / v²",
        ],
        example: {
          question: 'Differentiate y = x² · (3x + 1)',
          steps: [
            {
              title: 'Identify u and v',
              detail: 'Let u = x² and v = 3x + 1.',
            },
            {
              title: "Find u' and v'",
              detail: "u' = 2x and v' = 3.",
            },
            {
              title: "Apply u'v + uv' and simplify",
              detail: "y' = (2x)(3x + 1) + (x²)(3) = 6x² + 2x + 3x² = 9x² + 2x.",
            },
          ],
          finalAnswer: "y' = 9x² + 2x",
        },
        practiceQuestions: [
          {
            id: 'diff-pq-q1',
            prompt:
              'Using the product rule, find dy/dx for y = x · (2x + 5) in simplified form',
            placeholder: 'e.g. 4x + 5',
            acceptedAnswers: ['4x+5', '5+4x'],
            correctAnswerDisplay: '4x + 5',
            explanation:
              "Let u = x (u' = 1) and v = 2x + 5 (v' = 2). Then u'v + uv' = 1(2x + 5) + x(2) = 4x + 5.",
          },
          {
            id: 'diff-pq-q2',
            prompt:
              'Find the simplified derivative of y = (x² + 1) · 3x',
            placeholder: 'e.g. 9x^2 + 3',
            acceptedAnswers: ['9x^2+3', '3+9x^2'],
            correctAnswerDisplay: '9x² + 3',
            explanation:
              "Let u = x² + 1 (u' = 2x) and v = 3x (v' = 3). Then u'v + uv' = 2x(3x) + (x² + 1)(3) = 9x² + 3.",
          },
        ],
      },
      {
        id: 'diff-second-order',
        order: 3,
        title: 'Second-Order Derivatives',
        explanation:
          "The second-order derivative, written f''(x) or d²y/dx², is found by differentiating the first derivative f'(x) one more time.",
        hindiFriendlyNote:
          "Second derivative ka matlab hai do baar differentiate karna: pehle f'(x) nikalo, phir uska ek baar aur derivative nikalo.",
        formulas: [
          "f'(x) = dy/dx   (first derivative)",
          "f''(x) = d/dx [f'(x)] = d²y/dx²   (second derivative)",
        ],
        example: {
          question: "Find f''(x) for f(x) = 2x³ - 5x² + 4x - 1",
          steps: [
            {
              title: "Find the first derivative f'(x)",
              detail: "f'(x) = 6x² - 10x + 4.",
            },
            {
              title: "Differentiate f'(x) again",
              detail: 'd/dx(6x²) = 12x, d/dx(-10x) = -10, and d/dx(4) = 0.',
            },
          ],
          finalAnswer: "f''(x) = 12x - 10",
        },
        practiceQuestions: [
          {
            id: 'diff-second-q1',
            prompt: "Find the second derivative f''(x) of f(x) = x³ + 4x² - 2x",
            placeholder: 'e.g. 6x + 8',
            acceptedAnswers: ['6x+8', '8+6x'],
            correctAnswerDisplay: '6x + 8',
            explanation:
              "First derivative: f'(x) = 3x² + 8x - 2. Differentiating again gives f''(x) = 6x + 8.",
          },
          {
            id: 'diff-second-q2',
            prompt: 'Find d²y/dx² if y = 5x⁴ - 3x²',
            placeholder: 'e.g. 60x^2 - 6',
            acceptedAnswers: ['60x^2-6', '-6+60x^2'],
            correctAnswerDisplay: '60x² - 6',
            explanation:
              'First derivative: dy/dx = 20x³ - 6x. Differentiating again gives d²y/dx² = 60x² - 6.',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-2-matrices',
    title: 'Unit 2: Matrices & Linear Systems',
    subtitle: 'Sample syllabus • Determinants and matrix rank',
    topics: [
      {
        id: 'mat-determinant',
        order: 1,
        title: 'Determinant of a 2×2 Matrix',
        explanation:
          'The determinant is a single scalar value computed from a square matrix. If the determinant is zero, the matrix is singular and has no inverse.',
        hindiFriendlyNote:
          '2×2 matrix ka determinant nikalne ke liye main diagonal (a × d) mein se doosre diagonal (b × c) ko minus kar do.',
        formulas: [
          'det([[a, b], [c, d]]) = (a · d) - (b · c)',
          'If det(A) ≠ 0, matrix A is non-singular (invertible)',
        ],
        example: {
          question: 'Find the determinant of A = [[4, 3], [2, 5]]',
          steps: [
            {
              title: 'Multiply the main diagonal (a · d)',
              detail: '4 × 5 = 20.',
            },
            {
              title: 'Multiply the off-diagonal (b · c)',
              detail: '3 × 2 = 6.',
            },
            {
              title: 'Subtract bc from ad',
              detail: '20 - 6 = 14.',
            },
          ],
          finalAnswer: 'det(A) = 14',
        },
        practiceQuestions: [
          {
            id: 'mat-det-q1',
            prompt: 'Find the determinant of [[6, 2], [3, 4]]',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['18'],
            correctAnswerDisplay: '18',
            explanation: 'det = (6 × 4) - (2 × 3) = 24 - 6 = 18.',
          },
          {
            id: 'mat-det-q2',
            prompt: 'Find the determinant of [[5, 4], [2, 1]]',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['-3'],
            correctAnswerDisplay: '-3',
            explanation: 'det = (5 × 1) - (4 × 2) = 5 - 8 = -3.',
          },
        ],
      },
      {
        id: 'mat-rank',
        order: 2,
        title: 'Rank of a Matrix (Echelon Form)',
        explanation:
          'The rank of a matrix is the number of non-zero rows left after reducing it to row-echelon form using elementary row operations.',
        hindiFriendlyNote:
          'Row operations lagakar neeche ki rows ko zero banao; jitni non-zero rows bachengi, wahi matrix ka Rank hoga.',
        formulas: [
          'Rank(A) = number of non-zero rows in row-echelon form',
          'For an m × n matrix: Rank(A) ≤ min(m, n)',
        ],
        example: {
          question: 'Find the rank of A = [[1, 2], [2, 4]]',
          steps: [
            {
              title: 'Apply row operation R₂ → R₂ - 2R₁',
              detail: 'Row 2 becomes [2 - 2(1), 4 - 2(2)] = [0, 0].',
            },
            {
              title: 'Write the echelon matrix',
              detail: '[[1, 2], [0, 0]].',
            },
            {
              title: 'Count the non-zero rows',
              detail: 'Only 1 row has non-zero entries, so Rank(A) = 1.',
            },
          ],
          finalAnswer: 'Rank(A) = 1',
        },
        practiceQuestions: [
          {
            id: 'mat-rank-q1',
            prompt: 'Find the rank of the matrix [[1, 3], [3, 9]]',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['1'],
            correctAnswerDisplay: '1',
            explanation:
              'R₂ → R₂ - 3R₁ turns the second row into [0, 0], leaving 1 non-zero row, so Rank = 1.',
          },
          {
            id: 'mat-rank-q2',
            prompt: 'Find the rank of the 2×2 identity matrix [[1, 0], [0, 1]]',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['2'],
            correctAnswerDisplay: '2',
            explanation:
              'Both rows are non-zero in echelon form, so Rank = 2.',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-3-integral',
    title: 'Unit 3: Integral Calculus',
    subtitle: 'Sample syllabus • Basic integration and integration by parts',
    topics: [
      {
        id: 'int-power-rule',
        order: 1,
        title: 'Basic Integration & Definite Integrals',
        explanation:
          'Integration is the reverse of differentiation. To integrate xⁿ (for n ≠ -1), increase the exponent by 1 and divide by the new exponent. For a definite integral, evaluate the antiderivative at the upper and lower limits and subtract.',
        hindiFriendlyNote:
          'Integration mein power ko 1 badhao (n + 1) aur usi nayi power se divide kar do. Definite integral mein pehle upper limit rakho, phir lower limit rakh kar minus karo.',
        formulas: [
          '∫ xⁿ dx = x^(n+1) / (n + 1) + C   (n ≠ -1)',
          '∫ₐᵇ f(x) dx = F(b) - F(a)',
        ],
        example: {
          question: 'Evaluate ∫₀² (3x² + 2x) dx',
          steps: [
            {
              title: 'Integrate each term',
              detail: '∫ 3x² dx = x³ and ∫ 2x dx = x².',
            },
            {
              title: 'Evaluate at upper limit x = 2',
              detail: '2³ + 2² = 8 + 4 = 12.',
            },
            {
              title: 'Subtract value at lower limit x = 0',
              detail: '12 - (0³ + 0²) = 12.',
            },
          ],
          finalAnswer: '12',
        },
        practiceQuestions: [
          {
            id: 'int-power-q1',
            prompt: 'Evaluate the definite integral ∫₀³ 2x dx',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['9'],
            correctAnswerDisplay: '9',
            explanation:
              '∫ 2x dx = x². Evaluating from 0 to 3 gives 3² - 0² = 9.',
          },
          {
            id: 'int-power-q2',
            prompt: 'Evaluate the definite integral ∫₁² 3x² dx',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['7'],
            correctAnswerDisplay: '7',
            explanation:
              '∫ 3x² dx = x³. Evaluating from 1 to 2 gives 2³ - 1³ = 8 - 1 = 7.',
          },
        ],
      },
      {
        id: 'int-by-parts',
        order: 2,
        title: 'Integration by Parts',
        explanation:
          'Use Integration by Parts when integrating a product of two functions. Choose u using the ILATE order (Inverse, Logarithmic, Algebraic, Trigonometric, Exponential) and let the remaining factor be dv.',
        hindiFriendlyNote:
          'Do functions ke product ko integrate karne ke liye ILATE rule se pehla function (u) chuno, aur formula u·v - ∫ v du lagao.',
        formulas: [
          '∫ u dv = u · v - ∫ v du',
          'ILATE order for u: Inverse → Logarithmic → Algebraic → Trig → Exponential',
        ],
        example: {
          question: 'Evaluate ∫ x · eˣ dx',
          steps: [
            {
              title: 'Choose u and dv using ILATE',
              detail: 'Let u = x (Algebraic) and dv = eˣ dx (Exponential).',
            },
            {
              title: 'Find du and v',
              detail: 'du = dx and v = ∫ eˣ dx = eˣ.',
            },
            {
              title: 'Apply u·v - ∫ v du',
              detail: 'x·eˣ - ∫ eˣ dx = x·eˣ - eˣ + C = eˣ(x - 1) + C.',
            },
          ],
          finalAnswer: 'eˣ(x - 1) + C',
        },
        practiceQuestions: [
          {
            id: 'int-parts-q1',
            prompt: 'Evaluate the definite integral ∫₀¹ x · eˣ dx',
            placeholder: 'Enter a single number',
            acceptedAnswers: ['1'],
            correctAnswerDisplay: '1',
            explanation:
              'Using ∫ x·eˣ dx = eˣ(x - 1), evaluating from 0 to 1 gives e¹(0) - e⁰(-1) = 0 - (-1) = 1.',
          },
          {
            id: 'int-parts-q2',
            prompt:
              'In ∫ x · ln(x) dx, which term should be chosen as u according to the ILATE rule?',
            placeholder: 'e.g. x or ln(x)',
            acceptedAnswers: ['ln(x)', 'lnx', 'log(x)', 'logx'],
            correctAnswerDisplay: 'ln(x)',
            explanation:
              'In ILATE, Logarithmic (L) comes before Algebraic (A), so u = ln(x).',
          },
        ],
      },
    ],
  },
];
