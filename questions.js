// Exit Exam Practice Portal - Comprehensive Question Bank (100 Items)
const masterQuestionBank = [
    {
        question: "Insulating materials have the function of:",
        options: [
            "Preventing a short circuit between conducting wires",
            "Conducting very large currents",
            "Storing very high currents",
            "Preventing an open circuit between the voltage source and the load"
        ],
        correct: 0
    },
    {
        question: "The main characteristics of a Darlington Amplifier are:",
        options: [
            "Low input impedance, low output impedance and low voltage gain.",
            "High input impedance, high output impedance and high current gain.",
            "Low input impedance, low output impedance and high current gain.",
            "High input impedance, low output impedance and high current gain."
        ],
        correct: 3
    },
    {
        question: "What configuration is widely preferred in cascading amplifiers?",
        options: [
            "Common Collector",
            "Common Base",
            "Common Source",
            "Common Emitter"
        ],
        correct: 3
    },
    {
        question: "Enhancement mode MOSFETs are more commonly used as:",
        options: [
            "Capacitors",
            "Buffers",
            "Resistors",
            "Switches"
        ],
        correct: 3
    },
    {
        question: "The simplified form of the Boolean expression (X + Y + XY)(X + Z) is:",
        options: [
            "XZ + Y",
            "XY + YZ",
            "X + Y + Z",
            "X + YZ"
        ],
        correct: 3
    },
    {
        question: "The forward characteristic of a diode has a slope of approximately 20mA/V at a desired point. The approximate incremental resistance of the diode is:",
        options: [
            "50 Ω",
            "350 Ω",
            "500 Ω",
            "20 Ω"
        ],
        correct: 0
    },
    {
        question: "Which component of a computer system is responsible for executing instructions and coordinating other hardware components?",
        options: [
            "RAM",
            "Hard Drive",
            "Central Processing Unit (CPU)",
            "Graphics Card"
        ],
        correct: 2
    },
    {
        question: "What is the default access modifier for class variables and methods in C++?",
        options: [
            "Public",
            "Overloaded",
            "Protected",
            "Private"
        ],
        correct: 3
    },
    {
        question: "An inductor having an inductive reactance of 43.98 Ω and a resistance of 6 Ω is connected in series with a capacitor across a 50Hz sinusoidal supply. Determine the capacitive reactance required to give the circuit power factor 0.6 lagging.",
        options: [
            "64.2 Ω",
            "36.98 Ω",
            "35.98 Ω",
            "8 Ω"
        ],
        correct: 2
    },
    {
        question: "Which among the following is an expression for electrical energy?",
        options: [
            "E = P + t",
            "(V^2 * I * t) / R",
            "(V^2 * t) / R",
            "V^2 * R * t"
        ],
        correct: 2
    },
    {
        question: "A zener diode is destroyed if it:",
        options: [
            "is reverse biased",
            "is forward biased",
            "carries more than its rated current",
            "is series connected with a resistor"
        ],
        correct: 2
    },
    {
        question: "A combinational circuit which is used to send data coming from a single source to two or more separate destinations is called as:",
        options: [
            "De-multiplexer",
            "Decoder",
            "Encoder",
            "Multiplexer"
        ],
        correct: 0
    },
    {
        question: "A computer program is a list of:",
        options: [
            "Memory addresses that contain data to be used in operation",
            "Addresses that contain program to be used in operation",
            "Addresses that contain instruction to be used in operation",
            "Instructions arranged to achieve a specific result"
        ],
        correct: 3
    },
    {
        question: "A 3 (three) variable Karnaugh map has:",
        options: [
            "Three cells",
            "Four cells",
            "Six cells",
            "Eight cells"
        ],
        correct: 3
    },
    {
        question: "A filter that passes without attenuation all frequencies up to the cut-off frequency fc and attenuates all other frequencies greater than fc is a:",
        options: [
            "High pass filter",
            "Band pass filter",
            "Band elimination filter",
            "Low pass filter"
        ],
        correct: 3
    },
    {
        question: "The output of an AND gate is HIGH when:",
        options: [
            "All inputs are LOW",
            "All inputs are HIGH",
            "No inputs are HIGH",
            "Any input is HIGH"
        ],
        correct: 1
    },
    {
        question: "Typical Voltage range representation for binary bits is known as:",
        options: [
            "Sampling",
            "Quantization",
            "Timing diagram",
            "Logic level"
        ],
        correct: 3
    },
    {
        question: "In the second-generation computers, which one of the following components was primarily used?",
        options: [
            "Vacuum tubes",
            "IC-Chips",
            "Transistors",
            "Microprocessor chips"
        ],
        correct: 2
    },
    {
        question: "The diode in which impurities are heavily doped to encourage quantum mechanical tunneling is a:",
        options: [
            "Tunnel diode",
            "Varactor diode",
            "PIN diode",
            "Standard Rectifier diode"
        ],
        correct: 0
    },
    {
        question: "Which of the following file extensions is used for a user-defined header file in C++?",
        options: [
            ".h",
            ".cpp",
            ".gcc",
            ".c++"
        ],
        correct: 0
    },
    {
        question: "Which of the following devices has the highest input resistance due to an insulated silicon dioxide gate layer?",
        options: [
            "MOSFET",
            "Diode",
            "JFET",
            "Bipolar junction transistor (BJT)"
        ],
        correct: 0
    },
    {
        question: "Calculate the minimum sampling rate to avoid aliasing (Nyquist rate) when a continuous-time signal is given by x(t) = 10*cos(200*pi*t):",
        options: [
            "400 Hz",
            "50 Hz",
            "200 Hz",
            "100 Hz"
        ],
        correct: 2
    },
    {
        question: "The process of converting a continuous-time signal into a discrete-time signal by taking snapshots at uniform intervals is called:",
        options: [
            "Quantization",
            "Demultiplexing",
            "Sampling",
            "Modulation"
        ],
        correct: 2
    },
    {
        question: "What is the largest decimal number that can be represented using 4 bits?",
        options: [
            "16",
            "4",
            "15",
            "8"
        ],
        correct: 2
    },
    {
        question: "Which one of the following represents the stream insertion operator in C++?",
        options: [
            ".",
            ":",
            "<<",
            ">>"
        ],
        correct: 2
    },
    {
        question: "Convert the binary number (1010.011)_2 to its decimal equivalent:",
        options: [
            "10.375",
            "10.3",
            "40.3",
            "40.375"
        ],
        correct: 0
    },
    {
        question: "Which of the following can be used in C++ to get the number of characters in an active string named 'str'?",
        options: [
            "str.index",
            "str text",
            "str.length()",
            "str[index]"
        ],
        correct: 2
    },
    {
        question: "An energy source forces a constant current of 2A for 10s to flow through a light bulb. If 2.3 kJ is given off in the form of light and heat energy, calculate the voltage drop across the bulb.",
        options: [
            "1.1 V",
            "1 V",
            "11.5 V",
            "115 V"
        ],
        correct: 3
    },
    {
        question: "With the positive probe of an ohmmeter placed on an NPN base, a reading between the base and the other transistor terminals should indicate:",
        options: [
            "Zero resistance",
            "High resistance",
            "Infinite resistance",
            "Low resistance"
        ],
        correct: 3
    },
    {
        question: "The BCD (Binary Coded Decimal) number representation for decimal 473 is:",
        options: [
            "010011110011",
            "110001110011",
            "010001110011",
            "111011010000"
        ],
        correct: 2
    },
    {
        question: "The schematic arrow in the symbol of a bipolar junction transistor (BJT) indicates the conventional direction of:",
        options: [
            "Donor ion current",
            "Electron current in the emitter",
            "Electron current in the collector",
            "Hole current in the emitter"
        ],
        correct: 3
    },
    {
        question: "A copper coil has a resistance of 100 ohms when its mean temperature is 0°C. Calculate the resistance of the coil when its mean temperature reaches 100°C. (Temperature coefficient of copper is 0.004041 °C^-1)",
        options: [
            "140.41 kilo-ohm",
            "140.41 ohm",
            "59.59 ohm",
            "280.82 ohm"
        ],
        correct: 1
    },
    {
        question: "When analyzing two-port networks connected in cascade, which parameters are the most mathematically convenient to use?",
        options: [
            "h-parameters",
            "y-parameters",
            "z-parameters",
            "T-parameters (ABCD)"
        ],
        correct: 3
    },
    {
        question: "For a BJT to operate stably within its typical saturation region, the base-emitter junction and the base-collector junction must be biased how, respectively?",
        options: [
            "Reverse, Forward",
            "Forward, Reverse",
            "Reverse, Reverse",
            "Forward, Forward"
        ],
        correct: 3
    },
    {
        question: "A voltage source connected in series with a resistor can be converted to an equivalent parallel current source arrangement using:",
        options: [
            "A current source in parallel with a resistor",
            "It cannot be modified",
            "A voltage source in parallel with a resistor",
            "A current source in series with a resistor"
        ],
        correct: 0
    },
    {
        question: "Which basic block of discrete-time systems requires physical memory in order to store a previous sequence input?",
        options: [
            "Unit delay",
            "Unit advance",
            "Signal multiplexer",
            "Adder"
        ],
        correct: 0
    },
    {
        question: "Nodal network analysis uses Kirchhoff's Current Law (KCL) matrix equations generally to determine unknown:",
        options: [
            "Node voltages",
            "Power values",
            "Node currents",
            "Branch resistances"
        ],
        correct: 0
    },
    {
        question: "Which of the following operators represents the logical evaluation 'AND' in C++?",
        options: [
            "&&",
            "&",
            "++",
            "||"
        ],
        correct: 0
    },
    {
        question: "How many physical PN junctions does a standard BJT contain?",
        options: [
            "Four junctions",
            "Two junctions",
            "Three junctions",
            "One junction"
        ],
        correct: 1
    },
    {
        question: "While performing a laboratory experiment on Thevenin’s theorem, the foundational first step is to:",
        options: [
            "Measure current directly through the active load",
            "Remove the load resistor entirely to calculate open-circuit voltage",
            "Short-circuit the primary voltage source",
            "Connect the load resistor firmly to the output port"
        ],
        correct: 1
    },
    {
        question: "An example of a classic computer peripheral output unit is:",
        options: [
            "The video monitor",
            "The MPU",
            "The interface adapter",
            "The address register"
        ],
        correct: 0
    },
    {
        question: "Which filter approximation type provides a flat group delay response over the passband?",
        options: [
            "Butterworth filter",
            "Elliptical filter",
            "Chebyshev filter",
            "Bessel filter"
        ],
        correct: 3
    },
    {
        question: "What will be displayed by the execution of the following code sequence: int i=0; while(i<=5){ i++; } cout << i << endl;",
        options: [
            "012345",
            "6",
            "5",
            "12345"
        ],
        correct: 1
    },
    {
        question: "In the context of standard feedback control architectures, what effect does negative feedback have on overall system bandwidth?",
        options: [
            "It decreases the bandwidth",
            "It expands the bandwidth",
            "It leaves the bandwidth completely unchanged",
            "It cuts the bandwidth to zero"
        ],
        correct: 1
    },
    {
        question: "Which device below acts strictly as a unipolar semiconductor transit device?",
        options: [
            "NPN Transistor",
            "JFET",
            "PNP Transistor",
            "UJT"
        ],
        correct: 1
    },
    {
        question: "What is the primary role of a coupling capacitor positioned between consecutive amplifier stages?",
        options: [
            "To pass DC bias and block AC signals",
            "To block DC isolation voltages and pass AC signals safely",
            "To minimize input structural impedance boundaries",
            "To step up overall operational direct currents"
        ],
        correct: 1
    },
    {
        question: "The term 'quantization noise' in communications processing refers to the distortion introduced during which stage:",
        options: [
            "Sampling high frequencies",
            "Mapping analog samples into discrete amplitude levels",
            "Filtering noise out via bandpass systems",
            "Demodulating high frequency carriers"
        ],
        correct: 1
    },
    {
        question: "In standard C++, which statement correctly allocates a dynamic integer array of size 10 dynamically via memory management pointers?",
        options: [
            "int *arr = malloc(10);",
            "int *arr = new int[10];",
            "int arr = new int(10);",
            "alloc array<int>(10);"
        ],
        correct: 1
    },
    {
        question: "The presence of a right-half plane (RHP) pole within a system's loop transfer function explicitly indicates that:",
        options: [
            "The system is completely stable",
            "The system is marginally stable",
            "The system is fundamentally unstable",
            "The system has zero phase shift responses"
        ],
        correct: 2
    },
    {
        question: "Which memory component is directly integrated inside or closest to the micro-processing unit core to provide the absolute fastest access cycles?",
        options: [
            "Main Dynamic RAM (DRAM)",
            "Flash Storage Drive",
            "Processor Registers / Cache Memory",
            "Virtual Swap Disks"
        ],
        correct: 2
    },
    {
        question: "What is the total power of a rectangular pulse of amplitude 12A spanning from t = -1 to t = 1?",
        options: [
            "0",
            "2A",
            "8A^2",
            "8"
        ],
        correct: 2
    },
    {
        question: "Find the value of the Fourier coefficient 'an' if the target function is f(x) = x - x^3 over a symmetric interval:",
        options: [
            "zero",
            "finite value",
            "infinite value",
            "cannot be found"
        ],
        correct: 0
    },
    {
        question: "Which of the following describes an ideal current source?",
        options: [
            "Zero internal resistance",
            "Infinite internal resistance",
            "Low voltage drop",
            "Variable output current"
        ],
        correct: 1
    },
    {
        question: "The boolean identity A + A'B simplifies to:",
        options: [
            "A + B",
            "A",
            "B",
            "AB"
        ],
        correct: 0
    },
    {
        question: "What type of numbering format is primarily used by digital hardware platforms to handle addressing spaces natively?",
        options: [
            "Decimal",
            "Hexadecimal",
            "Octal",
            "BCD"
        ],
        correct: 1
    },
    {
        question: "A network function has poles at s = -2 and s = -5. Its transient response will involve terms proportional to:",
        options: [
            "e^(2t) and e^(5t)",
            "e^(-2t) and e^(-5t)",
            "sin(2t) and cos(5t)",
            "t*e^(-2t)"
        ],
        correct: 1
    },
    {
        question: "The unit of magnetic flux density is:",
        options: [
            "Weber",
            "Tesla",
            "Henry",
            "Farad"
        ],
        correct: 1
    },
    {
        question: "Which programming structure represents an entry-controlled loop?",
        options: [
            "while loop",
            "do-while loop",
            "switch statement",
            "goto block"
        ],
        correct: 0
    },
    {
        question: "The open-loop gain of an ideal operational amplifier is assumed to be:",
        options: [
            "Zero",
            "100",
            "10000",
            "Infinite"
        ],
        correct: 3
    },
    {
        question: "A system is defined by y(t) = x(t-3). This system is best categorized as:",
        options: [
            "Causal",
            "Non-causal",
            "Inverted",
            "Time-varying"
        ],
        correct: 0
    },
    {
        question: "To convert a flip-flop state from 0 to 1, the required input sequence depends directly on its type. For a JK flip-flop, the inputs (J, K) must be set to:",
        options: [
            "(0, 1)",
            "(1, X)",
            "(X, 1)",
            "(0, X)"
        ],
        correct: 1
    },
    {
        question: "The output resistance of an ideal voltmeter should be:",
        options: [
            "Zero",
            "Extremely low",
            "Infinite",
            "100 ohms"
        ],
        correct: 2
    },
    {
        question: "Which layer of the OSI model handles routing paths and logical network packet forwarding?",
        options: [
            "Data Link Layer",
            "Physical Layer",
            "Network Layer",
            "Transport Layer"
        ],
        correct: 2
    },
    {
        question: "What is the decimal equivalent of the hexadecimal number 0x1A?",
        options: [
            "10",
            "26",
            "16",
            "42"
        ],
        correct: 1
    },
    {
        question: "Superposition theorem is applicable strictly to circuits that are:",
        options: [
            "Non-linear",
            "Linear and time-invariant",
            "Dynamic only",
            "Passive only"
        ],
        correct: 1
    },
    {
        question: "The primary purpose of a clock signal in synchronous sequential circuits is to:",
        options: [
            "Provide power to the gates",
            "Synchronize state transitions across elements",
            "Amplify the digital signals",
            "Clear memory buffers automatically"
        ],
        correct: 1
    },
    {
        question: "What is the main advantage of dynamic RAM (DRAM) over static RAM (SRAM)?",
        options: [
            "DRAM is much faster",
            "DRAM offers higher density and lower cost per bit",
            "DRAM does not require periodic refreshing",
            "DRAM consumes zero static power"
        ],
        correct: 1
    },
    {
        question: "The transfer function of an integrator system is represented in the s-domain as:",
        options: [
            "1/s",
            "s",
            "1/(s+1)",
            "s^2"
        ],
        correct: 0
    },
    {
        question: "In C++, which keyword is used to handle run-time errors through exceptions?",
        options: [
            "catch",
            "throw",
            "try",
            "All of the above"
        ],
        correct: 3
    },
    {
        question: "The critical path in a digital logic circuit determines its maximum:",
        options: [
            "Power consumption",
            "Operating frequency",
            "Voltage tolerance",
            "Fan-out capability"
        ],
        correct: 1
    },
    {
        question: "A high-pass filter can be converted into a band-pass filter by cascading it with a:",
        options: [
            "Low-pass filter",
            "Another high-pass filter",
            "Band-reject filter",
            "Gain amplifier"
        ],
        correct: 0
    },
    {
        question: "What is the function of a commutator in a DC machine?",
        options: [
            "To reduce friction losses",
            "To convert AC induced voltage to DC at the brushes",
            "To regulate input fields",
            "To provide dynamic braking"
        ],
        correct: 1
    },
    {
        question: "The resonant frequency of a series RLC circuit is given by the expression:",
        options: [
            "1 / (2 * pi * sqrt(L * C))",
            "2 * pi * sqrt(L * C)",
            "1 / (L * C)",
            "sqrt(L / C)"
        ],
        correct: 0
    },
    {
        question: "Which of the following devices exhibits a negative resistance region in its operating curve?",
        options: [
            "Zener diode",
            "Tunnel diode",
            "LED",
            "Schottky diode"
        ],
        correct: 1
    },
    {
        question: "The pointer type that stores the absolute base address of a structure block in memory is called a:",
        options: [
            "Base pointer",
            "Null pointer",
            "Void pointer",
            "Dangling pointer"
        ],
        correct: 0
    },
    {
        question: "What is the efficiency of an ideal transformer?",
        options: [
            "50%",
            "75%",
            "90%",
            "100%"
        ],
        correct: 3
    },
    {
        question: "A stable linear system must have all its transfer function poles located inside which region of the complex s-plane?",
        options: [
            "Right-half plane",
            "Left-half plane",
            "On the imaginary axis exclusively",
            "Inside a unit circle centered at the origin"
        ],
        correct: 1
    },
    {
        question: "Which modulation technique is least susceptible to atmospheric noise interference?",
        options: [
            "Amplitude Modulation (AM)",
            "Frequency Modulation (FM)",
            "Phase Modulation (PM)",
            "Pulse Width Modulation (PWM)"
        ],
        correct: 1
    },
    {
        question: "The standard word size of a system processing data 4 bytes at a time is:",
        options: [
            "8 bits",
            "16 bits",
            "32 bits",
            "64 bits"
        ],
        correct: 2
    },
    {
        question: "What is the output of an exclusive-OR (XOR) gate if its two inputs are identical?",
        options: [
            "Always LOW (0)",
            "Always HIGH (1)",
            "Matches the input state",
            "Unpredictable state"
        ],
        correct: 0
    },
    {
        question: "The process of wrapping data values and operational methods together inside a single class object block in C++ is called:",
        options: [
            "Polymorphism",
            "Inheritance",
            "Encapsulation",
            "Abstraction"
        ],
        correct: 2
    },
    {
        question: "In an N-type semiconductor material, the majority charge carriers are:",
        options: [
            "Holes",
            "Electrons",
            "Positive ions",
            "Valence bonds"
        ],
        correct: 1
    },
    {
        question: "The parameter that determines an amplifier's ability to reject common-mode noise signals is the:",
        options: [
            "Slew rate",
            "CMRR",
            "Input offset voltage",
            "Open-loop gain"
        ],
        correct: 1
    },
    {
        question: "What does the instruction register (IR) hold in a microprocessing architecture?",
        options: [
            "The address of the next executable block",
            "The decoded execution operands",
            "The binary instruction currently being decoded or executed",
            "The state flags of the arithmetic unit"
        ],
        correct: 2
    },
    {
        question: "The maximum power transfer theorem states that peak power is delivered to a load when load resistance equals:",
        options: [
            "Zero",
            "The internal source resistance",
            "Infinite resistance",
            "Half of source resistance"
        ],
        correct: 1
    },
    {
        question: "Which sampling technique preserves maximum information with minimum data points?",
        options: [
            "Nyquist rate sampling",
            "Over-sampling",
            "Under-sampling",
            "Aliased sampling"
        ],
        correct: 0
    },
    {
        question: "The condition for a system to be memoryless is that its current output depends exclusively on:",
        options: [
            "Past inputs",
            "Future inputs",
            "Current inputs only",
            "Both past and current inputs"
        ],
        correct: 2
    },
    {
        question: "Which network parameter matrix represents short-circuit parameters?",
        options: [
            "Z-parameters",
            "Y-parameters",
            "H-parameters",
            "ABCD parameters"
        ],
        correct: 1
    },
    {
        question: "The default return type of a C++ main execution function is always defined as:",
        options: [
            "void",
            "double",
            "int",
            "char"
        ],
        correct: 2
    },
    {
        question: "What type of diode configuration is used to protect sensitive integrated circuits from inductive high-voltage spikes?",
        options: [
            "Flyback / Freewheeling diode",
            "Varactor diode",
            "Tunnel diode",
            "Photodiode"
        ],
        correct: 0
    },
    {
        question: "The bandwidth of an ideal tuned circuit is equal to:",
        options: [
            "Zero",
            "Infinite",
            "The center frequency",
            "Determined by the Q factor"
        ],
        correct: 0
    },
    {
        question: "Which transmission medium offers the absolute highest bandwidth capacity and immunity to electromagnetic fields?",
        options: [
            "Coaxial Cable",
            "Twisted Pair Shielded Line",
            "Fiber Optic Cable",
            "Satellite Wireless Link"
        ],
        correct: 2
    },
    {
        question: "The binary equivalent of the decimal number 25 is:",
        options: [
            "11001",
            "10101",
            "11100",
            "10011"
        ],
        correct: 0
    },
    {
        question: "Which logic gate is known as a universal gate because any logical function can be derived from it?",
        options: [
            "AND gate",
            "NAND gate",
            "XOR gate",
            "OR gate"
        ],
        correct: 1
    },
    {
        question: "The steady-state error of a system to a step input can be driven to zero by introducing which type of control element?",
        options: [
            "Proportional component",
            "Derivative component",
            "Integral component",
            "Attenuator pad"
        ],
        correct: 2
    },
    {
        question: "What is the primary function of a zener diode when placed in a parallel loop layout across a load?",
        options: [
            "Current amplification",
            "Voltage regulation",
            "Signal demodulation",
            "Frequency multiplication"
        ],
        correct: 1
    },
    {
        question: "In C++, the memory address location of an active variable can be directly accessed using which unary symbol operator?",
        options: [
            "*",
            "&",
            "->",
            "#"
        ],
        correct: 1
    },
    {
        question: "The time required for a step response pulse to transition from 10% to 90% of its final stable amplitude is called:",
        options: [
            "Delay time",
            "Rise time",
            "Settling time",
            "Peak time"
        ],
        correct: 1
    },
    {
        question: "What is the output value of the following logical circuit logic check: A or B, combined with an AND gate to NOT C?",
        options: [
            "The OR of A and B, AND with NOT C",
            "The OR of A and C, AND with NOT B",
            "The AND of A and B",
            "The AND of A, B, and C"
        ],
        correct: 0
    },


    {
        question: "A network has a transfer function H(s) = s / (s^2 + 3s + 2). What type of filtering characteristic does this system display?",
        options: [
            "Low-pass filter",
            "High-pass filter",
            "Band-pass filter",
            "Band-reject filter"
        ],
        correct: 2
    },
    {
        question: "Which binary logic circuit represents a classic data routing selector that switches multiple line inputs into a single shared output channel?",
        options: [
            "Decoder",
            "Multiplexer (MUX)",
            "Demultiplexer (DEMUX)",
            "Priority Encoder"
        ],
        correct: 1
    },
    {
        question: "In standard frequency modulation (FM), the total index of modulation determines which parameter directly?",
        options: [
            "The carrier phase angle exclusively",
            "The absolute peak amplitude variation",
            "The required transmission bandwidth via Carson's Rule",
            "The baseband quantization noise floor"
        ],
        correct: 2
    },
    {
        question: "What is the primary operational issue caused by selecting an excessively low sampling rate below the Nyquist threshold?",
        options: [
            "Thermal noise floor rise",
            "Aliasing distortion",
            "Phase inversion",
            "Quantization clamping"
        ],
        correct: 1
    },
    {
        question: "The thermal runtime noise generated across any standard static ohmic resistance is fundamentally classified as:",
        options: [
            "Flicker Noise",
            "Shot Noise",
            "Johnson-Nyquist (White) Noise",
            "Crosstalk Intermodulation"
        ],
        correct: 2
    },
    {
        question: "Which layer of the standard ISO-OSI reference model handles framing synchronization, error detection, and physical MAC addressing loops?",
        options: [
            "Physical Layer",
            "Data Link Layer",
            "Network Layer",
            "Transport Layer"
        ],
        correct: 1
    },
    {
        question: "In C++, a variable that is explicitly declared with the 'static' storage class modifier inside a function will:",
        options: [
            "Be reallocated on the stack every time the function is invoked",
            "Retain its terminal value between consecutive function execution calls",
            "Be completely immutable and throw a compilation fault if written to",
            "Be accessible globally by any external source file object"
        ],
        correct: 1
    },
    {
        question: "What type of fundamental semiconductor behavior is heavily leveraged to establish the voltage stabilization zone of a standard Zener Diode?",
        options: [
            "Forward-bias diffusion current",
            "Reverse-bias avalanche and Zener breakdown",
            "High-frequency barrier capacitance variation",
            "Quantum mechanical tunneling under forward bias"
        ],
        correct: 1
    },
    {
        question: "A high-performance operational amplifier possesses an ideal Common-Mode Rejection Ratio (CMRR) equal to:",
        options: [
            "Zero",
            "Unity (1)",
            "Infinite",
            "Dependent entirely on the internal load resistor"
        ],
        correct: 2
    },
    {
        question: "The system response equation y[n] = n * x[n] is mathematically evaluated as:",
        options: [
            "Time-invariant and linear",
            "Time-varying and linear",
            "Time-invariant and non-linear",
            "Time-varying and non-linear"
        ],
        correct: 1
    },
    {
        question: "Which memory allocation space handles variables created dynamically at runtime via the 'new' operator keyword in C++?",
        options: [
            "The Stack",
            "The Heap",
            "Global Data segment",
            "Code section"
        ],
        correct: 1
    },
    {
        question: "The definitive criterion stating that a system is BIBO (Bounded-Input Bounded-Output) stable requires its impulse response to be:",
        options: [
            "Absolutely integrable or absolutely summable",
            "Strictly increasing over the time horizon",
            "Equal to zero for all negative time parameters",
            "Completely periodic"
        ],
        correct: 0
    },
    {
        question: "What is the decimal equivalent value of the unsigned binary string 110101?",
        options: [
            "43",
            "53",
            "27",
            "35"
        ],
        correct: 1
    },
    {
        question: "An alternating current circuit contains an active voltage source in series with a 10 ohm resistor and a 10 ohm inductive reactance. What is the total phase angle of the current relative to the voltage source?",
        options: [
            "0 degrees",
            "45 degrees lagging",
            "45 degrees leading",
            "90 degrees lagging"
        ],
        correct: 1
    },
    {
        question: "Which structural element is added to a standard state-space block diagram model to translate second-order differential conditions natively?",
        options: [
            "Differentiators",
            "Integrators",
            "Summing node matrices",
            "Multiplexed feedback loops"
        ],
        correct: 1
    },
    {
        question: "The distinct logic gate that provides a HIGH output only when its total set of active inputs are strictly asymmetrical or mismatched is:",
        options: [
            "NAND gate",
            "NOR gate",
            "XOR gate",
            "XNOR gate"
        ],
        correct: 2
    },
    {
        question: "In digital communications systems, the main advantage of Differential Phase Shift Keying (DPSK) over coherent PSK is:",
        options: [
            "Significantly lower probability of bit error rates",
            "Elimination of the need for complex synchronous carrier recovery tracking at the receiver",
            "Drastic reduction in required channel spectrum bandwidth",
            "Complete immunity to inter-symbol interference"
        ],
        correct: 1
    },
    {
        question: "What pattern layout is generated on a Karnaugh Map when plotting adjacent minterms that allow systematic simplification?",
        options: [
            "A chess board grid",
            "Logical adjacency grouped in powers of two",
            "Linear concentric circles",
            "Diagonal symmetry pairings"
        ],
        correct: 1
    },
    {
        question: "The specific operational region where a Bipolar Junction Transistor acts as a stable constant-current linear amplifier source is the:",
        options: [
            "Saturation Region",
            "Cutoff Region",
            "Active Region",
            "Breakdown Region"
        ],
        correct: 2
    },
    {
        question: "Which programming keyword in C++ immediately breaks out from a running loop context or a nested switch block?",
        options: [
            "continue",
            "return",
            "break",
            "exit"
        ],
        correct: 2
    },
    {
        question: "What is the specific angular relationship between the primary voltage and current vectors inside an ideal purely capacitive circuit load?",
        options: [
            "Current leads voltage by 90 degrees",
            "Voltage leads current by 90 degrees",
            "Current and voltage are perfectly in-phase",
            "Current leads voltage by 180 degrees"
        ],
        correct: 0
    },
    {
        question: "The direct mathematical tool utilized to convert discrete-time sequences into a continuous complex frequency domain model is the:",
        options: [
            "Laplace Transform",
            "Z-Transform",
            "Continuous Fourier Integral",
            "Discrete Fourier Transform (DFT)"
        ],
        correct: 1
    },
    {
        question: "A specific combinational network converts an input binary string into an equivalent Gray code. What is the fundamental property of Gray code?",
        options: [
            "It uses a base-12 arithmetic model",
            "Consecutive values change by only one bit position at a time",
            "It is highly optimized for complex floating-point division",
            "It represents error-correcting parity sequences naturally"
        ],
        correct: 1
    },
    {
        question: "What does the specific acronym 'RISC' represent inside modern microprocessor architecture design fields?",
        options: [
            "Rotational Instruction Set Computer",
            "Reduced Instruction Set Computer",
            "Random Integrated System Core",
            "Refactored Inline Storage Controller"
        ],
        correct: 1
    },
    {
        question: "The mathematical theorem that proves any arbitrary closed loop electrical network satisfies the law of conservation of power at every instant is:",
        options: [
            "Tellegen's Theorem",
            "Norton's Theorem",
            "Millman's Theorem",
            "Reciprocity Theorem"
        ],
        correct: 0
    },
    {
        question: "Which circuit component blocks DC bias currents entirely while allowing AC signaling components to pass unattenuated?",
        options: [
            "Inductor",
            "Capacitor",
            "Resistor",
            "Transformer"
        ],
        correct: 1
    },
    {
        question: "The type of semiconductor diode designed specifically to present a highly controllable, voltage-variable junction capacitance is the:",
        options: [
            "Schottky Diode",
            "Varactor Diode",
            "Tunnel Diode",
            "PIN Diode"
        ],
        correct: 1
    },
    {
        question: "In object-oriented programming paradigms, what mechanism permits a derived subclass to redefine a method implementation inherited from a parent class?",
        options: [
            "Method Overriding",
            "Data Encapsulation",
            "Structural Operator Overloading",
            "Static Constructor Binding"
        ],
        correct: 0
    },
    {
        question: "What is the primary role of an assembly linker tool during the code building compilation lifecycle?",
        options: [
            "Translating source text blocks into machine binary assembly strings",
            "Combining disparate object code modules and resolving symbol address references into a single executable",
            "Parsing logical loops for dynamic execution debugging",
            "Optimizing variable stack spacing footprints"
        ],
        correct: 1
    },
    {
        question: "The distinct point within a transistor circuit design where the direct current operating values of Vce and Ic settle is termed the:",
        options: [
            "Saturation Limit",
            "Quiescent Point (Q-Point)",
            "Cutoff Boundary",
            "Breakdown Coordinate"
        ],
        correct: 1
    },
    {
        question: "What specific parameter indicates the speed limitation of an operational amplifier when handling large-signal voltage step transitions?",
        options: [
            "Gain-Bandwidth Product",
            "Slew Rate",
            "Input Offset Current",
            "Output Admittance"
        ],
        correct: 1
    },
    {
        question: "A causal linear time-invariant system has a transfer function pole located at s = +1.2. This system is:",
        options: [
            "Stable",
            "Unstable",
            "Marginally Stable",
            "Memoryless"
        ],
        correct: 1
    },
    {
        question: "Which mathematical series expansively models completely periodic signals via infinite linear combinations of harmonically related sines and cosines?",
        options: [
            "Taylor Series",
            "Fourier Series",
            "Maclaurin Series",
            "Power Series"
        ],
        correct: 1
    },
    {
        question: "The distinct routing device that reads the destination logical IP address of incoming data packets to chart their next transmission hop is a:",
        options: [
            "Network Hub",
            "Layer 2 Switch",
            "Network Router",
            "Physical Repeater"
        ],
        correct: 2
    },
    {
        question: "What is the base-10 value of the standard hexadecimal number 0xFF?",
        options: [
            "128",
            "256",
            "255",
            "100"
        ],
        correct: 2
    },
    {
        question: "The fundamental property of a linear time-invariant system that guarantees scaling the input by a scalar value scales the output by that exact same scalar is:",
        options: [
            "Superposition",
            "Homogeneity",
            "Causality",
            "Shift-Invariance"
        ],
        correct: 1
    },
    {
        question: "Which sequential digital logic block stores a single bit of state synchronously based on a controlling clock edge transition?",
        options: [
            "Multiplexer",
            "Flip-Flop",
            "Decoder",
            "Priority Encoder"
        ],
        correct: 1
    },
    {
        question: "The phenomenon where high frequency currents concentrate heavily along the outermost perimeter of a conductor rather than deep inside its core is:",
        options: [
            "Proximity Effect",
            "Skin Effect",
            "Corona Discharge",
            "Hall Effect"
        ],
        correct: 1
    },
    {
        question: "What is the primary benefit of deploying a full-bridge rectifier configuration over a basic half-wave layout?",
        options: [
            "Complete elimination of output voltage ripple components",
            "Higher rectification efficiency and structural utilization of both half-cycles",
            "Lower diode reverse voltage requirements",
            "Total removal of the step-down matching transformer"
        ],
        correct: 1
    },
    {
        question: "In C++, the keyword used to declare a block of memory whose value remains completely fixed and unalterable throughout runtime execution is:",
        options: [
            "volatile",
            "static",
            "const",
            "mutable"
        ],
        correct: 2
    },
    {
        question: "The operational parameter that defines the ratio of an ideal amplifier's differential-mode voltage gain to its common-mode voltage gain is the:",
        options: [
            "Power Supply Rejection Ratio (PSRR)",
            "Common-Mode Rejection Ratio (CMRR)",
            "Open-Loop Amplification Factor",
            "Slew Distortion Index"
        ],
        correct: 1
    },
    {
        question: "What structural method serves as the core destructor identifier syntax within any standard C++ class?",
        options: [
            "The class name prefaced with a tilde symbol (~)",
            "The delete operator function call",
            "A void function explicitly named 'destroy'",
            "An overloaded free method"
        ],
        correct: 0
    },
    {
        question: "The specific circuit network theorem that reduces any complex active layout down to a single parallel current source hooked alongside a single parallel resistor is:",
        options: [
            "Thevenin's Theorem",
            "Norton's Theorem",
            "Maximum Power Theorem",
            "Millman's Theorem"
        ],
        correct: 1
    },
    {
        question: "What behavior pattern does the frequency response curve of an ideal Chebyshev Type I filter demonstrate?",
        options: [
            "Completely flat responses across both the passband and stopband zones",
            "Equiripple oscillations limited strictly inside the passband region",
            "Equiripple oscillations limited strictly inside the stopband region",
            "A completely linear monotonic decay slope across all frequencies"
        ],
        correct: 1
    },
    {
        question: "Which network parameter representation relates input and output variables explicitly by modeling input voltage and output current alongside input current and output voltage?",
        options: [
            "Impedance Parameters (Z)",
            "Admittance Parameters (Y)",
            "Hybrid Parameters (h)",
            "Transmission Parameters (ABCD)"
        ],
        correct: 2
    },
    {
        question: "The basic unit of electrical capacitance is defined internationally as the:",
        options: [
            "Henry",
            "Farad",
            "Coulomb",
            "Ohm"
        ],
        correct: 1
    },
    {
        question: "In standard computer architecture paradigms, what dedicated subsystem handles memory read/write tracking without loading the primary CPU core?",
        options: [
            "ALU execution block",
            "Direct Memory Access (DMA) Controller",
            "Interrupt Vector Handler",
            "Instruction Cache Buffer"
        ],
        correct: 1
    },
    {
        question: "The mathematical operator that shifts a time-domain function into its corresponding complex s-plane continuous system representation is the:",
        options: [
            "Fourier Transform",
            "Laplace Transform",
            "Z-Transform",
            "Hilbert Transform"
        ],
        correct: 1
    },
    {
        question: "What is the primary role played by the thermal heat sink attached directly to power electronics semiconductor modules?",
        options: [
            "To maximize input forward bias currents",
            "To dissipate destructive internal junction heat into the ambient environment",
            "To provide electrical isolation from ground planes",
            "To dampen high-frequency inductive voltage ringing"
        ],
        correct: 1
    },
    {
        question: "A digital system configuration tracks states where inputs are evaluated at discrete instants regulated strictly by an external master oscillator. This architecture is defined as a:",
        options: [
            "Asynchronous sequential circuit",
            "Synchronous sequential circuit",
            "Combinational processing block",
            "Linear time-varying analog plant"
        ],
        correct: 1
    },

    {
        question: "Which of the following describes the core functionality of a basic step-down buck converter?",
        options: [
            "It lowers the input DC voltage while increasing the output current",
            "It converts low voltage AC signals directly to high voltage DC",
            "It increases the input DC voltage while reducing output current",
            "It acts as a bidirectional constant current source"
        ],
        correct: 0
    },
    {
        question: "In standard cellular network architectures, the primary mechanism used to mitigate co-channel interference while expanding capacity is:",
        options: [
            "Increasing the height of all transmitter towers uniformly",
            "Frequency reuse among geographically separated cells",
            "Switching completely to amplitude modulation schemes",
            "Using omnidirectional antennas at maximum power limits"
        ],
        correct: 1
    },
    {
        question: "A digital signal processing system uses a Window function primarily to reduce which effect when truncating infinite impulse responses?",
        options: [
            "Quantization distortion noise",
            "Gibbs phenomenon / spectral leakage",
            "Aliasing foldback frequencies",
            "Thermal phase noise jitter"
        ],
        correct: 1
    },
    {
        question: "What is the primary architectural purpose of utilizing a master-slave configuration in flip-flop circuit design?",
        options: [
            "To maximize the overall propagation delay through the logic",
            "To eliminate the race-around condition present in edge-triggered elements",
            "To completely remove the requirement of an external clock signal",
            "To step down the static voltage supply levels inside the cell"
        ],
        correct: 1
    },
    {
        question: "In C++, which keyword is explicitly deployed to establish an inheritance relationship that permits access to base components only within the family hierarchy?",
        options: [
            "public",
            "private",
            "protected",
            "friend"
        ],
        correct: 2
    },
    {
        question: "The definitive mathematical relationship between the bandwidth (B) of a noisy channel and its absolute maximum error-free channel capacity (C) is given by:",
        options: [
            "The Nyquist Rate Theorem",
            "The Shannon-Hartley Theorem",
            "The Carson Bandwidth Formula",
            "The Parseval Energy Identity"
        ],
        correct: 1
    },
    {
        question: "Which component inside a basic heterodyne radio receiver mixes the incoming high frequency signal with a locally generated frequency to produce an Intermediate Frequency (IF)?",
        options: [
            "The Envelope Detector",
            "The Mixer stage",
            "The Power Amplifier",
            "The Low-Pass Filter"
        ],
        correct: 1
    },
    {
        question: "A system has a characteristic equation given by s^2 + 4s + 13 = 0. How is this system's transient damping behavior classified?",
        options: [
            "Critically damped",
            "Overdamped",
            "Underdamped",
            "Undamped"
        ],
        correct: 2
    },
    {
        question: "Which digital access technology separates multiple users on a single transmission channel by allocating distinct, unique orthogonal binary code sequences to each station?",
        options: [
            "FDMA",
            "TDMA",
            "CDMA",
            "SDMA"
        ],
        correct: 2
    },
    {
        question: "What is the main operating condition required to achieve maximum efficiency in a standard AC induction motor?",
        options: [
            "Operating at zero slip conditions",
            "Running with minimal rotor copper losses close to synchronous speed",
            "Maximizing the stator leakage reactance fields",
            "Using a purely capacitive supply network"
        ],
        correct: 1
    },
    {
        question: "The logic expression Y = A'B + AB' defines which fundamental binary mathematical operation?",
        options: [
            "Modulo-2 addition (Half Adder Sum)",
            "Logical product subtraction",
            "Binary dynamic division",
            "Two's complement inversion tracking"
        ],
        correct: 0
    },
    {
        question: "Which internet protocols operate at the standard Transport Layer (Layer 4) of the TCP/IP network model?",
        options: [
            "IP and ICMP",
            "TCP and UDP",
            "HTTP and FTP",
            "ARP and RARP"
        ],
        correct: 1
    },
    {
        question: "The foundational physical principle that states an electromotive force is induced in a circuit whenever the surrounding magnetic flux linkages change over time is:",
        options: [
            "Ampere's Law",
            "Faraday's Law of Electromagnetic Induction",
            "Gauss's Flux Theorem",
            "Lenz's Law of Reactive Force"
        ],
        correct: 1
    },
    {
        question: "What is the primary drawback of using a basic non-recursive Finite Impulse Response (FIR) filter over an Infinite Impulse Response (IIR) filter?",
        options: [
            "FIR filters are fundamentally unstable networks",
            "FIR filters require significantly higher computational orders to match sharp cutoff slopes",
            "FIR filters cannot provide completely linear phase characteristics",
            "FIR filters always introduce severe non-linear phase distortions"
        ],
        correct: 1
    },
    {
        question: "In C++, dynamic memory tracking blocks that allocate arrays must be cleanly released to avoid leaks using which syntax form?",
        options: [
            "delete arr;",
            "free(arr);",
            "delete[] arr;",
            "drop arr;"
        ],
        correct: 2
    },
    {
        question: "The specific operational state where an operational amplifier's output reaches its absolute maximum limit based on the power rails is called:",
        options: [
            "Linear dynamic range",
            "Saturation state",
            "Common-mode lockup",
            "Open-circuit cutoff"
        ],
        correct: 1
    },
    {
        question: "Which component of a standard phase-locked loop (PLL) generates an output AC frequency proportional to an input DC error voltage level?",
        options: [
            "Phase Detector",
            "Loop Low-Pass Filter",
            "Voltage-Controlled Oscillator (VCO)",
            "Frequency Divider Matrix"
        ],
        correct: 2
    },
    {
        question: "The Boolean simplification theorem that allows breaking an entire long inversion bar across variables by swapping the internal operators is:",
        options: [
            "De Morgan's Laws",
            "The Consensus Theorem",
            "The Distributive Identity",
            "Shannon's Expansion Property"
        ],
        correct: 0
    },
    {
        question: "What parameter defines the absolute maximum data throughput capacity of an optical fiber channel without signal degradation?",
        options: [
            "The physical core diameter size",
            "Chromatic dispersion limits and modal bandwidth constraints",
            "The total sheath insulation thickness",
            "The external cladding refractive angle constant"
        ],
        correct: 1
    },
    {
        question: "A causal discrete system is modeled via the transfer function H(z) = 1 / (1 - 0.5z^-1). Where is its pole located inside the complex z-plane?",
        options: [
            "z = -0.5",
            "z = +0.5",
            "z = +1.0",
            "z = 0"
        ],
        correct: 1
    },
    {
        question: "Which hardware addressing convention uniquely identifies a physical network interface card (NIC) globally at the factory level?",
        options: [
            "IPv4 Logical Address",
            "MAC Physical Address",
            "Subnet Routing Mask",
            "Port Socket Number"
        ],
        correct: 1
    },
    {
        question: "The primary purpose of adding a small emitter resistor in a standard common-emitter BJT amplifier circuit is to:",
        options: [
            "Maximize the total voltage amplification gain",
            "Provide negative feedback stabilization against temperature-driven beta tracking variants",
            "Minimize the overall input impedance limits",
            "Eliminate the need for base biasing connections"
        ],
        correct: 1
    },
    {
        question: "What type of data structures manage function calls, stack frames, and automatic local variables using a Last-In, First-Out (LIFO) access pattern?",
        options: [
            "Queue Structures",
            "Stack Frame Modules",
            "Binary Tree Nodes",
            "Linked Reference Nodes"
        ],
        correct: 1
    },
    {
        question: "The frequency at which the total inductive reactance of a circuit perfectly cancels out its total capacitive reactance is termed the:",
        options: [
            "Cutoff Frequency",
            "Resonant Frequency",
            "Sampling Frequency",
            "Nyquist Limit"
        ],
        correct: 1
    },
    {
        question: "Which semiconductor device acts as a bidirectional controlled switch that can trigger conduction across both halves of an AC wave lifecycle?",
        options: [
            "SCR (Silicon Controlled Rectifier)",
            "TRIAC",
            "DIAC",
            "GTO Thyristor"
        ],
        correct: 1
    },
    {
        question: "In C++, a class method that is prefaced with the keyword 'virtual' explicitly tells the compiler to:",
        options: [
            "Optimize the method for fast static execution compilation loops",
            "Enable dynamic runtime binding / polymorphism for overriding subclasses",
            "Hide the method completely from any outside visibility scopes",
            "Allocate the method variables directly into the hardware cache registers"
        ],
        correct: 1
    },
    {
        question: "The parameter that evaluates a directional antenna's capability to focus radiated power into a targeted geographic sector relative to an isotropic source is:",
        options: [
            "Antenna Impedance Match",
            "Antenna Gain / Directivity Index",
            "Radiation Efficiency Ratio",
            "Effective Aperture Footprint"
        ],
        correct: 1
    },
    {
        question: "A basic second-order system has a damping ratio zeta = 0. How does its output react to an ideal step input command?",
        options: [
            "It settles instantly into its final position with zero overshoot",
            "It exhibits sustained, non-decaying sinusoidal oscillations at its natural frequency",
            "It grows exponentially toward positive infinity",
            "It decades exponentially following a fixed time constant parameter"
        ],
        correct: 1
    },
    {
        question: "Which component inside a switching regulator circuit stores energy during the active switch lifecycle to smoothly release it during off states?",
        options: [
            "The Power MOSFET",
            "The Inductor and Output Filter Capacitor combination",
            "The Feedback Error Zener Diode",
            "The Input Bleeder Resistor"
        ],
        correct: 1
    },
    {
        question: "What is the standard base-16 representation for the decimal integer value 42?",
        options: [
            "0x2A",
            "0x3B",
            "0x42",
            "0x1C"
        ],
        correct: 0
    },
    {
        question: "The specific network configuration analysis method that relies on assigning closed circulating current variables to independent circuit loops is called:",
        options: [
            "Nodal Voltage Analysis",
            "Mesh Current Analysis",
            "Thevenin Equivalent Profiling",
            "Superposition Partitioning"
        ],
        correct: 1
    },
    {
        question: "Which error type occurs in digital communication loops when overlapping pulse shapes bleed across neighboring time slots due to bandlimiting channels?",
        options: [
            "Quantization Noise Saturation",
            "Inter-Symbol Interference (ISI)",
            "Thermal Frequency Jitter",
            "Cross-Polarization Attenuation"
        ],
        correct: 1
    },
    {
        question: "The primary operational rule governing the input nodes of an ideal operational amplifier operating under a stable negative feedback tracking loop is:",
        options: [
            "The input currents are infinite and the differential input voltage is high",
            "The input currents are zero and the differential input voltage is zero",
            "The inputs source large balancing voltages directly from power rails",
            "The inputs present zero impedance directly to ground reference planes"
        ],
        correct: 1
    },
    {
        question: "In C++, the process of defining multiple functions inside the exact same scope sharing a name but possessing different parameter signature configurations is:",
        options: [
            "Function Overriding",
            "Function Overloading",
            "Dynamic Class Binding",
            "Structural Encapsulation Parsing"
        ],
        correct: 1
    },
    {
        question: "What type of transmission line layout uses a flat, centered conductor positioned between two broad, flat parallel ground reference planes?",
        options: [
            "Microstrip Line",
            "Stripline",
            "Coaxial Waveguide",
            "Twisted Open-Wire Pair"
        ],
        correct: 1
    },
    {
        question: "The direct mathematical correlation between the time-domain convolution of two independent signals and their respective frequency-domain representations is that convolution transforms directly into:",
        options: [
            "Algebraic addition",
            "Algebraic multiplication",
            "Complex differentiation",
            "Integral division"
        ],
        correct: 1
    },
    {
        question: "Which sequential logic building block tracks a progression of binary states upon every incoming clock pulse command?",
        options: [
            "Digital Counter / Shift Register",
            "Data Demultiplexer",
            "Combinational Priority Decoder",
            "Static Mask ROM Unit"
        ],
        correct: 0
    },
    {
        question: "The distinct parameter that measures an electrical system's effectiveness in transmitting real active power to a load relative to total apparent power is the:",
        options: [
            "Reactive Factor Index",
            "Power Factor (cos phi)",
            "Impedance Ratio Profile",
            "Admittance Angle Magnitude"
        ],
        correct: 1
    },
    {
        question: "What is the primary physical reason for selecting an n-channel MOSFET over a p-channel MOSFET for high-speed switching applications?",
        options: [
            "N-channel devices require higher gate driving threshold voltages",
            "Electron mobility in silicon is significantly higher than hole mobility",
            "P-channel devices are susceptible to permanent avalanche breakdowns",
            "N-channel structures present much larger static footprints"
        ],
        correct: 1
    },
    {
        question: "In database management logic, the process of structuring schemas to systematically remove data redundancy and eliminate update anomalies is called:",
        options: [
            "Indexing",
            "Normalization",
            "Compilation",
            "Aggregation"
        ],
        correct: 1
    },
    {
        question: "The mathematical theorem that converts a volume integral evaluating divergence across a field down into a closed surface boundary integral is:",
        options: [
            "Stokes' Theorem",
            "Divergence (Gauss's) Theorem",
            "Green's Identites",
            "Maxwell's Amperian Reduction"
        ],
        correct: 1
    },
    {
        question: "Which transmission technique changes the relative step phase tracking of a high-frequency carrier wave to relay structured binary groupings?",
        options: [
            "Amplitude Shift Keying (ASK)",
            "Phase Shift Keying (PSK)",
            "Frequency Shift Keying (FSK)",
            "Pulse Position Modulation (PPM)"
        ],
        correct: 1
    },
    {
        question: "What type of control architecture adjusts its controlling outputs based strictly on preset timeline profiles without tracking any actual error output sensors?",
        options: [
            "Closed-loop feedback control system",
            "Open-loop control system",
            "Adaptive predictive plant module",
            "Proportional-Integral tracking loop"
        ],
        correct: 1
    },
    {
        question: "In object-oriented C++, a specialized initialization routine that shares the exact name of its parent class and executes automatically upon instance creation is called a:",
        options: [
            "Destructor method",
            "Constructor method",
            "Static allocation pointer",
            "Friend function block"
        ],
        correct: 1
    },
    {
        question: "The specific metric indicating the level of mismatch between a transmission line impedance and its terminal load impedance via reflected voltage waves is the:",
        options: [
            "Attenuation Coefficient",
            "Voltage Standing Wave Ratio (VSWR)",
            "Skin Depth Index",
            "Propagation Constant Matrix"
        ],
        correct: 1
    },
    {
        question: "A standard three-input NAND gate produces a LOW (0) logic output profile if and only if its inputs are set to:",
        options: [
            "All inputs are LOW (0)",
            "At least one input is LOW (0)",
            "All inputs are HIGH (1)",
            "Any two inputs are mismatched"
        ],
        correct: 2
    },
    {
        question: "The tool used in feedback control engineering to map the trajectory of closed-loop system poles across the complex s-plane as system gain varies from zero to infinity is the:",
        options: [
            "Bode Plot profile",
            "Root Locus diagram",
            "Nyquist Stability polar grid",
            "Nichols Chart chart"
        ],
        correct: 1
    },
    {
        question: "What is the primary structural role of the silicon dioxide (SiO2) layer embedded inside a standard modern integrated circuit wafer chip?",
        options: [
            "To act as a low resistance conductive bridge between regions",
            "To serve as an exceptional electrical insulating and dielectric separation barrier",
            "To maximize thermal dispersion metrics across sections",
            "To generate intrinsic mobile charge carrier pairs natively"
        ],
        correct: 1
    },
    {
        question: "Which network layer of the standard ISO-OSI model provides reliable end-to-end flow control, segment reassembly, and error checking (e.g., TCP)?",
        options: [
            "Network Layer",
            "Transport Layer",
            "Session Layer",
            "Presentation Layer"
        ],
        correct: 1
    },
    {
        question: "The binary conversion of the standard decimal value 55 is represented as:",
        options: [
            "110111",
            "101111",
            "111001",
            "110011"
        ],
        correct: 0
    },
    {
        question: "What physical property of a transmission line determines its intrinsic Characteristic Impedance (Z0)?",
        options: [
            "The absolute physical length of the line run",
            "The operational frequency of the active signal generator",
            "The geometric physical spacing parameters and dielectric material constants between conductors",
            "The total voltage amplitude applied to the circuit ports"
        ],
        correct: 2
    },
    {
        question: "The mathematical transform that takes a discrete sequence of data points and charts an equivalent highly detailed sampled spectrum output is the:",
        options: [
            "Discrete Fourier Transform (DFT)",
            "Continuous Laplace integral",
            "Inverse Z-transform routine",
            "Bilinear transformation mechanism"
        ],
        correct: 0
    },
    {
        question: "Which configuration minimizes base-to-collector high-frequency capacitance tracking problems (Miller Effect) within multi-stage BJT layouts?",
        options: [
            "Darlington Amplifier pair",
            "Cascode Amplifier layout",
            "Direct-coupled common emitter block",
            "Push-pull class B stage"
        ],
        correct: 1
    },
    {
        question: "In digital memory classification, which technology retains its stored data accurately without requiring any periodic refreshing loops as long as operational power is maintained?",
        options: [
            "Dynamic RAM (DRAM)",
            "Static RAM (SRAM)",
            "Virtual Swap Files",
            "Dynamic Charge Pumps"
        ],
        correct: 1
    },
    {
        question: "The core computational module within any standard microprocessing CPU architecture that handles integer additions, bitwise tracking shifts, and logical evaluations is the:",
        options: [
            "Instruction Decoder Unit",
            "Arithmetic Logic Unit (ALU)",
            "Memory Management Unit (MMU)",
            "Program Counter Register"
        ],
        correct: 1
    },
    {
        question: "What behavior classification is applied to a circuit network whose primary parameter values remain perfectly uniform and constant regardless of active current directions or voltage magnitudes?",
        options: [
            "Non-linear network",
            "Linear network",
            "Time-varying environment",
            "Anisotropic medium"
        ],
        correct: 1
    },
    {
        question: "Which communication multiplexing standard allocates the entire frequency spectrum to a single user for precise, non-overlapping fractional slices of time?",
        options: [
            "FDMA",
            "TDMA",
            "CDMA",
            "WDM"
        ],
        correct: 1
    },
    {
        question: "In C++, an abstract class is explicitly defined as any class architecture that contains at least one:",
        options: [
            "Static tracking member variable",
            "Pure virtual function declaration",
            "Private overloaded constructor routine",
            "Public array data structure template"
        ],
        correct: 1
    },
    {
        question: "The specific electrical device designed to step up or step down alternating current voltage magnitudes via magnetic core mutual induction fields is the:",
        options: [
            "DC Generator unit",
            "Transformer core module",
            "Synchronous Alternator plant",
            "Inductive Choke coil"
        ],
        correct: 1
    },
    {
        question: "What parameter measures the time delay required for a digital logic gate's output state to transition after its input coordinates have changed?",
        options: [
            "Rise time index",
            "Propagation Delay Time (tPD)",
            "Slew velocity margin",
            "Hold validation window"
        ],
        correct: 1
    },
    {
        question: "The mathematical expansion that represents any stable continuous time non-periodic signal directly across an infinite continuum of complex frequencies is the:",
        options: [
            "Fourier Series",
            "Fourier Transform",
            "Z-transform mapping",
            "Taylor polynomial expansion"
        ],
        correct: 1
    },
    {
        question: "Which electronic component behaves as a unipolar voltage-controlled three-terminal semiconductor switch leveraging an induced field channel?",
        options: [
            "Bipolar Junction Transistor (BJT)",
            "Field Effect Transistor (FET / MOSFET)",
            "Silicon Controlled Rectifier (SCR)",
            "Shockley Layer Diode"
        ],
        correct: 1
    },
    {
        question: "The foundational network configuration principle that permits replacing any intricate linear circuit array down to a single voltage source hooked in series with a single resistor is:",
        options: [
            "Norton's Equivalent Rule",
            "Thevenin's Theorem",
            "Maximum Energy Power Theorem",
            "Tellegen's Power Identity"
        ],
        correct: 1
    },
    {
        question: "What is the primary role of a local caching memory hierarchy embedded directly inside modern microprocessor layouts?",
        options: [
            "To expand the total addressing space boundary limits",
            "To bridge the operating speed disparity between the fast CPU core and slower main system RAM",
            "To handle direct peripheral input data buffering tasks",
            "To store non-volatile bootstrap initialization firmware scripts"
        ],
        correct: 1
    },
    {
        question: "A linear time-invariant continuous system possesses a pair of complex conjugate poles situated exactly on the imaginary (j-omega) axis of the s-plane. This system's stability profile is classified as:",
        options: [
            "BIBO Unstable",
            "Marginally Stable",
            "Asymptotically Stable",
            "Completely Memoryless"
        ],
        correct: 1
    },
    {
        question: "Which type of feedback control element effectively anticipates future errors by computing the slope or rate of change of the current tracking deviation?",
        options: [
            "Proportional control action",
            "Integral control action",
            "Derivative control action",
            "Attenuator pad action"
        ],
        correct: 2
    },
    {
        question: "The specific logic gateway combination that serves as a universal building block capable of synthesizing any arbitrary Boolean network expression is the:",
        options: [
            "AND gate",
            "NAND or NOR gate families",
            "XOR gate",
            "OR gate"
        ],
        correct: 1
    },
    {
        question: "In standard computer programming, a dedicated address tracking variable that directly holds or references the memory location of another active variable is defined as a:",
        options: [
            "Static constant indicator",
            "Pointer variable",
            "Dynamic array structure",
            "Class instance identifier"
        ],
        correct: 1
    },
    {
        question: "What is the primary benefit of deploying Frequency Modulation (FM) over standard Amplitude Modulation (AM) engineering platforms?",
        options: [
            "Significantly narrower spectrum bandwidth footprints",
            "Substantially higher immunity to environmental amplitude noise and interference",
            "Drastically simplified circuit hardware demodulator layouts",
            "Elimination of carrier wave synchronization requirements"
        ],
        correct: 1
    },
    {
        question: "The basic physical law ensuring that the algebraic sum of all electrical currents converging at any independent circuit node must equal zero is:",
        options: [
            "Kirchhoff's Voltage Law (KVL)",
            "Kirchhoff's Current Law (KCL)",
            "Ohm's Direct Circuit Relationship",
            "Lenz's Field Conservation Principle"
        ],
        correct: 1
    },
    {
        question: "Which layer of the ISO-OSI reference model handles physical hardware connections, voltage levels, signaling rates, and raw bitstream transmission over a medium?",
        options: [
            "Data Link Layer",
            "Physical Layer",
            "Network Layer",
            "Transport Layer"
        ],
        correct: 1
    },
    {
        question: "The process of modifying a high-frequency carrier wave's amplitude, frequency, or phase in accordance with an information-bearing baseband signal is known as:",
        options: [
            "Demodulation",
            "Modulation",
            "Sampling",
            "Quantization"
        ],
        correct: 1
    },
    {
        question: "What is the total number of cells contained within a standard 4-variable Karnaugh Map (K-map)?",
        options: [
            "4",
            "8",
            "16",
            "32"
        ],
        correct: 2
    },
    {
        question: "In an AC circuit, the unit used to express total apparent power, which combines both real active power and reactive power, is the:",
        options: [
            "Watt (W)",
            "Volt-Ampere Reactive (VAR)",
            "Volt-Ampere (VA)",
            "Joule (J)"
        ],
        correct: 2
    },
    {
        question: "Which programming paradigm focuses on structuring a software system around object instances and reusable class architectures rather than just sequential logic functions?",
        options: [
            "Procedural Programming",
            "Object-Oriented Programming (OOP)",
            "Functional Programming",
            "Logic Programming"
        ],
        correct: 1
    },
    {
        question: "The parameter that determines a real diode's maximum reverse voltage capability before it enters destructive breakdown is known as the:",
        options: [
            "Threshold Voltage",
            "Peak Inverse Voltage (PIV)",
            "Forward Voltage Drop",
            "Thermal Voltage Constant"
        ],
        correct: 1
    },
    {
        question: "What is the default parameter passing mechanism in C++ when a variable is passed into a function without using pointers or reference symbols?",
        options: [
            "Pass-by-reference",
            "Pass-by-value",
            "Pass-by-pointer",
            "Dynamic binding"
        ],
        correct: 1
    },
    {
        question: "The specialized digital circuit that converts an input active line representing a unique code into an equivalent multi-bit binary output string is a:",
        options: [
            "Decoder",
            "Encoder",
            "Multiplexer",
            "Demultiplexer"
        ],
        correct: 1
    },
    {
        question: "Which classic operational tool maps a continuous-time differential equation directly into an algebraic polynomial equation within the complex s-domain?",
        options: [
            "Fourier Series expansion",
            "Laplace Transform",
            "Z-Transform",
            "Discrete Cosine Transform"
        ],
        correct: 1
    },
    {
        question: "What is the exact decimal value of the unsigned binary string 101010?",
        options: [
            "32",
            "42",
            "52",
            "22"
        ],
        correct: 1
    },
    {
        question: "The basic law of electrical circuits stating that current through a conductor between two points is directly proportional to the voltage across the two points is:",
        options: [
            "Kirchhoff's Law",
            "Ohm's Law",
            "Coulomb's Law",
            "Faraday's Law"
        ],
        correct: 1
    },
    {
        question: "Which standard data structure operates on a First-In, First-Out (FIFO) scheduling approach?",
        options: [
            "Stack",
            "Queue",
            "Binary Tree",
            "Hash Table"
        ],
        correct: 1
    },
    {
        question: "The condition where an amplifier circuit oscillates spontaneously without an external input signal because it satisfies the Barkhausen criterion is termed:",
        options: [
            "Stable tracking state",
            "Instability / Self-oscillation",
            "Common-mode lockup",
            "Thermal saturation"
        ],
        correct: 1
    },
    {
        question: "In C++, which access modifier ensures that class members are hidden from any external code blocks but are fully accessible to inheriting subclasses?",
        options: [
            "public",
            "private",
            "protected",
            "virtual"
        ],
        correct: 2
    },
    {
        question: "The physical measure of a material's opposition to the flow of steady electric current is called:",
        options: [
            "Capacitance",
            "Inductance",
            "Resistance",
            "Permittivity"
        ],
        correct: 2
    },
    {
        question: "What type of transmission filter completely blocks frequencies within a specific spectrum zone while allowing frequencies below and above that zone to pass intact?",
        options: [
            "Low-pass filter",
            "High-pass filter",
            "Band-pass filter",
            "Band-reject / Notch filter"
        ],
        correct: 3
    },
    {
        question: "The dynamic memory allocation operation in standard C code that allocates a specified block of bytes and returns a void pointer is handled via:",
        options: [
            "new",
            "malloc()",
            "alloc()",
            "defer"
        ],
        correct: 1
    },
    {
        question: "What is the maximum theoretical efficiency of a standard Class A transformer-coupled power amplifier handling a pure sinusoidal signal?",
        options: [
            "25%",
            "50%",
            "78.5%",
            "100%"
        ],
        correct: 1
    },
    {
        question: "The fundamental tool used to find the exact time-domain sequence corresponding to a complex frequency-domain function inside the z-plane is the:",
        options: [
            "Forward Z-transform",
            "Inverse Z-Transform",
            "Bilinear substitution",
            "Laplace convolution integral"
        ],
        correct: 1
    },
    {
        question: "What is the output of the following logic circuit: An input combination of A or B, combined with an AND gate to NOT C?",
        options: [
            "The OR of A and B, AND with NOT C",
            "The OR of A and C, AND with NOT B",
            "The AND of A and B",
            "The AND of A, B, and C"
        ],
        correct: 0
    }
];

