// MASTER SYLLABUS. Format: [subject, [[topic, "subtopic; subtopic; ..."], ...]]
// A subtopic whose name matches a lesson title in content.js/content2.js gets that lesson. Others show as "coming soon".
const SYL=[
["Engineering Mathematics",[
["Discrete Mathematics","Propositional and first-order logic; Sets, relations and functions; Partial orders and lattices; Groups (basics); Counting and combinatorics; Recurrence relations"],
["Graph Theory","Connectivity, trees and spanning trees; Matching, coloring and planarity; Euler and Hamiltonian paths"],
["Linear Algebra","Matrices and determinants; Systems of linear equations; Eigenvalues and eigenvectors; LU decomposition"],
["Calculus","Limits, continuity and differentiability; Maxima and minima; Mean value theorem; Definite integrals"],
["Probability and Statistics","Basic and conditional probability; Bayes’ theorem; Random variables and expectation; Binomial, Poisson and normal distributions; Mean, median, mode and variance"]]],
["Digital Logic",[
["Number Systems and Codes","Base conversion and complements; BCD and Gray code; Overflow detection"],
["Boolean Algebra and Minimization","Boolean laws and canonical forms; K-map simplification; Logic gates and universal gates"],
["Combinational Circuits","Adders and subtractors; Multiplexers and decoders; Encoders and comparators"],
["Sequential Circuits","Latches and flip-flops; Counters and shift registers; Mealy and Moore machines"]]],
["Computer Organization",[
["Instructions and Addressing","Instruction formats; Addressing modes; RISC vs CISC"],
["ALU and Data Path","IEEE 754 single precision; Datapath and control unit; Hardwired vs microprogrammed control"],
["Pipelining","Pipeline speedup and hazards; Branch prediction and delay slots"],
["Memory Hierarchy","Direct-mapped cache address split; Set-associative and fully associative cache; Replacement and write policies; Average memory access time; Secondary storage"],
["I/O Interface","Programmed I/O and interrupts; DMA modes; I/O buses"]]],
["Programming and Data Structures",[
["C Programming","Pointer arithmetic; Arrays and strings; Storage classes and scope; Parameter passing and recursion; Structures, unions and dynamic memory; Output prediction and macros"],
["Linear Data Structures","Arrays and linked lists; Stacks and expression evaluation; Queues and circular queue"],
["Trees and Heaps","BST and AVL rotations; Tree traversals and construction; Heap and build-heap"],
["Hashing","Hash functions; Chaining and open addressing; Load factor and analysis"]]],
["Algorithms",[
["Complexity Analysis","Asymptotic notations; Master theorem; Best, worst and average case"],
["Sorting and Searching","Quick sort, merge sort and the lower bound; Heap sort, counting and radix sort; Binary search and variants"],
["Graph Algorithms","BFS and DFS; Dijkstra’s algorithm; Bellman-Ford and Floyd-Warshall; MST: Kruskal and Prim; Topological sort"],
["Design Paradigms","Greedy vs dynamic programming; Divide and conquer; Knapsack, LCS and matrix chain; Huffman coding and activity selection"],
["NP-completeness","P, NP, NP-hard and NP-complete; Standard reductions"]]],
["Theory of Computation",[
["Regular Languages","DFA, NFA and conversion; Regular expressions; DFA minimization; Pumping lemma idea"],
["Context-Free Languages","CFG, PDA and closure properties; Ambiguity and normal forms; Deterministic PDA"],
["Turing Machines and Decidability","Turing machines and variants; Decidable and undecidable problems; Rice’s theorem and reductions; Chomsky hierarchy"]]],
["Compiler Design",[
["Lexical Analysis","Tokens, lexemes and scanners; Regular expressions to lexers"],
["Parsing","FIRST, FOLLOW and LL(1); LR(0), SLR, LALR and CLR; Shift-reduce and reduce-reduce conflicts"],
["Semantic Analysis and IR","Syntax-directed translation; Three-address code and DAG; Symbol table and type checking"],
["Optimization and Runtime","Basic blocks and flow graphs; Common optimizations; Register allocation; Activation records"]]],
["Operating Systems",[
["Processes and Threads","Process states and PCB; Threads and context switching; System calls and interrupts"],
["CPU Scheduling","FCFS, SJF and SRTF; Round Robin; Priority scheduling and multilevel queues"],
["Process Synchronization","Race condition and critical section; Semaphores and producer-consumer; Monitors and classic problems; Peterson and hardware solutions"],
["Deadlock","Four conditions and Banker’s algorithm; Resource allocation graph; Detection and recovery"],
["Memory Management","Contiguous allocation and fragmentation; Paging and page tables; Segmentation; Multilevel and inverted page tables"],
["Virtual Memory","Demand paging; Page replacement and Belady’s anomaly; TLB and effective access time; Thrashing and working set"],
["Disk and File Systems","Disk scheduling: FCFS, SSTF, SCAN; File allocation methods; Directories and inodes; RAID basics"]]],
["DBMS",[
["ER and Relational Model","ER diagrams and mapping to tables; Keys and integrity constraints; Relational algebra and calculus"],
["SQL","Joins, set operations and views; GROUP BY, HAVING and nested queries; Triggers and embedded SQL"],
["Normalization","Functional dependencies and BCNF; 1NF to 3NF and decomposition; Lossless join and dependency preservation; Attribute closure and canonical cover"],
["Transactions and Concurrency","ACID and conflict serializability; View serializability and recoverability; Two-phase locking and timestamps; Deadlock in databases"],
["Indexing and File Organization","B+ tree order and height; Dense, sparse and clustered indexes; Hashing and extendible hashing"]]],
["Computer Networks",[
["Network Fundamentals","OSI and TCP/IP layers; Switching and multiplexing; Delays and throughput"],
["Data Link Layer","Framing and error detection (CRC, checksum); Sliding window protocols; Ethernet and CSMA/CD; Switches, bridges and VLAN"],
["Network Layer","Subnetting; IPv4, IPv6 and NAT; Distance vector and link state routing; ICMP, ARP and DHCP"],
["Transport Layer","TCP congestion control; TCP connection and flow control; UDP and sockets"],
["Application Layer","DNS, HTTP, SMTP and FTP; Network security basics"]]],
["Software Engineering",[
["Process Models","Waterfall, spiral and agile; Requirements and design; Coupling and cohesion"],
["Testing and Metrics","Black box and white box testing; Cyclomatic complexity; COCOMO basics"]]]
];
const LES={};LESSONS.forEach(x=>LES[x[0]]=x);
const D=SYL.map(s=>[s[0],s[1].map(t=>[t[0],t[1].split(";").map(n=>{n=n.trim();return LES[n]||[n,"",""]})])]);
