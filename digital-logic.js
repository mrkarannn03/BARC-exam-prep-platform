// Lessons for: Digital Logic. Format: [subtopic title (must match syllabus.js), concept, example]
LESSONS.push(
["K-map simplification","A K-map arranges minterms in Gray-code order so adjacent cells differ by one variable. Group 1s in rectangles of size 1, 2, 4, 8… (powers of two), as large as possible, wrapping around edges. Each group drops the variables that change. Don’t-care cells can join groups when helpful.","f(A, B) = Σ m(1, 2, 3).\nGroup m2 and m3 gives A. Group m1 and m3 gives B.\nf = A + B."],
["Adders and subtractors","Half adder: sum = A⊕B, carry = A·B. Full adder: sum = A⊕B⊕Cin, carry = A·B + Cin·(A⊕B). Subtraction uses two’s complement: A − B = A + (~B) + 1.","4-bit 5 − 3: 0101 + 1100 + 1 = 10010. Drop the carry-out: 0010 = 2."],
);
