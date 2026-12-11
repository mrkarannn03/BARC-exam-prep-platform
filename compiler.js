// Lessons for: Compiler Design. Format: [subtopic title (must match syllabus.js), concept, example]
LESSONS.push(
["FIRST, FOLLOW and LL(1)","A predictive LL(1) parser picks a production using one lookahead token. FIRST(X) is the set of terminals that can begin strings derived from X. FOLLOW(A) is the set of terminals that can appear right after A. Left recursion and common prefixes must be removed first.","E → T E′, E′ → + T E′ | ε, T → id.\nFIRST(E) = {id}, FIRST(E′) = {+, ε}.\nFOLLOW(E) = FOLLOW(E′) = {$}, FOLLOW(T) = {+, $}."],
);
