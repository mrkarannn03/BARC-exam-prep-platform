// Lessons for: Engineering Mathematics. Format: [subtopic title (must match syllabus.js), concept, example]
LESSONS.push(
["Counting and combinatorics","Permutations of r from n: n!/(n−r)!. Combinations: C(n, r) = n!/(r!(n−r)!). Repeated items divide by factorials of their counts. Inclusion-exclusion corrects overlaps, and the pigeonhole principle forces a repeat.","Arrangements of MISSISSIPPI = 11! / (4!·4!·2!) = 34650.\nChoosing 3 people from 5 = C(5, 3) = 10."],
["Bayes’ theorem","P(A|B) = P(B|A) × P(A) / P(B), where P(B) comes from the total probability over all cases. It reverses a conditional probability and explains why a positive result from a rare-event test can still be mostly false.","1% of people have a disease. Test: 99% positive if diseased, 5% false positive if healthy.\nP(+) = 0.01×0.99 + 0.99×0.05 = 0.0099 + 0.0495 = 0.0594.\nP(disease | +) = 0.0099 / 0.0594 ≈ 16.7%."],
);
