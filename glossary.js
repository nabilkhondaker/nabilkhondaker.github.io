/* =========================================================
   TECHNICAL GLOSSARY – data + logic
   ========================================================= */

const GLOSSARY_CATEGORIES = [{
        id: "comp-mech",
        name: "computational mechanics / fea",
        color: "#ff6b35"
    },
    {
        id: "topo-opt",
        name: "topology optimization",
        color: "#00c9a7"
    },
    {
        id: "robot-kin",
        name: "robotics / kinematics",
        color: "#4ecdc4"
    },
    {
        id: "robot-ctrl",
        name: "robotics controls",
        color: "#45b7d1"
    },
    {
        id: "dynamics",
        name: "dynamics / classical mechanics",
        color: "#96ceb4"
    },
    {
        id: "num-methods",
        name: "numerical methods",
        color: "#ffeaa7"
    },
    {
        id: "cad-mfg",
        name: "cad / geometry / manufacturing",
        color: "#dfe6e9"
    },
    {
        id: "cfd",
        name: "cfd / fluid mechanics",
        color: "#74b9ff"
    },
    {
        id: "soft-eng",
        name: "software engineering",
        color: "#a29bfe"
    },
    {
        id: "web-viz",
        name: "web / visualization",
        color: "#fd79a8"
    },
    {
        id: "cps",
        name: "cyber-physical systems",
        color: "#e17055"
    },
    {
        id: "eng-method",
        name: "engineering methodology",
        color: "#00b894"
    },
    {
        id: "experimental",
        name: "experimental / measurement",
        color: "#fdcb6e"
    },
    {
        id: "math",
        name: "mathematical foundations",
        color: "#6c5ce7"
    },
    {
        id: "dyn-projects",
        name: "dynamics projects",
        color: "#00cec9"
    }
];

const GLOSSARY_DATA = [
    // ========== 1. COMPUTATIONAL MECHANICS / FEA ==========
    {
        id: "finite-element-method",
        term: "finite element method (FEM)",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a numerical method that approximates continuous physical systems by breaking them into smaller, simpler pieces called elements.",
        definition: "the finite element method is a numerical technique for finding approximate solutions to boundary value problems for partial differential equations. instead of trying to solve the governing equations over an entire continuous domain at once, the domain is discretized into a finite number of smaller subdomains (elements) connected at nodes.",
        intuition: "imagine trying to predict how a complex bridge will bend under load. solving the continuous equations directly is almost impossible for arbitrary geometry. fem chops the bridge into thousands of simple triangles or tetrahedra, writes a simple algebraic approximation on each piece, then stitches all those little equations together into one big sparse system that a computer can actually solve.",
        equations: [{
                label: "global system",
                tex: "K u = f"
            },
            {
                label: "where",
                note: "K = global stiffness matrix, u = unknown displacement vector, f = applied force vector"
            }
        ],
        why: "almost every modern structural analysis, heat transfer, and multiphysics simulation is built on some form of fem. it is the bridge between continuum mechanics theory and practical engineering numbers.",
        inWork: "fem is the mathematical backbone of both the fea playground 2d and the fea generative cto engine. every compliance calculation, every sensitivity field, and every mesh convergence check ultimately reduces to assembling and solving Ku = f.",
        related: ["finite-element-analysis", "stiffness-matrix", "mesh", "boundary-condition", "sparse-matrix", "mesh-convergence"]
    },
    {
        id: "finite-element-analysis",
        term: "finite element analysis (FEA)",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the practical application of the finite element method to predict structural, thermal, or multiphysics behavior of engineered components.",
        definition: "fea is the engineering practice of using the finite element method to analyze how a part or assembly will respond to loads, constraints, temperature, etc. it includes meshing, applying boundary conditions, solving the discrete system, and post-processing stresses, strains, and displacements.",
        intuition: "fem is the math. fea is the whole workflow you actually run: import geometry → mesh it → slap boundary conditions on → hit solve → look at stress plots and decide whether the design is safe.",
        why: "it lets you catch structural problems before you print or machine anything. it is also the foundation for topology optimization and generative design.",
        inWork: "both the fea playground and the generative cto engine are pure fea tools. the lab journal entries on mesh convergence, sparse assembly, and stress recovery are all fea validation work.",
        related: ["finite-element-method", "mesh", "stiffness-matrix", "safety-factor", "stress-concentration"]
    },
    {
        id: "mesh",
        term: "mesh",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the discrete geometric representation of a continuous domain, made of nodes and elements.",
        definition: "a mesh is a collection of nodes (points) and elements (lines, triangles, tetrahedra, etc.) that approximate a continuous geometry so that numerical methods can be applied.",
        intuition: "think of it as a wireframe or a grid laid over the part. the finer the mesh, the closer the discrete model gets to the real continuous object — but also the more degrees of freedom you have to solve.",
        why: "mesh quality and density directly control both accuracy and computational cost. a bad mesh can produce completely wrong stresses even if the solver is perfect.",
        inWork: "mesh generation and refinement show up constantly in the lab journal — especially the memory-spike abort when the 2r robot meshes got too fine and the browser heap limit experiments in the fea playground.",
        related: ["mesh-density", "mesh-refinement", "mesh-convergence", "element-quality", "mesh-distortion"]
    },
    {
        id: "mesh-convergence",
        term: "mesh convergence",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the process of refining a mesh until the solution stops changing meaningfully, proving that discretization error is under control.",
        definition: "mesh convergence studies systematically increase mesh density (or decrease element size) and monitor a quantity of interest (displacement, stress, frequency, etc.). when further refinement produces negligible change, the solution is considered mesh-converged.",
        intuition: "if you keep cutting the elements in half and the max stress only moves by 0.3 %, you can finally trust the number. if it jumps 15 % every time you refine, you are still looking at discretization error, not physics.",
        why: "without convergence evidence, any stress or displacement plot is just a pretty picture with unknown accuracy.",
        inWork: "the lab journal entry from 2026-08-09 records an aborted mesh convergence study on the 2r planar robot that ran out of memory. that failure directly drove the switch to selective refinement and out-of-core ideas.",
        related: ["mesh", "mesh-refinement", "discretization-error", "element-quality"]
    },
    {
        id: "stiffness-matrix",
        term: "stiffness matrix",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the matrix that relates nodal displacements to nodal forces for an element or an entire structure.",
        definition: "the stiffness matrix K maps a vector of nodal displacements u to the corresponding vector of nodal forces f via Ku = f. for linear elasticity it is symmetric and positive-definite (after boundary conditions are applied).",
        intuition: "each column of K tells you what force pattern you need to apply to produce a unit displacement at one particular degree of freedom while holding all others fixed. it is the discrete version of the continuous elasticity operator.",
        equations: [{
                label: "element level",
                tex: "k^e u^e = f^e"
            },
            {
                label: "after assembly",
                tex: "K u = f"
            }
        ],
        why: "assembling and solving the global stiffness system is the core computational step of almost every linear structural analysis.",
        inWork: "the custom c++ coo→csr converter and the pure-js assembler in the fea playground both exist solely to build and solve stiffness matrices efficiently. the 2026-04-27 journal entry documents an off-by-one bug in the sparse format that was caught by a patch-test unit test.",
        related: ["global-stiffness-matrix", "sparse-matrix", "element-assembly", "degrees-of-freedom"]
    },
    {
        id: "sparse-matrix",
        term: "sparse matrix",
        categories: ["comp-mech", "num-methods", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a matrix in which most entries are zero, stored and operated on using specialized formats that skip the zeros.",
        definition: "sparse matrices arise naturally in finite-element and finite-difference discretizations because each node only interacts with its immediate neighbors. formats such as coo, csr, and csc store only the nonzero values plus index information.",
        intuition: "a 50 000-dof stiffness matrix is theoretically 50k × 50k = 2.5 billion entries. in practice it has maybe 15–20 nonzeros per row. storing the zeros would waste gigabytes and make every multiply 1000× slower.",
        why: "without sparse linear algebra, industrial-scale fea would be impossible on any machine that exists today.",
        inWork: "the fea generative engine uses scipy sparse matrices. the pure-js playground had to stream the stiffness matrix in blocks and move assembly into a web worker precisely because dense storage was not an option.",
        related: ["csr-format", "coo-format", "nnz", "matrix-conditioning"]
    },
    {
        id: "boundary-condition",
        term: "boundary condition",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "foundational",
        short: "a constraint or load applied on the boundary of the domain that makes the problem well-posed.",
        definition: "boundary conditions specify either the value of the primary variable (dirichlet) or the value of the flux / traction (neumann) on parts of the domain boundary. without them the discrete system is singular.",
        intuition: "a free-floating structure has rigid-body modes. fixing a few nodes (dirichlet) or applying known forces (neumann) removes those modes and lets the solver produce a unique solution.",
        why: "incorrect or incomplete boundary conditions are one of the most common sources of nonsense results in fea.",
        inWork: "every analysis in the playground and the generative engine starts by applying supports and loads. the journal frequently mentions how changing boundary conditions completely changes the optimal topology.",
        related: ["dirichlet-boundary-condition", "neumann-boundary-condition", "degrees-of-freedom"]
    },
    {
        id: "degrees-of-freedom",
        term: "degrees of freedom (DOF)",
        categories: ["comp-mech", "robot-kin", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the independent coordinates needed to completely describe the configuration of a system.",
        definition: "in structural mechanics each free nodal displacement or rotation is a degree of freedom. in robotics the joint angles (or prismatic displacements) are the dofs of the manipulator.",
        intuition: "a 2d truss node has 2 translational dofs. a 3d solid node has 3. a 2r planar arm has exactly 2 joint dofs. the size of the global stiffness matrix is equal to the number of free dofs.",
        why: "dof count is the primary driver of both computational cost and the complexity of the kinematic or dynamic equations.",
        inWork: "the 2r robot is deliberately a 2-dof system so the inverse-kinematics and jacobian analysis stay analytically tractable. the vehicle dynamics sim is a 14-dof model — that is why it needs careful integration and parallelization.",
        related: ["configuration-space", "jacobian", "stiffness-matrix"]
    },

    // ========== 2. TOPOLOGY OPTIMIZATION ==========
    {
        id: "topology-optimization",
        term: "topology optimization",
        categories: ["topo-opt", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "a computational method that redistributes material inside a design domain to maximize performance under given constraints.",
        definition: "topology optimization finds the optimal material layout within a prescribed design domain by treating the material density (or presence/absence) at every point as a design variable. the most common formulation minimizes compliance subject to a volume fraction constraint.",
        intuition: "instead of starting with a solid block and carving material away by hand, you tell the computer the loads, the supports, and how much material you are allowed to use. it then grows the load paths that actually carry force and deletes everything else, often producing organic, bone-like structures.",
        why: "it is the mathematical engine behind generative design and the reason aerospace brackets and automotive parts look the way they do today.",
        inWork: "the fea generative cto engine is a pure topology-optimization code. the entire lab-journal series on volume-fraction sweeps, density filters, heaviside projection, and manufacturing constraints exists because of this project.",
        related: ["simp", "compliance", "volume-fraction", "sensitivity-filtering", "heaviside-projection"]
    },
    {
        id: "simp",
        term: "SIMP",
        categories: ["topo-opt"],
        status: "used",
        level: "advanced",
        short: "solid isotropic material with penalization — the most widely used material interpolation scheme in density-based topology optimization.",
        definition: "simp interpolates the young’s modulus of an element as E(ρ) = E₀ ρ^p where ρ ∈ [0,1] is the density design variable and p ≥ 3 is the penalization exponent. intermediate densities are made inefficient, driving the optimizer toward a crisp 0-1 design.",
        intuition: "if you leave the exponent at 1, the optimizer is happy to keep lots of gray (half-density) material. raising the power makes gray material artificially weak, so the algorithm prefers pure solid or pure void.",
        equations: [{
                label: "material interpolation",
                tex: "E(\\rho) = E_0 \\rho^p"
            },
            {
                label: "typical range",
                note: "p = 3 is the classic starting value; continuation on p is often used"
            }
        ],
        why: "without penalization the optimizer produces unprintable intermediate-density regions. simp is the simplest practical way to push the solution toward manufacturable black-and-white designs.",
        inWork: "every volume-fraction sweep recorded in the journal (2026-08-14 and earlier) uses simp. the notes on gray-scale intermediate densities and the later push on projection β are direct consequences of the simp formulation.",
        related: ["topology-optimization", "penalization", "density-field", "heaviside-projection"]
    },
    {
        id: "compliance",
        term: "compliance",
        categories: ["topo-opt", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a scalar measure of structural flexibility; the work done by the applied loads (or equivalently uᵀKu).",
        definition: "in linear elasticity compliance is defined as C = fᵀu = uᵀKu. minimizing compliance is equivalent to maximizing global stiffness for a given load case.",
        intuition: "low compliance means the structure barely moves under the design loads. high compliance means it is floppy. topology optimization almost always starts by minimizing compliance.",
        why: "it is a smooth, differentiable objective that correlates well with many practical stiffness requirements and has an efficient adjoint sensitivity.",
        inWork: "the generative cto engine’s primary objective is compliance minimization. the journal repeatedly tracks how compliance changes with volume fraction and filter radius.",
        related: ["topology-optimization", "objective-function", "stiffness-matrix"]
    },
    {
        id: "volume-fraction",
        term: "volume fraction",
        categories: ["topo-opt"],
        status: "used",
        level: "foundational",
        short: "the fraction of the design domain that is allowed to be solid material.",
        definition: "volume fraction V_f = (∫_Ω ρ dV) / |Ω| is the main resource constraint in density-based topology optimization. typical values range from 0.2 to 0.5 depending on the application.",
        intuition: "if you set V_f = 0.3 the optimizer is only allowed to keep 30 % of the material. it has to decide which 30 % actually carries load and delete the rest.",
        why: "it is the simplest and most important constraint that forces the optimizer to produce a meaningful lightweight design instead of just filling the entire domain with solid.",
        inWork: "the 2026-08-14 journal entry documents a full volume-fraction sweep from 0.2 to 0.55 on a cantilever. the 0.35 design produced the cleanest load path.",
        related: ["topology-optimization", "constraint", "density-field"]
    },
    {
        id: "heaviside-projection",
        term: "heaviside projection",
        categories: ["topo-opt"],
        status: "used",
        level: "advanced",
        short: "a smooth approximation of the heaviside step function used to force intermediate densities toward 0 or 1 after filtering.",
        definition: "after the density filter, a projection ρ̃ = H(ρ̄, β, η) is applied. as the continuation parameter β → ∞ the projection approaches a sharp step at the threshold η, producing nearly discrete designs.",
        intuition: "the filter alone still leaves a band of gray. the heaviside projection is the final “make it black or white” step that improves manufacturability.",
        why: "it dramatically reduces intermediate densities while still allowing gradient-based optimization through a smooth approximation.",
        inWork: "the journal notes that gray-scale was still present at r_min = 1.5 and that the next planned run would push projection β higher. volume drift after projection is also discussed as an open question.",
        related: ["simp", "density-filter", "continuation", "volume-constraint-enforcement"]
    },
    {
        id: "density-filter",
        term: "density filter",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "a convolution operation that smooths the density field over a characteristic length scale, eliminating checkerboarding and imposing a minimum length scale.",
        definition: "the filtered density at a point is a weighted average of the design variables inside a circular (or spherical) neighborhood of radius r_min. the filter is usually linear and density-based.",
        intuition: "without a filter the optimizer loves to create alternating solid-void checkerboard patterns that are numerically stiff but physically meaningless and unprintable. the filter forces neighboring elements to have similar densities.",
        why: "it is the standard cure for checkerboarding and the simplest way to control minimum member size.",
        inWork: "filter radius is a recurring parameter in the journal. the morphological-closing experiments for manufacturing constraints are built on top of the same length-scale idea.",
        related: ["checkerboarding", "minimum-member-size", "length-scale-control", "sensitivity-filtering"]
    },

    // ========== 3. ROBOTICS / KINEMATICS ==========
    {
        id: "jacobian",
        term: "jacobian",
        categories: ["robot-kin", "math", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the matrix of partial derivatives that maps joint velocities to end-effector velocities (and vice-versa via its inverse or pseudoinverse).",
        definition: "for a robot with joint configuration q and end-effector pose x(q), the jacobian is J(q) = ∂x/∂q. it provides the linear map ẋ = J(q) q̇ between joint space and task space velocities.",
        intuition: "it answers the question: if i nudge each joint by a tiny amount, which way and how fast does the end effector move? when the jacobian loses rank, some directions of end-effector motion become impossible — those are the singularities.",
        equations: [{
                label: "velocity map",
                tex: "\\dot{x} = J(q)\\dot{q}"
            },
            {
                label: "2r planar example",
                tex: "J = \\begin{bmatrix} -L_1\\sin q_1 - L_2\\sin(q_1+q_2) & -L_2\\sin(q_1+q_2) \\\\ L_1\\cos q_1 + L_2\\cos(q_1+q_2) & L_2\\cos(q_1+q_2) \\end{bmatrix}"
            }
        ],
        why: "it is the central object for differential inverse kinematics, singularity detection, manipulability analysis, and resolved-rate control.",
        inWork: "the 2r planar robot inverse-kinematics system uses the analytical jacobian. near the workspace boundary the determinant approached zero and the numerical solver started oscillating between elbow configurations. a soft barrier plus hysteresis and later damped least-squares (λ = 0.02) were added to keep the solution stable.",
        related: ["inverse-kinematics", "singularity", "damped-least-squares", "pseudoinverse", "differential-kinematics"]
    },
    {
        id: "inverse-kinematics",
        term: "inverse kinematics",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the problem of finding joint angles that place the end effector at a desired cartesian pose.",
        definition: "given a desired end-effector position (and possibly orientation) x_d, inverse kinematics solves for a joint configuration q such that the forward map f(q) = x_d. analytical solutions exist for simple geometries; numerical methods are required for more complex arms.",
        intuition: "forward kinematics is easy: you turn the joints and the math tells you where the tip is. inverse kinematics is the harder reverse question — “i want the tip here, what joint angles get me there?”",
        why: "almost every real robot task is specified in cartesian space (pick that object, follow this path). the controller ultimately needs joint commands, so ik is unavoidable.",
        inWork: "the 2r planar robot uses an analytical ik solution. the lab journal documents the elbow-flip singularity near the outer reach circle and the subsequent addition of hysteresis and damped least-squares to keep the numerical path continuous.",
        related: ["forward-kinematics", "jacobian", "singularity", "configuration-space", "damped-least-squares"]
    },
    {
        id: "forward-kinematics",
        term: "forward kinematics",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the mapping from joint configuration to end-effector pose.",
        definition: "forward kinematics computes the position and orientation of the end effector given the current joint angles (or displacements). it is usually obtained by successive homogeneous transformations along the kinematic chain.",
        intuition: "you know every joint angle; the fk equations just multiply the link lengths and angles together to tell you where the tip sits in space.",
        why: "it is the foundation for both visualization and for setting up the inverse problem. every jacobian is derived from the forward map.",
        inWork: "both the physical 2r arm and the three.js robosim use forward kinematics for overlay visualization and for verifying that the inverse solution actually reaches the target.",
        related: ["inverse-kinematics", "homogeneous-transformation", "kinematic-chain"]
    },
    {
        id: "singularity",
        term: "singularity",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "a configuration where the jacobian loses rank and the robot instantaneously loses the ability to move in one or more task-space directions.",
        definition: "at a singular configuration det(J) = 0 (or rank(J) < task dimension). the mapping from joint velocity to end-effector velocity becomes many-to-one or undefined in some directions, and inverse-kinematics solutions either diverge or become non-unique.",
        intuition: "when a 2r arm is fully stretched out, the two links are collinear. no amount of joint motion can produce a force or velocity along the line of the arm — that direction is lost. that is a singularity.",
        why: "singularities cause inverse-kinematics solvers to blow up, produce discontinuous joint trajectories, or demand infinite joint rates for finite cartesian motion. they must be detected and handled.",
        inWork: "the 2026-07-28 journal entry is entirely about the singularity near the workspace boundary of the 2r arm and the practical fixes (hysteresis + damped least-squares) that were added.",
        related: ["jacobian", "damped-least-squares", "workspace-boundary", "inverse-kinematics"]
    },
    {
        id: "damped-least-squares",
        term: "damped least squares",
        categories: ["robot-kin", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a regularization technique that keeps inverse-kinematics solutions well-behaved near singularities by adding a damping term to the jacobian pseudoinverse.",
        definition: "instead of the pure pseudoinverse solution Δq = J⁺ Δx, damped least squares solves Δq = Jᵀ (J Jᵀ + λ² I)⁻¹ Δx. the damping factor λ prevents the solution from exploding when the smallest singular value of J approaches zero.",
        intuition: "near a singularity the pure inverse tries to command huge joint velocities to produce a tiny cartesian move. damping tells the solver “prefer smaller joint motions even if the cartesian error is not driven all the way to zero.”",
        equations: [{
            label: "damped solution",
            tex: "\\Delta q = J^T (J J^T + \\lambda^2 I)^{-1} \\Delta x"
        }],
        why: "it is one of the simplest and most effective practical fixes for singularity-robust inverse kinematics.",
        inWork: "after the 2r analytical solver started flipping configurations, damped least-squares with λ = 0.02 was added. cartesian residual stayed under 0.4 mm across the singular band.",
        related: ["jacobian", "singularity", "pseudoinverse", "inverse-kinematics"]
    },

    // ========== 4. ROBOTICS CONTROLS ==========
    {
        id: "pid-controller",
        term: "PID controller",
        categories: ["robot-ctrl"],
        status: "used",
        level: "intermediate",
        short: "a classical feedback controller that applies corrective action proportional to the error, its integral, and its derivative.",
        definition: "the control law is u(t) = K_p e(t) + K_i ∫e(τ)dτ + K_d de/dt, where e is the tracking error between the desired setpoint and the measured output.",
        intuition: "proportional term fights the current error, integral term slowly eliminates steady-state offset, derivative term damps overshoot by looking at how fast the error is changing.",
        why: "it is still the workhorse of industrial and academic motion control because it is simple, effective, and relatively easy to tune.",
        inWork: "the physical 2r arm uses independent pid loops on each joint. the 2026-07-12 journal entry documents the retune after a 150 g tip load caused overshoot, the addition of coulomb friction feed-forward, and the residual gravity-related steady-state error that was later compensated.",
        related: ["proportional-gain", "integral-gain", "derivative-gain", "overshoot", "steady-state-error"]
    },
    {
        id: "overshoot",
        term: "overshoot",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the amount by which the system response exceeds the final steady-state value after a step change in setpoint.",
        definition: "percent overshoot is (peak value − steady value) / steady value × 100 %. it is a direct measure of how aggressive the transient response is.",
        intuition: "too much proportional or too little derivative gain and the arm flies past the target angle before settling. that overshoot can cause collisions or excite unmodeled resonances.",
        why: "in physical robots overshoot is often more dangerous than slow rise time, so it is one of the first metrics watched during gain tuning.",
        inWork: "after the first transfer of simulated gains to the real 2r hardware, joint 1 showed roughly 9 % overshoot on a 0 → 45° step. increasing the derivative term by ~30 % brought it under control.",
        related: ["pid-controller", "settling-time", "damping"]
    },
    {
        id: "steady-state-error",
        term: "steady-state error",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the residual difference between the desired setpoint and the actual output after all transients have died out.",
        definition: "for a unity-feedback system the steady-state error depends on the open-loop type and the form of the reference (step, ramp, etc.). integral action is the classic way to drive step-error to zero.",
        intuition: "the arm gets close to the target angle but sits a fraction of a degree off forever. that leftover offset is steady-state error — often caused by gravity, friction, or insufficient integral gain.",
        why: "many tasks (holding a precise pose, tracking a slow trajectory) care more about final accuracy than about how fast the system arrived.",
        inWork: "the 2r shoulder still showed a ~0.7° residual that scaled with cos(θ). a static gravity compensation term using measured link masses removed most of it; the rest was attributed to cable stretch and gearbox compliance.",
        related: ["pid-controller", "integral-gain", "gravity-compensation"]
    },
    {
        id: "lqr",
        term: "LQR",
        categories: ["robot-ctrl", "math"],
        status: "studied",
        level: "advanced",
        short: "linear quadratic regulator — an optimal state-feedback controller that minimizes a quadratic cost on state and control effort.",
        definition: "for a linear system ẋ = Ax + Bu, lqr finds the gain matrix K that minimizes ∫ (xᵀ Q x + uᵀ R u) dt. the optimal control is u = −Kx, where K is obtained from the algebraic riccati equation.",
        intuition: "you tell the optimizer how much you hate state error (Q) versus how much you hate using control energy (R). it returns the cheapest feedback gains that keep the system well-behaved.",
        why: "it gives a systematic way to design multi-input multi-output controllers and automatically handles state coupling that independent pids ignore.",
        inWork: "the inverted triple-pendulum simulation compared an lqr controller against three independent pids. lqr stabilized larger initial angles; the decoupled pids started fighting each other once the coupling springs became active.",
        related: ["state-space-model", "cost-function", "pole", "stability"]
    },

    // ========== 5. DYNAMICS ==========
    {
        id: "coefficient-of-restitution",
        term: "coefficient of restitution",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "intermediate",
        short: "a dimensionless measure of how elastic a collision is; e = 1 is perfectly elastic, e = 0 is perfectly plastic.",
        definition: "the coefficient of restitution e is the ratio of relative velocity of separation to relative velocity of approach along the contact normal. it appears in the impact map that relates pre- and post-impact velocities.",
        intuition: "e = 1 means the bodies bounce apart with the same relative speed they approached. e = 0 means they stick or the relative normal velocity becomes zero after impact.",
        why: "it is the simplest practical way to inject realistic energy loss (or conservation) into rigid-body impact models without resolving the full contact deformation.",
        inWork: "the two-disk bouncing-plate simulation (ds1) was originally formulated with e = 1. an energy-drift bug was traced to a position-level penetration correction that injected artificial kinetic energy; switching to a velocity-level constraint with the same e map fixed the drift.",
        related: ["elastic-collision", "contact-impulse", "energy-drift", "velocity-level-constraint"]
    },
    {
        id: "energy-drift",
        term: "energy drift",
        categories: ["dynamics", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the slow artificial growth or decay of total mechanical energy caused by numerical integration or inconsistent impact resolution.",
        definition: "in a conservative mechanical system the sum of kinetic and potential energy should stay constant. any numerical scheme that fails to respect this (or an impact map that injects or removes energy) produces observable energy drift over long simulations.",
        intuition: "you start a bouncing simulation with a known energy. after 30 seconds of simulated time the energy has climbed 0.4 %. that growth is pure numerical artifact and will eventually destroy the qualitative behavior.",
        why: "long-duration dynamics simulations are useless if energy is not conserved to acceptable tolerance. it is one of the first diagnostics run on any new integrator or contact model.",
        inWork: "the 2026-06-18 journal entry documents exactly this problem in the spring-coupled disk simulation and the switch to a velocity-level non-penetration constraint that brought drift below 0.05 %.",
        related: ["numerical-integration", "contact-impulse", "coefficient-of-restitution", "time-integration"]
    },
    {
        id: "inverted-pendulum",
        term: "inverted pendulum",
        categories: ["dynamics", "robot-ctrl", "dyn-projects"],
        status: "used",
        level: "intermediate",
        short: "a pendulum whose mass is above its pivot; the upright position is an unstable equilibrium that requires active control to maintain.",
        definition: "an inverted pendulum has its center of mass above the pivot. the linearized equations about the upright equilibrium possess at least one eigenvalue with positive real part, so the open-loop system is unstable.",
        intuition: "balancing a broom on your hand is an inverted pendulum. without continuous corrective torque the broom falls. the same physics appears in rocket control, segways, and many under-actuated robots.",
        why: "it is the classic unstable system used to test control algorithms. multi-link inverted pendulums quickly become chaotic and expose the limits of linear controllers.",
        inWork: "dynamics simulation ds12 is three inverted pendulums sharing a common pivot and coupled by springs. the journal records the open-loop eigenvalues and the successful stabilization by lqr versus the partial success of independent pids.",
        related: ["lqr", "stability", "linearization", "state-space-model"]
    },

    // ========== 6. NUMERICAL METHODS ==========
    {
        id: "conjugate-gradient",
        term: "conjugate gradient (CG)",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "an iterative krylov-subspace method for solving symmetric positive-definite linear systems without forming the matrix inverse.",
        definition: "cg generates a sequence of conjugate search directions and minimizes the a-norm of the error over the growing krylov subspace. for an n × n spd matrix it theoretically converges in at most n steps, but good preconditioning makes it practical far sooner.",
        intuition: "instead of factoring the huge stiffness matrix, you only need matrix-vector products. each iteration improves the residual along a direction that is conjugate to all previous ones, so you never waste effort repeating work.",
        why: "it is the default iterative solver for large sparse spd systems that appear in linear elasticity and many other elliptic pdes.",
        inWork: "the pure-js fea playground uses a conjugate-gradient solver. the journal records that the browser tab crashed once the mesh exceeded ~12 k elements; moving the entire assembly + cg solve into a web worker removed the main-thread freeze.",
        related: ["iterative-solver", "preconditioning", "krylov-subspace", "sparse-matrix"]
    },
    {
        id: "newton-raphson",
        term: "newton-raphson method",
        categories: ["num-methods"],
        status: "studied",
        level: "intermediate",
        short: "an iterative root-finding algorithm that linearizes the residual at the current guess and solves the resulting linear system for the next update.",
        definition: "given a nonlinear residual r(x) = 0, the newton update is x_{k+1} = x_k − J(x_k)⁻¹ r(x_k), where J is the jacobian of r. quadratic convergence is obtained when the initial guess is close enough and J remains nonsingular.",
        intuition: "you approximate the nonlinear function by its tangent line (or hyperplane) and jump to where that tangent crosses zero. repeat until the residual is small.",
        why: "it is the workhorse for solving the nonlinear equations that appear in large-deformation mechanics, contact, and many inverse problems.",
        inWork: "the mechgenpro engine uses newton-raphson inside its kinematic solvers for linkage position analysis.",
        related: ["jacobian", "nonlinear-solver", "convergence"]
    },

    // ========== 7. CAD / MANUFACTURING ==========
    {
        id: "fdm",
        term: "FDM",
        categories: ["cad-mfg"],
        status: "used",
        level: "foundational",
        short: "fused deposition modeling — the most common consumer additive-manufacturing process that extrudes thermoplastic filament layer by layer.",
        definition: "fdm builds parts by melting a polymer filament and depositing it in successive layers. strength is highly anisotropic: interlayer bonds are significantly weaker than the bulk filament direction.",
        intuition: "the printer is basically a hot-glue gun on a robot arm that draws the part one thin slice at a time. the interfaces between those slices are the weak planes.",
        why: "almost every rapid prototype in a student lab is an fdm print. understanding its anisotropy is essential for correlating fea predictions with physical failure.",
        inWork: "the first pla print of the 2r forearm link cracked at the root fillet after ~40 cycles. post-mortem showed layer adhesion failure. reprinting at 100 % infill with rotated orientation fixed it, and a 0.4 knockdown factor was applied to the allowable stress to bring analysis and test into agreement.",
        related: ["layer-adhesion", "anisotropy", "knockdown-factor", "print-orientation", "infill"]
    },
    {
        id: "knockdown-factor",
        term: "knockdown factor",
        categories: ["cad-mfg", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "an empirical reduction applied to material allowable stress to account for real-world effects that the ideal analysis does not capture.",
        definition: "a knockdown factor multiplies the handbook or coupon strength to produce a conservative design allowable. typical sources are anisotropy, surface finish, residual stress, environmental degradation, or process variability.",
        intuition: "the textbook says the material is good for 48 mpa. the actual printed part failed at a stress that corresponds to only ~18 mpa in the weak direction. dividing by a knockdown of ~0.4 brings the numbers back in line.",
        why: "without it, fea safety factors computed from ideal isotropic properties are optimistic and unsafe for additive parts.",
        inWork: "after the 2r link failure, tensile coupons printed with the same settings gave interlayer strength of ~18 mpa versus ~48 mpa in the filament direction. a 0.4 knockdown brought predicted and observed failure loads into agreement.",
        related: ["safety-factor", "anisotropy", "fdm", "allowable-stress"]
    },
    {
        id: "layer-adhesion",
        term: "layer adhesion",
        categories: ["cad-mfg"],
        status: "used",
        level: "foundational",
        short: "the strength of the bond between successive deposited layers in an additive manufacturing process.",
        definition: "in fdm the molten filament must thermally fuse with the previous layer. incomplete fusion produces a weak interlayer interface whose tensile strength can be a small fraction of the bulk material.",
        intuition: "the part is only as strong as the glue between the layers. if that glue is weak, the part delaminates under load even if the filament itself is strong.",
        why: "it is the dominant failure mode for many fdm structural parts and the reason print orientation and process parameters matter so much.",
        inWork: "the cracked 2r forearm link failed exactly at a layer interface 0.6 mm above the fillet. that observation drove both the reprint strategy and the knockdown factor.",
        related: ["fdm", "anisotropy", "print-orientation"]
    },

    // ========== 8. CFD ==========
    {
        id: "lattice-boltzmann-method",
        term: "lattice boltzmann method (LBM)",
        categories: ["cfd", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a mesoscopic cfd method that evolves particle distribution functions on a discrete lattice; macroscopic fluid behavior emerges from simple collision and streaming rules.",
        definition: "lbm discretizes the boltzmann equation in velocity space. at each lattice node a set of distribution functions streams to neighboring nodes and then collides toward a local equilibrium. density and momentum are recovered as moments of the distributions.",
        intuition: "instead of solving the navier-stokes equations directly, you pretend the fluid is a bunch of particles that can only move in a few discrete directions. collide them the right way and the average behavior looks like a real fluid.",
        why: "it is straightforward to implement, handles complex boundaries with bounce-back rules, and parallelizes extremely well — making it attractive for interactive and educational solvers.",
        inWork: "the cfd solver project is a pure javascript lbm implementation that runs at interactive frame rates in the browser. typed arrays and careful memory layout were required to keep it at 60 fps.",
        related: ["navier-stokes-equations", "reynolds-number", "bounce-back-boundary-condition"]
    },

    // ========== 9. SOFTWARE ENGINEERING ==========
    {
        id: "web-worker",
        term: "web worker",
        categories: ["web-viz", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a browser api that runs javascript in a background thread so heavy computation does not freeze the user interface.",
        definition: "a web worker is an independent javascript context that communicates with the main thread only through asynchronous message passing (postmessage). it has no access to the dom.",
        intuition: "the main thread has to keep the page responsive and paint frames. anything that takes more than a few milliseconds will make the ui stutter. a worker lets you move the heavy linear algebra or mesh assembly off the main thread.",
        why: "browser-based scientific computing is only usable if the ui stays alive. workers are the standard solution.",
        inWork: "both the fea playground (assembly + cg solve) and the earlier memory-spike experiments ended up moving the heavy path into a web worker. transferable arraybuffers were used to avoid structured-clone overhead.",
        related: ["main-thread", "typed-array", "postmessage", "heap"]
    },
    {
        id: "typed-array",
        term: "typed array",
        categories: ["web-viz", "soft-eng", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a javascript array-like view over a raw binary buffer that stores numbers in a specific native format (float32, float64, int32, …).",
        definition: "typed arrays (float32array, float64array, etc.) provide cache-friendly, contiguous storage and allow the js engine to generate efficient machine code for numerical loops. they are also the only way to transfer large numeric buffers to web workers or webgl without copying.",
        intuition: "a normal javascript array can hold anything and is slow. a float32array is just a block of memory that the cpu can stream through at nearly native speed.",
        why: "any serious numerical code in the browser eventually has to leave ordinary arrays behind.",
        inWork: "the lbm cfd solver and the fea playground both rely on float32arrays for the core fields. the journal notes that temporary typed arrays created during element-wise assembly were a major source of heap pressure before the worker rewrite.",
        related: ["web-worker", "arraybuffer", "heap", "memory-leak"]
    },

    // ========== 10. WEB / VISUALIZATION ==========
    {
        id: "fragment-shader",
        term: "fragment shader",
        categories: ["web-viz"],
        status: "used",
        level: "intermediate",
        short: "a gpu program that runs once per pixel (fragment) and decides the final color written to the framebuffer.",
        definition: "in the webgl/opengl pipeline the fragment shader receives interpolated vertex attributes and any uniform data, then outputs a color (and optionally depth). it is the last programmable stage before raster operations.",
        intuition: "the vertex shader positions the geometry; the fragment shader paints every pixel of that geometry. for scientific visualization it is often used to map a scalar field to a color scale.",
        why: "real-time density-field and isosurface visualization in the browser is only possible because the color mapping can be done entirely on the gpu.",
        inWork: "the live density visualization in the topology-optimization tool used a fragment shader. on mobile the mediump precision collapsed small density differences into the same color band; forcing highp restored smooth gradients.",
        related: ["webgl", "shader", "highp", "color-mapping"]
    },
    {
        id: "highp",
        term: "highp",
        categories: ["web-viz"],
        status: "used",
        level: "foundational",
        short: "the highest precision qualifier available for floating-point variables in glsl; typically 32-bit float on desktop and many mobile gpus.",
        definition: "glsl precision qualifiers (lowp, mediump, highp) tell the driver how much numeric precision is required. highp is the only qualifier that guarantees enough mantissa bits for smooth scientific color maps and stable iterative calculations.",
        intuition: "mediump on a mali gpu effectively gave about 10 bits of mantissa. density values that differed by less than ~0.002 collapsed to the same color, making the optimizer look frozen even though the cpu-side numbers were still changing.",
        why: "visualization bugs that only appear on mobile are frequently precision problems. highp is the blunt but reliable fix.",
        inWork: "the 2026-03-14 journal entry is the exact post-mortem of this issue. forcing highp in the density fragment shader restored the visual and confirmed the underlying optimizer was fine.",
        related: ["fragment-shader", "mediump", "floating-point-precision"]
    },

    // ========== 11. CYBER-PHYSICAL ==========
    {
        id: "cyber-physical-system",
        term: "cyber-physical system (CPS)",
        categories: ["cps"],
        status: "learning",
        level: "intermediate",
        short: "an engineered system that tightly integrates computation, networking, and physical processes.",
        definition: "a cps embeds software and network communication inside a physical plant so that the computing elements monitor and control the physical behavior in real time. examples include industrial control systems, autonomous vehicles, and smart grids.",
        intuition: "the 2r arm with camera feedback and pid loops is a small cps. the same idea scaled up is a power plant or a robotic assembly line.",
        why: "as mechanical systems acquire more sensors, actuators, and software, the boundary between “the machine” and “the computer” disappears. security and correctness then become joint cyber-physical problems.",
        inWork: "listed as an explicit area of interest on the site. no production cps security project has been completed yet, so the whole category remains in the learning / exploring state.",
        related: ["industrial-control-system", "embedded-system", "white-hat-security"]
    },

    // ========== 12. ENGINEERING METHODOLOGY ==========
    {
        id: "validation",
        term: "validation",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "the process of confirming that a model or simulation accurately represents the real physical system of interest.",
        definition: "validation asks “are we solving the right equations for the real world?” it compares simulation predictions against experimental measurements or trusted reference data. it is distinct from verification (which asks “are we solving the equations correctly?”).",
        intuition: "your fea code can be perfectly bug-free and still give wrong answers if the material model, boundary conditions, or load assumptions do not match reality. validation is the experimental check that catches that mismatch.",
        why: "without validation, simulation results are only hypotheses. every serious engineering decision needs evidence that the model is faithful enough for the intended use.",
        inWork: "the entire 2r arm control-transfer story (simulated gains → real hardware → observed overshoot and residual error → gravity compensation) is a validation loop. the fdm link failure and subsequent knockdown factor is another.",
        related: ["verification", "experimental-validation", "benchmark"]
    },
    {
        id: "verification",
        term: "verification",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the process of confirming that a numerical implementation correctly solves the mathematical equations it claims to solve.",
        definition: "verification checks code correctness against manufactured solutions, analytical benchmarks, or highly refined reference solutions. it does not claim that the equations themselves describe reality — only that the discrete solution matches the continuous math.",
        intuition: "you can verify a stiffness-matrix assembler by checking that the sum of all entries equals the known dense result for a tiny patch. that test says nothing about whether the underlying continuum model is right for the physical part.",
        why: "bugs in assembly, boundary-condition application, or solver tolerances produce plausible-looking but completely wrong results. verification is the only systematic way to catch them.",
        inWork: "the 2026-04-27 journal entry describes exactly this: a unit test that builds a 3-element patch, converts coo→csr, and asserts that the frobenius norm of (k_sparse − k_dense) is below 1e-12. that test caught the off-by-one indexing bug.",
        related: ["validation", "patch-test", "benchmark", "unit-test"]
    },

    // ========== 13. EXPERIMENTAL ==========
    {
        id: "post-mortem",
        term: "post-mortem",
        categories: ["experimental", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a structured examination of a failed part, experiment, or simulation to determine the root cause and extract lessons.",
        definition: "after a physical failure or a simulation crash, a post-mortem collects evidence (fracture surfaces, log files, residual plots, material coupons) and reconstructs the sequence of events that led to the unwanted outcome.",
        intuition: "the part cracked. instead of just reprinting and hoping, you cut it open, look at the fracture surface, measure the actual interlayer strength, and update both the manufacturing process and the analysis allowables.",
        why: "failures are expensive teachers. a good post-mortem turns a broken part into permanent process knowledge.",
        inWork: "the 2r forearm link failure received a full post-mortem: crack initiation site, layer orientation, coupon tests, and the resulting knockdown factor. the memory-spike and energy-drift incidents in the journal are software post-mortems.",
        related: ["root-cause-analysis", "failure-analysis", "experimental-validation"]
    },

    // ========== 14. MATHEMATICAL FOUNDATIONS ==========
    {
        id: "gradient",
        term: "gradient",
        categories: ["math", "topo-opt", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the vector of partial derivatives of a scalar function; it points in the direction of steepest ascent.",
        definition: "for a scalar function f(x), the gradient ∇f is the vector whose components are ∂f/∂x_i. in optimization it supplies the direction used by gradient-based algorithms; in continuum mechanics it appears in strain and heat-flux definitions.",
        intuition: "if you stand on a hillside, the gradient of height is the vector that points straight uphill. take a step in the opposite direction and you descend fastest.",
        why: "almost every continuous optimization method, every sensitivity analysis, and every constitutive law that involves rates ultimately needs gradients.",
        inWork: "topology optimization is driven by the sensitivity (gradient) of compliance with respect to the density variables. the adjoint method is used precisely because forming those gradients by finite differences would be prohibitively expensive.",
        related: ["sensitivity-analysis", "adjoint-method", "objective-function"]
    },
    {
        id: "adjoint-method",
        term: "adjoint method",
        categories: ["math", "topo-opt", "num-methods"],
        status: "used",
        level: "advanced",
        short: "an efficient technique for computing the gradient of an objective with respect to many design variables by solving one additional linear system.",
        definition: "when the objective depends on the solution of a state equation (e.g. Ku = f), the adjoint method introduces a dual variable λ that satisfies a transposed system. the gradient with respect to all design variables can then be obtained from a single matrix-vector product involving λ.",
        intuition: "finite differences would require one extra solve per design variable. the adjoint needs only one extra solve total, regardless of how many densities you have. that is why large-scale topology optimization is practical.",
        why: "it is the enabling technology for gradient-based topology optimization with tens or hundreds of thousands of design variables.",
        inWork: "the generative cto engine uses the adjoint method for compliance sensitivities. the journal explicitly notes that the sensitivity field was computed with the adjoint approach and that each volume step took 42–48 oc iterations.",
        related: ["sensitivity-analysis", "gradient", "topology-optimization", "compliance"]
    },

    // ========== 15. DYNAMICS PROJECTS (specialized) ==========
    {
        id: "harmonic-excitation",
        term: "harmonic excitation",
        categories: ["dyn-projects", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "a forcing function that varies sinusoidally in time at a single frequency.",
        definition: "harmonic excitation is a load or base motion of the form F(t) = F₀ sin(ωt) or F₀ cos(ωt). the steady-state response of a linear system is also harmonic at the same frequency, with amplitude and phase determined by the frequency-response function.",
        intuition: "shake a structure at one pure frequency long enough and every linear mode that can be excited will settle into a constant-amplitude oscillation at that same frequency.",
        why: "it is the simplest realistic dynamic load case and the foundation for modal testing, vibration isolation studies, and resonance avoidance.",
        inWork: "several of the dynamics simulations (ds2, ds3, …) are driven by harmonic base motion or harmonic forces in the 3–5 rad/s range. the journal entries on those models focus on energy transfer and mode coupling under that excitation.",
        related: ["angular-frequency", "resonance", "base-excitation", "forced-vibration"]
    },
    {
        id: "base-excitation",
        term: "base excitation",
        categories: ["dyn-projects", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "a prescribed motion of the support or foundation of a system, used as the input instead of an applied force.",
        definition: "in a base-excitation problem the displacement (or acceleration) of the support is given as a function of time. the absolute motion of the masses is then the sum of the base motion and the relative motion across the springs/dampers.",
        intuition: "instead of pushing on the mass, you shake the floor the mass is sitting on. earthquakes, vehicle ride, and shaker-table tests are all base-excitation problems.",
        why: "many real vibration environments are more naturally described as motion inputs than as force inputs.",
        inWork: "the multi-body block-and-rod system (ds2) is subjected to harmonic base excitation. deriving the effective forcing that appears in the relative coordinates was one of the modeling points noted in the project description.",
        related: ["harmonic-excitation", "forced-vibration", "vibration-isolation"]
    },
    {
        id: "finite-element",
        term: "finite element",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "the basic building block of a finite-element mesh — a simple geometric shape (triangle, tetrahedron, etc.) with assumed approximate solution behavior inside it.",
        definition: "a finite element is a subdomain of the discretized continuum on which the unknown field (displacement, temperature, etc.) is approximated by simple shape functions. nodes at the element corners (and sometimes mid-sides) carry the degrees of freedom that are solved for globally.",
        intuition: "instead of trying to describe the whole structure with one complicated function, you cover it with many tiny pieces and use a simple polynomial on each piece. the pieces talk to each other only through the shared nodes.",
        why: "everything in fem — stiffness matrices, assembly, mesh quality — ultimately lives at the element level.",
        inWork: "both the fea playground and the generative cto engine assemble element stiffness matrices before scattering them into the global system. element type and order directly affect accuracy and cost.",
        related: ["mesh", "node", "shape-function", "element-assembly", "stiffness-matrix"]
    },
    {
        id: "node",
        term: "node",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "a point in the mesh that carries one or more degrees of freedom (displacements, rotations, temperatures, etc.).",
        definition: "nodes are the discrete locations where the primary unknowns of the finite-element problem are defined. elements connect nodes, and the global system size is determined by the total number of free nodal dofs.",
        intuition: "think of the mesh as a set of pins (nodes) connected by rubber bands or rigid bars (elements). the pins are what actually move when the structure deforms.",
        why: "boundary conditions are applied at nodes, results are reported at nodes, and the size of Ku = f is exactly the number of free nodal dofs.",
        inWork: "mesh refinement studies in the journal are really about increasing node density in critical regions while keeping the far-field coarse enough to stay under memory limits.",
        related: ["mesh", "degrees-of-freedom", "finite-element", "boundary-condition"]
    },
    {
        id: "shape-function",
        term: "shape function",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the interpolation functions used inside an element to reconstruct the field from nodal values.",
        definition: "shape functions N_i map the nodal degrees of freedom to a continuous field inside the element: u(x) ≈ Σ N_i(x) u_i. they are usually low-order polynomials chosen so that they equal 1 at their own node and 0 at all other nodes of the element.",
        intuition: "once you know the displacements at the corners of a triangle, the shape functions tell you the displacement at every point inside that triangle by smooth interpolation.",
        why: "the quality of the approximation, the sparsity pattern of the element matrix, and the ability to represent rigid-body modes all depend on the choice of shape functions.",
        inWork: "linear triangular elements (constant-strain) are the workhorse in the 2d playground and the generative engine because they keep assembly simple and the code easy to verify.",
        related: ["finite-element", "element-assembly", "stiffness-matrix"]
    },
    {
        id: "element-assembly",
        term: "element assembly",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the process of scattering each element’s local stiffness and force contributions into the global system matrices and vectors.",
        definition: "after the local element matrix k^e and force vector f^e are formed, assembly maps the local degrees of freedom to their global indices and adds the contributions into the global K and f. the mapping is usually stored as a connectivity array.",
        intuition: "each little element only “knows” its own nodes. assembly is the bookkeeping step that puts every element’s numbers into the correct rows and columns of the giant global matrix.",
        why: "assembly is where the sparse structure of K is born and where indexing bugs (off-by-one, wrong connectivity) most often appear.",
        inWork: "the 2026-04-27 journal entry documents an off-by-one bug in the coo→csr converter that only showed up on certain mesh sizes; a 3-element patch test caught it.",
        related: ["stiffness-matrix", "sparse-matrix", "local-to-global-mapping", "coo-format"]
    },
    {
        id: "dirichlet-boundary-condition",
        term: "dirichlet boundary condition",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "foundational",
        short: "a boundary condition that directly prescribes the value of the primary unknown (e.g. fixed displacement).",
        definition: "dirichlet conditions set u = ū on part of the boundary. in the discrete system they are enforced by eliminating those degrees of freedom or by modifying the rows of K and f so the prescribed values are satisfied exactly.",
        intuition: "nailing a node to a fixed location is a dirichlet condition. the solver is no longer allowed to move that dof; it becomes a known number instead of an unknown.",
        why: "without enough dirichlet conditions the global stiffness matrix is singular (rigid-body modes remain).",
        inWork: "every structural solve in the playground and the generative engine starts by applying support constraints as dirichlet conditions on selected nodes.",
        related: ["boundary-condition", "neumann-boundary-condition", "degrees-of-freedom"]
    },
    {
        id: "neumann-boundary-condition",
        term: "neumann boundary condition",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "foundational",
        short: "a boundary condition that prescribes the flux or traction (derivative of the primary unknown) on part of the boundary.",
        definition: "neumann conditions specify the value of the normal derivative or the traction vector on the boundary. in structural mechanics they appear as applied forces or pressures and are assembled directly into the global force vector.",
        intuition: "pushing on a face with a known force is a neumann condition. the displacement on that face is still free; only the force balance is prescribed.",
        why: "loads are almost always neumann data. mixing them correctly with dirichlet supports is what makes a well-posed boundary-value problem.",
        inWork: "point loads and distributed pressures in the cantilever benchmarks and the 2r stress checks are applied as neumann data on the appropriate nodes or edges.",
        related: ["boundary-condition", "dirichlet-boundary-condition", "force-vector"]
    },
    {
        id: "youngs-modulus",
        term: "young's modulus",
        categories: ["comp-mech", "cad-mfg"],
        status: "used",
        level: "foundational",
        short: "the slope of the linear portion of the uniaxial stress–strain curve; a measure of material stiffness.",
        definition: "young’s modulus E is defined by σ = E ε in uniaxial tension or compression within the linear-elastic range. it has units of stress (pa, mpa, gpa) and appears in every isotropic linear-elastic constitutive law.",
        intuition: "a high young’s modulus means the material barely stretches under load (steel). a low value means it stretches a lot (rubber).",
        why: "it is the single most important material parameter for linear structural analysis and for the stiffness interpolation used in simp.",
        inWork: "the generative engine and the playground both take E as a user or material input. the fdm knockdown work effectively reduces the usable E (and strength) in the weak direction.",
        related: ["poisson-ratio", "linear-elasticity", "constitutive-model", "simp"]
    },
    {
        id: "poisson-ratio",
        term: "poisson's ratio",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "the negative ratio of transverse strain to axial strain under uniaxial loading.",
        definition: "poisson’s ratio ν = −ε_transverse / ε_axial. for most metals it lies between 0.25 and 0.35; for incompressible materials it approaches 0.5. it appears in the isotropic elasticity tensor alongside young’s modulus.",
        intuition: "when you stretch a rubber band it gets thinner. poisson’s ratio quantifies how much thinner.",
        why: "it controls the coupling between volumetric and shear response and affects the conditioning of the stiffness matrix near the incompressible limit.",
        inWork: "standard isotropic linear-elastic material cards in both fea tools use a user-supplied or default poisson ratio together with young’s modulus.",
        related: ["youngs-modulus", "linear-elasticity", "constitutive-model"]
    },
    {
        id: "safety-factor",
        term: "safety factor",
        categories: ["comp-mech", "cad-mfg", "eng-method"],
        status: "used",
        level: "foundational",
        short: "the ratio of a material’s allowable or failure strength to the actual stress expected in service.",
        definition: "factor of safety n = σ_allowable / σ_applied (or load_failure / load_service). values greater than 1 indicate margin; the required magnitude depends on uncertainty, consequences of failure, and code requirements.",
        intuition: "if the part is predicted to see 50 mpa and the material fails at 150 mpa, the safety factor is 3. you keep that margin because real loads, real material, and real geometry are never perfect.",
        why: "it is the simplest quantitative way to turn an analysis result into a go / no-go design decision.",
        inWork: "the 2r forearm link was originally designed to a safety factor of ~2.1 based on isotropic pla properties. after the layer-adhesion failure a knockdown was applied, which effectively lowered the usable safety factor until the reprint orientation fixed the weak plane.",
        related: ["knockdown-factor", "allowable-stress", "stress-concentration"]
    },
    {
        id: "stress-concentration",
        term: "stress concentration",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a local elevation of stress caused by geometric discontinuities such as holes, fillets, notches, or sharp corners.",
        definition: "the stress-concentration factor k_t is the ratio of the peak local stress to the nominal far-field stress. it is a purely geometric quantity for linear elasticity and can be read from charts or computed by fine-mesh fea.",
        intuition: "force flow lines have to squeeze around a hole or a sharp re-entrant corner, so the stress spikes there even if the average stress is modest.",
        why: "fatigue cracks and brittle fractures almost always start at stress concentrations. ignoring them is a common way to get surprised by premature failure.",
        inWork: "the root fillet of the 2r forearm link was the initiation site of the layer-adhesion crack. mesh refinement studies near that fillet were part of the post-mortem.",
        related: ["mesh-refinement", "safety-factor", "fillet"]
    },
    {
        id: "coo-format",
        term: "coo format",
        categories: ["comp-mech", "num-methods", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "coordinate (triplet) storage for a sparse matrix: three arrays holding row index, column index, and value for every nonzero.",
        definition: "coo stores a sparse matrix as three parallel arrays (row, col, val). it is the most convenient format for incremental assembly because you can simply append triplets and sort/sum them later.",
        intuition: "instead of a giant 2-d array full of zeros, you keep a list of (i, j, value) for every entry that is not zero. assembly just pushes more triplets onto the list.",
        why: "almost every finite-element code first builds the matrix in coo (or a closely related triplet form) and then converts to csr/csc for the actual solve.",
        inWork: "the custom c++ assembler and the pure-js playground both accumulate element contributions as coo triplets before converting to csr. the off-by-one bug lived in that conversion step.",
        related: ["csr-format", "sparse-matrix", "nnz", "element-assembly"]
    },
    {
        id: "csr-format",
        term: "csr format",
        categories: ["comp-mech", "num-methods", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "compressed sparse row storage — the standard format for fast matrix-vector products with general sparse matrices.",
        definition: "csr stores three arrays: values (the nonzeros in row-major order), column indices (matching the values), and row pointers (the starting offset of each row in the other two arrays). matrix-vector multiplication then streams contiguously through memory.",
        intuition: "once the matrix is finished, you never need random access to arbitrary (i,j) entries again — you only need to multiply by vectors. csr makes that multiply cache-friendly.",
        why: "iterative solvers (cg, gmres, \ldots) spend almost all their time in sparse matrix-vector products; csr is the format that makes those products fast.",
        inWork: "both the scipy path in the generative engine and the hand-written js/c++ converters target csr for the subsequent conjugate-gradient solves.",
        related: ["coo-format", "sparse-matrix", "conjugate-gradient", "nnz"]
    },
    {
        id: "nnz",
        term: "nonzero (nnz)",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the number of nonzero entries in a sparse matrix; the primary measure of matrix storage and arithmetic cost.",
        definition: "nnz is simply the count of entries that are not zero. for a typical 2-d linear finite-element stiffness matrix nnz is on the order of 10–20 times the number of degrees of freedom.",
        intuition: "a dense n×n matrix has n² entries. a sparse one with the same n may have only 15n nonzeros. that factor of n is the difference between fitting in memory and not.",
        why: "memory use, factorization fill-in, and the cost of every matrix-vector product all scale with nnz, not with n².",
        inWork: "the journal entry on the aborted mesh-convergence study quotes an nnz of about 2.4×10⁷ for the refined shoulder mesh — enough to push the pure-numpy path past the process memory limit.",
        related: ["sparse-matrix", "csr-format", "coo-format"]
    },
    {
        id: "patch-test",
        term: "patch test",
        categories: ["comp-mech", "num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "a simple verification problem that checks whether an element formulation can represent constant stress (or constant strain) states exactly.",
        definition: "a small patch of elements is subjected to boundary conditions that should produce a known constant stress field. if the computed nodal stresses and displacements match the analytical constant field to machine precision, the element passes the patch test.",
        intuition: "if even a constant-stress state is wrong, the element is fundamentally broken. the patch test is the first filter every new element implementation has to pass.",
        why: "it is the quickest rigorous way to catch assembly bugs, wrong shape-function derivatives, or incorrect constitutive evaluations.",
        inWork: "the unit test that caught the coo→csr off-by-one error builds a 3-element patch, converts formats, and asserts that the frobenius norm of the difference against a dense reference is below 1e-12.",
        related: ["verification", "element-assembly", "stiffness-matrix"]
    },
    {
        id: "design-domain",
        term: "design domain",
        categories: ["topo-opt"],
        status: "used",
        level: "foundational",
        short: "the geometric region inside which the optimizer is allowed to distribute material.",
        definition: "the design domain Ω is the fixed region that contains all candidate material points. non-design regions (solid or void that must stay unchanged) can be carved out of it. the volume fraction constraint is always expressed relative to the measure of Ω.",
        intuition: "you draw a box (or a more complicated shape) and tell the optimizer “you may only put material inside this box.” everything outside is off-limits.",
        why: "it defines the feasible set of the topology optimization problem and is the region that must be meshed.",
        inWork: "every cantilever and 2-d benchmark in the generative engine starts with an explicit rectangular design domain and optional non-design solid supports or load pads.",
        related: ["topology-optimization", "volume-fraction", "non-design-region"]
    },
    {
        id: "density-field",
        term: "density field",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "the spatially varying design variable field ρ(x) ∈ [0,1] that indicates how much material is present at each point.",
        definition: "in density-based topology optimization the design is represented by a scalar field ρ that is discretized at the element (or nodal) level. ρ = 1 is solid, ρ = 0 is void, and intermediate values are penalized by simp or projected away.",
        intuition: "the optimizer is painting a grayscale image over the design domain. black is material, white is empty, gray is the temporary compromise that the penalization and projection try to eliminate.",
        why: "it is the fundamental design variable of the most widely used topology-optimization formulation.",
        inWork: "the live density visualization, the volume-fraction sweeps, and the heaviside projection experiments in the journal all operate directly on this field.",
        related: ["simp", "volume-fraction", "heaviside-projection", "density-filter"]
    },
    {
        id: "penalization",
        term: "penalization",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "the practice of making intermediate densities artificially inefficient so the optimizer prefers pure solid or pure void.",
        definition: "in simp the young’s modulus is interpolated as E(ρ) = E₀ ρ^p with p > 1. because stiffness grows slower than volume for intermediate ρ, the optimizer is driven toward the discrete 0-1 limits.",
        intuition: "if half-density material gives you far less than half the stiffness, the algorithm quickly learns that gray is a bad bargain and pushes every element toward black or white.",
        why: "without penalization the optimizer happily leaves large gray regions that cannot be manufactured.",
        inWork: "the journal repeatedly notes the presence of residual gray at modest filter radii and the subsequent use of continuation on the penalization exponent or on the projection parameter β.",
        related: ["simp", "intermediate-density", "continuation", "heaviside-projection"]
    },
    {
        id: "optimality-criteria",
        term: "optimality criteria (oc)",
        categories: ["topo-opt"],
        status: "used",
        level: "advanced",
        short: "a fixed-point update scheme commonly used in topology optimization that rescales densities according to the ratio of sensitivity to the lagrange multiplier of the volume constraint.",
        definition: "the classical oc update is ρ_new = ρ_old × (sensitivity / (λ × volume_sensitivity))^η, followed by a projection onto the admissible density box and a bisection search on λ to enforce the volume constraint exactly.",
        intuition: "elements that give a lot of stiffness per unit volume get denser; elements that give little get thinner. the lagrange multiplier λ is adjusted until the total volume matches the target.",
        why: "it is simple, fast, and works surprisingly well for compliance minimization with a single volume constraint — the workhorse problem of topology optimization.",
        inWork: "the generative cto engine uses an oc update. the journal records 42–48 oc iterations per volume-fraction step to reach a relative change below 1e-4.",
        related: ["topology-optimization", "sensitivity-analysis", "volume-fraction", "continuation"]
    },
    {
        id: "continuation",
        term: "continuation",
        categories: ["topo-opt", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the gradual increase of a difficult parameter (penalization exponent, projection β, etc.) so the optimizer can track a path of solutions instead of jumping straight to a hard non-convex problem.",
        definition: "continuation (or homotopy) methods start with a relaxed, almost convex problem and slowly tighten the parameters that introduce non-convexity. each intermediate solution is used as the warm start for the next, harder problem.",
        intuition: "if you turn the penalization up to 3 on the first iteration the optimizer can get stuck in a bad local minimum. if you start at 1 and ramp up, it has a chance to find a better basin.",
        why: "many topology-optimization problems become severely non-convex once projection or high penalization is active; continuation is the practical way to keep convergence reliable.",
        inWork: "the planned increase of the heaviside projection parameter β and the earlier volume-fraction sweeps are both forms of continuation.",
        related: ["heaviside-projection", "penalization", "optimality-criteria"]
    },
    {
        id: "checkerboarding",
        term: "checkerboarding",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "the alternating solid-void pattern that appears in topology optimization when no length-scale control is present; it is numerically stiff but physically meaningless.",
        definition: "checkerboarding is a numerical instability in which neighboring elements take opposite density values (1-0-1-0\ldots). the artificial stiffness of the pattern is an artifact of the element formulation and the lack of a filter or other regularization.",
        intuition: "the optimizer discovers that a checkerboard of solid and void elements looks stiffer on a coarse mesh than a smooth solid region of the same volume. the pattern cannot be manufactured and disappears under mesh refinement or filtering.",
        why: "it is the classic symptom that the problem is under-regularized. density filters or sensitivity filters are the standard cure.",
        inWork: "the density filter (and later morphological closing) in the generative engine exists primarily to suppress checkerboarding and to impose a minimum member size.",
        related: ["density-filter", "mesh-dependency", "minimum-member-size"]
    },
    {
        id: "minimum-member-size",
        term: "minimum member size",
        categories: ["topo-opt", "cad-mfg"],
        status: "used",
        level: "intermediate",
        short: "a manufacturability constraint that prevents the optimizer from producing structural members thinner than a prescribed length scale.",
        definition: "minimum-member-size control is usually realized by a density or sensitivity filter whose radius is tied to the desired minimum feature width, sometimes combined with a morphological closing operation.",
        intuition: "if the printer or the milling tool cannot reliably make a 0.5 mm strut, there is no point letting the optimizer create one. the filter radius becomes a proxy for that process limit.",
        why: "without it the optimizer freely generates needle-thin members that look great in the density plot and fail in the real world.",
        inWork: "the journal entry on manufacturing constraints explicitly sets the closing radius to 1.2× the intended minimum member width and accepts the resulting ~8 % compliance penalty.",
        related: ["density-filter", "length-scale-control", "morphological-closing", "design-for-manufacturability"]
    },
    {
        id: "configuration-space",
        term: "configuration space",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the space whose coordinates are the robot’s joint variables; each point corresponds to one complete posture of the mechanism.",
        definition: "for an n-dof serial chain the configuration space is typically an n-dimensional torus or a subset thereof. obstacles, joint limits, and singularities appear as forbidden regions or lower-dimensional subsets inside this space.",
        intuition: "instead of thinking about the arm in 3-d cartesian space, you think about a point moving inside an n-dimensional box (or torus) whose axes are the joint angles.",
        why: "path planning, singularity avoidance, and many theoretical results are most naturally stated in configuration space.",
        inWork: "the 2r analytical ik produces two configurations (elbow-up / elbow-down) for most reachable points; the journal describes the need for hysteresis so the solver does not chatter between those two points in configuration space when the target is near the workspace boundary.",
        related: ["inverse-kinematics", "workspace", "singularity", "joint-space"]
    },
    {
        id: "workspace",
        term: "workspace",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the set of all points (or poses) that the end effector can reach.",
        definition: "the reachable workspace is the image of the configuration space under the forward-kinematics map. for a 2r planar arm it is an annular region bounded by |L₁−L₂| and L₁+L₂.",
        intuition: "draw every possible tip position the arm can touch; the resulting blob is the workspace. points outside it are simply unreachable.",
        why: "task locations must lie inside the workspace, and the quality of inverse kinematics (and the proximity to singularities) changes dramatically near the boundary.",
        inWork: "the singularity and hysteresis work on the 2r arm was driven by targets approaching the outer reach circle — exactly the workspace boundary.",
        related: ["reachable-workspace", "inverse-kinematics", "singularity", "forward-kinematics"]
    },
    {
        id: "end-effector",
        term: "end effector",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the tool or gripper at the distal end of a robotic manipulator; the part whose pose is usually the task variable.",
        definition: "the end effector is the last link in the kinematic chain. its position and orientation are the quantities that inverse kinematics tries to control and that the jacobian maps joint velocities onto.",
        intuition: "everything the robot does in the world ultimately happens at the end effector — the gripper, the welding torch, the paddle, etc.",
        why: "almost every motion-planning and control specification is written in terms of end-effector pose or velocity.",
        inWork: "the 2r planar “paddle” is the end effector. both the analytical ik and the jacobian analysis are written with respect to its cartesian position.",
        related: ["forward-kinematics", "inverse-kinematics", "jacobian", "task-space"]
    },
    {
        id: "homogeneous-transformation",
        term: "homogeneous transformation",
        categories: ["robot-kin", "math"],
        status: "used",
        level: "intermediate",
        short: "a 4×4 matrix that simultaneously represents a rotation and a translation, allowing rigid-body motions to be composed by ordinary matrix multiplication.",
        definition: "a homogeneous transform T = [ R  t ; 0  1 ] packs a 3×3 rotation matrix R and a 3×1 translation t into a single 4×4 matrix. successive frames along a kinematic chain are multiplied to obtain the pose of the end effector.",
        intuition: "instead of keeping rotation and translation as two separate objects that you have to apply in the right order, you put them in one matrix and just multiply.",
        why: "it is the standard bookkeeping tool for serial-chain forward kinematics and for scene-graph transforms in 3-d graphics.",
        inWork: "both the physical 2r code and the three.js robosim use homogeneous transforms (or their 2-d analogues) to propagate link poses from base to tip.",
        related: ["forward-kinematics", "rotation-matrix", "transformation-matrix"]
    },
    {
        id: "pseudoinverse",
        term: "pseudoinverse",
        categories: ["robot-kin", "math", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a generalized matrix inverse that exists even for rectangular or rank-deficient matrices; commonly used to solve under- or over-determined linear systems.",
        definition: "the moore-penrose pseudoinverse A⁺ satisfies the four penrose conditions and gives the minimum-norm least-squares solution to Ax = b. for a full-rank jacobian it reduces to the ordinary left or right inverse.",
        intuition: "when the jacobian is not square or is singular, you cannot invert it. the pseudoinverse still gives you the “best possible” joint velocity that realizes a desired cartesian velocity in the least-squares sense.",
        why: "it is the starting point for resolved-rate motion control and for the damped least-squares regularization used near singularities.",
        inWork: "the damped least-squares formula used on the 2r arm is exactly a regularized pseudoinverse: Jᵀ(JJᵀ + λ²I)⁻¹.",
        related: ["jacobian", "damped-least-squares", "inverse-kinematics", "moore-penrose-pseudoinverse"]
    },
    {
        id: "proportional-gain",
        term: "proportional gain",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the k_p term in a pid controller that produces a corrective action proportional to the current error.",
        definition: "u_p = k_p e. larger k_p reduces rise time and steady-state error for many plants, but excessive values produce overshoot and can destabilize the loop.",
        intuition: "the farther you are from the target, the harder the controller pushes. that push is scaled by k_p.",
        why: "it is the first gain most people tune and the one that most directly trades speed against stability.",
        inWork: "the initial transfer of simulated gains to the physical 2r arm produced noticeable overshoot; the subsequent retune raised the derivative term while keeping proportional action in a stable range.",
        related: ["pid-controller", "derivative-gain", "integral-gain", "overshoot"]
    },
    {
        id: "derivative-gain",
        term: "derivative gain",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the k_d term in a pid controller that produces a corrective action proportional to the rate of change of error.",
        definition: "u_d = k_d de/dt. derivative action damps the response and reduces overshoot, but it amplifies high-frequency noise and can make the actuator chatter if the signal is not filtered.",
        intuition: "if the error is shrinking quickly, derivative action eases off so you do not fly past the setpoint. if the error is growing, it pushes harder.",
        why: "it is the primary knob for controlling overshoot and settling behavior on mechanical systems with inertia.",
        inWork: "after the 150 g tip-load test the shoulder joint’s derivative gain was increased by ~30 % to bring the 9 % overshoot back down.",
        related: ["pid-controller", "proportional-gain", "overshoot", "damping"]
    },
    {
        id: "integral-gain",
        term: "integral gain",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the k_i term in a pid controller that accumulates past error and drives steady-state offset to zero.",
        definition: "u_i = k_i ∫ e(τ) dτ. integral action eliminates constant disturbances and steady-state error at the cost of slower response and the risk of wind-up when the actuator saturates.",
        intuition: "if a small error persists for a long time, the integral term slowly builds up until the error is finally pushed to zero.",
        why: "gravity bias, friction, and other constant loads leave a residual offset that pure proportional control cannot remove.",
        inWork: "the residual 0.7° gravity-related offset on the 2r shoulder was ultimately removed by an explicit gravity-compensation feed-forward rather than by cranking integral gain alone.",
        related: ["pid-controller", "steady-state-error", "integral-windup"]
    },
    {
        id: "settling-time",
        term: "settling time",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the time required for the system response to enter and remain inside a specified error band around the final value.",
        definition: "commonly the 2 % or 5 % settling time is reported. it is a direct measure of how long the transient lasts after a step reference or disturbance.",
        intuition: "how long do you have to wait before the arm is “close enough” and stays there.",
        why: "cycle time and productivity in real tasks are often limited by settling time rather than by pure rise time.",
        inWork: "the retuned 2r shoulder step response (0 → 45°) settled in 0.38 s with 9 % overshoot after the derivative increase.",
        related: ["overshoot", "rise-time", "pid-controller", "step-response"]
    },
    {
        id: "state-space-model",
        term: "state-space model",
        categories: ["robot-ctrl", "math", "dynamics"],
        status: "studied",
        level: "advanced",
        short: "a first-order vector differential equation ẋ = Ax + Bu, y = Cx + Du that describes a linear system in terms of its internal state.",
        definition: "the state vector x contains enough information to predict the future evolution of the system given the input u. the matrices A, B, C, D completely characterize a linear time-invariant system.",
        intuition: "instead of a high-order scalar ode you keep a list of first-order variables (positions, velocities, currents, \ldots) and write how each one depends on the others and on the inputs.",
        why: "modern control design (lqr, pole placement, kalman filters, \ldots) is almost always done in state space.",
        inWork: "the inverted triple-pendulum study linearized the nonlinear equations about the upright equilibrium to obtain a state-space model that was then used for lqr design.",
        related: ["lqr", "eigenvalue", "linearization", "controllability"]
    },
    {
        id: "moment-of-inertia",
        term: "moment of inertia",
        categories: ["dynamics", "robot-kin"],
        status: "used",
        level: "foundational",
        short: "the rotational analogue of mass; a measure of an object’s resistance to angular acceleration about a given axis.",
        definition: "for a rigid body I = ∫ r² dm. it appears in the rotational form of newton’s second law τ = I α and in the kinetic-energy term ½ I ω².",
        intuition: "a long thin rod is harder to spin about its center than a compact ball of the same mass. that difference is moment of inertia.",
        why: "every rigid-body dynamic model and every robot inertia matrix is built from moments (and products) of inertia of the links.",
        inWork: "the 2r dynamic model and the gravity-compensation term both need the link masses and the locations of the centers of mass; the rotational inertias enter the full equations of motion.",
        related: ["inertia", "kinetic-energy", "rigid-body-dynamics"]
    },
    {
        id: "kinetic-energy",
        term: "kinetic energy",
        categories: ["dynamics", "math"],
        status: "used",
        level: "foundational",
        short: "the energy associated with motion; ½ m v² for a particle or ½ I ω² for a rigid body rotating about a fixed axis.",
        definition: "in classical mechanics the total kinetic energy T is the sum of translational and rotational contributions of every body. lagrange’s equations are formed from the difference T − V.",
        intuition: "anything that is moving has kinetic energy. when two bodies collide elastically that energy is conserved; when they collide inelastically some of it is lost to heat and deformation.",
        why: "energy methods (lagrange, hamilton) are often the cleanest way to derive the equations of motion for constrained multi-body systems.",
        inWork: "the energy-drift diagnosis in the two-disk simulation and the lagrange derivations for the various dynamics demos all start from explicit expressions for kinetic and potential energy.",
        related: ["potential-energy", "conservation-of-energy", "lagrange"]
    },
    {
        id: "potential-energy",
        term: "potential energy",
        categories: ["dynamics", "math"],
        status: "used",
        level: "foundational",
        short: "the energy associated with configuration; gravitational m g h and elastic ½ k x² are the two most common forms.",
        definition: "potential energy V is a scalar function of position such that the conservative force is minus its gradient. total mechanical energy T + V is conserved when only conservative forces act and no numerical dissipation is present.",
        intuition: "raise a mass or stretch a spring and you store energy that can later be converted back into motion.",
        why: "together with kinetic energy it supplies the lagrangian and therefore the entire equations of motion for conservative systems.",
        inWork: "every spring-coupled and pendulum simulation in the dynamics suite includes gravitational and/or elastic potential terms; energy conservation is used as a diagnostic.",
        related: ["kinetic-energy", "conservation-of-energy", "spring"]
    },
    {
        id: "hookes-law",
        term: "hooke's law",
        categories: ["dynamics", "comp-mech"],
        status: "used",
        level: "foundational",
        short: "the linear force–displacement relation for an ideal spring: F = −k x.",
        definition: "hooke’s law states that the restoring force of a spring is proportional to its extension (or compression) and opposite in direction. the constant of proportionality is the spring stiffness k.",
        intuition: "pull a spring twice as far and it pulls back twice as hard — until you exceed the elastic limit.",
        why: "it is the constitutive law behind every linear spring element in multi-body models and the 1-d analogue of linear elasticity.",
        inWork: "all of the spring-coupled dynamics simulations (disks, blocks, pendulums) use linear hookean springs; the coupling forces are exactly −k Δx.",
        related: ["spring", "spring-constant", "restoring-force", "potential-energy"]
    },
    {
        id: "time-integration",
        term: "time integration",
        categories: ["dynamics", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the numerical process of advancing the state of a dynamic system from one time step to the next.",
        definition: "given ẋ = f(x,t), a time-integration scheme (euler, rk4, newmark, etc.) produces a sequence x₀, x₁, \ldots that approximates the true solution of the ordinary differential equation.",
        intuition: "the continuous equations tell you the velocity and acceleration at every instant. time integration turns those rates into actual positions a small Δt later, over and over.",
        why: "every dynamics simulation is ultimately a time-integration loop. stability, accuracy, and energy behavior are all properties of the chosen scheme and step size.",
        inWork: "the vehicle-dynamics sim uses real-time rk4; the simpler browser demos use fixed-step schemes whose energy drift was carefully monitored and corrected.",
        related: ["time-step", "numerical-stability", "energy-drift", "rk4"]
    },
    {
        id: "linearization",
        term: "linearization",
        categories: ["dynamics", "robot-ctrl", "math"],
        status: "used",
        level: "intermediate",
        short: "the approximation of a nonlinear system by its first-order taylor expansion about an operating point, producing a linear state-space model.",
        definition: "if ẋ = f(x,u), the linearized model about (x₀,u₀) is δẋ = A δx + B δu with A = ∂f/∂x and B = ∂f/∂u evaluated at the operating point.",
        intuition: "most systems are curved, but in a small neighborhood they look flat. linearization replaces the curve by its tangent plane so you can apply linear control theory.",
        why: "eigenvalues, lqr, controllability, and classical stability margins are all defined for linear systems; linearization is how you get those tools to work on nonlinear robots and vehicles.",
        inWork: "the inverted triple-pendulum controller was designed on the linearized model about the upright equilibrium; the open-loop eigenvalues were reported explicitly in the journal.",
        related: ["state-space-model", "eigenvalue", "lqr", "stability"]
    },
    {
        id: "discretization",
        term: "discretization",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "foundational",
        short: "the replacement of a continuous domain or equation by a finite set of algebraic unknowns and equations.",
        definition: "spatial discretization (finite elements, finite volumes, finite differences) turns a pde into a large system of odes or algebraic equations. temporal discretization then turns those odes into a sequence of algebraic solves.",
        intuition: "the real world is continuous. computers only understand finite lists of numbers. discretization is the controlled approximation that turns the continuous problem into something a machine can solve.",
        why: "every numerical method begins with a discretization choice, and that choice dominates both accuracy and computational cost.",
        inWork: "mesh generation in the fea tools is spatial discretization; the fixed time steps in the dynamics demos are temporal discretization.",
        related: ["mesh", "finite-element-method", "discretization-error", "time-integration"]
    },
    {
        id: "condition-number",
        term: "condition number",
        categories: ["num-methods", "comp-mech"],
        status: "studied",
        level: "intermediate",
        short: "a measure of how sensitive the solution of a linear system is to small perturbations in the data or the matrix.",
        definition: "for a matrix A the 2-norm condition number is κ(A) = σ_max / σ_min (ratio of largest to smallest singular value). large κ means the system is ill-conditioned and small relative errors in the input can produce large relative errors in the solution.",
        intuition: "if κ is 10⁶ then you may lose roughly 6 digits of accuracy just from the conditioning, even with perfect arithmetic.",
        why: "mesh distortion, near-incompressibility, and large material contrasts all drive the condition number of the stiffness matrix up and make iterative solvers slower or less accurate.",
        inWork: "the journal notes on mesh quality and on the need for selective refinement are partly motivated by keeping the condition number from exploding.",
        related: ["ill-conditioning", "matrix-conditioning", "iterative-solver", "preconditioning"]
    },
    {
        id: "preconditioning",
        term: "preconditioning",
        categories: ["num-methods", "comp-mech"],
        status: "studied",
        level: "advanced",
        short: "the transformation of a linear system into an equivalent one that is easier for an iterative solver to handle, usually by clustering eigenvalues.",
        definition: "instead of solving Ax = b one solves M⁻¹ A x = M⁻¹ b (left preconditioning) where M is an inexpensive approximation to A. a good preconditioner dramatically reduces the number of iterations required by cg or gmres.",
        intuition: "if the original matrix is badly scaled or has a huge spread of eigenvalues, the iterative solver crawls. multiplying by a cheap approximate inverse makes the effective matrix closer to the identity so convergence speeds up.",
        why: "for large 3-d elasticity problems, preconditioning is often the difference between a solver that finishes in minutes and one that never finishes.",
        inWork: "the pure-js cg solver in the playground is currently un-preconditioned; adding even a simple diagonal or incomplete-factorization preconditioner is a natural next performance step.",
        related: ["conjugate-gradient", "condition-number", "iterative-solver"]
    },
    {
        id: "fillet",
        term: "fillet",
        categories: ["cad-mfg"],
        status: "used",
        level: "foundational",
        short: "a rounded transition between two surfaces or edges, used both for manufacturability and to reduce stress concentration.",
        definition: "a fillet replaces a sharp internal or external corner with a portion of a cylinder or torus of specified radius. in analysis the fillet radius is a critical geometric parameter that controls the local stress peak.",
        intuition: "sharp corners are stress raisers and are also hard to machine or print cleanly. a fillet smooths the corner and spreads the force flow.",
        why: "almost every real mechanical part uses fillets; ignoring them in the cad-to-fea pipeline produces non-conservative stress predictions.",
        inWork: "the crack in the first 2r forearm print initiated at the root fillet. the post-mortem examined both the geometric stress concentration and the layer orientation relative to that fillet.",
        related: ["stress-concentration", "cad", "layer-adhesion"]
    },
    {
        id: "infill",
        term: "infill",
        categories: ["cad-mfg"],
        status: "used",
        level: "foundational",
        short: "the internal structure printed inside the outer walls of an fdm part; expressed as a percentage of solid volume.",
        definition: "infill patterns (grid, gyroid, honeycomb, \ldots) and density control the trade-off between weight, material use, print time, and strength. 100 % infill is effectively solid.",
        intuition: "most of the interior of a printed part is empty or sparsely filled. the infill percentage tells the slicer how much of that interior to actually deposit.",
        why: "structural performance of fdm parts is highly sensitive to infill density and pattern, especially in the presence of anisotropy.",
        inWork: "the failed 2r link was reprinted at 100 % infill with a rotated orientation; the combination of solid interior and better layer direction relative to the principal stress fixed the premature fracture.",
        related: ["fdm", "print-orientation", "layer-adhesion", "anisotropy"]
    },
    {
        id: "print-orientation",
        term: "print orientation",
        categories: ["cad-mfg"],
        status: "used",
        level: "foundational",
        short: "the attitude of a part relative to the build plate; it determines the direction of the weak interlayer planes.",
        definition: "because fdm strength is anisotropic, the orientation of the layers with respect to the principal stress directions has a first-order effect on failure load. orientation also affects support requirements and surface finish.",
        intuition: "if the layers are stacked so that the tensile stress tries to peel them apart, the part is weak. rotate the part so that the same stress runs along the layers and it becomes much stronger.",
        why: "it is one of the few free parameters a designer can change after the geometry is fixed, and it often matters more than the nominal material strength.",
        inWork: "the post-mortem of the cracked forearm link explicitly cites layer orientation as the dominant reason the first print failed far below the isotropic fea prediction.",
        related: ["fdm", "layer-adhesion", "anisotropy", "knockdown-factor"]
    },
    {
        id: "anisotropy",
        term: "anisotropy",
        categories: ["cad-mfg", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "direction-dependent material properties; the opposite of isotropy.",
        definition: "an anisotropic material has different stiffness or strength values along different material axes. fdm parts are a classic example: the filament direction is strong, the interlayer direction is weak.",
        intuition: "wood is anisotropic (strong along the grain, weak across it). a 3-d printed part is the same idea, with the “grain” set by the print path.",
        why: "isotropic fea of an anisotropic part produces non-conservative safety factors and can completely miss the actual failure mode.",
        inWork: "coupon tests on the same pla and print settings gave ~48 mpa along the filament and only ~18 mpa interlayer. that measured anisotropy is what justified the 0.4 knockdown factor.",
        related: ["fdm", "layer-adhesion", "knockdown-factor", "isotropy"]
    },
    {
        id: "reynolds-number",
        term: "reynolds number",
        categories: ["cfd"],
        status: "studied",
        level: "intermediate",
        short: "the dimensionless ratio of inertial forces to viscous forces in a flow; the primary indicator of laminar versus turbulent regime.",
        definition: "re = ρ v l / μ (or v l / ν). low re → viscous-dominated laminar flow; high re → inertia-dominated flow that can become turbulent.",
        intuition: "a tiny insect flying through air is at low reynolds number (viscosity matters a lot). a large airplane is at high reynolds number (inertia dominates).",
        why: "it is the first quantity you compute when you want to know what kind of flow you are dealing with and whether a given simulation will be stable.",
        inWork: "the lbm cfd solver’s stability limits are directly tied to the reynolds number of the simulated flow; higher re demands finer lattices or more sophisticated collision operators.",
        related: ["lattice-boltzmann-method", "laminar-flow", "turbulent-flow", "navier-stokes-equations"]
    },
    {
        id: "navier-stokes-equations",
        term: "navier-stokes equations",
        categories: ["cfd", "math"],
        status: "studied",
        level: "advanced",
        short: "the fundamental momentum and mass-conservation equations that govern the motion of viscous fluids.",
        definition: "the incompressible navier-stokes equations are ∇·v = 0 and ρ(∂v/∂t + v·∇v) = −∇p + μ∇²v + f. they express conservation of mass and momentum for a newtonian fluid.",
        intuition: "they are newton’s second law written for every tiny fluid particle, plus the statement that fluid doesn’t spontaneously appear or disappear.",
        why: "almost every continuum cfd method is a numerical attack on some form of the navier-stokes equations.",
        inWork: "the lattice-boltzmann solver is an alternative kinetic-route to the same macroscopic physics; the project description explicitly contrasts it with traditional navier-stokes discretizations.",
        related: ["lattice-boltzmann-method", "reynolds-number", "continuity-equation"]
    },
    {
        id: "unit-test",
        term: "unit test",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a small, automated check that verifies one specific piece of code (a function, a class, a conversion routine) in isolation.",
        definition: "a unit test calls a unit of code with known inputs and asserts that the outputs match expectations. the suite is run automatically so regressions are caught as soon as they are introduced.",
        intuition: "instead of waiting until the whole program is finished and then discovering a bug in a low-level helper, you write a tiny test that would have failed the moment the bug appeared.",
        why: "numerical code is full of off-by-one errors, sign errors, and silent precision problems; unit tests are the cheapest way to keep those from propagating.",
        inWork: "the coo→csr converter has an explicit unit test that builds a 3-element patch and checks the frobenius norm of the difference against a dense reference. that test is what caught the indexing bug.",
        related: ["verification", "patch-test", "regression-test"]
    },
    {
        id: "memory-leak",
        term: "memory leak",
        categories: ["soft-eng", "web-viz"],
        status: "used",
        level: "intermediate",
        short: "the gradual accumulation of memory that is no longer needed but is never released, eventually exhausting the available heap.",
        definition: "in garbage-collected languages a leak usually means that references to large objects are unintentionally kept alive. in manual-memory languages it means malloc/new without a corresponding free/delete.",
        intuition: "you keep asking for more drawers and never put anything back. sooner or later the room is full.",
        why: "long-running simulations and browser tabs are especially vulnerable; a leak that is invisible on a short test becomes a crash after hours or after a few mesh refinements.",
        inWork: "the pure-js fea assembler was creating thousands of temporary typed arrays that the garbage collector could not keep up with; moving the whole path into a worker and reusing buffers removed the effective leak.",
        related: ["heap", "typed-array", "web-worker", "garbage-collection"]
    },
    {
        id: "main-thread",
        term: "main thread",
        categories: ["web-viz", "soft-eng"],
        status: "used",
        level: "foundational",
        short: "the single javascript thread in a browser that is allowed to touch the dom and that must stay responsive to keep the page interactive.",
        definition: "all ui events, layout, painting, and ordinary script execution share the main thread. any long-running computation on it freezes the interface until it finishes.",
        intuition: "the main thread is the only waiter in the restaurant. if it disappears into the kitchen for five seconds to solve a linear system, nobody gets their drinks refilled.",
        why: "browser-based scientific tools are unusable if the main thread is blocked; that is why web workers exist.",
        inWork: "the decision to move stiffness assembly and the cg solve into a web worker was driven entirely by the need to keep the main thread free for rendering and user interaction.",
        related: ["web-worker", "event-loop", "typed-array"]
    },
    {
        id: "transferable-object",
        term: "transferable object",
        categories: ["web-viz", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a javascript object (most commonly an arraybuffer) that can be moved from one context to another without copying, by transferring ownership.",
        definition: "when you postmessage an arraybuffer with a transfer list, the original context loses access and the receiving context gains it at essentially zero cost. this avoids the expensive structured-clone copy of large numeric buffers.",
        intuition: "instead of photocopying a 50 mb buffer and then throwing the original away, you just hand the original over.",
        why: "worker-based numerical code would be impractical if every result had to be copied back to the main thread.",
        inWork: "the fea playground transfers the result buffer from the worker with postmessage({ \ldots }, [buffer]) so the main thread can update the visualization without a second allocation.",
        related: ["web-worker", "arraybuffer", "typed-array", "postmessage"]
    },
    {
        id: "problem-definition",
        term: "problem definition",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the clear statement of what is being solved, why it matters, and what success looks like; the first stage of a disciplined engineering workflow.",
        definition: "a good problem definition identifies the stakeholders, the quantitative requirements, the constraints, the assumptions, and the acceptance criteria before any design or analysis begins.",
        intuition: "if you cannot write down what “done” means, you will not know when you have finished and you will not know whether the result is useful.",
        why: "most project failures that look technical are actually failures of problem definition — solving the wrong problem, or solving the right problem with the wrong success metrics.",
        inWork: "the ten-stage workflow described on the site begins with problem definition; every journal entry and project write-up starts from an explicit statement of the question being asked.",
        related: ["requirements", "constraints", "assumptions", "validation"]
    },
    {
        id: "tradeoff",
        term: "tradeoff",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a situation in which improving one performance metric necessarily degrades another; the central reality of engineering design.",
        definition: "a tradeoff exists when the feasible set does not allow simultaneous improvement of all objectives. the designer must then choose a compromise that reflects the relative importance of the competing goals.",
        intuition: "make the part lighter and it usually becomes less stiff or more expensive to manufacture. you cannot have all three at their individual optima.",
        why: "almost every real design decision is a tradeoff. pretending otherwise produces brittle or non-manufacturable results.",
        inWork: "the manufacturing-constraint experiments explicitly accept an ~8 % compliance penalty in exchange for printable minimum member sizes — a classic stiffness-versus-manufacturability tradeoff.",
        related: ["objective-function", "constraint", "design-space", "pareto"]
    },
    {
        id: "root-cause-analysis",
        term: "root cause analysis",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "intermediate",
        short: "a structured investigation that moves past the immediate symptom to the underlying condition that allowed the failure to occur.",
        definition: "root-cause analysis asks “why did this happen?” repeatedly until the answers are no longer symptoms but systemic or physical causes that can be permanently fixed.",
        intuition: "the part cracked. “bad print” is a symptom. “layer adhesion was only 18 mpa because of orientation and temperature” is closer to a root cause.",
        why: "fixing the symptom once leaves you vulnerable to the same failure on the next part. fixing the root cause improves the whole process.",
        inWork: "the 2r link post-mortem, the energy-drift diagnosis, and the memory-spike investigation are all examples of root-cause analysis recorded in the lab journal.",
        related: ["post-mortem", "failure-analysis", "validation"]
    },
    {
        id: "measurement-uncertainty",
        term: "measurement uncertainty",
        categories: ["experimental"],
        status: "studied",
        level: "intermediate",
        short: "the quantified doubt about the result of a measurement; a property of the measurement process, not of the true value.",
        definition: "uncertainty combines random variability (repeatability) and systematic effects (bias, calibration limits, resolution) into an interval that is believed to contain the true value with a stated confidence.",
        intuition: "the scale says 150.3 g. measurement uncertainty is the honest admission that the real mass is probably somewhere between 149.8 g and 150.8 g.",
        why: "without uncertainty bars, comparing simulation to experiment is meaningless — you cannot tell whether a discrepancy is significant.",
        inWork: "when simulated pid gains were transferred to the physical arm, the residual steady-state error and the overshoot had to be interpreted in light of sensor resolution, friction variability, and the limited number of repeated trials.",
        related: ["measurement-error", "calibration", "experimental-validation", "repeatability"]
    },
    {
        id: "sampling-rate",
        term: "sampling rate",
        categories: ["experimental", "robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the frequency at which a continuous signal is measured and converted into discrete digital samples.",
        definition: "sampling rate f_s determines both the nyquist limit (the highest frequency that can be represented) and the time resolution of any subsequent digital control or analysis.",
        intuition: "if you only look at a swinging pendulum ten times a second you will miss the fast details. look a thousand times a second and the motion looks smooth.",
        why: "control loops, impact detection, and energy calculations all degrade when the sampling rate is too low relative to the dynamics of interest.",
        inWork: "the physical 2r control loop and the camera-based tracking both operate at fixed sampling rates that had to be high enough to keep latency and discretization error acceptable.",
        related: ["time-series", "discrete-system", "nyquist", "real-time"]
    },
    {
        id: "ordinary-differential-equation",
        term: "ordinary differential equation (ode)",
        categories: ["math", "dynamics", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a differential equation that involves derivatives with respect to only one independent variable, usually time.",
        definition: "an ode relates a function y(t) to its derivatives y′, y″, \ldots. the state-space form ẋ = f(x,t) is a first-order system of odes and is the standard starting point for numerical time integration.",
        intuition: "the laws of motion tell you how the velocity and acceleration depend on the current state. that is an ode. solving it tells you where the system will be later.",
        why: "almost every dynamic simulation is the numerical solution of an ode (or a differential-algebraic equation).",
        inWork: "all of the dynamics demos, the vehicle model, and the linearized pendulum controller are ultimately ode initial-value problems.",
        related: ["time-integration", "state-space-model", "numerical-integration", "initial-condition"]
    },
    {
        id: "partial-differential-equation",
        term: "partial differential equation (pde)",
        categories: ["math", "comp-mech", "cfd"],
        status: "used",
        level: "advanced",
        short: "a differential equation that involves partial derivatives with respect to more than one independent variable (usually space and time).",
        definition: "the heat equation, the wave equation, and the navier-stokes equations are all pdes. finite-element and finite-volume methods are techniques for turning pdes into large systems of algebraic equations or odes.",
        intuition: "an ode describes how a single number changes with time. a pde describes how an entire field (temperature, displacement, velocity) changes with both space and time.",
        why: "continuum mechanics and fluid mechanics are written as pdes; every fea or cfd code is a numerical pde solver.",
        inWork: "the fea tools discretize the elliptic pdes of linear elasticity; the lbm solver is a mesoscopic route to the macroscopic pdes of fluid flow.",
        related: ["finite-element-method", "navier-stokes-equations", "discretization"]
    },
    {
        id: "lagrange-multiplier",
        term: "lagrange multiplier",
        categories: ["math", "topo-opt", "dynamics"],
        status: "used",
        level: "advanced",
        short: "an auxiliary variable introduced to enforce a constraint in an optimization problem or in a constrained mechanical system.",
        definition: "in optimization the stationarity condition ∇f = λ ∇g appears when minimizing f subject to g = 0. in mechanics the same idea produces the constraint forces that keep a system on its constraint manifold.",
        intuition: "the multiplier is the “price” of the constraint. in topology optimization it is the shadow price of material; in rigid-body dynamics it is the magnitude of the contact or joint force.",
        why: "it is the standard mathematical device for turning a constrained problem into an unconstrained one in a higher-dimensional space.",
        inWork: "the oc update in the generative engine is driven by a lagrange multiplier that is adjusted by bisection until the volume constraint is met exactly.",
        related: ["optimality-criteria", "constrained-optimization", "volume-fraction"]
    },
    {
        id: "natural-frequency",
        term: "natural frequency",
        categories: ["dyn-projects", "dynamics", "robot-ctrl"],
        status: "used",
        level: "intermediate",
        short: "the frequency at which a system oscillates when disturbed from equilibrium and then left alone (free vibration).",
        definition: "for a linear multi-dof system the natural frequencies are the square roots of the eigenvalues of the generalized problem Kφ = ω² Mφ. each corresponds to a normal mode shape.",
        intuition: "pluck a guitar string and it rings at its natural frequency. the same idea applies to every spring-mass, pendulum, or flexible structure.",
        why: "resonance occurs when a driving frequency approaches a natural frequency; design and control both need to know where those frequencies lie.",
        inWork: "the harmonic-excitation demos are deliberately run near or through the natural frequencies of the coupled systems so that energy transfer and modal interaction become visible.",
        related: ["resonance", "mode", "eigenvalue", "harmonic-excitation"]
    },
    {
        id: "resonance",
        term: "resonance",
        categories: ["dyn-projects", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "the large-amplitude response that occurs when a system is driven at or near one of its natural frequencies.",
        definition: "for a lightly damped linear system the steady-state amplitude grows dramatically as the driving frequency approaches a natural frequency, limited only by damping and nonlinear effects.",
        intuition: "push a swing at just the right rhythm and the amplitude builds. push at the wrong rhythm and almost nothing happens.",
        why: "resonance can destroy structures or, when controlled, can be used for energy harvesting and vibration testing.",
        inWork: "several of the dynamics simulations are driven at frequencies chosen to illustrate resonant energy transfer between coupled oscillators or between a driven block and attached pendulums.",
        related: ["natural-frequency", "harmonic-excitation", "damping", "mode"]
    },
    {
        id: "mode",
        term: "mode",
        categories: ["dyn-projects", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "a characteristic pattern of motion (mode shape) associated with a particular natural frequency of a linear system.",
        definition: "each eigenpair (ω², φ) of the generalized eigenvalue problem supplies a natural frequency and a corresponding mode shape. any free response can be written as a linear combination of these modes.",
        intuition: "a guitar string has a fundamental mode (the whole string moving together) and higher modes (with nodes). complex structures have many such patterns, each with its own frequency.",
        why: "modal analysis reduces a large multi-dof system to a set of independent single-dof oscillators and is the foundation of most practical vibration engineering.",
        inWork: "the coupled-pendulum and multi-block simulations are examined in terms of how energy moves between the different modal coordinates when the system is driven near resonance.",
        related: ["natural-frequency", "eigenmode", "resonance", "eigenvalue"]
    },
    {
        id: "multibody-dynamics",
        term: "multibody dynamics",
        categories: ["dyn-projects", "dynamics", "robot-kin"],
        status: "used",
        level: "advanced",
        short: "the branch of mechanics that studies systems of rigid or flexible bodies connected by joints and force elements.",
        definition: "multibody formulations systematically assemble the equations of motion for systems with many interconnected parts, handling constraints (holonomic or non-holonomic) via lagrange multipliers, coordinate partitioning, or recursive algorithms.",
        intuition: "a single rigid body is easy. a collection of bodies linked by hinges, sliders, springs, and contacts is a multibody system — cars, robots, mechanisms, and the dynamics demos on the site are all examples.",
        why: "once the number of bodies and constraints grows, ad-hoc newton-euler or lagrange derivations become unmanageable; a systematic multibody approach is required.",
        inWork: "the vehicle-dynamics sim is a 14-dof multibody model; the various ds* simulations are smaller multibody systems chosen to isolate particular constraint or contact phenomena.",
        related: ["rigid-body-dynamics", "constraint", "lagrange-multiplier", "kinematic-chain"]
    },
    {
        id: "mesh-density",
        term: "mesh density",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "foundational",
        short: "a measure of how finely a domain is discretized — typically expressed as element size or number of elements per unit length.",
        definition: "mesh density controls the spatial resolution of a finite-element model. higher density reduces discretization error but increases the number of degrees of freedom and therefore the computational cost.",
        intuition: "a coarse mesh is like a low-resolution photo — you see the overall shape but miss the fine details. a dense mesh captures stress concentrations and curved boundaries more accurately.",
        why: "choosing the right mesh density is a constant trade-off between accuracy and runtime; it is the first thing checked in any convergence study.",
        inWork: "the journal repeatedly records mesh-density experiments on the 2r links and on the cantilever benchmarks; memory limits forced selective refinement rather than uniform density increases.",
        related: ["mesh", "mesh-refinement", "mesh-convergence", "discretization-error"]
    },
    {
        id: "mesh-refinement",
        term: "mesh refinement",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the process of locally or globally reducing element size to improve solution accuracy in critical regions.",
        definition: "mesh refinement can be uniform (h-refinement everywhere) or adaptive (concentrated near stress concentrations, singularities, or high-gradient zones). the goal is to drive discretization error below a chosen tolerance.",
        intuition: "you keep the mesh coarse where the solution is smooth and only add elements where the stress is changing rapidly or where you need higher accuracy.",
        why: "uniform refinement is expensive; intelligent refinement delivers the same accuracy with far fewer degrees of freedom.",
        inWork: "the aborted full-refinement study on the 2r shoulder was replaced by selective fillet refinement precisely to stay under memory limits while still capturing the stress peak.",
        related: ["mesh-density", "mesh-convergence", "stress-concentration", "element-quality"]
    },
    {
        id: "mesh-distortion",
        term: "mesh distortion",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the deviation of element shapes from ideal (equilateral, rectangular, etc.) that degrades accuracy and can cause solver failure.",
        definition: "distortion is quantified by metrics such as jacobian determinant, aspect ratio, skewness, and minimum angle. severely distorted elements produce inaccurate stiffness matrices and can make the global system ill-conditioned.",
        intuition: "a long, skinny triangle or a nearly collapsed tetrahedron does not approximate the continuum well; the shape functions become poorly conditioned.",
        why: "automatic meshers can generate distorted elements near complex geometry; those elements silently destroy solution quality if not filtered out.",
        inWork: "the journal notes that intermediate density fields in topology optimization can produce highly skewed elements near the solid-void boundary, making stress recovery unreliable until the mesh is cleaned or remeshed.",
        related: ["element-quality", "jacobian", "mesh-refinement"]
    },
    {
        id: "element-quality",
        term: "element quality",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a set of geometric metrics that describe how well-shaped an element is for numerical analysis.",
        definition: "common quality measures include aspect ratio, jacobian ratio, minimum dihedral angle, and scaled jacobian. elements falling below a threshold are flagged for refinement or remeshing.",
        intuition: "good elements look “nice” — roughly equilateral triangles or well-proportioned hexahedra. bad elements look crushed or stretched and produce bad numbers.",
        why: "solver accuracy and robustness depend heavily on element quality; a few bad elements can pollute an otherwise excellent mesh.",
        inWork: "quality checks appear in the topology-optimization pipeline when the density field is converted to a boundary representation; poor-quality elements near the isosurface are a known source of stress artifacts.",
        related: ["mesh-distortion", "mesh", "isosurface"]
    },
    {
        id: "force-vector",
        term: "force vector",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "the right-hand side of the discrete equilibrium equation Ku = f; it contains all applied nodal forces and equivalent loads.",
        definition: "after assembly the global force vector f collects point loads, distributed-load contributions (via shape-function integrals), and reaction forces at constrained degrees of freedom.",
        intuition: "every external push or pull on the structure ends up as a number in f. the solver then finds the displacements u that balance those forces through the stiffness matrix.",
        why: "incorrect force assembly is a common source of “the structure moves the wrong way” bugs.",
        inWork: "both the playground and the generative engine build f from user-specified point loads and pressure boundaries before solving Ku = f.",
        related: ["stiffness-matrix", "displacement-vector", "neumann-boundary-condition"]
    },
    {
        id: "displacement-vector",
        term: "displacement vector",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "the vector of unknown nodal displacements (and rotations) that the linear solver computes from Ku = f.",
        definition: "u contains one entry for every free degree of freedom. after the solve, post-processing recovers stresses and strains from the element-level displacement gradients.",
        intuition: "u is the answer the finite-element program exists to find — how much each node moves under the applied loads.",
        why: "all derived quantities (stress, strain, reaction forces, compliance) are computed from u.",
        inWork: "compliance is evaluated as uᵀKu (or fᵀu); every topology-optimization iteration therefore requires a fresh displacement solve.",
        related: ["stiffness-matrix", "force-vector", "compliance", "degrees-of-freedom"]
    },
    {
        id: "global-stiffness-matrix",
        term: "global stiffness matrix",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the sparse matrix K that relates all free nodal displacements to the corresponding nodal forces for the entire mesh.",
        definition: "K is obtained by assembling every element stiffness matrix into a single system-level matrix. after application of boundary conditions it is symmetric positive-definite for stable linear-elastic problems.",
        intuition: "each element contributes a small dense block; assembly scatters those blocks into the correct global rows and columns, producing one large sparse matrix that describes the whole structure.",
        why: "forming and solving K is the computational core of linear static finite-element analysis.",
        inWork: "the generative engine and the playground both spend the majority of their runtime on global stiffness assembly and the subsequent sparse solve.",
        related: ["stiffness-matrix", "element-assembly", "sparse-matrix", "degrees-of-freedom"]
    },
    {
        id: "local-stiffness-matrix",
        term: "local stiffness matrix",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the small dense matrix that relates the nodal displacements of a single element to the nodal forces acting on that element.",
        definition: "for each element the local matrix k^e is computed from the material constitutive law, the element geometry, and the shape-function derivatives. it is later assembled into the global K.",
        intuition: "before the whole structure is considered, each little triangle or tetrahedron has its own miniature stiffness matrix that knows only about its own nodes.",
        why: "correct local matrices are a prerequisite for a correct global system; most element-level bugs appear here.",
        inWork: "the pure-js and c++ assemblers first form local matrices for every element, then scatter them; the patch-test unit test verifies that this step is accurate.",
        related: ["stiffness-matrix", "element-assembly", "shape-function"]
    },
    {
        id: "linear-elasticity",
        term: "linear elasticity",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "the constitutive theory in which stress is a linear function of strain and deformations are assumed small.",
        definition: "under linear elasticity the stress–strain relation is σ = C : ε (hooke’s law in tensor form) and the strain–displacement relation is linearized. the resulting weak form yields a symmetric positive-definite stiffness matrix.",
        intuition: "if you double the load, the displacement doubles and the stress doubles; there is no geometric nonlinearity and no material nonlinearity.",
        why: "it is the default assumption for the great majority of structural finite-element analyses and for almost all density-based topology optimization.",
        inWork: "both the fea playground and the generative cto engine are built entirely on linear-elastic theory; the simp interpolation acts on the young’s modulus of that linear material.",
        related: ["youngs-modulus", "poisson-ratio", "constitutive-model", "stiffness-matrix"]
    },
    {
        id: "constitutive-model",
        term: "constitutive model",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the mathematical relation that links stress to strain (or strain rate) for a given material.",
        definition: "a constitutive model can be as simple as isotropic linear elasticity or as complex as anisotropic plasticity, hyperelasticity, or viscoelasticity. it supplies the material tangent that enters the element stiffness matrix.",
        intuition: "the constitutive model is the “personality” of the material — how hard it pushes back when you stretch or shear it.",
        why: "choosing an inappropriate constitutive model is one of the fastest ways to obtain numerically correct but physically meaningless results.",
        inWork: "the current tools use isotropic linear elasticity; the fdm knockdown work is a pragmatic way of adjusting that model to account for observed interlayer weakness.",
        related: ["linear-elasticity", "youngs-modulus", "material-model", "anisotropy"]
    },
    {
        id: "non-design-region",
        term: "non-design region",
        categories: ["topo-opt"],
        status: "used",
        level: "foundational",
        short: "a portion of the mesh that is excluded from the optimization and is forced to remain either solid or void.",
        definition: "non-design solid regions typically represent supports, load pads, or bolt holes that must stay fully dense. non-design void regions represent keep-out zones. the optimizer is free to change density only inside the complementary design domain.",
        intuition: "you tell the algorithm “these parts of the geometry are already decided — do not touch them.”",
        why: "real parts almost always contain regions that cannot be redesigned; without non-design regions the optimizer would freely remove material from supports or load introduction points.",
        inWork: "the cantilever benchmarks in the generative engine fix the left-hand support strip and the load-application patch as non-design solid.",
        related: ["design-domain", "topology-optimization", "volume-fraction"]
    },
    {
        id: "objective-function",
        term: "objective function",
        categories: ["topo-opt", "math", "eng-method"],
        status: "used",
        level: "foundational",
        short: "the scalar quantity that an optimizer is asked to minimize or maximize.",
        definition: "in topology optimization the most common objective is compliance (equivalent to maximizing stiffness). other objectives include mass, stress, eigenvalue, or multi-objective combinations.",
        intuition: "the objective is the score the algorithm is trying to improve. everything else (constraints, filters, projections) exists to keep that score meaningful and manufacturable.",
        why: "a poorly chosen objective produces designs that are mathematically optimal but useless for the real engineering goal.",
        inWork: "the generative cto engine minimizes compliance subject to a volume-fraction constraint; every journal entry that tracks “objective improved” is referring to this function.",
        related: ["compliance", "constraint", "topology-optimization", "gradient"]
    },
    {
        id: "constraint",
        term: "constraint",
        categories: ["topo-opt", "math", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a restriction that the optimizer is not allowed to violate while improving the objective.",
        definition: "constraints may be equality or inequality conditions on volume, mass, stress, displacement, eigenvalue, or manufacturing limits. they are enforced by lagrange multipliers, penalty methods, or projection techniques.",
        intuition: "the objective says “make it as stiff as possible”; the volume constraint says “but you only get 30 % of the material.” the optimizer has to satisfy both.",
        why: "without constraints the optimizer simply fills the entire domain with solid material; constraints are what force interesting trade-offs.",
        inWork: "volume fraction is the primary constraint in the generative engine; manufacturing constraints (minimum member size) were added later as additional restrictions.",
        related: ["volume-fraction", "objective-function", "lagrange-multiplier", "optimality-criteria"]
    },
    {
        id: "sensitivity-analysis",
        term: "sensitivity analysis",
        categories: ["topo-opt", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the computation of derivatives of the objective and constraints with respect to the design variables.",
        definition: "in density-based topology optimization the sensitivities ∂C/∂ρ and ∂V/∂ρ are required by any gradient-based update scheme. they are most efficiently obtained by the adjoint method.",
        intuition: "sensitivity analysis answers “if i add a tiny bit of material here, how much does the compliance change?” that information tells the optimizer where material is most useful.",
        why: "without accurate sensitivities a gradient-based optimizer cannot decide which elements should become denser or thinner.",
        inWork: "the generative engine computes compliance sensitivities with the adjoint method; the journal notes that each volume step required 42–48 oc iterations driven by those sensitivities.",
        related: ["adjoint-method", "gradient", "optimality-criteria", "compliance"]
    },
    {
        id: "adjoint-sensitivity",
        term: "adjoint sensitivity",
        categories: ["topo-opt", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the particular sensitivity field obtained by solving the adjoint equation; it yields all design derivatives at the cost of one additional linear solve.",
        definition: "after the forward displacement solve Ku = f, the adjoint equation Kᵀλ = ∂C/∂u is solved once. the sensitivity of compliance with respect to every density is then a cheap post-processing step involving λ and the element stiffness derivatives.",
        intuition: "instead of perturbing each design variable and re-solving (which would be thousands of solves), you solve one extra system and get every sensitivity for free.",
        why: "it is the reason large-scale topology optimization is computationally feasible.",
        inWork: "the journal explicitly states that the sensitivity field was computed with the adjoint method; that field then drives the oc density updates.",
        related: ["adjoint-method", "sensitivity-analysis", "compliance"]
    },
    {
        id: "intermediate-density",
        term: "intermediate density",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "any density value strictly between 0 and 1; the gray material that penalization and projection try to eliminate.",
        definition: "in the continuous density formulation intermediate densities are mathematically allowed. they are undesirable because they do not correspond to a manufacturable solid or void state and because they can artificially improve the objective.",
        intuition: "gray cells are the optimizer’s way of hedging — half material, half empty. penalization makes that hedge expensive so the algorithm is forced to choose black or white.",
        why: "a final design full of intermediate densities cannot be printed or machined without additional interpretation steps that may destroy optimality.",
        inWork: "the journal repeatedly records residual gray at modest filter radii and the subsequent push toward higher projection β to force a cleaner 0-1 field.",
        related: ["simp", "penalization", "heaviside-projection", "gray-scale"]
    },
    {
        id: "gray-scale",
        term: "gray scale",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "the presence of large regions of intermediate density in a topology-optimized result; an indication that penalization or projection is insufficient.",
        definition: "gray-scale (or grayscale) designs contain extensive areas where 0 < ρ < 1. they are usually the result of low penalization exponents or the absence of a heaviside projection.",
        intuition: "the density plot looks like a fuzzy photograph instead of a crisp black-and-white drawing.",
        why: "gray-scale designs are difficult to interpret for manufacturing and often indicate that the optimizer has not been sufficiently pushed toward discrete solutions.",
        inWork: "early volume-fraction sweeps produced noticeable gray; later runs increased the projection parameter specifically to reduce it.",
        related: ["intermediate-density", "penalization", "heaviside-projection"]
    },
    {
        id: "filter-radius",
        term: "filter radius",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "the characteristic length scale of the density or sensitivity filter; it controls both checkerboard suppression and minimum member size.",
        definition: "the filter radius r_min defines the neighborhood over which densities (or sensitivities) are averaged. larger radii produce thicker members and stronger regularization at the cost of a higher compliance.",
        intuition: "think of it as the size of the “blur brush” the optimizer is forced to use. a bigger brush cannot draw thin lines.",
        why: "it is the single most important numerical parameter for obtaining manufacturable topology-optimized designs.",
        inWork: "the journal treats filter radius as a primary experimental variable; values around 1.5 elements appear frequently, and manufacturing studies set the closing radius relative to the intended minimum member width.",
        related: ["density-filter", "minimum-member-size", "checkerboarding", "length-scale-control"]
    },
    {
        id: "length-scale-control",
        term: "length-scale control",
        categories: ["topo-opt", "cad-mfg"],
        status: "used",
        level: "advanced",
        short: "any technique that enforces a minimum (or maximum) geometric feature size on the optimized design.",
        definition: "length-scale control can be realized by density filters, morphological operations, projection schemes with multiple phases, or explicit geometric constraints. the goal is to keep the design inside the capabilities of the intended manufacturing process.",
        intuition: "you tell the optimizer “no feature thinner than x millimeters is allowed.” the algorithm then has to find the best design that respects that rule.",
        why: "without it the optimizer freely generates needle-thin struts that look optimal on screen and fail in the real world.",
        inWork: "the morphological-closing experiments and the filter-radius studies are both forms of length-scale control aimed at printable members.",
        related: ["minimum-member-size", "density-filter", "filter-radius", "design-for-manufacturability"]
    },
    {
        id: "morphological-closing",
        term: "morphological closing",
        categories: ["topo-opt", "cad-mfg"],
        status: "used",
        level: "advanced",
        short: "a combination of dilation followed by erosion that removes small holes and thin gaps while roughly preserving overall shape.",
        definition: "in the density field, closing is implemented by a max-filter (dilation) followed by a min-filter (erosion) with a structuring element of chosen radius. it is a common way to impose a minimum length scale on the solid phase.",
        intuition: "closing fills in the small voids and cracks that are thinner than the chosen radius, producing a more robust, printable solid region.",
        why: "it is a simple, differentiable (or approximately differentiable) way to add manufacturing constraints on top of a standard density filter.",
        inWork: "the journal records a manufacturing-constraint run that applied morphological closing at 1.2× the target minimum member width and accepted the resulting compliance increase.",
        related: ["length-scale-control", "minimum-member-size", "density-filter"]
    },
    {
        id: "isosurface",
        term: "isosurface",
        categories: ["topo-opt", "web-viz", "cad-mfg"],
        status: "used",
        level: "intermediate",
        short: "the surface of constant density (commonly ρ = 0.5) extracted from a topology-optimized density field to produce a crisp solid-void boundary.",
        definition: "after optimization the continuous density field is converted to a boundary representation by extracting the isosurface at a chosen threshold. marching cubes or related algorithms are the usual extraction methods.",
        intuition: "you pick a density value and draw the surface where the field equals that value; everything above becomes solid, everything below becomes void.",
        why: "the raw density field is not directly manufacturable; the isosurface is the first step toward a cad-ready solid model.",
        inWork: "the generative engine’s geometry-export path extracts an isosurface; the journal notes that residual gray and shallow density gradients produce noisy surfaces that need additional smoothing.",
        related: ["marching-cubes", "density-field", "geometry-reconstruction", "level-set"]
    },
    {
        id: "marching-cubes",
        term: "marching cubes",
        categories: ["topo-opt", "web-viz", "cad-mfg"],
        status: "studied",
        level: "intermediate",
        short: "a classic algorithm that extracts a triangular mesh isosurface from a 3-d scalar field by processing the field one voxel at a time.",
        definition: "marching cubes examines the eight corners of each cube in a regular grid, determines which edges the isosurface intersects, and emits one or more triangles according to a pre-computed lookup table.",
        intuition: "it walks through the volume looking for places where the density crosses the threshold and stitches those crossings into a surface mesh.",
        why: "it is the standard, robust method for turning a density field into a watertight boundary representation.",
        inWork: "the geometry-export pipeline of the generative engine relies on isosurface extraction; marching-cubes-style methods are the natural candidate for that step.",
        related: ["isosurface", "density-field", "geometry-reconstruction"]
    },
    {
        id: "joint-space",
        term: "joint space",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the coordinate space whose axes are the robot’s joint variables; the natural space for actuator commands.",
        definition: "a point in joint space is a complete set of joint angles (or displacements). trajectories planned in joint space automatically respect joint limits and avoid the need for continuous inverse kinematics.",
        intuition: "instead of saying “move the tip to (x,y,z)” you say “set joint 1 to 30°, joint 2 to –15°.” that is joint-space control.",
        why: "actuators live in joint space; any cartesian command ultimately has to be converted into joint-space motion.",
        inWork: "the 2r analytical ik returns solutions in joint space; the subsequent pid loops also operate on joint angles.",
        related: ["configuration-space", "task-space", "inverse-kinematics", "forward-kinematics"]
    },
    {
        id: "task-space",
        term: "task space",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the space in which the robot’s task is naturally specified — usually cartesian position and orientation of the end effector.",
        definition: "task space (or operational space) is the coordinate system of the job itself. inverse kinematics and the jacobian exist to translate task-space goals into joint-space commands.",
        intuition: "the user thinks “put the paddle here”; the robot thinks in joint angles. task space is the user’s language.",
        why: "almost every real application is specified in task space, so the mapping to and from joint space is unavoidable.",
        inWork: "the 2r paddle’s target positions are given in cartesian (task) space; the analytical ik and the jacobian both operate on that mapping.",
        related: ["joint-space", "end-effector", "inverse-kinematics", "jacobian"]
    },
    {
        id: "reachable-workspace",
        term: "reachable workspace",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the set of all cartesian points that at least one joint configuration can place the end effector at.",
        definition: "for a 2r planar arm the reachable workspace is the closed annulus between |L₁ – L₂| and L₁ + L₂. points outside this region have no real inverse-kinematics solution.",
        intuition: "if you cannot touch a point with any combination of joint angles, that point is outside the reachable workspace.",
        why: "task locations must be chosen inside the reachable workspace; near the boundary the inverse-kinematics problem becomes ill-conditioned.",
        inWork: "the singularity and hysteresis work on the 2r arm was driven by targets that approached the outer boundary of the reachable workspace.",
        related: ["workspace", "inverse-kinematics", "singularity"]
    },
    {
        id: "elbow-up-configuration",
        term: "elbow-up configuration",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "one of the two inverse-kinematics solutions for a 2r planar arm in which the elbow joint points “upward” relative to the line from base to tip.",
        definition: "for most points inside the reachable workspace a 2r arm has two real solutions that differ by the sign of the elbow angle. the elbow-up solution is the one with the positive (or conventionally “up”) elbow angle.",
        intuition: "you can reach the same point with the arm folded one way or the other; elbow-up is one of those two postures.",
        why: "continuous trajectories must stay on one configuration branch; switching mid-motion produces a sudden jump in joint angles.",
        inWork: "the journal describes the analytical solver flipping between elbow-up and elbow-down near the workspace boundary; hysteresis was added to keep the chosen branch stable.",
        related: ["elbow-down-configuration", "inverse-kinematics", "configuration-space", "hysteresis"]
    },
    {
        id: "elbow-down-configuration",
        term: "elbow-down configuration",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the second inverse-kinematics solution for a 2r planar arm in which the elbow joint points “downward” relative to the line from base to tip.",
        definition: "the elbow-down solution is the configuration-space neighbor of the elbow-up solution; both map to the same end-effector position but have different joint-angle sets.",
        intuition: "same tip location, opposite elbow fold.",
        why: "the existence of two branches is the source of the configuration-switching problem that required hysteresis and later damped least-squares on the 2r arm.",
        inWork: "near the outer reach circle the solver oscillated between elbow-up and elbow-down until a soft barrier and hysteresis term locked it onto one branch.",
        related: ["elbow-up-configuration", "inverse-kinematics", "hysteresis", "singularity"]
    },
    {
        id: "hysteresis",
        term: "hysteresis",
        categories: ["robot-kin", "robot-ctrl"],
        status: "used",
        level: "intermediate",
        short: "a deliberate lag or dead-band introduced so that a decision (e.g. which configuration branch to stay on) does not chatter when the input hovers near a threshold.",
        definition: "in the 2r inverse-kinematics context, hysteresis keeps the last valid elbow configuration until the target has moved a finite distance back inside the workspace, preventing rapid switching.",
        intuition: "once you choose a side, you stay on that side until there is a clear reason to switch; small noise or boundary proximity is ignored.",
        why: "without it a numerical solver can oscillate between two equally valid solutions and produce discontinuous joint commands.",
        inWork: "the 2026-07-28 journal entry records the addition of a soft barrier plus hysteresis to stop the elbow-flip chatter near the workspace boundary.",
        related: ["elbow-up-configuration", "elbow-down-configuration", "singularity", "inverse-kinematics"]
    },
    {
        id: "damping-factor",
        term: "damping factor",
        categories: ["robot-kin", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the scalar λ that appears in the damped-least-squares inverse; it trades cartesian tracking accuracy for joint-space smoothness near singularities.",
        definition: "in the formula Δq = Jᵀ(JJᵀ + λ²I)⁻¹ Δx the damping factor λ prevents the inverse from blowing up when the smallest singular value of J approaches zero. larger λ gives more stable but less accurate cartesian motion.",
        intuition: "λ is a “safety knob.” turn it up and the arm refuses to make extreme joint moves even if the tip error is not driven all the way to zero.",
        why: "it is the practical parameter that makes singularity-robust inverse kinematics usable on real hardware.",
        inWork: "after the 2r analytical solver became unstable near the boundary, damped least-squares with λ = 0.02 was introduced; cartesian residual stayed under 0.4 mm.",
        related: ["damped-least-squares", "jacobian", "singularity", "pseudoinverse"]
    },
    {
        id: "rise-time",
        term: "rise time",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the time required for the system response to climb from a low percentage (commonly 10 %) to a high percentage (commonly 90 %) of its final value.",
        definition: "rise time is a standard transient-response metric. shorter rise time implies a more aggressive controller but often correlates with larger overshoot.",
        intuition: "how quickly the arm gets most of the way to the target after a step command.",
        why: "it quantifies the speed of the closed-loop system and is one of the first numbers examined when tuning pid gains.",
        inWork: "the 2r step-response tests recorded both rise time and settling time after each gain change; the final retune balanced the two against overshoot.",
        related: ["settling-time", "overshoot", "pid-controller", "step-response"]
    },
    {
        id: "step-response",
        term: "step response",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the time history of a system’s output when the reference is suddenly changed from one constant value to another.",
        definition: "a step input is the classic test signal for characterizing rise time, overshoot, settling time, and steady-state error of a feedback loop.",
        intuition: "you tell the arm “go to 45° right now” and watch how it gets there — the resulting curve is the step response.",
        why: "it is the simplest, most informative experiment for validating a controller on both simulation and hardware.",
        inWork: "the journal entry on the physical 2r arm reports the step response of joint 1 (0 → 45°) after the derivative-gain increase: 0.38 s settling with 9 % overshoot.",
        related: ["rise-time", "settling-time", "overshoot", "pid-controller"]
    },
    {
        id: "integral-windup",
        term: "integral windup",
        categories: ["robot-ctrl"],
        status: "studied",
        level: "intermediate",
        short: "the continued accumulation of the integral term while the actuator is saturated, leading to large overshoot once the saturation ends.",
        definition: "when the control signal hits a hard limit the plant cannot respond, yet a pure integral term keeps integrating the error. the resulting “wound-up” state produces an aggressive overshoot when the error finally changes sign.",
        intuition: "the controller keeps shouting louder and louder even though the motor is already at full power; when the target is finally reached the shouting takes a long time to quiet down.",
        why: "any real actuator has limits; without anti-windup logic a pid loop can perform poorly or become unstable under large set-point changes.",
        inWork: "the 2r control code includes basic awareness of actuator limits; integral windup is one of the classic issues that had to be considered when moving from simulation to hardware.",
        related: ["integral-gain", "pid-controller", "overshoot", "actuator"]
    },
    {
        id: "damping-ratio",
        term: "damping ratio",
        categories: ["robot-ctrl", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "a dimensionless measure of how oscillations in a second-order system decay; ζ = 1 is critically damped.",
        definition: "for the prototype second-order system s² + 2ζωₙs + ωₙ² the damping ratio ζ determines whether the response is over-damped (ζ > 1), critically damped (ζ = 1), or under-damped (ζ < 1) with oscillatory overshoot.",
        intuition: "low damping ratio means the arm rings like a bell; high damping ratio means it creeps to the target without overshoot.",
        why: "it is the single parameter that most directly predicts overshoot and settling behavior for systems that can be approximated as second-order.",
        inWork: "pid tuning on the 2r joints is effectively an attempt to place the closed-loop damping ratio in a desirable range (typically 0.6–0.8 for a modest overshoot).",
        related: ["damping", "overshoot", "settling-time", "natural-frequency"]
    },
    {
        id: "spring-constant",
        term: "spring constant",
        categories: ["dynamics"],
        status: "used",
        level: "foundational",
        short: "the stiffness k that appears in hooke’s law F = –kx; force per unit extension.",
        definition: "the spring constant has units of force per length. in multi-body models it sets the natural frequency of any spring-mass subsystem (ω = √(k/m) for a simple oscillator).",
        intuition: "a large spring constant means a stiff spring that barely moves under load; a small constant means a soft spring that stretches easily.",
        why: "it is the primary parameter that controls both the static deflection and the oscillatory behavior of every spring-coupled system on the site.",
        inWork: "all of the ds* simulations that contain springs treat k as an explicit, user-tunable parameter that shapes the energy exchange between bodies.",
        related: ["hookes-law", "spring", "natural-frequency", "potential-energy"]
    },
    {
        id: "restoring-force",
        term: "restoring force",
        categories: ["dynamics"],
        status: "used",
        level: "foundational",
        short: "a force that always acts to return a system toward a stable equilibrium configuration.",
        definition: "for a linear spring the restoring force is –kx. more generally any force derived from a potential that has a local minimum produces restoring behavior near that minimum.",
        intuition: "pull a pendulum aside and gravity pulls it back; stretch a spring and it pulls back. those are restoring forces.",
        why: "restoring forces are what create the potential wells whose curvature determines natural frequencies and stability.",
        inWork: "every spring and every pendulum in the dynamics suite generates restoring forces that are central to the observed oscillation and energy-transfer behavior.",
        related: ["hookes-law", "spring", "potential-energy", "equilibrium"]
    },
    {
        id: "coefficient-of-restitution",
        term: "coefficient of restitution",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "intermediate",
        short: "the ratio of relative speed after a collision to relative speed before the collision, measured along the contact normal.",
        definition: "e = (relative velocity of separation) / (relative velocity of approach). e = 1 is perfectly elastic; e = 0 is perfectly plastic. it is the simplest phenomenological model of impact energy loss.",
        intuition: "drop a super-ball and it bounces almost as high as it fell (e ≈ 1). drop a lump of clay and it sticks (e ≈ 0).",
        why: "rigid-body impact models need a way to set the post-impact normal velocity; the coefficient of restitution is the standard one-parameter choice.",
        inWork: "the two-disk bouncing-plate simulation (ds1) was formulated with e = 1; an energy-drift bug was later traced to an inconsistent impact map and corrected by switching to a velocity-level constraint that respected the same e.",
        related: ["elastic-collision", "contact-impulse", "energy-drift", "velocity-level-constraint"]
    },
    {
        id: "contact-impulse",
        term: "contact impulse",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "advanced",
        short: "the instantaneous change in momentum delivered across a contact during an impact event.",
        definition: "an impulse J satisfies Δp = J and is related to the coefficient of restitution by a linear complementarity or algebraic condition on the relative normal velocity. it is the rigid-body idealization of a very large force acting for a very short time.",
        intuition: "instead of resolving the tiny deformation and huge contact force of a real impact, you simply jump the velocities by an impulse that produces the desired post-impact motion.",
        why: "event-driven rigid-body engines and many educational simulations rely on impulsive contacts rather than penalty or constraint-stabilization methods.",
        inWork: "the energy-drift fix in the two-disk simulation replaced a position-level penetration correction with a proper velocity-level impulse that conserved energy for e = 1.",
        related: ["coefficient-of-restitution", "elastic-collision", "velocity-level-constraint", "energy-drift"]
    },
    {
        id: "velocity-level-constraint",
        term: "velocity-level constraint",
        categories: ["dynamics", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a constraint expressed on the relative velocities of contacting bodies rather than on their positions; the preferred form for energy-consistent impact resolution.",
        definition: "instead of requiring that penetration depth be zero (position level), a velocity-level constraint requires that the normal component of relative velocity satisfy the restitution law. this avoids the artificial energy injection that position-level corrections can produce.",
        intuition: "you do not try to push the bodies apart after they have already overlapped; you simply set their separation speed to the correct post-impact value.",
        why: "position-level corrections are easy to write but often violate energy conservation; velocity-level formulations are more faithful to the underlying rigid-body impact map.",
        inWork: "the 2026-06-18 journal entry documents the switch from a position-level penetration correction to a velocity-level non-penetration constraint, after which energy drift dropped below 0.05 %.",
        related: ["contact-impulse", "coefficient-of-restitution", "energy-drift", "non-penetration-constraint"]
    },
    {
        id: "time-step",
        term: "time step",
        categories: ["dynamics", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the discrete interval Δt by which a numerical integrator advances the state of a dynamic system.",
        definition: "smaller time steps generally improve accuracy and stability at the cost of more computational work. the largest stable step is limited by the highest natural frequency present in the model and by the chosen integration scheme.",
        intuition: "the integrator takes a series of small snapshots; if the snapshots are too far apart it misses important motion and can become unstable.",
        why: "step size is the primary trade-off between fidelity and speed in every fixed-step dynamics simulation.",
        inWork: "the vehicle-dynamics sim targets real-time performance with a 1 ms step; the browser demos use larger steps whose energy behavior was carefully monitored.",
        related: ["time-integration", "numerical-stability", "energy-drift"]
    },
    {
        id: "numerical-stability",
        term: "numerical stability",
        categories: ["num-methods", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "the property of a numerical method that prevents small errors from growing unboundedly as the computation proceeds.",
        definition: "a method is stable for a given problem and step size if the numerical solution remains bounded whenever the true solution is bounded. unconditional stability means the property holds for any step size; conditional stability requires Δt below a critical value.",
        intuition: "an unstable integrator will eventually produce NaNs or wild oscillations even if the underlying physics is perfectly well-behaved.",
        why: "stability, not just accuracy, determines whether a long simulation can be trusted.",
        inWork: "energy drift is one symptom of marginal stability; the fixes applied to the contact model and the choice of integration schemes were driven by the need to keep long runs stable.",
        related: ["time-integration", "energy-drift", "time-step", "numerical-error"]
    },
    {
        id: "ill-conditioning",
        term: "ill-conditioning",
        categories: ["num-methods", "comp-mech"],
        status: "studied",
        level: "intermediate",
        short: "the situation in which a matrix or a problem amplifies small input perturbations into large output errors.",
        definition: "a linear system is ill-conditioned when its condition number is large. in finite-element contexts this arises from poor mesh quality, near-incompressibility, or large material contrasts.",
        intuition: "the matrix is almost singular; tiny changes in the right-hand side or in the matrix entries produce huge swings in the computed solution.",
        why: "iterative solvers converge slowly (or fail) on ill-conditioned systems, and the solution itself becomes sensitive to round-off.",
        inWork: "mesh-distortion warnings and the push for selective refinement are partly motivated by keeping the stiffness-matrix condition number under control.",
        related: ["condition-number", "matrix-conditioning", "preconditioning", "mesh-distortion"]
    },
    {
        id: "frobenius-norm",
        term: "frobenius norm",
        categories: ["num-methods", "math"],
        status: "used",
        level: "intermediate",
        short: "the matrix norm defined as the square root of the sum of the squares of all entries; equivalent to the euclidean norm of the matrix viewed as a long vector.",
        definition: "‖A‖_F = √(Σᵢⱼ |aᵢⱼ|²). it is convenient for comparing two matrices entry-wise and is used in the unit tests that verify sparse-matrix conversion accuracy.",
        intuition: "treat every entry of the matrix as a component of a giant vector and take the ordinary euclidean length of that vector.",
        why: "it gives a single scalar that measures “how different” two matrices are, which is exactly what a patch-test or conversion test needs.",
        inWork: "the coo→csr unit test asserts that the frobenius norm of (K_sparse – K_dense) is below 1e-12 for a 3-element patch.",
        related: ["norm", "verification", "unit-test", "sparse-matrix"]
    },
    {
        id: "design-for-manufacturability",
        term: "design for manufacturability",
        categories: ["cad-mfg", "topo-opt", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the practice of shaping a design so that it can be produced reliably and economically with the intended process.",
        definition: "design for manufacturability (dfm) considers process constraints — minimum feature size, draft angles, tool access, layer orientation, support requirements, etc. — while the geometry is still being decided, rather than discovering them after the design is frozen.",
        intuition: "a part that looks perfect in cad can still be impossible or insanely expensive to make. dfm is the habit of asking “can we actually build this?” at every step.",
        why: "topology optimization and generative design produce shapes that ignore manufacturing reality unless those constraints are explicitly built into the formulation or the post-processing.",
        inWork: "the minimum-member-size and morphological-closing experiments, the print-orientation studies, and the knockdown-factor work on the 2r link are all dfm-driven responses to the gap between idealized analysis and real fabrication.",
        related: ["minimum-member-size", "print-orientation", "fdm", "length-scale-control", "knockdown-factor"]
    },
    {
        id: "experimental-validation",
        term: "experimental validation",
        categories: ["experimental", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the comparison of simulation or analysis predictions against physical measurements to confirm that the model is faithful enough for its intended use.",
        definition: "experimental validation closes the loop between the digital model and the real system. it quantifies discrepancy, exposes missing physics (friction, compliance, anisotropy, etc.), and supplies the evidence needed to trust or revise the model.",
        intuition: "the simulation says the arm will settle in 0.4 s with 5 % overshoot. you run the real arm, measure what actually happens, and decide whether the model is good enough or needs another iteration.",
        why: "without experimental validation, simulation results remain hypotheses. every serious engineering claim eventually has to survive contact with measured data.",
        inWork: "the transfer of simulated pid gains to the physical 2r arm, the post-mortem of the printed forearm link, and the energy-drift checks against long simulation runs are all forms of experimental validation recorded in the lab journal.",
        related: ["validation", "verification", "post-mortem", "measurement-uncertainty", "root-cause-analysis"]
    },
    {
        id: "actuator",
        term: "actuator",
        categories: ["robot-ctrl", "robot-kin"],
        status: "used",
        level: "foundational",
        short: "the physical device that produces motion or force in response to a control signal — motors, servos, hydraulic cylinders, etc.",
        definition: "an actuator converts the controller’s commanded effort into mechanical work. in the 2r arm the actuators are the joint motors whose torque (or position) is set by the pid loops.",
        intuition: "the controller decides what should happen; the actuator is the muscle that actually makes it happen.",
        why: "actuator limits (torque, speed, saturation) are first-class constraints on what any feedback law can achieve.",
        inWork: "the physical 2r hardware uses hobby-grade servos / motors whose torque limits and compliance appear in the residual tracking error after gravity compensation.",
        related: ["pid-controller", "control-input", "integral-windup"]
    },
    {
        id: "allowable-stress",
        term: "allowable stress",
        categories: ["comp-mech", "cad-mfg"],
        status: "used",
        level: "foundational",
        short: "the maximum stress a designer is willing to permit in service, usually material strength divided by a safety factor (and any knockdowns).",
        definition: "allowable stress = (material strength × product of all applicable knockdown factors) / safety factor. it is the number against which computed stresses are compared.",
        intuition: "even if the material can take 100 mpa, you may only allow 40 mpa after safety factor and process knockdowns.",
        why: "it turns a raw strength number into a practical design limit that accounts for uncertainty and real-world degradation.",
        inWork: "after the fdm link failure a 0.4 knockdown was applied to the interlayer strength, producing a new, lower allowable that finally matched the observed failure load.",
        related: ["safety-factor", "knockdown-factor", "stress-concentration"]
    },
    {
        id: "angular-frequency",
        term: "angular frequency",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "foundational",
        short: "the rate of oscillation in radians per second; ω = 2πf.",
        definition: "angular frequency ω appears naturally in the solutions of linear second-order odes and in the arguments of harmonic forcing terms. natural frequencies are almost always quoted as angular frequencies.",
        intuition: "ordinary frequency counts cycles per second; angular frequency counts radians per second — more convenient for the math.",
        why: "every harmonic-excitation and modal-analysis calculation is written in terms of ω.",
        inWork: "the dynamics demos are driven at angular frequencies in the 3–5 rad/s range chosen to interact with the natural frequencies of the coupled systems.",
        related: ["natural-frequency", "harmonic-excitation", "resonance"]
    },
    {
        id: "arraybuffer",
        term: "arraybuffer",
        categories: ["web-viz", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a raw binary data buffer in javascript that can be viewed through typed arrays and transferred between threads without copying.",
        definition: "an arraybuffer is a fixed-length contiguous block of memory. typed arrays (float32array, etc.) provide numeric views onto it; postmessage can transfer ownership of the buffer to a worker.",
        intuition: "it is just a chunk of bytes. typed arrays are the lenses that let you read those bytes as floats or ints.",
        why: "numerical code that needs to run quickly in the browser needs contiguous, transferable memory; arraybuffer is the foundation.",
        inWork: "the fea playground and the lbm solver both allocate large arraybuffers for the primary fields and transfer them to workers when necessary.",
        related: ["typed-array", "transferable-object", "web-worker"]
    },
    {
        id: "assumptions",
        term: "assumptions",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the explicit statements of what is being taken as true for the purposes of a model or analysis.",
        definition: "assumptions define the scope of a model — linear elasticity, rigid links, frictionless contact, perfect sensors, etc. they must be listed so that later validation can test whether they remain acceptable.",
        intuition: "every model lies a little. assumptions are the honest list of the lies you are choosing to live with.",
        why: "hidden assumptions are the most common reason a simulation that “worked” in one context fails in another.",
        inWork: "the ten-stage workflow on the site begins with problem definition and the recording of assumptions; journal entries often revisit which assumptions broke when hardware or finer meshes were introduced.",
        related: ["problem-definition", "validation", "limitations"]
    },
    {
        id: "benchmark",
        term: "benchmark",
        categories: ["eng-method", "num-methods", "experimental"],
        status: "used",
        level: "foundational",
        short: "a standardized problem with a known or widely accepted reference solution used to test the correctness or performance of a method.",
        definition: "benchmarks range from simple analytical patch tests to community-accepted industrial cases. they supply a ground truth against which a new code or algorithm can be measured.",
        intuition: "before you trust a solver on a new geometry, you run it on a problem whose answer everybody already agrees on.",
        why: "without benchmarks, claims of accuracy or speed are unverifiable.",
        inWork: "the cantilever compliance-minimization problem, the 3-element patch test, and the known 2r inverse-kinematics solutions all serve as benchmarks for the various tools.",
        related: ["verification", "patch-test", "validation"]
    },
    {
        id: "bounce-back-boundary-condition",
        term: "bounce-back boundary condition",
        categories: ["cfd"],
        status: "used",
        level: "intermediate",
        short: "the standard lattice-boltzmann method for imposing a no-slip wall: distributions that would stream into the wall are reflected back the way they came.",
        definition: "in the simple bounce-back rule, after the streaming step any distribution that would have entered a solid node is reversed. more sophisticated variants (interpolated, halfway, etc.) improve accuracy on curved surfaces.",
        intuition: "particles that hit the wall just turn around and go back — the macroscopic effect is zero velocity at the wall.",
        why: "it is the easiest and most widely used way to enforce solid boundaries in lbm codes.",
        inWork: "the browser lbm solver uses bounce-back to impose obstacle and channel walls; the implementation complexity is deliberately kept low for interactive performance.",
        related: ["lattice-boltzmann-method", "navier-stokes-equations"]
    },
    {
        id: "cad",
        term: "cad",
        categories: ["cad-mfg"],
        status: "used",
        level: "foundational",
        short: "computer-aided design — the use of software to create, modify, and document geometric models of parts and assemblies.",
        definition: "modern cad systems support parametric solid modeling, assembly constraints, drawing generation, and direct export to analysis and manufacturing tools.",
        intuition: "instead of drawing on paper you build a digital 3-d model that can be measured, revised, and sent straight to a printer or a mesh generator.",
        why: "almost every physical part on the site begins life as a cad model before it is meshed, optimized, or printed.",
        inWork: "the 2r links, the topology-optimized brackets, and the various fixtures are all authored in cad before any analysis or fabrication step.",
        related: ["parametric-cad", "fillet", "design-for-manufacturability"]
    },
    {
        id: "calibration",
        term: "calibration",
        categories: ["experimental"],
        status: "studied",
        level: "foundational",
        short: "the process of adjusting a measurement system so that its readings correspond to known reference values.",
        definition: "calibration establishes the relationship between the raw sensor output and the true physical quantity, and quantifies the remaining uncertainty after that relationship is applied.",
        intuition: "you put a known weight on the scale and teach the scale what that weight should read; afterwards every other reading is interpreted relative to that teaching.",
        why: "uncalibrated sensors produce numbers that cannot be compared to simulation or to other experiments.",
        inWork: "camera-based tracking and joint-angle sensing on the 2r arm both require calibration before the measured trajectories can be trusted against the kinematic model.",
        related: ["measurement-uncertainty", "experimental-validation", "sensor-noise"]
    },
    {
        id: "color-mapping",
        term: "color mapping",
        categories: ["web-viz"],
        status: "used",
        level: "foundational",
        short: "the assignment of colors to scalar values so that a continuous field can be visualized as an image.",
        definition: "a color map (or transfer function) takes a scalar (density, stress, temperature, \ldots) and returns an rgb color. perceptual uniformity and the handling of out-of-range values are practical concerns.",
        intuition: "blue for low, red for high — the classic way to make a number field visible at a glance.",
        why: "scientific visualization lives or dies by the quality of its color maps; a bad map can hide or invent features.",
        inWork: "the live density visualization in the topology-optimization tool uses a fragment-shader color map; the mediump-precision bug first appeared as stepped color bands.",
        related: ["fragment-shader", "webgl", "isosurface"]
    },
    {
        id: "conservation-of-energy",
        term: "conservation of energy",
        categories: ["dynamics", "math"],
        status: "used",
        level: "foundational",
        short: "the principle that the total mechanical energy of a closed conservative system remains constant in time.",
        definition: "when only conservative forces act, d/dt (T + V) = 0. numerical methods that violate this principle produce artificial energy drift and eventually destroy the qualitative behavior of the simulation.",
        intuition: "energy can change form (kinetic ↔ potential) but the sum should stay the same if nothing is rubbing or being driven.",
        why: "it is the most important global diagnostic for any conservative dynamics code.",
        inWork: "the two-disk simulation’s energy-drift bug was discovered precisely by monitoring total mechanical energy over long runs; the velocity-level fix restored conservation to within 0.05 %.",
        related: ["kinetic-energy", "potential-energy", "energy-drift"]
    },
    {
        id: "constrained-optimization",
        term: "constrained optimization",
        categories: ["math", "topo-opt"],
        status: "used",
        level: "advanced",
        short: "the minimization or maximization of an objective function subject to equality or inequality restrictions on the design variables.",
        definition: "the feasible set is defined by the constraints. first-order necessary conditions involve lagrange multipliers (karush–kuhn–tucker conditions). topology optimization is a large-scale constrained problem.",
        intuition: "you want the best score, but you are not allowed to break the rules (volume limit, stress limit, manufacturing limits, \ldots).",
        why: "almost every real engineering design problem is constrained; unconstrained optima are usually physically meaningless.",
        inWork: "the generative engine solves a constrained compliance-minimization problem; the volume fraction is the primary constraint enforced by the oc lagrange-multiplier search.",
        related: ["objective-function", "constraint", "lagrange-multiplier", "optimality-criteria"]
    },
    {
        id: "constraints",
        term: "constraints",
        categories: ["eng-method", "topo-opt"],
        status: "used",
        level: "foundational",
        short: "the explicit limits and requirements that a design or a model is not allowed to violate.",
        definition: "constraints can be physical (joint limits, material strength), regulatory, manufacturing, or resource-based (volume, cost, mass). they define the feasible region of the design space.",
        intuition: "the things you are not allowed to do. everything interesting happens at the boundary of those rules.",
        why: "a design that ignores constraints is not a design — it is a wish.",
        inWork: "volume fraction, minimum member size, joint limits on the 2r arm, and actuator saturation are all constraints that appear repeatedly in the projects and journal.",
        related: ["constraint", "design-space", "requirements", "tradeoff"]
    },
    {
        id: "continuity-equation",
        term: "continuity equation",
        categories: ["cfd", "math"],
        status: "studied",
        level: "intermediate",
        short: "the local statement of mass conservation; for incompressible flow it reduces to ∇·v = 0.",
        definition: "the continuity equation is one of the two fundamental equations (together with momentum) that constitute the navier–stokes system. it ensures that fluid neither appears nor disappears inside the domain.",
        intuition: "whatever flows into a tiny control volume must flow out — otherwise mass would be created or destroyed.",
        why: "any numerical fluid solver that drifts away from continuity produces non-physical density or pressure fields.",
        inWork: "the lattice-boltzmann method recovers the continuity equation in the macroscopic limit; the interactive solver monitors mass conservation as a basic sanity check.",
        related: ["navier-stokes-equations", "lattice-boltzmann-method"]
    },
    {
        id: "controllability",
        term: "controllability",
        categories: ["robot-ctrl", "math"],
        status: "studied",
        level: "advanced",
        short: "the property that a system’s state can be driven from any initial value to any final value in finite time by a suitable input.",
        definition: "for a linear system ẋ = Ax + Bu the pair (A,B) is controllable if the controllability matrix [B AB A²B \ldots] has full rank. uncontrollable modes cannot be moved by the available actuators.",
        intuition: "if a mode is uncontrollable, no amount of clever feedback will change its behavior — the actuators simply cannot reach it.",
        why: "before designing a controller you need to know that the actuators can actually influence every degree of freedom you care about.",
        inWork: "the inverted-pendulum lqr design assumes the linearized system is controllable; the three independent pids on the coupled pendulums implicitly struggle with the same modal coupling that a single multivariable controller would handle more cleanly.",
        related: ["state-space-model", "lqr", "observability", "stability"]
    },
    {
        id: "convergence",
        term: "convergence",
        categories: ["num-methods", "topo-opt"],
        status: "used",
        level: "foundational",
        short: "the approach of an iterative process (solver, optimizer, mesh refinement) toward a stable final value.",
        definition: "convergence can be measured by residual norms, relative change in the objective, or the difference between successive iterates. a method is said to have converged when a chosen tolerance is met.",
        intuition: "you keep iterating until the answer stops changing in any way that matters.",
        why: "without a clear convergence criterion you never know when to stop, and you risk accepting a half-finished result.",
        inWork: "the oc loops in the generative engine stop when the relative change in density falls below 1e-4; mesh-convergence studies stop when further refinement changes the quantity of interest by less than a chosen percentage.",
        related: ["tolerance", "mesh-convergence", "optimality-criteria", "residual"]
    },
    {
        id: "cost-function",
        term: "cost function",
        categories: ["robot-ctrl", "math"],
        status: "studied",
        level: "advanced",
        short: "the scalar performance index that an optimal controller is designed to minimize; in lqr it is a quadratic function of state and control effort.",
        definition: "for lqr the cost is ∫ (xᵀQx + uᵀRu) dt. the weighting matrices Q and R express the relative importance of state error versus control energy.",
        intuition: "you tell the optimizer how much you hate being far from the target versus how much you hate using large actuator commands; it returns the cheapest feedback that balances those hates.",
        why: "the cost function is the mathematical embodiment of the design trade-off between performance and effort.",
        inWork: "the inverted-triple-pendulum lqr used a diagonal Q that heavily penalized angle error and an identity R; the resulting gains stabilized larger initial conditions than the decoupled pids.",
        related: ["lqr", "state-space-model", "objective-function"]
    },
    {
        id: "damping",
        term: "damping",
        categories: ["dynamics", "robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "any mechanism that removes energy from a mechanical system and thereby reduces the amplitude of oscillation.",
        definition: "damping can be viscous (force ∝ velocity), coulomb (friction), structural, or numerical. the damping ratio ζ quantifies its strength relative to critical damping.",
        intuition: "without damping a swing would never stop; damping is the reason real oscillations die out.",
        why: "it determines overshoot, settling time, and the height of resonance peaks.",
        inWork: "pid derivative action supplies artificial damping on the 2r joints; the physical arm also has natural friction and motor damping that appear in the residual steady-state behavior.",
        related: ["damping-ratio", "damping-coefficient", "overshoot", "energy-drift"]
    },
    {
        id: "design-space",
        term: "design space",
        categories: ["eng-method", "topo-opt"],
        status: "used",
        level: "foundational",
        short: "the set of all candidate designs that are considered admissible under the chosen variables, bounds, and constraints.",
        definition: "the design space is defined by the design variables, their bounds, and the constraint set. topology optimization explores a particularly large design space in which every element density is a variable.",
        intuition: "all the possible answers you are willing to look at. everything outside the design space is simply not under consideration.",
        why: "a poorly chosen design space either excludes good solutions or wastes effort on infeasible ones.",
        inWork: "the generative engine’s design space is the set of all density fields on the chosen mesh that satisfy the volume fraction and any manufacturing constraints.",
        related: ["design-domain", "design-variable", "constraint", "tradeoff"]
    },
    {
        id: "differential-kinematics",
        term: "differential kinematics",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the linear mapping between joint velocities and end-effector velocities given by the jacobian.",
        definition: "ẋ = J(q) q̇ is the fundamental equation of differential kinematics. it is the first-order approximation of the forward-kinematics map and the starting point for resolved-rate control and singularity analysis.",
        intuition: "if you wiggle the joints a little, differential kinematics tells you how the tip wiggles.",
        why: "many control and planning algorithms work with velocities rather than finite displacements; they need the differential map.",
        inWork: "the 2r jacobian and the damped-least-squares inverse are pure differential-kinematics tools used to keep the tip moving smoothly even near singular configurations.",
        related: ["jacobian", "inverse-kinematics", "velocity-mapping", "singularity"]
    },
    {
        id: "discrete-system",
        term: "discrete system",
        categories: ["num-methods", "robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "a system whose state is defined only at discrete instants of time (or space), as opposed to a continuous-time system.",
        definition: "digital controllers, sampled-data models, and any algorithm that advances by finite steps are discrete systems. their stability and response properties are analyzed with z-transforms or discrete state-space methods.",
        intuition: "the real world is continuous, but the computer only looks at it at isolated moments. those snapshots form a discrete system.",
        why: "every practical digital implementation is discrete; continuous design methods must be discretized or the discrete nature must be taken into account from the start.",
        inWork: "the pid loops on the 2r arm run at a fixed sampling rate; the simulation models used for gain tuning are therefore discrete-time approximations of the continuous plant.",
        related: ["sampling-rate", "time-integration", "discretization"]
    },
    {
        id: "discretization-error",
        term: "discretization error",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the difference between the solution of the continuous mathematical problem and the solution of its discrete approximation.",
        definition: "discretization error arises from replacing derivatives by finite differences, continuous fields by finite-element spaces, or continuous time by finite steps. it is distinct from round-off error and from modeling error.",
        intuition: "the mesh or the time step is never infinitely fine, so the answer you compute is never exactly the answer of the original equation.",
        why: "mesh-convergence and time-step studies exist solely to drive discretization error below an acceptable tolerance.",
        inWork: "every mesh-refinement campaign recorded in the journal is an attempt to quantify and reduce spatial discretization error on stresses or displacements.",
        related: ["mesh-convergence", "discretization", "numerical-error", "tolerance"]
    },
    {
        id: "eigenmode",
        term: "eigenmode",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "intermediate",
        short: "a characteristic spatial pattern of motion associated with a particular natural frequency; synonym for mode shape.",
        definition: "each eigenpair (ω², φ) of the generalized eigenvalue problem supplies a natural frequency and an eigenmode φ. free vibration of a linear system is a linear combination of these eigenmodes.",
        intuition: "the pure ways the structure likes to shake when you leave it alone.",
        why: "modal superposition and modal damping both rely on the eigenmodes being a useful basis for the response.",
        inWork: "the coupled-pendulum and multi-block simulations are examined by watching how energy moves among the different eigenmodes when the system is driven near resonance.",
        related: ["mode", "natural-frequency", "eigenvalue", "resonance"]
    },
    {
        id: "eigenvalue",
        term: "eigenvalue",
        categories: ["math", "dynamics", "robot-ctrl"],
        status: "used",
        level: "intermediate",
        short: "a scalar λ such that Av = λv for some nonzero vector v (the eigenvector); in dynamics the eigenvalues determine natural frequencies and stability.",
        definition: "for a matrix A the eigenvalues are the roots of det(A – λI) = 0. in structural dynamics the relevant eigenvalues are those of the generalized problem Kφ = ω²Mφ; in state-space control they are the eigenvalues of the closed-loop matrix A – BK.",
        intuition: "eigenvalues tell you the growth or decay rates and the oscillation frequencies that are intrinsic to the linear system.",
        why: "stability, resonance, and the speed of transients are all governed by eigenvalues.",
        inWork: "the inverted-triple-pendulum study reports the open-loop eigenvalues of the linearized system and shows how lqr moves them into the left half-plane.",
        related: ["eigenmode", "natural-frequency", "stability", "state-space-model"]
    },
    {
        id: "elastic-collision",
        term: "elastic collision",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "foundational",
        short: "a collision in which kinetic energy is conserved; the coefficient of restitution equals 1.",
        definition: "in a perfectly elastic collision the relative normal velocity after impact is the exact negative of the relative normal velocity before impact (for equal-mass particles in one dimension the velocities are exchanged).",
        intuition: "the bodies bounce apart with the same relative speed they approached — no energy is lost to heat or permanent deformation.",
        why: "it is the idealization used in many educational simulations and the limiting case that energy-conservation tests must recover.",
        inWork: "the two-disk bouncing-plate demo was formulated as a sequence of elastic collisions (e = 1); the energy-drift bug was a numerical violation of that idealization.",
        related: ["coefficient-of-restitution", "contact-impulse", "conservation-of-energy"]
    },
    {
        id: "embedded-system",
        term: "embedded system",
        categories: ["cps", "soft-eng"],
        status: "learning",
        level: "intermediate",
        short: "a computer system designed to perform a dedicated function inside a larger mechanical or electrical device, often with real-time constraints.",
        definition: "embedded systems typically run on microcontrollers or small socs, interact directly with sensors and actuators, and must meet strict timing, power, and reliability requirements.",
        intuition: "the little computer inside the robot joint, the car ecu, or the smart thermostat — not a general-purpose desktop.",
        why: "as soon as a mechanical system acquires closed-loop control, the computer that runs that loop is an embedded system and brings its own failure modes and security surface.",
        inWork: "the 2r arm’s control code is the beginning of an embedded software stack; the broader cyber-physical-security interest on the site looks at what happens when such systems are networked and attacked.",
        related: ["cyber-physical-system", "real-time", "actuator"]
    },
    {
        id: "equilibrium",
        term: "equilibrium",
        categories: ["dynamics", "math"],
        status: "used",
        level: "foundational",
        short: "a state in which all forces and moments balance so that the system experiences zero acceleration.",
        definition: "an equilibrium point x* of ẋ = f(x) satisfies f(x*) = 0. stability of the equilibrium is determined by the eigenvalues of the jacobian Df(x*).",
        intuition: "the system is content to sit still. whether it stays still after a small nudge is a separate question (stability).",
        why: "almost every static analysis and every linearization for control is performed about an equilibrium.",
        inWork: "the upright position of the inverted pendulums is an unstable equilibrium; the 2r gravity-compensation term is computed about the static equilibrium of the arm under gravity.",
        related: ["stability", "linearization", "inverted-pendulum"]
    },
    {
        id: "event-loop",
        term: "event loop",
        categories: ["web-viz", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "the browser’s central scheduling mechanism that repeatedly takes tasks from queues and executes them on the main thread.",
        definition: "the event loop processes macrotasks (timers, i/o) and microtasks (promises) while also servicing rendering. long-running synchronous code blocks the loop and freezes the page.",
        intuition: "the browser is a single-threaded waiter that keeps checking a list of things to do. if one task takes forever, everything else waits.",
        why: "understanding the event loop is the key to writing responsive numerical tools in the browser.",
        inWork: "the decision to move heavy linear algebra into web workers was driven by the need to keep the main-thread event loop free for rendering and user input.",
        related: ["main-thread", "web-worker"]
    },
    {
        id: "failure-analysis",
        term: "failure analysis",
        categories: ["eng-method", "experimental", "cad-mfg"],
        status: "used",
        level: "intermediate",
        short: "the systematic investigation of a part or system that did not perform as intended, with the goal of identifying the physical cause of failure.",
        definition: "failure analysis combines fractography, material testing, stress analysis, and process review to determine why a component cracked, yielded, or otherwise ceased to function.",
        intuition: "the part broke. failure analysis is the detective work that figures out exactly how and why.",
        why: "without it the same failure mode will recur on the next part.",
        inWork: "the cracked 2r forearm link received a full failure analysis: fracture location, layer orientation, coupon tests, and the resulting knockdown factor.",
        related: ["post-mortem", "root-cause-analysis", "layer-adhesion"]
    },
    {
        id: "floating-point-precision",
        term: "floating-point precision",
        categories: ["num-methods", "web-viz"],
        status: "used",
        level: "intermediate",
        short: "the number of significant bits used to represent real numbers in a computer; determines both range and resolution.",
        definition: "ieee-754 single precision (float32) has a 23-bit mantissa; double precision (float64) has a 52-bit mantissa. glsl also exposes mediump and highp qualifiers whose actual bit widths are implementation-defined.",
        intuition: "more bits mean you can tell smaller differences apart and accumulate less round-off error, at the cost of memory and bandwidth.",
        why: "scientific computing and real-time visualization both live or die by whether the chosen precision is sufficient for the scales involved.",
        inWork: "the density-visualization shader on mobile collapsed small density differences under mediump; forcing highp restored smooth gradients and confirmed the optimizer itself was fine.",
        related: ["highp", "mediump", "numerical-error", "fragment-shader"]
    },
    {
        id: "forced-vibration",
        term: "forced vibration",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "intermediate",
        short: "the response of a system to a continuous external driving force or base motion, as opposed to free vibration after an initial disturbance.",
        definition: "under harmonic forcing the steady-state response occurs at the driving frequency; the amplitude is set by the frequency-response function and peaks near the natural frequencies (resonance).",
        intuition: "someone keeps pushing the swing; the motion that results is forced vibration.",
        why: "most real vibration problems are forced — engines, wind, road roughness, shaker tables — rather than pure free decay.",
        inWork: "the majority of the ds* simulations are forced by harmonic base motion or harmonic forces precisely so that resonant energy transfer becomes visible.",
        related: ["harmonic-excitation", "base-excitation", "resonance", "natural-frequency"]
    },
    {
        id: "garbage-collection",
        term: "garbage collection",
        categories: ["soft-eng", "web-viz"],
        status: "used",
        level: "intermediate",
        short: "the automatic reclamation of memory that is no longer reachable by the program.",
        definition: "javascript engines use generational and incremental garbage collectors. temporary objects that remain reachable (or that are created faster than the collector can reclaim them) produce effective leaks and heap pressure.",
        intuition: "the runtime periodically walks the object graph and frees anything that cannot be reached from the roots.",
        why: "in long-running numerical pages the garbage collector is both a friend (no manual free) and a source of unpredictable pauses and memory growth.",
        inWork: "the pure-js fea assembler created so many short-lived typed arrays that the collector could not keep up; moving the work to a worker and reusing buffers eliminated the pressure.",
        related: ["memory-leak", "heap", "typed-array"]
    },
    {
        id: "geometry-reconstruction",
        term: "geometry reconstruction",
        categories: ["topo-opt", "cad-mfg"],
        status: "studied",
        level: "advanced",
        short: "the conversion of a discrete density field or level-set into a clean, watertight boundary representation suitable for cad or manufacturing.",
        definition: "typical pipelines extract an isosurface, apply smoothing or remeshing, and then fit nurbs or subdivision surfaces. the goal is a geometry that can be edited, analyzed, and fabricated without the artifacts of the raw optimization result.",
        intuition: "the optimizer gives you a fuzzy voxel painting; geometry reconstruction turns that painting into a solid model you can actually send to a printer or a machine shop.",
        why: "without it the optimized density field remains a research visualization rather than an engineering deliverable.",
        inWork: "the generative engine’s export path ends in an isosurface; further reconstruction (smoothing, cad fitting) is the acknowledged next step for production use.",
        related: ["isosurface", "marching-cubes", "density-field"]
    },
    {
        id: "gravity-compensation",
        term: "gravity compensation",
        categories: ["robot-ctrl", "robot-kin"],
        status: "used",
        level: "intermediate",
        short: "a feed-forward term that cancels the torque required to hold the arm against gravity, reducing the burden on the feedback controller.",
        definition: "given the link masses and the locations of the centers of mass, the gravity torque τ_g(q) can be computed from the current configuration and subtracted from the pid output (or added to the desired torque).",
        intuition: "instead of forcing the pid to constantly fight gravity, you calculate the gravity torque and cancel it open-loop so the pid only has to handle errors and dynamics.",
        why: "it dramatically reduces steady-state error and the integral action needed to hold a pose.",
        inWork: "the residual 0.7° offset on the 2r shoulder scaled with cos(θ) and was largely removed by a static gravity-compensation term that used the measured link masses.",
        related: ["pid-controller", "steady-state-error", "feed-forward"]
    },
    {
        id: "heap",
        term: "heap",
        categories: ["soft-eng", "web-viz"],
        status: "used",
        level: "intermediate",
        short: "the region of memory from which dynamic allocations (objects, arrays, buffers) are served.",
        definition: "in javascript the heap is managed by the garbage collector. browsers impose hard limits on heap size; exceeding them crashes the tab.",
        intuition: "the big pile of memory the program draws from whenever it needs a new object or a large array.",
        why: "numerical code that allocates carelessly will hit the browser heap limit long before the algorithm itself is finished.",
        inWork: "the 12 k-element mesh crash and the later worker rewrite were both driven by heap exhaustion on the main thread.",
        related: ["memory-leak", "garbage-collection", "typed-array", "web-worker"]
    },
    {
        id: "industrial-control-system",
        term: "industrial control system",
        categories: ["cps"],
        status: "learning",
        level: "intermediate",
        short: "the class of systems (scada, dcs, plcs) that monitor and control industrial processes and critical infrastructure.",
        definition: "industrial control systems combine sensors, actuators, real-time controllers, and human-machine interfaces to keep physical processes inside safe and productive operating envelopes.",
        intuition: "the computers that run factories, power plants, and water-treatment facilities.",
        why: "they are the canonical cyber-physical systems; their security and reliability have direct physical consequences.",
        inWork: "listed under the site’s cyber-physical-security interest area; no production ics project has been completed yet, so the status remains learning / exploring.",
        related: ["cyber-physical-system", "scada", "plc", "embedded-system"]
    },
    {
        id: "inertia",
        term: "inertia",
        categories: ["dynamics", "robot-kin"],
        status: "used",
        level: "foundational",
        short: "the resistance of a mass to changes in its state of motion; quantified by mass for translation and by the inertia tensor for rotation.",
        definition: "newton’s first law is the statement of inertia. in multi-body dynamics the inertia matrix (or articulated-body inertia) appears in the equations that relate applied forces to resulting accelerations.",
        intuition: "heavy things are harder to start and harder to stop. that resistance is inertia.",
        why: "every dynamic model begins with the inertia properties of the bodies involved.",
        inWork: "the 2r dynamic model and the vehicle-dynamics sim both require accurate mass and inertia values; errors in those parameters appear directly as tracking or energy errors.",
        related: ["moment-of-inertia", "mass", "kinetic-energy"]
    },
    {
        id: "initial-condition",
        term: "initial condition",
        categories: ["dynamics", "num-methods"],
        status: "used",
        level: "foundational",
        short: "the complete state of a system at the starting instant of a simulation or analysis.",
        definition: "for an ode ẋ = f(x,t) the initial condition is the vector x(t₀). different initial conditions can produce qualitatively different trajectories, especially in nonlinear or chaotic systems.",
        intuition: "where you start determines where you can end up.",
        why: "every initial-value problem needs one; unstable systems are especially sensitive to small changes in the initial state.",
        inWork: "the inverted-pendulum simulations explore families of initial angles; the energy-drift tests begin from known rest or mildly perturbed states so that total energy is well-defined.",
        related: ["ordinary-differential-equation", "time-integration", "equilibrium"]
    },
    {
        id: "isotropy",
        term: "isotropy",
        categories: ["comp-mech", "cad-mfg"],
        status: "used",
        level: "foundational",
        short: "the property of a material whose mechanical response is the same in every direction; the opposite of anisotropy.",
        definition: "an isotropic linear-elastic material is fully characterized by two scalars (young’s modulus and poisson’s ratio). most metals are approximately isotropic; most additively manufactured parts are not.",
        intuition: "no matter which way you pull, the material feels the same.",
        why: "the common assumption of isotropy is convenient but often false for printed, composite, or heavily worked materials.",
        inWork: "the original 2r link analysis assumed isotropic pla; the subsequent coupon tests proved strong anisotropy and forced a knockdown on the allowable stress.",
        related: ["anisotropy", "youngs-modulus", "constitutive-model"]
    },
    {
        id: "iterative-solver",
        term: "iterative solver",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a method that approaches the solution of a linear (or nonlinear) system by successive approximation rather than by direct factorization.",
        definition: "conjugate gradient, gmres, bicgstab, and multigrid are iterative solvers. they are attractive for large sparse systems because they never form the inverse and can be stopped early when a modest residual is acceptable.",
        intuition: "instead of solving the problem in one expensive shot, you keep improving a guess until it is good enough.",
        why: "for the system sizes that appear in 3-d elasticity or fine 2-d meshes, direct solvers become memory-prohibitive; iterative methods are the only practical option.",
        inWork: "the pure-js fea playground uses conjugate gradient; the generative engine relies on scipy’s iterative sparse solvers for the larger topology-optimization systems.",
        related: ["conjugate-gradient", "preconditioning", "sparse-matrix", "residual"]
    },
    {
        id: "kinematic-chain",
        term: "kinematic chain",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "a sequence of rigid links connected by joints; the basic topological description of a serial robot.",
        definition: "a kinematic chain may be open (serial) or closed (parallel or hybrid). the product of the homogeneous transforms along an open chain yields the end-effector pose.",
        intuition: "a skeleton of rods and hinges. the 2r arm is a two-link open kinematic chain.",
        why: "forward and inverse kinematics, the jacobian, and the dynamic equations are all written with respect to a defined kinematic chain.",
        inWork: "both the physical 2r paddle and the three.js robosim are modeled as open kinematic chains whose forward maps are evaluated at every control cycle or frame.",
        related: ["forward-kinematics", "homogeneous-transformation", "link", "joint"]
    },
    {
        id: "krylov-subspace",
        term: "krylov subspace",
        categories: ["num-methods"],
        status: "studied",
        level: "advanced",
        short: "the nested sequence of subspaces spanned by successive applications of a matrix to a starting vector; the foundation of cg, gmres, and related iterative methods.",
        definition: "the k-th krylov subspace generated by A and r₀ is span{r₀, Ar₀, A²r₀, \ldots, A^{k-1}r₀}. each iteration of a krylov method enlarges this subspace and optimally extracts an approximate solution from it.",
        intuition: "you start with the residual and keep multiplying by the matrix; the growing list of vectors forms a smart search space for the solution.",
        why: "it is the mathematical reason a method like conjugate gradient can solve an n-dimensional system in far fewer than n steps when the eigenvalues are clustered.",
        inWork: "the cg solver used in the playground is a classic krylov method; understanding its subspace construction explains both its speed and its sensitivity to preconditioning.",
        related: ["conjugate-gradient", "iterative-solver", "preconditioning"]
    },
    {
        id: "lagrange",
        term: "lagrange",
        categories: ["dynamics", "math"],
        status: "used",
        level: "advanced",
        short: "the lagrange formalism derives the equations of motion from the scalar lagrangian L = T – V, avoiding explicit constraint forces for holonomic systems.",
        definition: "the euler–lagrange equations d/dt(∂L/∂q̇) – ∂L/∂q = Q produce the equations of motion in generalized coordinates. lagrange multipliers re-introduce constraint forces when needed.",
        intuition: "instead of drawing free-body diagrams for every body, you write kinetic and potential energy and let the calculus of variations produce the equations.",
        why: "it is often the cleanest route to the equations of a multi-body system with complex geometry or constraints.",
        inWork: "several of the dynamics demos (coupled pendulums, spring-coupled blocks) were derived with lagrange’s equations; the journal entries on those models refer to the resulting energy expressions.",
        related: ["kinetic-energy", "potential-energy", "lagrange-multiplier", "multibody-dynamics"]
    },
    {
        id: "laminar-flow",
        term: "laminar flow",
        categories: ["cfd"],
        status: "studied",
        level: "foundational",
        short: "a smooth, ordered flow regime in which fluid particles move in parallel layers with little mixing; characteristic of low reynolds numbers.",
        definition: "laminar flow is stable to small disturbances and produces a linear stress–strain-rate relation. it is the regime in which most introductory cfd examples and many microfluidic applications operate.",
        intuition: "honey pouring from a jar is laminar; a fast river is not.",
        why: "numerical methods that work well for laminar flow can fail or become extremely expensive once the flow becomes turbulent.",
        inWork: "the interactive lbm solver is typically run at modest reynolds numbers that remain laminar; higher-re experiments quickly expose stability limits.",
        related: ["reynolds-number", "turbulent-flow", "navier-stokes-equations"]
    },
    {
        id: "level-set",
        term: "level set",
        categories: ["topo-opt", "math"],
        status: "studied",
        level: "advanced",
        short: "an implicit representation of a surface as the zero contour of a higher-dimensional scalar function; used in some topology-optimization and interface-tracking methods.",
        definition: "the level-set function φ(x) is negative on one side of the interface, positive on the other, and zero on the interface itself. geometric motion of the boundary is expressed as a pde for φ.",
        intuition: "instead of moving a mesh that sticks to the boundary, you move a smooth function whose zero contour is the boundary.",
        why: "it handles topological changes (merging, splitting) more gracefully than explicit boundary representations.",
        inWork: "the current generative engine is density-based rather than level-set-based, but level-set methods are a recognized alternative for future geometry-extraction work.",
        related: ["isosurface", "topology-optimization", "geometry-reconstruction"]
    },
    {
        id: "local-to-global-mapping",
        term: "local-to-global mapping",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the index array that tells an assembler which global degrees of freedom correspond to each local element degree of freedom.",
        definition: "for every element a small integer array maps the local node/dof ordering used inside the element routine onto the global numbering used by the sparse matrix. assembly is simply a scatter of local matrix entries according to this map.",
        intuition: "the element only knows “my node 1, my node 2, \ldots”; the mapping translates those into “global dof 47, global dof 112, \ldots”.",
        why: "an off-by-one error in the mapping silently corrupts the global matrix and is one of the classic finite-element bugs.",
        inWork: "the coo→csr unit test and the journal entry on the indexing bug both revolve around a correct local-to-global mapping.",
        related: ["element-assembly", "stiffness-matrix", "degrees-of-freedom"]
    },
    {
        id: "material-model",
        term: "material model",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the specific constitutive relation chosen to represent a real material inside a simulation.",
        definition: "a material model may be linear-elastic, hyperelastic, plastic, viscoelastic, anisotropic, etc. it supplies the stress response and the tangent moduli needed by the element formulation.",
        intuition: "the mathematical personality you assign to the material so the computer can predict how it will deform.",
        why: "the best mesh and the best solver still produce garbage if the material model does not capture the dominant physics.",
        inWork: "the tools currently use isotropic linear elasticity; the fdm work effectively replaces that model with a direction-dependent allowable after the fact.",
        related: ["constitutive-model", "linear-elasticity", "anisotropy"]
    },
    {
        id: "matrix-conditioning",
        term: "matrix conditioning",
        categories: ["num-methods", "comp-mech"],
        status: "studied",
        level: "intermediate",
        short: "a qualitative description of how sensitive a linear system is to perturbations; closely related to the condition number.",
        definition: "a well-conditioned matrix has a modest condition number and produces solutions that are relatively insensitive to small changes in the data. an ill-conditioned matrix amplifies errors.",
        intuition: "some systems are forgiving; others fall apart if you look at them wrong.",
        why: "iterative solvers and floating-point arithmetic both suffer when the matrix is poorly conditioned.",
        inWork: "mesh quality, element aspect ratios, and material contrasts are monitored partly to keep the stiffness-matrix conditioning under control.",
        related: ["condition-number", "ill-conditioning", "preconditioning"]
    },
    {
        id: "measurement-error",
        term: "measurement error",
        categories: ["experimental"],
        status: "studied",
        level: "foundational",
        short: "the difference between a measured value and the true value of the quantity being measured.",
        definition: "measurement error is conventionally split into systematic (bias) and random (precision) components. uncertainty analysis attempts to quantify both.",
        intuition: "the number you wrote down is never exactly the number that was really there.",
        why: "every comparison between simulation and experiment must account for measurement error before declaring agreement or disagreement.",
        inWork: "joint-angle and tip-position measurements on the 2r arm carry sensor noise and calibration residual that limit how tightly simulation and hardware can be expected to match.",
        related: ["measurement-uncertainty", "calibration", "experimental-validation"]
    },
    {
        id: "mediump",
        term: "mediump",
        categories: ["web-viz"],
        status: "used",
        level: "foundational",
        short: "the medium-precision floating-point qualifier in glsl; on many mobile gpus it provides substantially fewer mantissa bits than highp.",
        definition: "glsl precision qualifiers (lowp, mediump, highp) allow the driver to use lower-precision arithmetic for speed and power. on some mali gpus mediump effectively yields only about 10 bits of mantissa.",
        intuition: "mediump is the “good enough for graphics” precision that turns out not to be good enough for scientific color maps.",
        why: "a visualization that looks smooth on desktop can become stepped or frozen on mobile if mediump is used for the critical calculations.",
        inWork: "the density-field fragment shader originally ran under mediump; the resulting color banding made the optimizer appear stalled until highp was forced.",
        related: ["highp", "fragment-shader", "floating-point-precision"]
    },
    {
        id: "mesh-dependency",
        term: "mesh dependency",
        categories: ["topo-opt"],
        status: "used",
        level: "intermediate",
        short: "the undesirable tendency of an optimized design to change its topology or member sizes when the mesh is refined, in the absence of length-scale control.",
        definition: "without a filter or other regularization, topology optimization can produce thinner and thinner members as the mesh is refined, and the “optimal” design becomes a function of the discretization rather than of the physics.",
        intuition: "the answer keeps changing every time you add more elements, which means you never really have an answer.",
        why: "a mesh-dependent design cannot be trusted for manufacturing; length-scale control is the standard cure.",
        inWork: "the density filter and the morphological-closing experiments exist largely to eliminate mesh dependency and to produce designs that survive refinement.",
        related: ["checkerboarding", "density-filter", "minimum-member-size"]
    },
    {
        id: "moore-penrose-pseudoinverse",
        term: "moore-penrose pseudoinverse",
        categories: ["math", "robot-kin", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the unique pseudoinverse that satisfies the four penrose conditions; the default generalized inverse used in robotics and least-squares problems.",
        definition: "for any real matrix A there exists a unique moore-penrose pseudoinverse A⁺ such that AA⁺A = A, A⁺AA⁺ = A⁺, and both AA⁺ and A⁺A are symmetric. it yields the minimum-norm least-squares solution of Ax = b.",
        intuition: "when a matrix cannot be inverted in the ordinary sense, the moore-penrose pseudoinverse still gives the “best possible” inverse in a precise mathematical way.",
        why: "it is the theoretical foundation of the jacobian pseudoinverse and of the undamped limit of damped least squares.",
        inWork: "the damped-least-squares formula used on the 2r arm reduces to the moore-penrose pseudoinverse when the damping factor λ approaches zero.",
        related: ["pseudoinverse", "jacobian", "damped-least-squares"]
    },
    {
        id: "non-penetration-constraint",
        term: "non-penetration constraint",
        categories: ["dynamics", "dyn-projects"],
        status: "used",
        level: "advanced",
        short: "the unilateral condition that two rigid bodies may not occupy the same space; enforced at the position or velocity level during contact.",
        definition: "the gap function g(q) ≥ 0 must remain non-negative. at the velocity level this becomes a complementarity condition between the normal relative velocity and the contact impulse.",
        intuition: "solid objects are not allowed to pass through each other. the constraint is the mathematical statement of that fact.",
        why: "without a correct non-penetration treatment, rigid-body simulations produce interpenetration or artificial energy gains.",
        inWork: "the switch from a position-level penetration correction to a velocity-level non-penetration constraint was the fix that restored energy conservation in the two-disk demo.",
        related: ["contact-impulse", "velocity-level-constraint", "coefficient-of-restitution"]
    },
    {
        id: "nonlinear-solver",
        term: "nonlinear solver",
        categories: ["num-methods"],
        status: "studied",
        level: "advanced",
        short: "an algorithm that finds roots or minima of nonlinear systems of equations, typically by successive linearization.",
        definition: "newton–raphson, quasi-newton, and trust-region methods are the workhorses. each iteration solves a linear system involving the jacobian (or an approximation) and updates the current guess.",
        intuition: "the problem is curved; you repeatedly approximate it by a straight line (or plane) and jump to the root of that approximation.",
        why: "large-deformation mechanics, contact, and many inverse problems are inherently nonlinear and require these solvers.",
        inWork: "the mechgenpro linkage solver uses newton–raphson for position analysis; any future large-deformation or contact extension of the fea tools would also need a nonlinear solver.",
        related: ["newton-raphson", "jacobian", "convergence"]
    },
    {
        id: "norm",
        term: "norm",
        categories: ["math", "num-methods"],
        status: "used",
        level: "foundational",
        short: "a function that assigns a non-negative length to a vector or a matrix, enabling measurement of size and distance.",
        definition: "common vector norms are the 1-norm, 2-norm (euclidean), and ∞-norm. matrix norms (operator norms, frobenius norm) measure the size of linear maps. residuals and errors are almost always reported in a chosen norm.",
        intuition: "a way to turn a whole vector or matrix into a single number that says “how big” it is.",
        why: "without norms you cannot define convergence tolerances, condition numbers, or the size of an error.",
        inWork: "the patch-test unit test uses the frobenius norm; residual norms appear in the cg convergence checks.",
        related: ["frobenius-norm", "residual", "condition-number"]
    },
    {
        id: "numerical-error",
        term: "numerical error",
        categories: ["num-methods"],
        status: "used",
        level: "foundational",
        short: "the total discrepancy between a computed result and the exact mathematical solution, arising from discretization, round-off, and algorithmic approximations.",
        definition: "numerical error is conventionally split into discretization error, round-off (floating-point) error, and truncation error of the method. good numerical practice keeps each component under control.",
        intuition: "the difference between the number the computer printed and the number a perfect mathematician would have written.",
        why: "every serious computation must be accompanied by an estimate of how large that difference might be.",
        inWork: "mesh-convergence studies, energy-drift monitoring, and the frobenius-norm unit tests are all ways of quantifying and limiting numerical error.",
        related: ["discretization-error", "floating-point-precision", "tolerance"]
    },
    {
        id: "numerical-integration",
        term: "numerical integration",
        categories: ["num-methods", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "the approximate evaluation of definite integrals or the approximate solution of ordinary differential equations by discrete time-stepping.",
        definition: "the term covers both quadrature (integrating a known function) and the time-integration of odes. classic schemes include euler, runge–kutta, and linear multistep methods.",
        intuition: "the computer cannot do true continuous accumulation, so it adds up many small pieces instead.",
        why: "every dynamics simulation and every weak-form finite-element integral ultimately rests on numerical integration.",
        inWork: "the vehicle sim uses rk4; the browser demos use simpler fixed-step integrators whose accuracy and energy behavior were checked against longer reference runs.",
        related: ["time-integration", "rk4", "time-step"]
    },
    {
        id: "nyquist",
        term: "nyquist",
        categories: ["experimental", "robot-ctrl"],
        status: "studied",
        level: "intermediate",
        short: "the nyquist–shannon sampling theorem states that a continuous signal must be sampled at more than twice its highest frequency component to be reconstructible.",
        definition: "the nyquist rate is 2B samples per second for a signal band-limited to B hertz. sampling below this rate produces aliasing — higher frequencies that appear as false lower frequencies.",
        intuition: "if you film a spinning wheel with too low a frame rate it can look like it is turning backwards. that is aliasing, and the nyquist limit is what prevents it.",
        why: "control loops and data-logging systems that ignore the nyquist limit silently corrupt the information they are trying to capture.",
        inWork: "the sampling rates chosen for the 2r control loop and the camera tracker are set high enough to keep the relevant mechanical frequencies well below the nyquist limit.",
        related: ["sampling-rate", "time-series", "discrete-system"]
    },
    {
        id: "pareto",
        term: "pareto",
        categories: ["eng-method", "topo-opt"],
        status: "studied",
        level: "advanced",
        short: "a pareto-optimal design is one for which no other feasible design improves any objective without worsening at least one other objective.",
        definition: "the set of all pareto-optimal points forms the pareto front. multi-objective optimization seeks to approximate that front so a decision maker can choose the preferred trade-off.",
        intuition: "you cannot make the part both lighter and stiffer beyond a certain point; the designs that sit on that boundary are the pareto set.",
        why: "real engineering almost always involves competing objectives; the pareto front is the honest picture of the available compromises.",
        inWork: "the compliance-versus-volume-fraction sweeps and the compliance-versus-minimum-member-size experiments are simple one-dimensional slices of a multi-objective pareto surface.",
        related: ["tradeoff", "objective-function", "constraint"]
    },
    {
        id: "pole",
        term: "pole",
        categories: ["robot-ctrl", "math"],
        status: "studied",
        level: "intermediate",
        short: "a root of the denominator of a transfer function, or equivalently an eigenvalue of the system matrix; poles determine stability and transient response.",
        definition: "closed-loop poles in the right half-plane produce unstable exponential growth. poles closer to the imaginary axis produce slower, more oscillatory transients.",
        intuition: "the poles are the natural frequencies and damping rates of the system once the loop is closed.",
        why: "pole placement and lqr both work by moving the closed-loop poles into desirable locations.",
        inWork: "the inverted-pendulum lqr design is most easily understood as a method that pulls the unstable open-loop poles into the stable left half-plane.",
        related: ["eigenvalue", "stability", "lqr", "state-space-model"]
    },
    {
        id: "postmessage",
        term: "postmessage",
        categories: ["web-viz", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "the browser api used to send messages (and optionally transfer ownership of arraybuffers) between the main thread and web workers.",
        definition: "worker.postmessage(data, transferList) copies (or transfers) the data to the worker. the worker responds with its own postmessage. structured cloning is used unless a transfer list is supplied.",
        intuition: "the only way the main thread and a worker can talk to each other — by mailing packages back and forth.",
        why: "without it, web workers would be useless for numerical work that must return results to the page.",
        inWork: "the fea playground uses postmessage with a transfer list to move the result buffer from the worker back to the main thread at essentially zero copy cost.",
        related: ["web-worker", "transferable-object", "arraybuffer"]
    },
    {
        id: "real-time",
        term: "real-time",
        categories: ["robot-ctrl", "soft-eng", "cps"],
        status: "used",
        level: "intermediate",
        short: "a system that must produce correct results within a strict deadline; late answers are considered failures.",
        definition: "hard real-time systems (many embedded controllers) treat a missed deadline as a system failure. soft real-time systems (interactive graphics, many robot demos) degrade gracefully when deadlines are missed.",
        intuition: "the answer is only useful if it arrives on time.",
        why: "control loops, impact detection, and human-in-the-loop interfaces all have real-time requirements that shape the choice of algorithms and hardware.",
        inWork: "the 2r control loop and the vehicle-dynamics sim both target real-time rates; the browser tools aim for interactive (soft real-time) frame rates.",
        related: ["sampling-rate", "embedded-system", "web-worker"]
    },
    {
        id: "regression-test",
        term: "regression test",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a test that verifies that a previously working behavior still works after a change to the code.",
        definition: "regression tests form a safety net: every time the code is modified, the suite is re-run to catch accidental breakage of old functionality.",
        intuition: "you fixed one bug and accidentally re-introduced three old ones. regression tests are what tell you immediately.",
        why: "numerical software is especially prone to silent regressions; a comprehensive suite is the only practical defense.",
        inWork: "the coo→csr patch-test unit test is also a regression test; once it existed, later changes to the sparse conversion could not re-introduce the off-by-one error without being caught.",
        related: ["unit-test", "verification", "patch-test"]
    },
    {
        id: "repeatability",
        term: "repeatability",
        categories: ["experimental"],
        status: "studied",
        level: "foundational",
        short: "the closeness of agreement between successive measurements of the same quantity under the same conditions.",
        definition: "repeatability is usually quantified by the standard deviation of a series of repeated trials. it is a component of measurement uncertainty and is distinct from reproducibility (which allows conditions to change).",
        intuition: "if you measure the same thing ten times, how much do the numbers jump around?",
        why: "a measurement that cannot be repeated is not yet a measurement you can trust.",
        inWork: "step-response trials on the physical 2r arm were repeated to separate genuine changes in performance from ordinary trial-to-trial scatter.",
        related: ["measurement-uncertainty", "reproducibility", "experimental-validation"]
    },
    {
        id: "requirements",
        term: "requirements",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the explicit statements of what a system or component must do, how well it must do it, and under what conditions.",
        definition: "requirements may be functional (what), performance (how well), interface, or environmental. they form the contract against which design and validation are judged.",
        intuition: "the checklist of promises the finished thing is supposed to keep.",
        why: "without written requirements, “done” is undefined and success is a matter of opinion.",
        inWork: "the ten-stage workflow begins with problem definition and requirements; every project page and journal series ultimately traces back to a set of stated goals.",
        related: ["problem-definition", "constraints", "validation"]
    },
    {
        id: "rigid-body-dynamics",
        term: "rigid-body dynamics",
        categories: ["dynamics", "robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the study of the motion of bodies that do not deform, under the action of forces and moments.",
        definition: "the configuration of a rigid body is completely determined by the position of one point and the orientation of a body-fixed frame (six degrees of freedom in 3-d). the newton–euler equations govern the motion.",
        intuition: "the body can translate and rotate, but it never bends, stretches, or changes shape.",
        why: "robots, vehicles, and many mechanisms are modeled as collections of rigid bodies connected by joints.",
        inWork: "the 2r arm, the vehicle-dynamics sim, and most of the ds* demos treat their links or blocks as rigid bodies.",
        related: ["multibody-dynamics", "moment-of-inertia", "kinematic-chain"]
    },
    {
        id: "rk4",
        term: "rk4",
        categories: ["num-methods", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "the classical fourth-order runge–kutta method; a widely used explicit time-integration scheme for ordinary differential equations.",
        definition: "rk4 evaluates the derivative four times per step and combines the results to advance the state with local truncation error O(Δt⁵). it is a good default for non-stiff problems when moderate accuracy is required.",
        intuition: "instead of taking one slope and jumping, you sample the slope at several places inside the step and take a weighted average — much more accurate for the same step size.",
        why: "it offers a practical balance of accuracy, stability, and implementation simplicity for many real-time and interactive simulations.",
        inWork: "the vehicle-dynamics simulator uses real-time rk4; the choice is a deliberate compromise between fidelity and the need to stay ahead of the wall clock.",
        related: ["time-integration", "numerical-integration", "time-step"]
    },
    {
        id: "rotation-matrix",
        term: "rotation matrix",
        categories: ["robot-kin", "math"],
        status: "used",
        level: "intermediate",
        short: "a 3×3 orthogonal matrix with determinant +1 that represents a pure rotation of a coordinate frame or a vector.",
        definition: "rotation matrices satisfy RᵀR = I and det R = 1. they appear as the upper-left block of homogeneous transforms and as the attitude part of a rigid-body pose.",
        intuition: "the mathematical object that turns one set of axes into another without stretching or reflecting.",
        why: "every three-dimensional rigid-body orientation is ultimately a rotation matrix (or an equivalent representation such as a quaternion).",
        inWork: "the three.js robosim and any 3-d extension of the kinematics tools use rotation matrices (or three.js equivalents) to orient each link.",
        related: ["homogeneous-transformation", "transformation-matrix", "forward-kinematics"]
    },
    {
        id: "sensitivity-filtering",
        term: "sensitivity filtering",
        categories: ["topo-opt"],
        status: "used",
        level: "advanced",
        short: "a smoothing operation applied to the raw sensitivity field rather than to the densities themselves; an alternative to density filtering for controlling checkerboarding and length scale.",
        definition: "the filtered sensitivity at an element is a weighted average of the raw sensitivities of neighboring elements. the densities are then updated with the smoothed sensitivities, which indirectly regularizes the design.",
        intuition: "instead of blurring the material layout, you blur the information that tells the optimizer where to put material.",
        why: "it achieves many of the same benefits as density filtering while sometimes interacting more gently with the optimality-criteria update.",
        inWork: "the generative engine’s early experiments compared density filtering with sensitivity filtering; both suppress checkerboarding, with slightly different effects on the final member sizes.",
        related: ["density-filter", "sensitivity-analysis", "checkerboarding"]
    },
    {
        id: "shader",
        term: "shader",
        categories: ["web-viz"],
        status: "used",
        level: "intermediate",
        short: "a small program that runs on the gpu to process vertices or fragments as part of the graphics pipeline.",
        definition: "vertex shaders transform geometry; fragment shaders compute the color of each pixel. in scientific visualization, fragment shaders are often used to implement color maps and simple lighting on scalar fields.",
        intuition: "the tiny programs that run once per vertex or once per pixel and decide what the final image looks like.",
        why: "real-time scientific rendering in the browser is only possible because the heavy lifting can be off-loaded to shaders.",
        inWork: "the live density visualization is a full-screen fragment shader that color-maps the density field; the mediump/highp episode was a pure shader-precision issue.",
        related: ["fragment-shader", "webgl", "color-mapping"]
    },
    {
        id: "spring",
        term: "spring",
        categories: ["dynamics"],
        status: "used",
        level: "foundational",
        short: "an ideal elastic element that produces a restoring force proportional to its extension or compression.",
        definition: "in the linear model F = –kx the spring is completely characterized by its stiffness k. real springs also have mass, damping, and a finite elastic range that are often neglected in simple multi-body models.",
        intuition: "the simplest way to store and return mechanical energy in a dynamics model.",
        why: "springs are the elementary building blocks of almost every oscillatory multi-body demonstration on the site.",
        inWork: "every spring-coupled demo (disks, blocks, pendulums) treats the springs as massless linear hookean elements whose only parameter is k.",
        related: ["hookes-law", "spring-constant", "potential-energy", "restoring-force"]
    },
    {
        id: "stability",
        term: "stability",
        categories: ["dynamics", "robot-ctrl", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the property that a system returns to (or stays near) an equilibrium after a small disturbance, or that a numerical method does not amplify errors.",
        definition: "lyapunov stability, asymptotic stability, and exponential stability are the main concepts for dynamic systems. numerical stability is a separate but related notion for discretizations.",
        intuition: "if you nudge it, does it come back or run away?",
        why: "unstable equilibria cannot be left open-loop; unstable numerical methods produce garbage regardless of the underlying physics.",
        inWork: "the upright inverted pendulums are unstable open-loop equilibria that require feedback; the energy-drift fixes were also stability (of the numerical scheme) issues.",
        related: ["equilibrium", "eigenvalue", "numerical-stability", "lqr"]
    },
    {
        id: "time-series",
        term: "time series",
        categories: ["experimental", "dynamics"],
        status: "used",
        level: "foundational",
        short: "a sequence of measurements of a quantity taken at successive points in time.",
        definition: "time-series data are the raw material of experimental dynamics and control. sampling rate, anti-aliasing, and synchronization with the control loop are practical concerns.",
        intuition: "a list of numbers, each stamped with the moment it was recorded.",
        why: "almost every experimental claim about a dynamic system is ultimately a claim about one or more time series.",
        inWork: "joint-angle logs, tip-position tracks, and energy histories are all time series that appear throughout the 2r and dynamics-simulation work.",
        related: ["sampling-rate", "nyquist", "data-logging"]
    },
    {
        id: "transformation-matrix",
        term: "transformation matrix",
        categories: ["robot-kin", "math"],
        status: "used",
        level: "intermediate",
        short: "a matrix that maps coordinates or vectors from one frame to another; in robotics usually a homogeneous transform.",
        definition: "in three dimensions a general rigid transformation is represented by a 4×4 homogeneous matrix containing a rotation and a translation. pure rotations are the special case with zero translation.",
        intuition: "the mathematical device that converts a point expressed in one coordinate system into the same point expressed in another.",
        why: "serial-chain kinematics is nothing but the successive multiplication of transformation matrices.",
        inWork: "both the 2r forward-kinematics routine and the three.js scene graph rely on transformation matrices to place every link relative to the base.",
        related: ["homogeneous-transformation", "rotation-matrix", "forward-kinematics"]
    },
    {
        id: "turbulent-flow",
        term: "turbulent flow",
        categories: ["cfd"],
        status: "learning",
        level: "advanced",
        short: "a chaotic, multi-scale flow regime characterized by irregular fluctuations and enhanced mixing; typical of high reynolds numbers.",
        definition: "turbulence contains a wide spectrum of eddy sizes and is described statistically rather than by resolving every fluctuation. practical cfd either resolves the large scales (les) or models the whole spectrum (rans).",
        intuition: "the opposite of the smooth, layered motion of laminar flow — everything is swirling and mixing.",
        why: "most engineering flows of practical interest are turbulent; laminar-only solvers are insufficient for them.",
        inWork: "the current lbm solver is aimed at laminar and transitional regimes; full turbulence modeling remains future work and is therefore marked learning.",
        related: ["reynolds-number", "laminar-flow", "navier-stokes-equations"]
    },
    {
        id: "vibration-isolation",
        term: "vibration isolation",
        categories: ["dynamics", "dyn-projects"],
        status: "studied",
        level: "intermediate",
        short: "the practice of reducing the transmission of oscillatory motion from a source to a sensitive payload by means of compliant mounts or active control.",
        definition: "passive isolation relies on a soft suspension whose natural frequency lies well below the disturbance frequencies. active isolation adds sensors and actuators to further attenuate transmission.",
        intuition: "put something soft between the shaking floor and the delicate instrument so the instrument does not shake as much.",
        why: "many precision machines and vehicles need to keep certain components quiet while the rest of the system vibrates.",
        inWork: "the base-excitation demos illustrate the same physics that vibration-isolation design tries to exploit — the frequency-dependent transmission of motion through a spring-mass system.",
        related: ["base-excitation", "natural-frequency", "forced-vibration"]
    },
    {
        id: "volume-constraint-enforcement",
        term: "volume constraint enforcement",
        categories: ["topo-opt"],
        status: "used",
        level: "advanced",
        short: "the numerical procedure that keeps the total material volume (or mass) exactly at the prescribed fraction during topology optimization.",
        definition: "in the optimality-criteria method a lagrange multiplier is adjusted by bisection or a similar root finder until the integrated density equals the target volume. projection and filtering steps can disturb the volume, requiring a subsequent correction.",
        intuition: "after every density update you check the total amount of material and nudge the whole field up or down until the budget is met exactly.",
        why: "without strict enforcement the optimizer can cheat by using more material than allowed, producing artificially good compliance numbers.",
        inWork: "the journal notes that heaviside projection can cause a small volume drift; a post-projection correction or a volume-preserving projection is the planned remedy.",
        related: ["volume-fraction", "optimality-criteria", "heaviside-projection", "lagrange-multiplier"]
    },
    {
        id: "webgl",
        term: "webgl",
        categories: ["web-viz"],
        status: "used",
        level: "intermediate",
        short: "the browser api that exposes opengl-es-style gpu rendering to javascript, so 2-d and 3-d graphics can run on the gpu instead of the cpu.",
        definition: "webgl provides a context for compiling shaders, uploading buffers, and issuing draw calls. it is the foundation of almost all interactive scientific visualization in the browser.",
        intuition: "the door that lets javascript talk directly to the graphics card.",
        why: "cpu-only rendering cannot keep up with interactive mesh or density-field visualization; webgl moves the work to the gpu.",
        inWork: "the density-field visualizer and any three.js-based tools on the site rest on webgl.",
        related: ["shader", "fragment-shader", "color-mapping"]
    },
    {
        id: "white-hat-security",
        term: "white-hat security",
        categories: ["cps"],
        status: "learning",
        level: "intermediate",
        short: "ethical, authorized testing and defense of systems against cyber attack; the opposite of black-hat (malicious) activity.",
        definition: "white-hat practitioners use the same techniques as attackers — reconnaissance, exploitation, post-exploitation — but only with permission and for the purpose of improving security.",
        intuition: "the good-guy hackers who are paid to break in so the real bad guys cannot.",
        why: "cyber-physical systems inherit all the attack surface of ordinary software plus the ability to cause physical damage; white-hat methods are how that surface is measured and reduced.",
        inWork: "the site lists cyber-physical security as an interest area; the white-hat framing signals that any future work in this direction would be defensive and authorized.",
        related: ["cyber-physical-system", "industrial-control-system", "attack-surface"]
    },
    {
        id: "workspace-boundary",
        term: "workspace boundary",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the surface (or curve in 2-d) that separates reachable end-effector locations from unreachable ones.",
        definition: "for a 2r planar arm the workspace boundary consists of the two circles of radius |L₁ ± L₂| centered at the base. on that boundary the jacobian is singular and inverse kinematics becomes ill-conditioned.",
        intuition: "the edge of the region the robot can touch. right on the edge the arm is fully stretched or fully folded and has lost a degree of freedom.",
        why: "task points near the boundary are the ones that trigger singularity handling, configuration switching, and the need for damped least squares.",
        inWork: "the entire 2r singularity and hysteresis story is driven by targets that approach the outer workspace boundary.",
        related: ["workspace", "reachable-workspace", "singularity", "jacobian"]
    },

    {
        id: "control-input",
        term: "control input",
        categories: ["robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the signal sent to an actuator by a controller — torque, voltage, duty cycle, or position command.",
        definition: "the control input is the quantity the feedback law produces. in a pid loop it is typically a commanded torque or motor voltage; in state-space form it is the vector u in ẋ = Ax + Bu.",
        intuition: "whatever the controller decides the motor should do — that command is the control input.",
        why: "without a clear definition of the input, actuator limits, saturation, and feed-forward terms cannot be designed correctly.",
        inWork: "the 2r pid loops produce joint-level control inputs that are sent to the motors; gravity compensation is added as a feed-forward contribution to those inputs.",
        related: ["actuator", "pid-controller", "feed-forward"]
    },
    {
        id: "feed-forward",
        term: "feed forward",
        categories: ["robot-ctrl"],
        status: "used",
        level: "intermediate",
        short: "an open-loop command computed from a model and added to the feedback signal, rather than waiting for error to appear.",
        definition: "feed-forward uses a model (gravity, friction, desired trajectory) to produce a nominal control effort. feedback then only corrects residual model error.",
        intuition: "instead of waiting for the arm to droop and then reacting, you already push up against gravity before the error shows up.",
        why: "it reduces steady-state error and the burden on integral action, especially for predictable disturbances like gravity.",
        inWork: "gravity compensation on the 2r arm is a static feed-forward term; coulomb friction compensation was also added as feed-forward on the hardware.",
        related: ["gravity-compensation", "control-input", "pid-controller", "steady-state-error"]
    },
    {
        id: "damping-coefficient",
        term: "damping coefficient",
        categories: ["dynamics", "robot-ctrl"],
        status: "used",
        level: "foundational",
        short: "the constant c in a viscous damping force F = –c v; energy dissipation per unit velocity.",
        definition: "the damping coefficient multiplies velocity to produce a resisting force. critical damping for a mass-spring system is c_c = 2√(km); the damping ratio is ζ = c / c_c.",
        intuition: "how thick the fluid is that the mass is dragging through — higher c means stronger resistance to motion.",
        why: "it sets how quickly oscillations die and how much overshoot a second-order system produces.",
        inWork: "pid derivative action acts like artificial viscous damping on the 2r joints; physical friction also contributes a damping-like term.",
        related: ["damping", "damping-ratio", "overshoot"]
    },
    {
        id: "residual",
        term: "residual",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the amount by which an approximate solution fails to satisfy the governing equation; r = b – Ax for a linear system.",
        definition: "in iterative linear solvers the residual measures how far the current iterate is from solving Ax = b. convergence is declared when ‖r‖ falls below a tolerance.",
        intuition: "the leftover imbalance — how much force is still unexplained by the current displacement guess.",
        why: "it is the practical stopping criterion for conjugate gradient and related methods.",
        inWork: "the pure-js cg solver and the scipy sparse solves both monitor residual norms; the journal records residual-based convergence of the oc density updates as well.",
        related: ["conjugate-gradient", "iterative-solver", "tolerance", "norm"]
    },
    {
        id: "tolerance",
        term: "tolerance",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "foundational",
        short: "the maximum acceptable error or residual at which an iterative process is considered converged.",
        definition: "a tolerance is a user-chosen threshold on residual norms, relative density change, displacement change, or geometric deviation. tighter tolerances cost more iterations.",
        intuition: "how picky you are about ‘close enough’ before you stop iterating.",
        why: "without an explicit tolerance you never know when to stop, and different runs become incomparable.",
        inWork: "oc loops stop at relative density change below 1e-4; cg solves use residual tolerances; mesh-convergence studies use a change threshold on the quantity of interest.",
        related: ["residual", "convergence", "mesh-convergence"]
    },
    {
        id: "design-variable",
        term: "design variable",
        categories: ["topo-opt", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a parameter the optimizer is allowed to change — in density-based topology optimization, typically the element density ρ.",
        definition: "design variables define the search space. bounds and constraints restrict them; the objective and sensitivities tell the optimizer how to move them.",
        intuition: "the knobs the algorithm is allowed to turn.",
        why: "choosing what is a design variable (and what is fixed) determines what kinds of designs can appear.",
        inWork: "in the generative engine every element density in the design domain is a design variable; non-design regions are excluded from that set.",
        related: ["design-domain", "design-space", "topology-optimization", "volume-fraction"]
    },
    {
        id: "joint",
        term: "joint",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "a connection between two links that allows relative motion — revolute (rotation) or prismatic (translation) in the common cases.",
        definition: "joints parameterize the configuration of a kinematic chain. each independent joint coordinate is a degree of freedom of the mechanism.",
        intuition: "the hinge or slider between two rigid pieces of the robot.",
        why: "forward and inverse kinematics, dynamics, and control are all written in terms of joint coordinates.",
        inWork: "the 2r arm has two revolute joints; the pid loops and analytical ik both operate on those joint angles.",
        related: ["link", "kinematic-chain", "degrees-of-freedom", "revolute-joint"]
    },
    {
        id: "link",
        term: "link",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "a rigid body in a kinematic chain, connected to neighboring bodies by joints.",
        definition: "links carry geometric parameters (length, twist, mass, inertia). successive links and joints form the robot’s kinematic chain.",
        intuition: "the solid segment between two hinges — the forearm or upper arm of the 2r.",
        why: "link lengths and mass properties enter every kinematics and dynamics calculation.",
        inWork: "the 2r forearm and upper-arm links were printed, analyzed for stress, and used with measured masses for gravity compensation.",
        related: ["joint", "kinematic-chain", "forward-kinematics"]
    },
    {
        id: "mass",
        term: "mass",
        categories: ["dynamics"],
        status: "used",
        level: "foundational",
        short: "the measure of an object’s inertia under translation; the m in F = ma and in kinetic energy ½mv².",
        definition: "mass is a scalar inertial parameter. in multi-body models each body has a mass and an inertia tensor about its center of mass.",
        intuition: "how hard it is to accelerate the body in a straight line.",
        why: "it sets natural frequencies, momentum, and the scale of dynamic forces.",
        inWork: "measured link masses on the 2r arm feed the gravity-compensation term and the dynamic model used for gain tuning.",
        related: ["inertia", "kinetic-energy", "moment-of-inertia"]
    },
    {
        id: "velocity-mapping",
        term: "velocity mapping",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the linear relation between joint velocities and end-effector velocities given by the jacobian: ẋ = J(q) q̇.",
        definition: "velocity mapping is differential kinematics. it is the first-order link between configuration-space motion and task-space motion.",
        intuition: "nudge the joints at certain rates and the tip moves at a rate the jacobian predicts.",
        why: "resolved-rate control, singularity analysis, and manipulability all start from this map.",
        inWork: "the 2r jacobian is exactly this velocity mapping; damped least squares inverts it near singularities.",
        related: ["jacobian", "differential-kinematics", "inverse-kinematics"]
    },
    {
        id: "observability",
        term: "observability",
        categories: ["robot-ctrl", "math"],
        status: "studied",
        level: "advanced",
        short: "the property that the full internal state of a system can be reconstructed from its outputs over time.",
        definition: "for a linear system ẋ = Ax + Bu, y = Cx, the pair (A,C) is observable if the observability matrix has full rank. unobservable modes cannot be inferred from sensors.",
        intuition: "if a mode is unobservable, no amount of clever filtering will tell you what it is doing from the measurements you have.",
        why: "state estimators and full-state feedback require observability (or at least detectability) of the modes you care about.",
        inWork: "the inverted-pendulum work assumes angle (and preferably rate) sensing sufficient to observe the linearized state; sensor choice is part of making the system observable.",
        related: ["controllability", "state-space-model", "lqr"]
    },
    {
        id: "sensor-noise",
        term: "sensor noise",
        categories: ["experimental", "robot-ctrl"],
        status: "studied",
        level: "intermediate",
        short: "random fluctuations in a sensor reading that do not reflect true changes in the measured quantity.",
        definition: "sensor noise is typically modeled as a stochastic process added to the true signal. it limits how aggressively derivative action can be used and how tightly simulation can match hardware.",
        intuition: "the jitter on the scope even when nothing is moving.",
        why: "noisy measurements force filtering and limit control bandwidth; they also set a floor on experimental validation error.",
        inWork: "joint-angle and camera-based tip measurements on the 2r carry noise that shows up in step-response plots and in residual tracking error after gravity compensation.",
        related: ["measurement-error", "measurement-uncertainty", "calibration"]
    },
    {
        id: "data-logging",
        term: "data logging",
        categories: ["experimental", "soft-eng"],
        status: "used",
        level: "foundational",
        short: "the continuous recording of time-stamped measurements for later analysis.",
        definition: "data logging captures sensor streams, control commands, and derived quantities at a chosen sampling rate so experiments can be replayed and compared.",
        intuition: "writing everything down as it happens so you can study it after the run.",
        why: "without logs, step responses, energy histories, and failure events exist only as fleeting observations.",
        inWork: "joint-angle logs and tip tracks from the 2r hardware, plus energy time series from the dynamics sims, are the main experimental records behind the journal entries.",
        related: ["time-series", "sampling-rate", "experimental-validation"]
    },
    {
        id: "reproducibility",
        term: "reproducibility",
        categories: ["experimental", "eng-method"],
        status: "studied",
        level: "foundational",
        short: "the ability of an independent team to obtain consistent results using the same methods and data.",
        definition: "reproducibility is stronger than repeatability: it allows different people, labs, or codebases to recover the same conclusions from documented procedures and inputs.",
        intuition: "if someone else follows your notes, do they get the same answer?",
        why: "engineering claims that cannot be reproduced are not yet reliable knowledge.",
        inWork: "unit tests, fixed random seeds in demos, and journal entries that record mesh sizes, filter radii, and gains are all steps toward reproducible results on the site.",
        related: ["repeatability", "verification", "experimental-validation"]
    },
    {
        id: "limitations",
        term: "limitations",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the explicit boundaries of validity of a model, method, or experiment — what it does not claim to cover.",
        definition: "limitations include modeling assumptions, mesh resolution, material idealizations, sensor accuracy, and scope of testing. stating them is part of honest engineering communication.",
        intuition: "the fine print that says where the result stops being trustworthy.",
        why: "hidden limitations are how overconfident designs reach hardware and fail.",
        inWork: "journal entries regularly note memory limits, residual gray in topology results, and fdm anisotropy as limitations on the current claims.",
        related: ["assumptions", "validation", "problem-definition"]
    },
    {
        id: "parametric-cad",
        term: "parametric cad",
        categories: ["cad-mfg"],
        status: "used",
        level: "intermediate",
        short: "cad modeling driven by named dimensions and constraints so geometry updates when parameters change.",
        definition: "parametric cad stores a feature history and a set of driving dimensions. editing a length or angle rebuilds dependent geometry instead of requiring manual redrawing.",
        intuition: "change the number, and the whole part reshapes itself to match.",
        why: "it is the standard way to keep design intent editable through iteration and optimization loops.",
        inWork: "the 2r links and fixtures are authored parametrically so fillet radii, lengths, and hole positions can be revised without rebuilding the model from scratch.",
        related: ["cad", "fillet", "design-for-manufacturability"]
    },
    {
        id: "plc",
        term: "plc",
        categories: ["cps"],
        status: "learning",
        level: "intermediate",
        short: "programmable logic controller — an industrial computer built for real-time control of machines and processes.",
        definition: "plcs run cyclic scan logic (inputs → program → outputs) with strong emphasis on reliability, deterministic timing, and harsh-environment hardware.",
        intuition: "the rugged little computer that runs a factory cell or a packaging line.",
        why: "they are a core building block of industrial control systems and a major surface in cyber-physical security.",
        inWork: "listed under the site’s cyber-physical-security interest; no production plc project has been completed yet.",
        related: ["industrial-control-system", "scada", "embedded-system", "real-time"]
    },
    {
        id: "scada",
        term: "scada",
        categories: ["cps"],
        status: "learning",
        level: "intermediate",
        short: "supervisory control and data acquisition — software and networks that monitor and coordinate industrial processes over a wide area.",
        definition: "scada systems collect data from plcs and remote terminals, present operator interfaces, and issue supervisory setpoints. they sit above local control loops.",
        intuition: "the control room view of a whole plant or pipeline, not just one machine.",
        why: "scada networks are high-value targets; understanding them is part of cyber-physical security.",
        inWork: "part of the cyber-physical-security interest area on the site; still at the learning stage.",
        related: ["industrial-control-system", "plc", "cyber-physical-system"]
    },
    {
        id: "attack-surface",
        term: "attack surface",
        categories: ["cps", "soft-eng"],
        status: "learning",
        level: "intermediate",
        short: "the set of points where an attacker can try to enter or extract data from a system.",
        definition: "attack surface includes network services, physical ports, firmware update paths, user interfaces, and supply-chain dependencies. reducing it is a primary security goal.",
        intuition: "every door, window, and mail slot the bad guys might try.",
        why: "cyber-physical systems add physical actuators to the usual software attack surface, so the stakes include real-world harm.",
        inWork: "the white-hat framing on the site is about measuring and reducing attack surface on cyber-physical systems rather than expanding it.",
        related: ["cyber-physical-system", "white-hat-security", "industrial-control-system"]
    }


    ,
    {
        id: "revolute-joint",
        term: "revolute joint",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "a joint that allows pure rotation about a single axis between two links.",
        definition: "a revolute joint (hinge) has one rotational degree of freedom. its configuration is described by a joint angle. most serial robot arms are built primarily from revolute joints.",
        intuition: "a door hinge — it only rotates, it does not slide.",
        why: "it is the most common joint type in manipulators; the 2r arm is two revolute joints in series.",
        inWork: "both joints of the physical 2r paddle are revolute; the analytical ik and jacobian are written for that architecture.",
        related: ["joint", "link", "degrees-of-freedom", "forward-kinematics"]
    },

    // ========== NEURAL IK LAB ==========
    {
        id: "neural-inverse-kinematics",
        term: "neural inverse kinematics",
        categories: ["robot-kin", "soft-eng"],
        status: "used",
        level: "advanced",
        short: "approximating the inverse-kinematics map with a neural network trained on forward-kinematics samples instead of solving the equations analytically or iteratively.",
        definition: "neural inverse kinematics learns a function f_φ: (x, y) → (θ₁, θ₂) from supervised data. targets are usually generated by sampling joint angles, running forward kinematics, and training the network to invert that map. at inference the network produces joint angles in constant time without iterative solvers.",
        intuition: "instead of solving the geometry or iterating a jacobian, you show the network many (position → joints) pairs and hope it generalizes the inverse.",
        why: "it offers fixed inference cost and can absorb noise, but it is only as good as the data and can fail silently outside the training distribution or near singularities.",
        inWork: "neural ik lab is built entirely around this idea: an mlp is trained on fk-generated data and compared against analytical and numerical baselines on the same 2r targets. the project deliberately does not assume the neural solution is better.",
        related: ["inverse-kinematics", "forward-kinematics", "multilayer-perceptron", "supervised-learning", "position-error"]
    },
    {
        id: "analytical-inverse-kinematics",
        term: "analytical inverse kinematics",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "a closed-form geometric or algebraic solution for joint angles given a desired end-effector pose, when the robot structure allows it.",
        definition: "for simple manipulators such as a 2r planar arm, the inverse map can be written with trigonometric identities (law of cosines, two-argument arctangent). the result is exact up to floating-point error when the target is reachable, and typically yields two solutions (elbow-up and elbow-down).",
        intuition: "you draw the triangle formed by the two links and the target, solve for the angles with high-school geometry, and get the joints directly — no iteration.",
        why: "when it exists, analytical ik is the gold-standard baseline: exact, fast, and free of convergence issues.",
        inWork: "neural ik lab uses the geometric 2r solution as the primary baseline. every neural prediction is judged by running the predicted joints through fk and comparing position error against the analytical result on the same targets.",
        related: ["inverse-kinematics", "law-of-cosines", "elbow-up", "elbow-down", "reachable-workspace"]
    },
    {
        id: "numerical-inverse-kinematics",
        term: "numerical inverse kinematics",
        categories: ["robot-kin", "num-methods"],
        status: "used",
        level: "advanced",
        short: "iterative methods that refine joint angles from an initial guess until the forward map matches the desired cartesian target.",
        definition: "numerical ik repeatedly updates q using the jacobian (or an approximation): jacobian transpose, pseudoinverse, or damped least squares. it works for robots without a closed-form inverse, but depends on initialization and can fail or slow down near singularities.",
        intuition: "guess joint angles, see where the tip is, nudge the joints to reduce the cartesian error, repeat until close enough.",
        why: "it is the practical approach for redundant or complex arms where analytical solutions do not exist.",
        inWork: "neural ik lab implements jacobian transpose, pseudoinverse, and damped least-squares as a third baseline alongside analytical and neural solvers so all three can be scored on the same test set.",
        related: ["jacobian", "damped-least-squares", "pseudoinverse", "inverse-kinematics", "singularity"]
    },
    {
        id: "elbow-up",
        term: "elbow-up",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "one of the two discrete inverse-kinematics solutions for a 2r planar arm, corresponding to a negative (or positive, by convention) elbow angle.",
        definition: "for a reachable target inside the workspace annulus of a 2r arm, the law of cosines yields two values of θ₂ that differ only in sign. the configuration with the elbow bent one way is called elbow-up; the other is elbow-down.",
        intuition: "the same tip position can be reached with the elbow folded above the line to the target or below it — two different postures, same end point.",
        why: "ik is multi-valued. any solver (analytical, numerical, or neural) must pick a branch or model both.",
        inWork: "neural ik lab trains on a single canonical branch (elbow-up by joint-space sampling with θ₂ < 0) so the supervised map stays a function. both branches are still available from the analytical solver for comparison.",
        related: ["elbow-down", "multi-valued-inverse", "analytical-inverse-kinematics", "inverse-kinematics"]
    },
    {
        id: "elbow-down",
        term: "elbow-down",
        categories: ["robot-kin"],
        status: "used",
        level: "foundational",
        short: "the alternate 2r inverse-kinematics configuration opposite elbow-up; same tip position, opposite elbow bend.",
        definition: "elbow-down is the second real solution of the 2r geometric inverse when the target is strictly inside the reachable workspace. the two solutions coincide only on the workspace boundary (fully stretched or fully folded).",
        intuition: "mirror image of elbow-up across the line from base to target.",
        why: "ignoring the second branch hides the multi-valued nature of ik and can make a neural model look more accurate than it is if test labels always match one posture.",
        inWork: "the analytical solver in neural ik lab returns both elbow-up and elbow-down. the neural model is intentionally single-branch; multi-head or mixture models are listed as future work.",
        related: ["elbow-up", "multi-valued-inverse", "analytical-inverse-kinematics"]
    },
    {
        id: "multi-valued-inverse",
        term: "multi-valued inverse",
        categories: ["robot-kin", "math"],
        status: "used",
        level: "intermediate",
        short: "an inverse mapping that returns more than one valid input for a single output — here, multiple joint configurations for one end-effector pose.",
        definition: "the forward kinematics map of a 2r arm is many-to-one over much of the workspace: two distinct joint pairs can produce the same (x, y). the true inverse is therefore a set-valued function, not a single-valued one.",
        intuition: "one target, two answers. a function that pretends there is only one answer is choosing a branch, not solving the full inverse.",
        why: "supervised learning requires a single label per input. how you choose that label (canonical branch, random branch, multi-head) changes what the network can learn and how you should score it.",
        inWork: "neural ik lab documents this explicitly: training uses one canonical branch so the network approximates a function. evaluation and the analytical baseline still acknowledge both solutions.",
        related: ["elbow-up", "elbow-down", "inverse-kinematics", "neural-inverse-kinematics"]
    },
    {
        id: "law-of-cosines",
        term: "law of cosines",
        categories: ["robot-kin", "math"],
        status: "used",
        level: "foundational",
        short: "the triangle relation c² = a² + b² − 2ab cos C; the algebraic heart of analytical 2r inverse kinematics.",
        definition: "applied to the triangle formed by link 1, link 2, and the line from base to target, the law of cosines gives cos θ₂ = (x² + y² − L₁² − L₂²) / (2 L₁ L₂). θ₁ then follows from an adjusted atan2.",
        intuition: "the two links and the reach vector form a triangle. once you know all three side lengths you can find the interior angles.",
        equations: [{
            label: "elbow angle",
            tex: "\\cos\\theta_2 = \\frac{x^2 + y^2 - L_1^2 - L_2^2}{2 L_1 L_2}"
        }],
        why: "it turns a geometric inverse-kinematics problem into a few arithmetic operations and inverse trig calls.",
        inWork: "the analytical ik routine in neural ik lab is exactly this formula plus the two-argument arctangent for θ₁, with clamping of cos θ₂ to [−1, 1] for numerical safety on the boundary.",
        related: ["analytical-inverse-kinematics", "forward-kinematics", "reachable-workspace"]
    },
    {
        id: "reachable-workspace",
        term: "reachable workspace",
        categories: ["robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the set of all end-effector positions a robot can attain with some joint configuration inside its limits.",
        definition: "for a 2r planar arm with link lengths L₁, L₂ the reachable workspace is the closed annulus |L₁ − L₂| ≤ √(x² + y²) ≤ L₁ + L₂ (assuming full joint range). points outside have no real inverse; points on the boundary are singular.",
        intuition: "the ring-shaped region the tip can actually touch. inside the hole and outside the outer circle are unreachable.",
        equations: [{
            label: "2r annulus",
            tex: "|L_1 - L_2| \\le \\sqrt{x^2+y^2} \\le L_1 + L_2"
        }],
        why: "every ik method must detect unreachable targets; training data and test metrics should respect the same set.",
        inWork: "neural ik lab filters or flags unreachable targets, reports workspace coverage of generated datasets, and uses the annulus in workspace plots and generalization splits (inner vs outer).",
        related: ["workspace-boundary", "singularity", "analytical-inverse-kinematics", "workspace-coverage"]
    },
    {
        id: "manipulability",
        term: "manipulability",
        categories: ["robot-kin"],
        status: "used",
        level: "advanced",
        short: "a scalar measure of how well a robot can move in all task-space directions from the current configuration; near zero at singularities.",
        definition: "yoshikawa manipulability is w = √(det(J Jᵀ)). large w means the end effector can move freely in every direction with modest joint rates; w → 0 means at least one direction is lost.",
        intuition: "how “agile” the arm is at this posture. fully stretched, manipulability collapses; near the middle of the workspace it is healthier.",
        equations: [{
            label: "yoshikawa measure",
            tex: "w = \\sqrt{\\det(J J^T)}"
        }],
        why: "it is a continuous, differentiable indicator of proximity to singularity and a useful correlate for where inverse methods struggle.",
        inWork: "neural ik lab’s singularity experiment bins prediction error against manipulability and against |sin θ₂|. error concentrates where manipulability is low.",
        related: ["singularity", "jacobian", "workspace-boundary", "position-error"]
    },
    {
        id: "position-error",
        term: "position error",
        categories: ["robot-kin", "eng-method"],
        status: "used",
        level: "foundational",
        short: "euclidean distance between the desired end-effector position and the position obtained by applying forward kinematics to the predicted joints.",
        definition: "e = √[(x_pred − x_target)² + (y_pred − y_target)²]. for ik evaluation the predicted joints are always passed through fk first so the metric lives in task space, not joint space.",
        intuition: "after the solver guesses joint angles, you actually move the arm (in simulation) and measure how far the tip missed the target.",
        equations: [{
            label: "euclidean task error",
            tex: "e = \\sqrt{(x_{pred}-x_{target})^2 + (y_{pred}-y_{target})^2}"
        }],
        why: "joint-angle error can be misleading when angles wrap or when two different postures reach the same tip. task-space error is what the application cares about.",
        inWork: "every solver comparison in neural ik lab reports position error after fk. mae, rmse, and percentiles (p50–p99) are computed on that scalar field.",
        related: ["forward-kinematics", "inverse-kinematics", "mae", "fk-consistency"]
    },
    {
        id: "fk-consistency",
        term: "fk consistency",
        categories: ["robot-kin", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the requirement that predicted joint angles, when passed through forward kinematics, recover the original target position within tolerance.",
        definition: "a joint solution q̂ is fk-consistent with target x* if ‖f(q̂) − x*‖ is small. it is the primary correctness check for any ik method, analytical or learned.",
        intuition: "the joints only “count” if they actually put the tip where you asked.",
        why: "joint-space loss alone can look good while the tip is still wrong (angle wrapping, wrong branch, poor generalization).",
        inWork: "neural ik lab’s early training runs showed decreasing joint mse while fk consistency lagged until angle wrapping and normalization were fixed. evaluation always reports fk-based position error.",
        related: ["position-error", "forward-kinematics", "angle-wrapping", "neural-inverse-kinematics"]
    },
    {
        id: "angle-wrapping",
        term: "angle wrapping",
        categories: ["robot-kin", "math"],
        status: "used",
        level: "intermediate",
        short: "mapping angles into a principal interval (usually (−π, π]) so that 0 and 2π are treated as the same orientation.",
        definition: "because joint angles are periodic, the numeric difference θ and θ + 2π represents the same configuration. metrics and losses that ignore wrapping treat them as far apart and can mislead training and evaluation.",
        intuition: "spinning a joint a full turn leaves it in the same place; the numbers 0.01 and 6.27 should not be scored as a huge error.",
        why: "without wrapping, joint-space mse and “best match to label” become unreliable near the ±π cut.",
        inWork: "a journal-level bug in neural ik lab was joint mse looking healthy while cartesian error stayed large; angular distance with wrap-to-π fixed the evaluation mismatch.",
        related: ["position-error", "fk-consistency", "inverse-kinematics"]
    },
    {
        id: "jacobian-transpose",
        term: "jacobian transpose method",
        categories: ["robot-kin", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a simple iterative inverse-kinematics update that steps joint angles along Jᵀ times the cartesian error.",
        definition: "the update is Δq = α Jᵀ e, where e is the task-space error and α is a step size. it avoids an explicit matrix inverse or pseudoinverse and is stable but can be slow.",
        intuition: "push each joint in the direction that most reduces the tip error according to the transposed jacobian; take small steps and repeat.",
        equations: [{
            label: "transpose update",
            tex: "\\Delta q = \\alpha J^T e"
        }],
        why: "it is easy to implement and surprisingly robust, making it a useful baseline next to pseudoinverse and damped least squares.",
        inWork: "neural ik lab includes jacobian transpose alongside pseudoinverse and dls so the numerical family is represented, not only the damped variant.",
        related: ["numerical-inverse-kinematics", "jacobian", "damped-least-squares", "pseudoinverse"]
    },
    {
        id: "multilayer-perceptron",
        term: "multilayer perceptron (MLP)",
        categories: ["soft-eng", "robot-kin"],
        status: "used",
        level: "intermediate",
        short: "a feed-forward neural network made of stacked fully connected layers with nonlinear activations; the default architecture for neural ik in this project.",
        definition: "an mlp maps an input vector through successive linear transforms and elementwise nonlinearities (relu, gelu, tanh, …) to an output vector. for neural ik the input is (x, y) and the output is (θ₁, θ₂).",
        intuition: "a chain of matrix multiplies and simple curves that, with enough width and data, can approximate the inverse-kinematics function on the training distribution.",
        why: "it is the simplest universal function approximator that is easy to train with backprop and easy to ablate (depth, width, activation).",
        inWork: "neural ik lab’s configurable mlp is the neural solver. model-scaling experiments compare tiny → large width presets under the same data and training budget.",
        related: ["neural-inverse-kinematics", "supervised-learning", "normalization"]
    },
    {
        id: "supervised-learning",
        term: "supervised learning",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "foundational",
        short: "training a model on input–output pairs where the correct output (label) is provided for every input.",
        definition: "the learning algorithm adjusts parameters to reduce a loss between predicted and labeled outputs. in neural ik the inputs are cartesian targets and the labels are joint angles produced by forward kinematics (or by an analytical solver).",
        intuition: "you show the model many solved examples and ask it to imitate the mapping.",
        why: "it is the most direct way to turn a known forward map into an approximate inverse without deriving the inverse algebraically.",
        inWork: "every neural ik training run is supervised on fk-generated pairs. the multi-valued nature of the true inverse is handled by choosing a single label branch per sample.",
        related: ["neural-inverse-kinematics", "forward-kinematics", "multilayer-perceptron", "train-val-test-split"]
    },
    {
        id: "normalization",
        term: "normalization",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "rescaling inputs and/or outputs to a common range or to zero mean and unit variance so that optimization is better conditioned.",
        definition: "in neural ik, positions and joint angles are typically standardized with training-set mean and standard deviation. the network trains in normalized space; predictions are inverse-transformed before fk evaluation.",
        intuition: "if one feature is in meters and another is in radians with very different numeric scales, gradient steps fight the scale instead of the geometry. normalization puts them on equal footing.",
        why: "without it, early training often wastes epochs learning scale rather than the inverse map.",
        inWork: "neural ik lab fits a normalizer on the training split only and applies it at train and inference time. checkpoints store the normalizer state with the weights.",
        related: ["multilayer-perceptron", "supervised-learning", "neural-inverse-kinematics"]
    },
    {
        id: "train-val-test-split",
        term: "train / val / test split",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "foundational",
        short: "partitioning a dataset into disjoint subsets for training, model selection, and final unbiased evaluation.",
        definition: "the training set updates weights; the validation set guides early stopping and hyperparameter choices; the test set is touched only once for reported metrics. leakage between splits invalidates the numbers.",
        intuition: "study on one pile of problems, tune on a second pile, and only then take the exam on a third pile you have never seen.",
        why: "without a held-out test set you cannot tell whether the model generalized or merely memorized.",
        inWork: "neural ik lab’s dataset generator produces train/val/test splits with configurable fractions and a fixed seed. all published-style metrics come from the test split after training is frozen.",
        related: ["supervised-learning", "reproducibility", "generalization"]
    },
    {
        id: "workspace-coverage",
        term: "workspace coverage",
        categories: ["robot-kin", "experimental"],
        status: "used",
        level: "intermediate",
        short: "the fraction of generated or evaluated samples that fall inside the reachable workspace of the robot.",
        definition: "after sampling, coverage is the share of points satisfying the geometric reachability condition. low coverage means many labels are invalid or many test queries are unreachable.",
        intuition: "how much of your dataset is actually legal for the arm to try to reach.",
        why: "metrics computed on unreachable targets are meaningless for analytical solvers that correctly return failure, and they distort neural evaluation if not filtered.",
        inWork: "dataset statistics in neural ik lab report workspace coverage per split. generation from joint space keeps coverage near 100 % by construction; pure cartesian sampling requires rejection.",
        related: ["reachable-workspace", "dataset-generation", "position-error"]
    },
    {
        id: "dataset-generation",
        term: "dataset generation",
        categories: ["robot-kin", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "the process of creating supervised inverse-kinematics examples by sampling configurations and applying forward kinematics.",
        definition: "joint angles are drawn inside limits, fk produces cartesian targets, optional noise is added, and the pairs are split into train/val/test. sampling in joint space automatically yields reachable targets and a known branch.",
        intuition: "you spin the joints randomly, record where the tip went, and treat that as a solved ik problem for the network to imitate.",
        why: "ground-truth joint labels for arbitrary targets are expensive; fk from known joints is cheap and exact.",
        inWork: "neural ik lab’s generate_dataset pipeline is the data backbone for every training and scaling experiment. seeds make the draws reproducible.",
        related: ["forward-kinematics", "supervised-learning", "train-val-test-split", "workspace-coverage"]
    },
    {
        id: "inference-latency",
        term: "inference latency",
        categories: ["soft-eng", "robot-kin"],
        status: "used",
        level: "intermediate",
        short: "the wall-clock time required to produce a joint-angle prediction for a target (or a batch of targets).",
        definition: "latency is measured from input ready to output ready. throughput is the reciprocal in samples per second. both matter when comparing analytical, numerical, and neural solvers.",
        intuition: "how long you wait for an answer once you ask “what joints for this tip pose?”",
        why: "a slightly less accurate method that is 100× faster can still be the right choice in a tight control loop.",
        inWork: "neural ik lab’s latency experiment and baseline reports record mean latency and throughput for analytical vs neural on the same batch sizes. numerical iterative methods are slower by nature of the loop.",
        related: ["neural-inverse-kinematics", "analytical-inverse-kinematics", "numerical-inverse-kinematics"]
    },
    {
        id: "generalization",
        term: "generalization",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the ability of a trained model to perform well on inputs that were not seen during training.",
        definition: "in neural ik, generalization is tested by holding out regions of the workspace, adding noise, or changing dataset size. poor generalization shows up as low train error and high error on outer workspace rings or noisy targets.",
        intuition: "did the network learn the inverse map, or only the particular samples you showed it?",
        why: "a model that only works on the training distribution is not a usable inverse-kinematics solver.",
        inWork: "neural ik lab includes workspace generalization (inner vs outer radial split), noise sweeps, and dataset-scaling runs specifically to measure this, not just in-sample loss.",
        related: ["train-val-test-split", "neural-inverse-kinematics", "position-error", "reachable-workspace"]
    },
    {
        id: "mae",
        term: "MAE",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "foundational",
        short: "mean absolute error — the average of absolute residuals; here, usually average position error after fk.",
        definition: "mae = (1/n) Σ |e_i|. compared with rmse it is less sensitive to a few large outliers and is easy to interpret in the same units as the error (meters or normalized length).",
        intuition: "on average, how far off is each prediction?",
        why: "it is a standard, robust summary statistic for comparing solvers on a shared test set.",
        inWork: "neural ik lab reports mae together with rmse and percentiles (p50, p90, p95, p99) so both typical and tail behavior are visible.",
        related: ["position-error", "rmse", "percentile"]
    },
    {
        id: "percentile",
        term: "percentile",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "a value below which a given percentage of the error distribution falls (e.g. p95 is the 95th percentile).",
        definition: "order the errors and read the entry at the chosen rank. percentiles describe the tail without assuming a parametric distribution.",
        intuition: "mae tells you the average miss; p95 tells you the miss you still see 5 % of the time.",
        why: "robotics applications often care more about worst-case or high-percentile error than about the mean alone.",
        inWork: "every neural ik lab evaluation summary includes p50, p90, p95, and p99 of position error so failure tails are not hidden by a healthy average.",
        related: ["mae", "position-error", "failure-analysis"]
    },
    // ========== AI MACHINE FAILURE INVESTIGATOR ==========
    {
        id: "condition-monitoring",
        term: "condition monitoring",
        categories: ["robot-kin", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "continuous or periodic measurement of machine health indicators (vibration, temperature, current, …) to detect degradation before failure.",
        definition: "condition monitoring collects multi-sensor time series from operating equipment and converts them into features and alerts. the goal is early detection and diagnosis rather than run-to-failure.",
        intuition: "instead of waiting for a machine to break, you listen to its vibration and heat and try to notice when something is going wrong.",
        why: "it is the industrial context that turns signal processing and anomaly detection into an engineering workflow.",
        inWork: "ai machine failure investigator implements a full synthetic condition-monitoring pipeline from sensors → features → anomaly → diagnosis → report so methods can be tested under known ground truth.",
        related: ["anomaly-detection", "fault-diagnosis", "vibration-analysis"]
    },
    {
        id: "fault-diagnosis",
        term: "fault diagnosis",
        categories: ["eng-method", "robot-kin"],
        status: "used",
        level: "intermediate",
        short: "identifying the most likely failure mode (and often its severity) from observed sensor signatures.",
        definition: "fault diagnosis maps features extracted from multi-sensor windows to a ranked set of fault hypotheses, optionally with severity in [0, 1] and supporting evidence. it is distinct from pure anomaly detection, which only answers whether behaviour is unusual.",
        intuition: "anomaly detection says “something is wrong”; diagnosis tries to say “it looks like a degrading bearing.”",
        why: "maintenance decisions depend on the mechanism, not only on a binary alarm.",
        inWork: "the project’s diagnosis layer combines supervised classifiers, severity regression, and an evidence engine that can also abstain when confidence is low.",
        related: ["anomaly-detection", "differential-diagnosis", "severity-estimation", "fault-tree"]
    },
    {
        id: "anomaly-detection",
        term: "anomaly detection",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "deciding whether a new observation is unusual relative to a model of healthy (or previously seen) behaviour, without necessarily naming the fault.",
        definition: "anomaly detectors score feature vectors against a healthy reference (isolation forest, mahalanobis distance, autoencoder reconstruction error, …). high scores trigger investigation; the class of the fault is left to a separate diagnosis stage.",
        intuition: "first ask “is this weird?” before asking “what kind of weird is it?”",
        why: "supervised classifiers cannot label a failure mode they have never seen; anomaly detection can still flag it as out-of-distribution.",
        inWork: "ai machine failure investigator runs anomaly detection before class assignment and can surface UNKNOWN_ANOMALY when no trained fault fits.",
        related: ["isolation-forest", "mahalanobis-distance", "out-of-distribution", "fault-diagnosis"]
    },
    {
        id: "isolation-forest",
        term: "isolation forest",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "an unsupervised anomaly detector that isolates outliers by random recursive partitioning; anomalies need fewer splits.",
        definition: "isolation forest builds an ensemble of isolation trees. points that are isolated with short average path lengths receive high anomaly scores. it does not require a density model or labeled faults.",
        intuition: "outliers are easy to separate from the crowd with a few random cuts; normal points take many cuts to isolate.",
        why: "it is fast, handles mixed feature scales reasonably, and is a strong baseline for high-dimensional sensor feature vectors.",
        inWork: "used as one of the primary anomaly detectors in the investigator pipeline alongside mahalanobis distance and an optional autoencoder.",
        related: ["anomaly-detection", "mahalanobis-distance", "feature-engineering"]
    },
    {
        id: "mahalanobis-distance",
        term: "mahalanobis distance",
        categories: ["num-methods", "math"],
        status: "used",
        level: "advanced",
        short: "a distance that accounts for feature covariance; points far from the healthy mean in the whitened space are anomalous.",
        definition: "d² = (x − μ)ᵀ Σ⁻¹ (x − μ). under a gaussian healthy model, large mahalanobis distance corresponds to low likelihood and is used as an anomaly score.",
        intuition: "euclidean distance treats every axis equally; mahalanobis stretches axes according to how much healthy data already varies along them.",
        equations: [{
            label: "squared mahalanobis",
            tex: "d^2 = (x-\\mu)^T \\Sigma^{-1} (x-\\mu)"
        }],
        why: "sensor features are correlated; ignoring covariance produces false alarms along already-noisy directions.",
        inWork: "implemented as a classical anomaly baseline on the same feature vectors used by isolation forest and the autoencoder.",
        related: ["anomaly-detection", "isolation-forest", "feature-engineering"]
    },
    {
        id: "vibration-analysis",
        term: "vibration analysis",
        categories: ["robot-kin", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "extracting diagnostic information from acceleration or velocity time series of rotating machinery, especially spectral and order content.",
        definition: "vibration analysis computes time-domain statistics (rms, crest factor, kurtosis) and frequency-domain content (fft peaks, band energy, harmonics of shaft speed). many mechanical faults leave characteristic spectral fingerprints.",
        intuition: "a healthy shaft hums at 1× rpm; a damaged bearing adds high-frequency ringing; unbalance boosts the once-per-revolution peak.",
        why: "vibration is the richest single sensor channel for rotating-machine faults and the backbone of classical condition monitoring.",
        inWork: "the synthetic simulator generates multi-channel vibration consistent with injected fault physics; feature extractors compute both time- and frequency-domain descriptors from it.",
        related: ["order-tracking", "crest-factor", "spectral-features", "bearing-fault"]
    },
    {
        id: "order-tracking",
        term: "order tracking",
        categories: ["robot-kin", "num-methods"],
        status: "used",
        level: "advanced",
        short: "analysing vibration relative to shaft revolutions (orders) rather than absolute frequency, so harmonics stay aligned as rpm changes.",
        definition: "orders are multiples of rotational frequency. order tracking resamples or bins spectral energy against shaft angle so that 1×, 2×, … peaks remain fixed even when speed varies.",
        intuition: "a fault that hits once per revolution always shows up at “1×” no matter how fast the shaft is spinning.",
        why: "variable-speed machines make fixed-frequency bands misleading; order analysis keeps fault signatures stationary in the feature space.",
        inWork: "feature extractors include order-related energy bands so diagnosis remains meaningful across the simulator’s rpm range.",
        related: ["vibration-analysis", "spectral-features", "rotating-machinery"]
    },
    {
        id: "crest-factor",
        term: "crest factor",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "foundational",
        short: "peak amplitude divided by rms; sensitive to impulsive content such as early bearing impacts.",
        definition: "crest factor = max|xᵢ| / rms(x). healthy vibration is relatively continuous; early defects produce sparse high peaks that raise the crest factor before rms grows much.",
        intuition: "how spiky the signal is relative to its overall energy.",
        equations: [{
            label: "crest factor",
            tex: "\\mathrm{CF} = \\frac{\\max_i |x_i|}{\\mathrm{RMS}}"
        }],
        why: "it is a cheap, classical indicator that often rises earlier than broadband energy for certain faults.",
        inWork: "included in the default time-domain feature group and used as boolean evidence flags (elevated crest factor) inside the investigation reports.",
        related: ["vibration-analysis", "feature-engineering", "bearing-fault"]
    },
    {
        id: "spectral-features",
        term: "spectral features",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "descriptors derived from the frequency content of a signal (band energies, peak magnitudes, spectral moments, harmonic ratios).",
        definition: "after an fft (or order spectrum), energy in diagnostic bands, amplitudes at 1×/2× shaft speed, high-frequency content, and spectral statistics become fixed-length features for detectors and classifiers.",
        intuition: "instead of looking only at how “loud” the vibration is, you look at which frequencies are loud.",
        why: "many mechanical faults are far more visible in the spectrum than in raw time-domain amplitude.",
        inWork: "ablation experiments in the project disable spectral and order groups to measure how much diagnosis depends on them versus pure time-domain statistics.",
        related: ["vibration-analysis", "order-tracking", "feature-engineering"]
    },
    {
        id: "feature-engineering",
        term: "feature engineering",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "hand-designed transformations that turn raw sensor windows into fixed-length vectors useful for anomaly detection and classification.",
        definition: "in this project a FeatureExtractor builds time-domain, frequency-domain, optional time–frequency, and cross-sensor aggregates. groups can be toggled for ablation.",
        intuition: "give the model the numbers a vibration analyst would actually look at, not the raw samples.",
        why: "on moderate data regimes, well-chosen classical features often outperform end-to-end models and remain interpretable for evidence reports.",
        inWork: "every training and investigation path runs through the same configurable feature extractor so ablations and baselines stay comparable.",
        related: ["spectral-features", "crest-factor", "anomaly-detection", "fault-diagnosis"]
    },
    {
        id: "severity-estimation",
        term: "severity estimation",
        categories: ["eng-method", "robot-kin"],
        status: "used",
        level: "intermediate",
        short: "predicting a continuous degradation level in [0, 1] rather than only a discrete fault class.",
        definition: "severity models (e.g. gradient-boosting regressors) map features to a scalar clipped to [0, 1]. reports translate the score into qualitative bands (mild / moderate / severe).",
        intuition: "“bearing fault” is not enough; you also want to know how far along the failure path the machine is.",
        why: "maintenance priority depends on both mechanism and remaining useful life / current damage level.",
        inWork: "the investigator attaches a severity estimate to the primary hypothesis and uses it in the textual report.",
        related: ["fault-diagnosis", "degradation-trajectory", "condition-monitoring"]
    },
    {
        id: "degradation-trajectory",
        term: "degradation trajectory",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "intermediate",
        short: "a time series of operating states in which fault severity grows continuously under controlled conditions.",
        definition: "the synthetic simulator can evolve severity along a trajectory so that successive windows reflect progressive damage. this supports severity regression and early-vs-late detection experiments.",
        intuition: "watch the same machine get worse over time instead of only seeing static “healthy” vs “broken” snapshots.",
        why: "real faults develop; static class labels hide the progression that severity models need to learn.",
        inWork: "dataset generation supports trajectory scenarios; severity experiments sample along those paths rather than only i.i.d. static faults.",
        related: ["severity-estimation", "synthetic-data", "condition-monitoring"]
    },
    {
        id: "differential-diagnosis",
        term: "differential diagnosis",
        categories: ["eng-method"],
        status: "used",
        level: "advanced",
        short: "ranking multiple plausible fault hypotheses with supporting and opposing evidence instead of emitting a single hard label.",
        definition: "the investigation layer produces an ordered list of hypotheses, attaches boolean evidence flags derived from features, and may abstain when confidence is low or signatures overlap strongly.",
        intuition: "like a clinician listing the top candidates and the reasons for and against each, rather than guessing one disease every time.",
        why: "overlapping signatures and out-of-distribution cases make forced single-label outputs misleading in operational settings.",
        inWork: "core of the project’s investigation reports: primary hypothesis, alternatives, evidence for/against, and explicit limitations.",
        related: ["fault-diagnosis", "evidence-engine", "fault-tree", "abstention"]
    },
    {
        id: "evidence-engine",
        term: "evidence engine",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "advanced",
        short: "rule- and model-driven component that attaches human-readable supporting and opposing flags to each fault hypothesis.",
        definition: "boolean indicators (elevated rms, strong 1× order, hf energy rise, temperature trend, …) are derived from the same feature vector used by the classifiers. the engine links them to hypotheses via a simple fault tree and model probabilities.",
        intuition: "after the model ranks classes, the evidence engine explains the ranking in the language of classical vibration and thermal symptoms.",
        why: "a probability vector alone is hard to act on; evidence makes the report reviewable by a human.",
        inWork: "central to the structured diagnostic reports generated by `neural-failure investigate`.",
        related: ["differential-diagnosis", "fault-tree", "feature-engineering"]
    },
    {
        id: "fault-tree",
        term: "fault tree",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a hierarchical grouping of failure causes (rotational, bearing, structural, thermal, …) used to organise hypotheses and evidence.",
        definition: "a lightweight fault tree maps evidence flags and model outputs onto cause categories so reports stay structured even when several mechanisms remain plausible.",
        intuition: "a checklist of “families” of failure so the report does not dump a flat list of unrelated labels.",
        why: "it keeps differential diagnosis readable and makes opposing evidence easier to attach per family.",
        inWork: "used by the investigation layer to group hypotheses and to organise the textual report sections.",
        related: ["differential-diagnosis", "evidence-engine", "fault-diagnosis"]
    },
    {
        id: "abstention",
        term: "abstention",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "deliberately refusing to output a confident fault class when evidence is weak, conflicting, or out-of-distribution.",
        definition: "when anomaly scores are high but class probabilities are flat, or when supporting and opposing evidence cancel, the investigator can return UNKNOWN / abstain rather than force a label.",
        intuition: "better to say “i don’t know yet” than to invent a diagnosis.",
        why: "forced low-confidence labels destroy trust in operational monitoring systems.",
        inWork: "the investigation pipeline supports an abstain path that surfaces in reports as an explicit limitation rather than a silent wrong class.",
        related: ["differential-diagnosis", "anomaly-detection", "out-of-distribution"]
    },
    {
        id: "out-of-distribution",
        term: "out-of-distribution (OOD)",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "inputs that differ systematically from the training support — new fault types, extreme noise, unseen operating regimes.",
        definition: "ood detection flags windows whose feature vectors lie outside the healthy or trained-fault support. anomaly detectors and abstention rules are the primary tools used here.",
        intuition: "the model is being asked about something it was never shown; it should notice that.",
        why: "industrial fleets encounter novel failure modes; a system that always picks the nearest trained class will mislead.",
        inWork: "unseen-fault experiments and the UNKNOWN_ANOMALY path are designed specifically to measure ood behaviour.",
        related: ["anomaly-detection", "abstention", "generalization"]
    },
    {
        id: "bearing-fault",
        term: "bearing fault",
        categories: ["robot-kin", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "degradation of rolling-element bearings (inner/outer race, ball, cage) that typically injects impulsive high-frequency vibration.",
        definition: "bearing defects produce periodic impacts at characteristic frequencies related to geometry and shaft speed. early stages raise crest factor and high-frequency energy; later stages increase overall rms and temperature.",
        intuition: "a chipped race or ball hits once per relative rotation and rings the structure at high frequency.",
        why: "one of the most common and diagnostically rich failure modes in rotating machinery.",
        inWork: "the synthetic simulator injects bearing degradation with controllable severity; it is a primary class in supervised diagnosis and evidence rules.",
        related: ["vibration-analysis", "crest-factor", "fault-diagnosis", "unbalance"]
    },
    {
        id: "unbalance",
        term: "unbalance",
        categories: ["robot-kin", "eng-method"],
        status: "used",
        level: "foundational",
        short: "mass eccentricity on a rotor that produces a strong once-per-revolution (1×) vibration component.",
        definition: "unbalance appears primarily as elevated amplitude at 1× shaft order, often with a proportional relationship to rpm². it is mechanically distinct from bearing or gear faults but can overlap in broadband metrics.",
        intuition: "the shaft is heavier on one side, so it pulls outward once every turn.",
        why: "it is a classic, well-understood fault that tests whether a diagnostic system can separate simple rotational effects from localised damage.",
        inWork: "included as an injectable fault type; spectral and order features are critical to avoid confusing it with other modes that also raise rms.",
        related: ["order-tracking", "vibration-analysis", "bearing-fault", "fault-diagnosis"]
    },
    {
        id: "synthetic-data",
        term: "synthetic data",
        categories: ["soft-eng", "experimental"],
        status: "used",
        level: "intermediate",
        short: "data generated from a controllable simulator rather than recorded from physical machines, so labels, severity, and operating conditions are known exactly.",
        definition: "the project’s machine simulator produces multi-sensor windows under specified fault type, severity, rpm, load, and noise. this enables reproducible experiments that real run-to-failure datasets rarely allow.",
        intuition: "build a virtual machine you can break on purpose, then measure whether your detectors notice.",
        why: "real labelled industrial failure data is scarce, imbalanced, and hard to share; synthetic data makes controlled research possible.",
        inWork: "every experiment in ai machine failure investigator is driven by the synthetic generator; the README is explicit that the software is for method development, not certified industrial use.",
        related: ["degradation-trajectory", "condition-monitoring", "reproducibility"]
    },
    // ========== AI CYBERSECURITY RESEARCH LABORATORY ==========
    {
        id: "target-policy",
        term: "target policy",
        categories: ["cps", "soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the hard allowlist of hosts, paths, and commands the investigation platform is permitted to touch.",
        definition: "a target policy enumerates authorized laboratory assets and forbidden operations. every investigation entry point checks the policy before discovery, static analysis, or dynamic observation. unauthorized targets are rejected, not probed.",
        intuition: "the lock on the lab door — tools only run if the target is on the approved list.",
        why: "defensive research tooling is only ethical and safe if it cannot be casually pointed at systems the operator does not own or have permission to test.",
        inWork: "cyberlab’s policy package gates the investigator. host allowlists, registration requirements, and forbidden command patterns are documented under docs/target_policy and enforced before any analysis stage runs.",
        related: ["authorization", "sandbox", "attack-surface", "white-hat-security"]
    },
    {
        id: "static-analysis",
        term: "static analysis",
        categories: ["soft-eng", "cps"],
        status: "used",
        level: "intermediate",
        short: "examining program source or bytecode without executing it, to find risky patterns or data-flow issues.",
        definition: "static analysis inspects code structure (often via an abstract syntax tree) to flag dangerous sinks, untrusted sources, and simple taint paths. it does not prove runtime exploitability.",
        intuition: "reading the recipe carefully instead of cooking the dish — you can spot “this calls eval on request data” without running the server.",
        why: "it is cheap, deterministic, and catches entire classes of injection and unsafe-api bugs early, at the cost of false positives and limited path sensitivity.",
        inWork: "cyberlab’s static_analysis module parses python ast, tracks simple taint from request-like sources, and flags subprocess, eval, open, and similar sinks with location and confidence.",
        related: ["taint-analysis", "abstract-syntax-tree", "dynamic-analysis", "false-positive"]
    },
    {
        id: "dynamic-analysis",
        term: "dynamic analysis",
        categories: ["soft-eng", "cps"],
        status: "used",
        level: "intermediate",
        short: "observing a program while it runs under controlled conditions to record behavior that static reading cannot see.",
        definition: "dynamic analysis executes or drives a target in a bounded environment and collects events (process starts, network-ish activity, crashes). in a research lab this is always policy-gated and time-limited.",
        intuition: "actually running the sample in a cage and watching what it does, instead of only guessing from the source.",
        why: "many behaviors (runtime-constructed commands, environment-dependent paths) only appear at execution time.",
        inWork: "cyberlab’s dynamic observer runs bounded observation against lab binaries or records controlled http-oriented events for web lab targets, always behind policy and timeouts.",
        related: ["sandbox", "static-analysis", "telemetry", "target-policy"]
    },
    {
        id: "sandbox",
        term: "sandbox",
        categories: ["cps", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "an isolated execution environment that limits what a process can reach (files, network, other processes).",
        definition: "a sandbox constrains privileges and resources so dynamic analysis of untrusted or deliberately vulnerable code cannot freely affect the host. limits include timeouts, command allowlists, and restricted filesystem views.",
        intuition: "a fenced play area — the sample can move around inside, but it should not reach the rest of the machine.",
        why: "without isolation, “dynamic analysis” is just running arbitrary code on your laptop.",
        inWork: "cyberlab routes dynamic stages through policy-validated subprocess handling with timeouts; sandbox design is part of the safety model documented alongside the threat model.",
        related: ["dynamic-analysis", "target-policy", "process-isolation"]
    },
    {
        id: "taint-analysis",
        term: "taint analysis",
        categories: ["soft-eng", "cps"],
        status: "used",
        level: "advanced",
        short: "tracking whether untrusted input can reach a dangerous operation without proper sanitization.",
        definition: "data is marked tainted at sources (e.g. request parameters). taint propagates through assignments and calls; if it reaches a sink (e.g. shell execution) without clearing, a finding is raised.",
        intuition: "following a drop of dye from the user input pipe to see if it ever hits the “run this command” valve.",
        why: "it turns vague “this looks risky” into a concrete source→sink story that can be cited as evidence.",
        inWork: "cyberlab’s static analyzer implements a simple ast-level taint pass from request-like sources to dangerous sinks; findings carry location, rule id, and confidence rather than claiming confirmed exploits.",
        related: ["static-analysis", "source-sink", "false-positive"]
    },
    {
        id: "source-sink",
        term: "source / sink",
        categories: ["soft-eng", "cps"],
        status: "used",
        level: "intermediate",
        short: "a source is where untrusted data enters a program; a sink is a sensitive operation that must not receive unsanitized untrusted data.",
        definition: "in taint-style analysis, sources include web request fields, file reads from user paths, and environment input. sinks include command execution, eval, raw sql assembly, and unsafe deserialization.",
        intuition: "source = faucet of dirty water; sink = drinking glass. the analysis asks whether dirty water can reach the glass.",
        why: "framing bugs as source→sink paths makes findings comparable and reviewable.",
        inWork: "static findings in cyberlab are expressed as source/sink pairs with code locations so the report can show why a rule fired.",
        related: ["taint-analysis", "static-analysis"]
    },
    {
        id: "isolation-forest",
        term: "isolation forest",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "advanced",
        short: "an unsupervised anomaly detector that isolates rare points by random recursive partitioning; anomalies need fewer splits.",
        definition: "isolation forest builds an ensemble of isolation trees. the anomaly score is based on path length: short paths suggest outliers. it does not require labeled attacks.",
        intuition: "odd points stick out early when you keep randomly cutting the feature space in half; normal points take longer to isolate.",
        why: "it is a practical baseline for “something unusual happened” without forcing a vulnerability class name.",
        inWork: "cyberlab’s anomaly_detection package uses isolation forest and z-score baselines over features derived from evidence; anomalies may be labeled unknown_anomaly rather than a specific cve-style class.",
        related: ["anomaly-detection", "false-positive", "baseline"]
    },
    {
        id: "anomaly-detection",
        term: "anomaly detection",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "identifying observations that deviate from an expected baseline without necessarily naming the underlying cause.",
        definition: "anomaly detectors score events or feature vectors against a model of normal behavior. high scores trigger review or downstream reasoning; they are not the same as confirmed vulnerability classification.",
        intuition: "the smoke alarm — it says “something’s off,” not “this is a grease fire in bay three.”",
        why: "novel or poorly labeled attacks often show up as anomalies before they match a known signature.",
        inWork: "cyberlab separates anomaly detection from finding classification. unknown anomalies can remain unlabeled when confidence is insufficient for a specific hypothesis.",
        related: ["isolation-forest", "baseline", "abstention", "false-positive"]
    },
    {
        id: "evidence-provenance",
        term: "evidence provenance",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "metadata that records where an evidence item came from, how it was produced, and what it depends on.",
        definition: "provenance links an observation to its source stage (static, dynamic, network, anomaly), timestamps, and parent evidence ids so later hypotheses can be audited and recomputed.",
        intuition: "the chain of custody for a digital observation — who collected it and from which tool step.",
        why: "without provenance, correlated findings cannot be defended or replayed when the pipeline changes.",
        inWork: "cyberlab evidence objects are immutable and carry id, source, category, observation, location, confidence, and provenance fields used by the hypothesis engine and reports.",
        related: ["evidence", "hypothesis", "reproducibility"]
    },
    {
        id: "evidence",
        term: "evidence",
        categories: ["eng-method", "cps"],
        status: "used",
        level: "foundational",
        short: "an immutable recorded observation that supports or contradicts a diagnostic or security hypothesis.",
        definition: "in investigation systems, evidence is a structured fact (rule hit, anomaly score, flow pattern) with confidence and provenance. findings are only confirmed when enough independent evidence supports them above threshold.",
        intuition: "a single lab notebook line that later arguments must cite — not a free-form story.",
        why: "separating raw observations from conclusions is what keeps reports honest and reviewable.",
        inWork: "the investigator pipeline appends evidence through static/dynamic/network/anomaly stages; confirmed findings require multiple supporting evidence ids and confidence above the configured threshold.",
        related: ["evidence-provenance", "hypothesis", "differential-diagnosis"]
    },
    {
        id: "hypothesis",
        term: "hypothesis",
        categories: ["eng-method", "cps"],
        status: "used",
        level: "intermediate",
        short: "a candidate explanation for observed evidence that can gain or lose support as new observations arrive.",
        definition: "hypotheses are ranked explanations (e.g. a specific weakness class or anomaly explanation). supporting and contradicting evidence update their scores; low-confidence hypotheses may be discarded or marked abstained.",
        intuition: "working theories on the whiteboard — kept only while the facts still fit.",
        why: "forcing a single label too early produces false certainty; competing hypotheses make uncertainty visible.",
        inWork: "cyberlab’s reasoning layer maintains hypotheses, updates them from evidence, and feeds differential diagnosis before any finding is marked confirmed.",
        related: ["differential-diagnosis", "evidence", "abstention"]
    },
    {
        id: "differential-diagnosis",
        term: "differential diagnosis",
        categories: ["eng-method"],
        status: "used",
        level: "advanced",
        short: "the systematic comparison of competing hypotheses against the same evidence set to prefer explanations that fit best and contradict least.",
        definition: "borrowed from clinical reasoning: list plausible causes, weigh supporting and opposing evidence, and either select a leading hypothesis or abstain when discrimination is weak.",
        intuition: "not “the first matching rule wins,” but “which story still stands after all the facts?”",
        why: "security signals overlap; differential diagnosis reduces jump-to-conclusion errors from single detectors.",
        inWork: "the investigator’s reasoning stage performs differential diagnosis over active hypotheses before classification. mock llm mode remains deterministic for reproducibility.",
        related: ["hypothesis", "evidence", "abstention"]
    },
    {
        id: "abstention",
        term: "abstention",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "deliberately refusing to emit a hard finding when confidence or evidence support is below threshold.",
        definition: "an abstaining system returns “insufficient evidence” or unknown rather than a forced class label. metrics should reward calibrated abstention, not only accuracy on forced predictions.",
        intuition: "saying “i don’t know yet” instead of guessing and calling it a vulnerability.",
        why: "false confirmed findings waste operator time and erode trust more than a clear abstention.",
        inWork: "cyberlab requires confidence and minimum evidence counts before confirming findings; otherwise the pipeline abstains. research questions explicitly include abstention quality.",
        related: ["hypothesis", "false-positive", "confidence"]
    },
    {
        id: "attack-graph",
        term: "attack graph",
        categories: ["cps", "soft-eng"],
        status: "used",
        level: "advanced",
        short: "a graph model of how assets, weaknesses, and conditions relate — useful for reasoning, not a proof of exploitability.",
        definition: "nodes represent hosts, services, findings, or conditions; edges represent enabling relationships. graph algorithms can highlight paths or clusters, but edges are model claims grounded in evidence, not demonstrated exploits.",
        intuition: "a map of “if this were true, it might enable that” — still a model, not a red-team recording.",
        why: "it helps operators see relationships across stages that a flat list of alerts hides.",
        inWork: "cyberlab builds networkx attack graphs from investigation state for reporting and analysis. documentation stresses they are relationship models, not exploit proofs.",
        related: ["evidence", "hypothesis", "threat-model"]
    },
    {
        id: "false-positive",
        term: "false positive",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "an alert or finding that fires when the underlying bad condition is not actually present.",
        definition: "in detection systems, a false positive is a predicted positive on a negative ground-truth case. high false-positive rates destroy operator trust even when recall is high.",
        intuition: "crying wolf — the alarm rang, but there was no wolf.",
        why: "static rules and anomaly detectors are especially prone to false positives without correlation and thresholds.",
        inWork: "cyberlab experiments track false-positive rate alongside detection metrics. multi-evidence confirmation and abstention exist largely to keep false confirmed findings down.",
        related: ["anomaly-detection", "abstention", "static-analysis"]
    },
    {
        id: "threat-model",
        term: "threat model",
        categories: ["cps", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "an explicit description of assets, adversaries, assumed capabilities, and out-of-scope actions for a system or study.",
        definition: "a threat model states what is being protected, who might attack it, what they can do, and what the project will not attempt. it bounds both engineering and ethics.",
        intuition: "writing down the fight rules before anyone throws a punch.",
        why: "without a threat model, “security tool” scope creeps into unauthorized testing or impossible guarantees.",
        inWork: "cyberlab’s threat model covers operator misconfiguration and policy bypass attempts; real-world unauthorized scanning is out of scope by design and enforced by target policy.",
        related: ["target-policy", "attack-surface", "white-hat-security"]
    },
    {
        id: "deliberately-vulnerable",
        term: "deliberately vulnerable",
        categories: ["cps", "eng-method"],
        status: "used",
        level: "foundational",
        short: "software or configurations intentionally weakened for teaching and research inside a controlled lab.",
        definition: "deliberately vulnerable applications (e.g. lab flask apps with known injection points) provide ground-truth issues so detectors and investigation pipelines can be evaluated without attacking production systems.",
        intuition: "a crash-test dummy — broken on purpose so you can measure the seatbelt.",
        why: "reproducible security research needs known-bad targets; production systems are not an ethical dataset.",
        inWork: "cyberlab ships web, binary, and network lab fixtures under lab/ that are intentionally weak and registered for policy-allowed investigation only.",
        related: ["target-policy", "threat-model", "reproducibility"]
    },
    {
        id: "confidence",
        term: "confidence",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a numeric score expressing how strongly the system believes an evidence item or hypothesis, used for ranking and abstention thresholds.",
        definition: "confidence is attached to evidence and findings. it is not calibrated probability unless explicitly validated; it is a comparable score for gating confirmation.",
        intuition: "how willing the system is to stand behind this claim in the report.",
        why: "thresholds on confidence are what allow abstention and multi-evidence rules to work in practice.",
        inWork: "cyberlab findings require confidence above a configured threshold plus multiple supporting evidence ids before confirmation; lower scores stay provisional or abstain.",
        related: ["abstention", "evidence", "hypothesis"]
    },
    // ========== CLIMATE INFRASTRUCTURE RESILIENCE SIMULATOR ==========
    {
        id: "resilience-curve",
        term: "resilience curve",
        categories: ["eng-method", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "a time series of system performance during and after a disruption, used to quantify loss and recovery.",
        definition: "the resilience curve plots a normalized performance measure against time through a stress event. common summary statistics include minimum performance, time to minimum, recovery time, and area-under-curve performance loss.",
        intuition: "a dip-and-climb chart of how healthy the system stayed while heat and failures hit, and how fast it climbed back.",
        why: "it turns a messy cascade narrative into comparable numbers across scenarios and interventions.",
        inWork: "the climate infrastructure resilience simulator exports resilience curves for baseline, heat-wave, and extreme-heat runs and compares min performance, recovery time, and auc loss via the cli.",
        related: ["recovery-time", "performance-loss", "cascading-failure"]
    },
    {
        id: "cascading-failure",
        term: "cascading failure",
        categories: ["dynamics", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a sequence in which one component failure redistributes stress and triggers further failures in dependent infrastructure.",
        definition: "after an initial outage, load or demand is reallocated onto remaining assets. if those assets exceed thermal, electrical, or reliability limits, additional failures occur, producing a cascade logged as an ordered event chain.",
        intuition: "one transformer trips, neighbors pick up the slack, they overheat, more trips follow — a chain reaction through the network graph.",
        why: "interdependent infrastructure rarely fails in isolation; cascades are often where resilience is lost.",
        inWork: "the simulator’s cascade engine records failure events after load redistribution on the synthetic electrical graph and feeds them into resilience metrics for heat-stress scenarios.",
        related: ["load-redistribution", "interdependency", "component-health-index"]
    },
    {
        id: "dc-power-flow",
        term: "DC power flow",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a linearized electrical network model relating active power to voltage angle differences via branch susceptance.",
        definition: "under DC power-flow assumptions, reactive power and resistance are neglected and active power on a branch is P = B θ differences. it is fast and useful for screening loading patterns, not a substitute for full AC analysis.",
        intuition: "a simplified traffic model for real power on lines — good for stress studies, not for detailed voltage control design.",
        equations: [{
            label: "branch flow (schematic)",
            tex: "P_{ij} = B_{ij}(\\theta_i - \\theta_j)"
        }],
        why: "it keeps large scenario sweeps tractable while still coupling demand spikes to line and transformer loading.",
        inWork: "the resilience simulator uses susceptance-based DC power flow on synthetic networks; limitations versus AC power flow are documented explicitly in the electrical model notes.",
        related: ["susceptance", "load-redistribution", "transformer-thermal-model"]
    },
    {
        id: "susceptance",
        term: "susceptance",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the imaginary part of admittance; in DC power-flow models it sets how much active power flows for a given angle difference.",
        definition: "for a branch, susceptance B appears in the linearized relation between voltage angles and active power. higher B means a stiffer electrical connection between buses.",
        intuition: "how ‘conductive’ a line is to power transfer in the simplified angle-based model.",
        why: "it is the main network parameter that shapes loading patterns after demand changes or outages.",
        inWork: "synthetic network configs in the resilience simulator specify branch susceptances used by the DC power-flow solve each time step.",
        related: ["dc-power-flow", "load-redistribution"]
    },
    {
        id: "building-thermal-model",
        term: "building thermal model",
        categories: ["dynamics", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "a lumped dynamic model of indoor temperature under outdoor weather, solar gains, internal gains, and hvac action.",
        definition: "a common single-zone form is an RC energy balance: capacitance times temperature rate equals sum of heat flows (UA to outdoors, solar, internal, hvac). integrated forward in time under scenario weather.",
        intuition: "the building is a thermal bucket that fills and drains with weather and cooling — temperature is the water level.",
        equations: [{
            label: "single-zone rc",
            tex: "C \\frac{dT}{dt} = Q_{internal} + Q_{solar} + UA(T_{out}-T_{in}) - Q_{HVAC}"
        }],
        why: "it converts a heat wave into time-varying cooling demand that stresses the electrical network.",
        inWork: "the simulator’s building module uses this rc formulation with forward euler steps; hvac power is derived from the load and equipment efficiency assumptions.",
        related: ["hvac-load", "synthetic-weather", "coefficient-of-performance"]
    },
    {
        id: "hvac-load",
        term: "HVAC load",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the heating or cooling power required to keep indoor conditions near a setpoint under current gains and outdoor temperature.",
        definition: "hvac load is computed from the thermal balance needed to offset conductive, solar, and internal gains. electrical demand is then inferred using equipment efficiency or coefficient of performance.",
        intuition: "how hard the air conditioner has to work right now — and therefore how hard the grid is asked to supply power.",
        why: "it is the primary coupling variable from weather into electrical stress in heat-focused resilience studies.",
        inWork: "under heat-wave scenarios the resilience simulator’s rising hvac load increases bus demand, transformer loading, and cascade risk on the synthetic network.",
        related: ["building-thermal-model", "coefficient-of-performance", "electrical-demand"]
    },
    {
        id: "coefficient-of-performance",
        term: "coefficient of performance (COP)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the ratio of useful heating or cooling delivered to the electrical work consumed by the equipment.",
        definition: "cop = |Q_useful| / W_electric. higher cop means less electrical demand for the same thermal load. real cop varies with outdoor temperature; simplified models often use a constant or piecewise schedule.",
        intuition: "how many units of cooling you get per unit of electricity you pay for.",
        why: "it scales thermal stress into electrical stress; optimistic cop assumptions understate grid loading in heat waves.",
        inWork: "the resilience simulator converts building thermal load to electrical demand using configured cop/efficiency parameters documented with the thermal model.",
        related: ["hvac-load", "building-thermal-model", "electrical-demand"]
    },
    {
        id: "transformer-thermal-model",
        term: "transformer thermal model",
        categories: ["dynamics", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a dynamic model of oil or hot-spot temperature rise driven by loading, used to estimate aging and failure risk.",
        definition: "typically a first-order lag toward a load-dependent ultimate temperature rise. elevated hot-spot temperature accelerates insulation aging and raises hazard rates in reliability models.",
        intuition: "the transformer is a mass that heats when overloaded and cools slowly — stay hot too long and the insulation ages faster.",
        why: "heat waves raise loading; thermal state is the bridge from demand spikes to long-term damage and short-term failure probability.",
        inWork: "the simulator tracks transformer thermal state each step, applies aging acceleration, updates a health index, and feeds stress-adjusted failure probabilities into the cascade engine.",
        related: ["hot-spot-temperature", "arrhenius-aging", "component-health-index"]
    },
    {
        id: "hot-spot-temperature",
        term: "hot-spot temperature",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the highest local temperature in transformer winding insulation; the usual driver for thermal aging models.",
        definition: "hot-spot temperature is estimated from load, ambient conditions, and thermal time constants. standards-based aging models treat it as the primary stress variable for insulation life.",
        intuition: "the hottest point inside the transformer — where the insulation is most likely to be cooked.",
        why: "average oil temperature alone understates risk; aging and failure models key off the hot spot.",
        inWork: "transformer modules in the resilience simulator evolve a hot-spot (or equivalent) state toward a load-dependent target and use it for aging and hazard calculations.",
        related: ["transformer-thermal-model", "arrhenius-aging"]
    },
    {
        id: "arrhenius-aging",
        term: "Arrhenius aging",
        categories: ["eng-method", "math"],
        status: "used",
        level: "advanced",
        short: "an exponential temperature dependence used to accelerate insulation aging relative to a reference temperature.",
        definition: "aging acceleration factors of the form exp(a (1/T_ref − 1/T)) increase cumulative life consumption when hot-spot temperature exceeds the reference. accumulated aging reduces remaining life or health index.",
        intuition: "every ten-ish degrees hotter, chemical degradation roughly doubles — heat is not linear in how much life it burns.",
        why: "it connects short heat-wave overloads to permanent damage, not only instantaneous trips.",
        inWork: "the resilience simulator applies arrhenius-style acceleration to transformer aging and folds the result into health-index decline over multi-day scenarios.",
        related: ["hot-spot-temperature", "transformer-thermal-model", "component-health-index"]
    },
    {
        id: "component-health-index",
        term: "component health index",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a scalar summary of remaining condition for an asset, reduced by accumulated stress and aging.",
        definition: "health index typically starts near 1 (or 100) and declines with thermal aging, overload events, or other damage proxies. failure probability models often increase as health falls.",
        intuition: "a fuel gauge for how worn the asset is — not a full inspection report, but a usable state variable.",
        why: "it lets multi-day simulations carry memory of past stress into later failure risk.",
        inWork: "transformers and selected components in the resilience simulator expose a health index updated from aging models and consulted by the stochastic failure layer.",
        related: ["arrhenius-aging", "stochastic-failure", "cascading-failure"]
    },
    {
        id: "stochastic-failure",
        term: "stochastic failure",
        categories: ["eng-method", "math"],
        status: "used",
        level: "intermediate",
        short: "random component outage draws whose probability depends on stress, health, or time — not a fixed schedule.",
        definition: "interval failure probability may use exponential or weibull baseline hazards modified by loading or health. seeded random draws decide whether a component fails in a time step.",
        intuition: "the asset does not always die at the same load; stressed units are more likely to fail, but luck still plays a role.",
        why: "resilience studies need uncertainty across runs, not only deterministic worst-case trips.",
        inWork: "the simulator evaluates stress-adjusted failure probabilities each step with a scenario seed so cascade ensembles are reproducible.",
        related: ["component-health-index", "weibull-hazard", "cascading-failure"]
    },
    {
        id: "weibull-hazard",
        term: "Weibull hazard",
        categories: ["math", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a failure-rate model with shape and scale parameters that can represent infant mortality, useful life, or wear-out.",
        definition: "the weibull hazard function h(t) = (k/λ)(t/λ)^{k−1} supports increasing failure rates (k > 1) suitable for aging equipment. stress multipliers can scale the hazard in a simulation step.",
        intuition: "a flexible ‘likelihood of dying now’ curve that can get steeper as equipment wears out.",
        why: "exponential lifetimes alone cannot express wear-out; weibull is a standard next step in reliability modeling.",
        inWork: "reliability helpers in the resilience simulator include weibull and exponential closed forms for interval failure probability under stress adjustments.",
        related: ["stochastic-failure", "component-health-index"]
    },
    {
        id: "synthetic-weather",
        term: "synthetic weather",
        categories: ["eng-method", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "generated outdoor temperature and related environmental series used as forcing for infrastructure models.",
        definition: "synthetic weather combines seasonal baselines, diurnal cycles, anomaly offsets (e.g. heat-wave increments), and noise. it is not a forecast for a real city; it is a controllable experimental input.",
        intuition: "a fake but structured outdoor thermometer trace you can turn into a mild day or a brutal multi-day heat event.",
        why: "real historical weather couples experiments to one place and year; synthetic series keep factors separable.",
        inWork: "the environmental engine drives building thermal models in the resilience simulator for baseline, heat-wave, and extreme-heat scenarios.",
        related: ["heat-wave-scenario", "building-thermal-model", "environmental-stress"]
    },
    {
        id: "heat-wave-scenario",
        term: "heat-wave scenario",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "a configured multi-day run with elevated outdoor temperatures used to stress cooling demand and electrical assets.",
        definition: "a heat-wave scenario sets duration, temperature anomaly, and optional coincident demand factors. results are compared against a baseline scenario on the same network and seeds where applicable.",
        intuition: "press the ‘make it dangerously hot for several days’ button and watch the coupled models respond.",
        why: "it is the primary experimental lever for climate-stress resilience studies in this codebase.",
        inWork: "cli scenarios such as heat_wave and extreme_heat are first-class runs in the resilience simulator and feed the compare command’s metric table.",
        related: ["synthetic-weather", "resilience-curve", "intervention-analysis"]
    },
    {
        id: "load-redistribution",
        term: "load redistribution",
        categories: ["eng-method", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "the reallocation of electrical demand onto remaining in-service branches and transformers after an outage.",
        definition: "when a component fails, the network topology or availability mask updates and power flow is resolved again. surviving assets may see higher loading, elevating thermal state and failure probability.",
        intuition: "the traffic has to go somewhere — close one road and the next ones jam.",
        why: "redistribution is the mechanical link between a single failure and a cascade.",
        inWork: "after each stochastic or threshold failure, the resilience simulator resolves DC power flow on the reduced network and updates transformer loading for the next thermal step.",
        related: ["cascading-failure", "dc-power-flow", "transformer-thermal-model"]
    },
    {
        id: "interdependency",
        term: "interdependency",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a structural or operational coupling where stress or failure in one infrastructure layer changes conditions in another.",
        definition: "examples include thermal demand driving electrical load, electrical outages disabling cooling, or water system constraints affecting generation. models may be one-way or feedback couplings.",
        intuition: "the systems are wired into each other — pull one thread and another tightens.",
        why: "single-sector analysis misses the failure modes that matter in real heat emergencies.",
        inWork: "the resilience simulator’s core story is interdependency among weather, buildings, electrical networks, and transformers on synthetic data.",
        related: ["cascading-failure", "hvac-load", "environmental-stress"]
    },
    {
        id: "environmental-stress",
        term: "environmental stress",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "external climatic or weather forcing that pushes infrastructure outside normal operating envelopes.",
        definition: "in this project environmental stress is primarily elevated outdoor temperature and associated cooling demand, represented through synthetic weather scenarios rather than location-specific climate projections.",
        intuition: "the weather turning the dial past what the system was sized for.",
        why: "it is the initiating disturbance for the resilience experiments; without a clear stress definition, metrics are uninterpretable.",
        inWork: "scenario configs define environmental stress profiles that drive the thermal and electrical chain in the climate infrastructure resilience simulator.",
        related: ["synthetic-weather", "heat-wave-scenario", "resilience-curve"]
    },
    {
        id: "recovery-time",
        term: "recovery time",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "the time from minimum performance (or from disruption onset) until performance returns above a defined recovery threshold.",
        definition: "recovery time is read from the resilience curve once a threshold such as 90% or 95% of pre-event performance is reattached. definition details must be fixed before comparing scenarios.",
        intuition: "how long the lights and cooling stay degraded before the system is ‘back’ by your chosen standard.",
        why: "minimum performance alone ignores whether a system bounces back in hours or days.",
        inWork: "the resilience simulator reports recovery time alongside minimum performance and auc loss for each scenario export.",
        related: ["resilience-curve", "performance-loss"]
    },
    {
        id: "performance-loss",
        term: "performance loss",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "intermediate",
        short: "integrated deficit of system performance over time, often the area between the resilience curve and full performance.",
        definition: "auc-style performance loss accumulates (1 − p(t)) over the event window. it penalizes both deep drops and slow recovery.",
        intuition: "not only how far the system fell, but how long it stayed down — the area of the scar on the curve.",
        why: "two scenarios with the same minimum can differ dramatically in total unmet service.",
        inWork: "scenario comparison in the resilience simulator uses area-under-curve loss as a primary ranking metric next to min performance and recovery time.",
        related: ["resilience-curve", "recovery-time"]
    },
    {
        id: "intervention-analysis",
        term: "intervention analysis",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "intermediate",
        short: "re-running the same stress scenario with a design or operational change to measure resilience metric improvement.",
        definition: "interventions may include transformer upgrades, efficiency improvements, storage, or maintenance that resets health. the evaluation compares resilience curves against an unchanged baseline under identical weather seeds when possible.",
        intuition: "change one lever, repeat the heat wave, see if the cascade shrinks.",
        why: "resilience work is only actionable if you can score candidate fixes, not only describe failures.",
        inWork: "the resilience simulator supports intervention-oriented experiment configs and scenario comparison so upgrades can be scored on the same metrics as the baseline heat-wave runs.",
        related: ["heat-wave-scenario", "resilience-curve", "component-health-index"]
    },
    {
        id: "electrical-demand",
        term: "electrical demand",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the active power drawn at network buses, including loads inferred from building hvac and other configured consumers.",
        definition: "demand time series are boundary conditions for power flow. in coupled heat studies a large fraction of peak demand may be cooling load derived from the building thermal model.",
        intuition: "what the grid is being asked to deliver right now.",
        why: "it is the quantitative handoff from thermal models to electrical stress and transformer loading.",
        inWork: "the resilience simulator aggregates building-derived hvac electrical demand into bus loads before each DC power-flow solve.",
        related: ["hvac-load", "dc-power-flow", "coefficient-of-performance"]
    },
    // ========== COMPUTATIONAL MECHANICS ENGINE ==========
    {
        id: "quad4-element",
        term: "Quad4 element",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a four-node bilinear quadrilateral finite element used for 2-d continuum problems.",
        definition: "quad4 interpolates displacement with bilinear shape functions in a parent (ξ, η) domain and maps to physical coordinates through an isoparametric transformation. it is the workhorse element for plane stress and plane strain demos in educational fea codes.",
        intuition: "a four-cornered patch that can stretch and shear; every node carries displacement dofs that blend smoothly inside the element.",
        why: "it is simple enough to implement and verify fully, yet rich enough to expose jacobian mapping, b-matrix construction, and quadrature issues.",
        inWork: "the computational mechanics engine’s primary continuum element is quad4 under plane stress; cantilever and patch tests assemble global systems from these elements.",
        related: ["isoparametric-mapping", "b-matrix", "gauss-legendre-quadrature", "shape-function"]
    },
    {
        id: "isoparametric-mapping",
        term: "isoparametric mapping",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "using the same shape functions to map both geometry and field variables from a parent element to the physical element.",
        definition: "geometry x(ξ) and displacement u(ξ) are interpolated with identical N_i. derivatives needed for strain then involve the jacobian of the geometric map.",
        intuition: "one recipe warps the perfect square into the real element shape and also blends the nodal unknowns.",
        why: "it lets a single parent-element integration rule serve arbitrarily shaped quads (within quality limits).",
        inWork: "quad4 routines in the computational mechanics engine evaluate the geometric jacobian at each gauss point before building the b-matrix.",
        related: ["quad4-element", "jacobian-determinant", "b-matrix"]
    },
    {
        id: "b-matrix",
        term: "B-matrix",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the strain–displacement matrix that maps nodal displacements to strain components at a point inside an element.",
        definition: "ε = B d^e, where d^e collects element nodal dofs. B is built from shape-function derivatives in physical coordinates after the isoparametric transform.",
        intuition: "the translator from ‘how the nodes moved’ to ‘how the material stretched’ at a gauss point.",
        why: "element stiffness and internal force both depend on B; bugs here corrupt every stress plot downstream.",
        inWork: "the computational mechanics engine forms B at each quadrature point for linear elastic and nonlinear constitutive evaluations.",
        related: ["quad4-element", "voigt-notation", "stiffness-matrix"]
    },
    {
        id: "voigt-notation",
        term: "Voigt notation",
        categories: ["comp-mech", "math"],
        status: "used",
        level: "intermediate",
        short: "a compact vector storage of symmetric stress and strain tensors used in continuum finite-element implementations.",
        definition: "symmetric 2-d or 3-d tensors are packed into vectors (e.g. [σ_xx, σ_yy, σ_xy] in plane stress) so constitutive laws and b-matrices stay matrix–vector operations.",
        intuition: "fold the stress triangle into a column so linear algebra libraries stay happy.",
        why: "almost every practical solid-mechanics code speaks voigt; mixing tensor and voigt layouts is a classic source of shear-factor bugs.",
        inWork: "elasticity and plasticity modules in the computational mechanics engine store stress/strain in voigt form consistent with the b-matrix ordering.",
        related: ["b-matrix", "linear-isotropic-elasticity", "constitutive-model"]
    },
    {
        id: "gauss-legendre-quadrature",
        term: "Gauss–Legendre quadrature",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a numerical integration rule that samples integrands at optimal parent-element points with precise weights.",
        definition: "for polynomial integrands up to a known degree, n-point gauss–legendre rules integrate exactly on [−1, 1]. in fem they approximate element integrals of Bᵀ C B det(J).",
        intuition: "pick a few smart spots inside the element, weigh them, and get the integral without summing a million tiny squares.",
        why: "element stiffness and residual integrals are the cost center of fea; quadrature accuracy vs cost is a core trade-off.",
        inWork: "quad4 integration in the computational mechanics engine uses gauss–legendre points in the parent domain; tests check exact integration of low-order polynomials.",
        related: ["quad4-element", "isoparametric-mapping", "stiffness-matrix"]
    },
    {
        id: "linear-isotropic-elasticity",
        term: "linear isotropic elasticity",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "hookean material response with two constants (e.g. e and ν) and a linear stress–strain map under small strains.",
        definition: "σ = C ε with an isotropic stiffness C built from young’s modulus and poisson’s ratio (or λ, μ). valid only under small-strain kinematics.",
        intuition: "push proportionally, get proportional stress back, same in every direction.",
        why: "it is the default constitutive model for linear static cantilever and patch-test verification.",
        inWork: "the computational mechanics engine’s primary linear static path uses isotropic elasticity in plane stress for the cantilever demo and mesh-convergence experiments.",
        related: ["small-strain-kinematics", "voigt-notation", "linear-static-analysis"]
    },
    {
        id: "small-strain-kinematics",
        term: "small-strain kinematics",
        categories: ["comp-mech"],
        status: "used",
        level: "foundational",
        short: "the linearized strain measure ε = (∇u + ∇uᵀ)/2 used when displacements and rotations stay small.",
        definition: "higher-order terms in the deformation gradient are neglected. geometric nonlinearity and large rotations are outside this assumption.",
        intuition: "if nothing moves very far or twists hard, the simple average of displacement gradients is good enough for strain.",
        why: "stating the kinematics prevents over-claiming when demos look like large deflection but the math is still linear.",
        inWork: "linear static analysis in the computational mechanics engine is documented as small-strain; hyperelastic modules use finite-strain measures instead.",
        related: ["linear-isotropic-elasticity", "linear-static-analysis", "neo-hookean"]
    },
    {
        id: "linear-static-analysis",
        term: "linear static analysis",
        categories: ["comp-mech", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a single solve of Ku = f under linear kinematics and linear constitutive response with no time dependence.",
        definition: "after assembly and boundary-condition reduction, one sparse linear solve yields displacements; stresses follow from constitutive evaluation at quadrature points.",
        intuition: "build the stiffness, apply loads and supports, solve once, plot deflection and stress.",
        why: "it is the verification backbone for mesh, element, and assembly correctness before nonlinearity is introduced.",
        inWork: "the default cantilever workflow in the computational mechanics engine is linear static plane-stress analysis with comparison notes to euler–bernoulli beam theory.",
        related: ["linear-isotropic-elasticity", "stiffness-matrix", "verification"]
    },
    {
        id: "neo-hookean",
        term: "Neo-Hookean",
        categories: ["comp-mech"],
        status: "used",
        level: "advanced",
        short: "a hyperelastic constitutive model defined by a strain-energy function of the deformation invariants, suited to large elastic strains.",
        definition: "stress is derived from a strain-energy W(I₁, J) rather than a fixed small-strain modulus. the model remains elastic and isotropic but allows finite deformation.",
        intuition: "rubber-like material: stretch a lot, store energy in a potential, get stress from the potential’s slope.",
        why: "it is the standard first step beyond linear elasticity into finite-strain continuum mechanics.",
        inWork: "the computational mechanics engine implements neo-hookean strain energy and stress measures under the hyperelasticity module with explicit limitation notes.",
        related: ["hyperelasticity", "strain-energy-density", "small-strain-kinematics"]
    },
    {
        id: "hyperelasticity",
        term: "hyperelasticity",
        categories: ["comp-mech"],
        status: "used",
        level: "advanced",
        short: "elastic material modeling where stress derives from a strain-energy density function of the deformation.",
        definition: "rather than prescribing σ(ε) directly, one defines W(F) or W(C); first and second piola–kirchhoff or cauchy stresses follow from derivatives of W. path independence of elastic work is built in.",
        intuition: "the material is a perfect energy sponge — load and unload along the same energy landscape.",
        why: "finite-strain elasticity needs a potential-based structure to stay thermodynamically clean.",
        inWork: "hyperelasticity docs and neo-hookean code paths in the computational mechanics engine sit beside the linear elastic path for teaching contrast.",
        related: ["neo-hookean", "strain-energy-density"]
    },
    {
        id: "strain-energy-density",
        term: "strain energy density",
        categories: ["comp-mech", "math"],
        status: "used",
        level: "intermediate",
        short: "energy stored per unit reference volume as a function of deformation; the potential behind hyperelastic stress.",
        definition: "W = W(F) or W(C, …). spatial or material stress tensors are obtained by differentiating W with respect to the chosen deformation measure.",
        intuition: "how much elastic energy is packed into a tiny piece of material at a given stretch.",
        why: "without a clear W, finite-strain stress updates are easy to get thermodynamically wrong.",
        inWork: "neo-hookean implementation in the computational mechanics engine starts from W and derives stress measures used in residual evaluation.",
        related: ["hyperelasticity", "neo-hookean"]
    },
    {
        id: "j2-plasticity",
        term: "J2 plasticity",
        categories: ["comp-mech"],
        status: "used",
        level: "advanced",
        short: "pressure-insensitive metal plasticity based on the von mises (j2) yield criterion and associative flow.",
        definition: "yielding occurs when the deviatoric stress reaches a yield stress in the von mises sense. plastic strain increments follow the normal to the yield surface; isotropic hardening may raise the yield stress with accumulated plastic strain.",
        intuition: "metals care about shear-driven distortion, not pure pressure — squeeze equally from all sides and they do not yield.",
        why: "it is the classic continuum plasticity model for ductile metals and the usual teaching path into return mapping.",
        inWork: "the computational mechanics engine includes a simplified j2 model with isotropic hardening and a return-mapping stress update for educational nonlinear demos.",
        related: ["return-mapping", "yield-surface", "von-mises-stress"]
    },
    {
        id: "return-mapping",
        term: "return mapping",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the algorithmic projection of a trial elastic stress state back onto the yield surface during a plastic step.",
        definition: "a predictor step assumes elastic response; if the trial state lies outside the yield surface, a corrector solves for plastic strain increment and updated stress that satisfy consistency. backward-euler closest-point projection is common for j2.",
        intuition: "you aimed outside the allowed stress set; the algorithm pulls the stress back to the boundary along a consistent path.",
        why: "without a stable return map, plastic constitutive integration drifts or fails to converge inside newton iterations.",
        inWork: "j2 plasticity in the computational mechanics engine uses a return-mapping update; docs note the educational simplification versus production continuum codes.",
        related: ["j2-plasticity", "yield-surface", "newton-raphson"]
    },
    {
        id: "yield-surface",
        term: "yield surface",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the boundary in stress space separating elastic response from plastic flow.",
        definition: "f(σ, q) = 0 defines the surface; f < 0 is elastic, f = 0 with loading is plastic. for j2 plasticity the surface is a cylinder in principal-stress space (von mises).",
        intuition: "a fence in stress space — inside you bounce elastically; on the fence you can slide plastically.",
        why: "plasticity algorithms are geometric operations on this surface (projection, consistency).",
        inWork: "return mapping in the computational mechanics engine enforces consistency with the j2 yield surface after each plastic trial step.",
        related: ["j2-plasticity", "return-mapping", "von-mises-stress"]
    },
    {
        id: "von-mises-stress",
        term: "von Mises stress",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a scalar equivalent stress derived from the deviatoric stress tensor; the workhorse yield measure for j2 plasticity.",
        definition: "σ̄ = √(3/2) ‖s‖ where s is the stress deviator. it equals the uniaxial stress that produces the same distortional energy.",
        intuition: "one number that says how hard the material is being sheared in an average sense.",
        why: "engineers plot it constantly; plasticity models use it as the yield argument.",
        inWork: "post-processing and j2 checks in the computational mechanics engine report von mises stress from recovered gauss-point stresses.",
        related: ["j2-plasticity", "yield-surface", "stress-recovery"]
    },
    {
        id: "stress-recovery",
        term: "stress recovery",
        categories: ["comp-mech", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "computing stress (and strain) at quadrature points or nodes after the global displacement solve.",
        definition: "from nodal displacements, element kinematics produce strain at gauss points; the constitutive model returns stress. optional smoothing projects values to nodes for plotting.",
        intuition: "the solver only knew displacements globally — recovery asks each element what stress that motion caused.",
        why: "engineering decisions use stress and failure indices, not raw dof vectors.",
        inWork: "after linear or nonlinear solves, the computational mechanics engine recovers gauss-point stress/strain for reports and cantilever verification plots.",
        related: ["von-mises-stress", "linear-static-analysis", "b-matrix"]
    },
    {
        id: "partition-of-unity",
        term: "partition of unity",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the requirement that shape functions sum to one at every point in the element, enabling exact representation of rigid translation.",
        definition: "Σ N_i(ξ) = 1. together with completeness of the basis, it underpins convergence of displacement-based finite elements for continuum problems.",
        intuition: "if every node moves the same amount, the interior must move exactly that amount — no artificial stretch from the basis.",
        why: "unit tests on shape functions catch interpolation bugs long before a full solve looks wrong.",
        inWork: "the computational mechanics engine’s element unit tests assert partition of unity and polynomial reproduction for quad4 shape functions.",
        related: ["quad4-element", "shape-function", "verification"]
    },
    {
        id: "mesh-quality-metric",
        term: "mesh quality metric",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a scalar score for element shape (jacobian positivity, aspect ratio, skewness) that flags unreliable geometry.",
        definition: "common checks include minimum jacobian determinant, aspect ratio bounds, and corner-angle limits. poor elements degrade conditioning and stress accuracy even when the solver converges.",
        intuition: "a grade for whether each element looks like a healthy parallelogram or a crushed kite.",
        why: "garbage elements produce garbage stresses; quality checks belong in the pipeline, not only in mesh GUI folklore.",
        inWork: "the computational mechanics engine reports jacobian and aspect-ratio based mesh quality before solves and documents thresholds in mesh-quality notes.",
        related: ["quad4-element", "isoparametric-mapping", "verification"]
    },
    {
        id: "consistent-tangent",
        term: "consistent tangent",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the algorithmic derivative of the integrated constitutive update with respect to strain, used for quadratic newton convergence.",
        definition: "not merely the continuum continuum modulus, but dσ_{n+1}/dε_{n+1} of the discrete return-mapping (or hyperelastic) update. mismatched tangents slow or stall newton–raphson.",
        intuition: "the solver needs the slope of what the material routine actually did last iteration, not an idealized textbook slope.",
        why: "nonlinear fem performance hinges on this derivative as much as on the residual itself.",
        inWork: "nonlinear solver infrastructure in the computational mechanics engine is built to accept constitutive tangents; plasticity docs call out consistent tangent importance even in the simplified j2 path.",
        related: ["return-mapping", "newton-raphson", "j2-plasticity"]
    },
    // ========== ORDERFLOW CONTINUUM LAB ==========
    {
        id: "limit-order-book",
        term: "limit order book (LOB)",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "the exchange data structure of resting buy and sell limit orders, ordered by price–time priority.",
        definition: "a lob stores bids and asks at discrete price levels. incoming marketable orders match against the opposite side; non-marketable limits rest in the book. the top of book and depth profile define instantaneous liquidity.",
        intuition: "a sorted stack of buy offers and sell offers waiting to trade — best price wins, then earliest order.",
        why: "it is the discrete source of truth for matching in any microstructure simulator.",
        inWork: "orderflow continuum lab’s lock-free lob engine is the discrete core; continuum fields are projections from book state and recent order-flow statistics, not a replacement for matching.",
        related: ["price-time-priority", "order-flow", "book-depth"]
    },
    {
        id: "price-time-priority",
        term: "price–time priority",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "matching rule that fills better prices first, and at the same price the earlier order first.",
        definition: "among resting orders, the best price level is exhausted before worse levels; within a level, fifo (or equivalent) by arrival time determines fill order.",
        intuition: "better price beats worse price; if tied, who got there first.",
        why: "changing priority rules changes queue dynamics and any continuum projection of “liquidity stress.”",
        inWork: "the ofcl discrete engine enforces price–time priority so continuum comparisons stay against a standard exchange-style baseline.",
        related: ["limit-order-book", "aggressive-order"]
    },
    {
        id: "order-flow",
        term: "order flow",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the stream of new orders, cancels, and trades that continuously reshape the book.",
        definition: "order flow includes limit additions, cancellations, replacements, and marketable orders that generate trades. intensity, imbalance, and cancellation rate are macroscopic summaries of that stream.",
        intuition: "the traffic of messages hitting the exchange — not just the static picture of who is resting.",
        why: "pressure and stress fields in a continuum formulation are driven by flow statistics, not only standing depth.",
        inWork: "ofcl maps aggressive intensity, depth, and cancel rates into an order-flow pressure field on a price-parameterized continuum.",
        related: ["order-flow-pressure", "aggressive-order", "limit-order-book"]
    },
    {
        id: "order-flow-pressure",
        term: "order-flow pressure",
        categories: ["eng-method", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "a scalar field on price space combining aggressive intensity, standing depth, and cancellation activity.",
        definition: "a model form is p(x,t) = α I(x,t) + β D(x,t) + γ C(x,t) with I intensity, D depth, and C cancel rate at price coordinate x. coefficients are experimental parameters, not market “truth.”",
        intuition: "how hard the market is “pushing” on a price region — heavy aggression and thin depth raise pressure.",
        why: "it is the bridge from discrete events to a continuum quantity the sph/fem layer can evolve.",
        inWork: "ofcl computes order-flow pressure from lob snapshots and recent event stats, then feeds it into the continuum solver and visualization overlays.",
        related: ["order-flow", "liquidity-stress", "book-depth"]
    },
    {
        id: "liquidity-stress",
        term: "liquidity stress",
        categories: ["comp-mech", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a tensor (or derived scalar) describing imbalance gradients and deformation-like response of the liquidity surface.",
        definition: "constructed from spatial gradients of imbalance or depth and evolved with a constitutive update inspired by continuum stress–strain relations. it is an analogy model for research, not a claim that markets are elastic solids.",
        intuition: "where the liquidity “surface” is being stretched or sheared by one-sided flow.",
        why: "lets adaptive refinement and visualization target regions of structural stress in the book, not only top-of-book quotes.",
        inWork: "ofcl’s continuum layer carries liquidity stress tensors updated from order-flow velocity and pressure gradients; residual checks compare continuum depth to discrete depth.",
        related: ["order-flow-pressure", "sph-liquidity", "continuum-coupling"]
    },
    {
        id: "book-depth",
        term: "book depth",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "resting size available at each price level on the bid and ask sides.",
        definition: "depth profiles are the discrete occupancy of the lob. continuum reconstructions try to match these profiles in a weak or residual sense after field updates.",
        intuition: "how much size is waiting at each tick — the shape of the liquidity wall.",
        why: "fidelity metrics need a ground-truth depth the continuum layer is not allowed to silently rewrite.",
        inWork: "ofcl reports residuals between discrete book depth and continuum-reconstructed depth as a primary coupling-quality score.",
        related: ["limit-order-book", "order-flow-pressure", "coupling-residual"]
    },
    {
        id: "aggressive-order",
        term: "aggressive order",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "an order that crosses the spread and immediately matches against resting liquidity.",
        definition: "market orders and marketable limits consume standing depth, generate trades, and contribute strongly to order-flow intensity on the touched price region.",
        intuition: "the order that doesn’t wait — it hits what’s already there.",
        why: "aggression is the main driver of short-term pressure spikes in the continuum map.",
        inWork: "intensity term I(x,t) in ofcl’s pressure model is dominated by aggressive flow near the touch and recently traded levels.",
        related: ["order-flow", "order-flow-pressure", "price-time-priority"]
    },
    {
        id: "lock-free-lob",
        term: "lock-free LOB",
        categories: ["soft-eng"],
        status: "used",
        level: "advanced",
        short: "a limit-order-book implementation that coordinates concurrent readers/writers without mutual-exclusion locks on the hot path.",
        definition: "uses atomic operations, careful memory ordering, and concurrent-friendly structures so matching threads avoid lock contention. correctness under concurrent cancel/replace is the hard part.",
        intuition: "many hands on the book at once without a single big padlock freezing everyone.",
        why: "nanosecond-oriented sims die if every event takes a mutex.",
        inWork: "ofcl’s discrete engine is designed as a lock-free multi-threaded lob; tests stress concurrent cancel and replace paths before continuum coupling is trusted.",
        related: ["limit-order-book", "matching-latency", "determinism"]
    },
    {
        id: "matching-latency",
        term: "matching latency",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "time from order arrival at the model boundary to match acknowledgment, including network, matching-engine, and queue components.",
        definition: "often decomposed as L = L_network + L_ME + L_queue with stochastic draws (e.g. log-normal). co-location reduces the network term for privileged participants in experiments.",
        intuition: "how long the message sits in line before the book actually reacts.",
        why: "latency noise changes effective priority and must be seeded for reproducible ensembles.",
        inWork: "ofcl’s latency module injects configurable delay distributions; metrics report latency percentiles alongside throughput.",
        related: ["co-location", "lock-free-lob", "determinism"]
    },
    {
        id: "co-location",
        term: "co-location",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "placing a trading system in the same data center as the exchange matching engine to cut network latency.",
        definition: "in simulation, co-location is modeled as a reduced network-latency component for selected agents compared with remote participants.",
        intuition: "sitting next to the matching engine instead of across the country.",
        why: "it is a first-order experimental factor when studying fairness and latency distributions.",
        inWork: "ofcl scenarios can assign co-located vs remote latency profiles when generating participant delays.",
        related: ["matching-latency", "order-flow"]
    },
    {
        id: "sph-liquidity",
        term: "SPH liquidity solver",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "smoothed-particle hydrodynamics applied to particles that carry liquidity mass, pressure, and stress on a price-parameterized domain.",
        definition: "kernel interpolation turns particle states into continuum fields. particles move or reweight under order-flow velocity and constitutive updates. it is an analogy solver for research visualization and residual studies.",
        intuition: "liquidity as a cloud of particles that push on each other — denser where the book is thick.",
        why: "sph handles irregular “geometry” on price space without a fixed grid, which fits adaptive focus near the touch.",
        inWork: "sph is the primary continuum backend in ofcl; fem on an adaptive mesh is the experimental alternative path.",
        related: ["liquidity-stress", "adaptive-liquidity-mesh", "continuum-coupling"]
    },
    {
        id: "adaptive-liquidity-mesh",
        term: "adaptive liquidity mesh",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "dynamic refinement of the continuum discretization where pressure or stress gradients exceed thresholds.",
        definition: "refine when ‖∇p‖ or ‖σ‖ exceed thresholds; coarsen under hysteresis when both fall. concentrates resolution near imbalance shocks without globally refining the whole price domain.",
        intuition: "zoom the mesh where the book is being torn at, leave quiet wings coarse.",
        why: "uniform fine grids waste compute far from the touch; adaptation targets coupling residuals where they matter.",
        inWork: "ofcl continuum experiments log refinement events and mesh size vs residual curves under stress spikes.",
        related: ["order-flow-pressure", "liquidity-stress", "sph-liquidity"]
    },
    {
        id: "continuum-coupling",
        term: "continuum coupling",
        categories: ["eng-method", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "periodic or event-batched update of continuum fields from discrete lob snapshots and recent order-flow statistics.",
        definition: "the discrete lob remains authoritative for matching. the continuum layer is advanced on a schedule using projected pressure/stress drivers; residuals measure disagreement with discrete depth.",
        intuition: "the book is the law; the continuum is a smoothed weather map updated from the law, not the other way around.",
        why: "without a clear coupling contract, the hybrid either double-counts dynamics or drifts from exchange semantics.",
        inWork: "ofcl documents coupling frequency, projection operators, and residual definitions in experiment configs so discrete vs hybrid runs are comparable.",
        related: ["coupling-residual", "limit-order-book", "order-flow-pressure"]
    },
    {
        id: "coupling-residual",
        term: "coupling residual",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a quantitative mismatch between discrete book depth (or related observables) and continuum-reconstructed fields.",
        definition: "typically an L2 or level-wise absolute difference between discrete depth profiles and continuum depth estimates after a coupling step. used as fidelity score, not as a trading signal.",
        intuition: "how wrong the smooth map is relative to the real shelf of orders.",
        why: "it is the honest metric for whether the continuum layer tracks the lob or invents its own world.",
        inWork: "ofcl experiment reports track coupling residuals alongside latency and throughput so hybrid cost is judged against fidelity.",
        related: ["continuum-coupling", "book-depth", "sph-liquidity"]
    },
    {
        id: "determinism",
        term: "determinism (simulation)",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "re-running the same config and seeds yields the same event sequence and metrics within documented tolerances.",
        definition: "requires seeded rngs for latency and optional stochastic order generators, stable ordering of concurrent event handling, and serialized logging of configuration snapshots.",
        intuition: "press play twice, get the same movie — or know exactly which knobs are allowed to change.",
        why: "microstructure experiments are useless for comparison if noise is unreproducible.",
        inWork: "ofcl emphasizes seeded runs, config snapshots, and determinism checks in the metrics/reporting path.",
        related: ["matching-latency", "lock-free-lob", "coupling-residual"]
    },
    {
        id: "market-microstructure",
        term: "market microstructure",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the study of how exchange rules, order types, and latency shape price formation and liquidity at fine time scales.",
        definition: "covers lob dynamics, spread, depth, order flow, adverse selection, and matching-engine mechanics — typically far below daily returns analysis.",
        intuition: "the physics of the order book, not the economics of next quarter’s earnings.",
        why: "ofcl’s research question lives here: does a continuum analogy help reason about microstructure fields without breaking discrete semantics?",
        inWork: "the entire orderflow continuum lab is framed as a microstructure research instrument with explicit non-claims about trading profitability.",
        related: ["limit-order-book", "order-flow", "matching-latency"]
    },
    {
        id: "tick-resolution",
        term: "tick / nanosecond resolution",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "event timestamps and engine clocks fine enough to order messages at nanosecond scale inside the simulator.",
        definition: "synthetic or replayed events carry high-resolution timestamps; the matching loop processes them in timestamp order (with latency offsets applied). wall-clock realtime is optional and separate from simulated time.",
        intuition: "the sim’s stopwatch ticks in billionths so two messages a microsecond apart still have a defined order.",
        why: "coarse clocks erase the priority races the latency model is trying to study.",
        inWork: "ofcl’s discrete engine targets nanosecond-resolution event processing for research scenarios and latency experiments.",
        related: ["matching-latency", "limit-order-book", "determinism"]
    },
    {
        id: "liquidity-surface",
        term: "liquidity surface",
        categories: ["eng-method", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "a continuum view of available size across price, treated as a one-dimensional medium parameterized by price.",
        definition: "instead of only discrete levels, the surface is a field representation of depth/liquidity used for pressure, stress, and visualization. discrete levels remain authoritative for matching.",
        intuition: "the book’s depth histogram turned into a smooth landscape you can take gradients on.",
        why: "continuum operators (grad, div, constitutive updates) need a field domain; price is the natural coordinate.",
        inWork: "ofcl builds liquidity surfaces from lob snapshots for sph/fem evolution and stress overlays in the visualization path.",
        related: ["book-depth", "order-flow-pressure", "liquidity-stress"]
    },
    // ========== ADAPTIVE MESH MONTE CARLO ENGINE ==========
    {
        id: "path-dependent-derivative",
        term: "path-dependent derivative",
        categories: ["eng-method", "math"],
        status: "used",
        level: "intermediate",
        short: "an option or contract whose payoff depends on the trajectory of the underlying, not only the terminal value.",
        definition: "payoffs may involve averages (asian), extremes (lookback), barriers, occupation times, variance, or multi-asset path conditions. pricing usually requires simulation of the full path measure rather than a closed terminal formula.",
        intuition: "the whole road trip matters, not just where you parked at the end.",
        why: "path dependence is why naive terminal monte carlo is not enough and why temporal discretization error becomes first-class.",
        inWork: "the adaptive mesh monte carlo engine targets asian, barrier, lookback, basket, and related path-dependent payoffs under configurable stochastic dynamics.",
        related: ["monte-carlo-pricing", "barrier-payoff", "asian-payoff"]
    },
    {
        id: "monte-carlo-pricing",
        term: "Monte Carlo pricing",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "estimating a derivative price as the discounted sample mean of simulated payoffs under a risk-neutral (or chosen) measure.",
        definition: "paths are generated from the model SDE; the payoff is evaluated on each path; the estimator is the average of discounted payoffs with a standard error from the sample variance.",
        intuition: "simulate many possible futures, average the outcomes, scale by discounting.",
        why: "it is the default numerical method when payoffs or dynamics lack closed forms.",
        inWork: "ammc’s core loop is path generation → payoff → aggregation with confidence intervals and an explicit split between statistical and discretization error.",
        related: ["standard-error", "variance-reduction", "error-budget"]
    },
    {
        id: "adaptive-path-refinement",
        term: "adaptive path refinement",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "locally refining spatial or temporal discretization along simulated paths where residual or goal-oriented indicators are large.",
        definition: "instead of a uniform time grid or fixed state mesh, steps or nodes are added where local error indicators (and optionally quantity-of-interest weights) suggest the payoff or greek is sensitive.",
        intuition: "spend resolution near the barrier or the kink, not on the quiet stretches of the path.",
        why: "uniform fine grids are expensive; adaptation aims at a tolerance with less work — experiments may still show negative results.",
        inWork: "ammc implements residual-driven spatial/temporal refinement inspired by fea error estimation, documented as research indicators rather than rigorous a-posteriori bounds.",
        related: ["goal-oriented-indicator", "local-residual", "error-budget"]
    },
    {
        id: "goal-oriented-indicator",
        term: "goal-oriented indicator",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "an error indicator weighted toward a quantity of interest (price or a greek) rather than a generic residual norm.",
        definition: "refinement prioritizes degrees of freedom that most affect the target functional. a full dual-weighted residual adjoint is ideal; simplified indicators are often used in research codes and must be labeled as such.",
        intuition: "don’t refine everything that’s messy — refine what messes up the number you care about.",
        why: "price and greeks can demand different resolution; goal-oriented design makes that explicit.",
        inWork: "ammc provides a simplified goal-oriented residual indicator and documents that it is not a complete dwr adjoint solver.",
        related: ["adaptive-path-refinement", "local-residual", "pathwise-greek"]
    },
    {
        id: "local-residual",
        term: "local residual indicator",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "a cell- or step-wise measure of how poorly the current discretization satisfies the discrete equations or constitutive update.",
        definition: "borrowed from finite-element residual error estimation: large local residuals flag candidates for refinement. in path sdss this may involve time-step residuals or state-field residuals on an auxiliary mesh.",
        intuition: "where the current grid is lying the most relative to the model equations.",
        why: "it gives a refinement signal without requiring the exact true solution.",
        inWork: "ammc refinement decisions combine local residuals with optional goal weights; reports plot indicator fields alongside price convergence.",
        related: ["adaptive-path-refinement", "goal-oriented-indicator"]
    },
    {
        id: "error-budget",
        term: "error budget",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "an explicit split of total numerical uncertainty into statistical, temporal, spatial, and model-error contributions.",
        definition: "monte carlo standard error is reported separately from discretization bias diagnostics. model error (wrong dynamics) is acknowledged as not measurable from simulation alone.",
        intuition: "a budget line for each way the number can be wrong — not one vague “uncertainty.”",
        why: "without a budget, adaptive refinement and more paths get mixed up and you cannot tell what fixed the error.",
        inWork: "ammc experiment reports include an error-budget section so statistical error is never confused with mesh or timestep bias.",
        related: ["monte-carlo-pricing", "standard-error", "adaptive-path-refinement"]
    },
    {
        id: "standard-error",
        term: "standard error (MC)",
        categories: ["num-methods"],
        status: "used",
        level: "foundational",
        short: "the estimated standard deviation of the monte carlo mean estimator, usually σ̂/√N for i.i.d. samples.",
        definition: "with N independent discounted payoffs, se ≈ s/√N where s is the sample standard deviation. confidence intervals follow under normal approximations or bootstrap variants.",
        intuition: "how shaky the average still is given the sample size.",
        why: "it is the statistical half of the error budget; refinement does not replace the need for enough paths.",
        inWork: "ammc online statistics track running means, variances, and confidence intervals per experiment config.",
        related: ["monte-carlo-pricing", "variance-reduction", "error-budget"]
    },
    {
        id: "variance-reduction",
        term: "variance reduction",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "techniques that lower the variance of a monte carlo estimator without changing its expectation (when correctly applied).",
        definition: "common methods include antithetic variates, control variates, importance sampling, and stratified sampling. each has conditions under which unbiasedness is preserved.",
        intuition: "same accuracy with fewer noisy paths — or tighter intervals with the same N.",
        why: "path-dependent payoffs can be high-variance; reduction is often cheaper than blind path count increases.",
        inWork: "ammc implements antithetic variates and control variates as first-line variance reduction next to adaptive discretization.",
        related: ["antithetic-variates", "control-variate", "monte-carlo-pricing"]
    },
    {
        id: "antithetic-variates",
        term: "antithetic variates",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "pairing each random path with a negatively correlated counterpart (e.g. driven by −Z) to reduce estimator variance.",
        definition: "if payoff(Z) and payoff(−Z) are negatively correlated, averaging the pair reduces variance. effectiveness depends on monotonicity structure of the payoff map.",
        intuition: "for every unlucky path, also run the mirror-image lucky path and average them.",
        why: "cheap to implement and often helps european-style and smooth path functionals.",
        inWork: "ammc path generation supports antithetic pairing under the same deterministic stream ids used for reproducibility.",
        related: ["variance-reduction", "monte-carlo-pricing"]
    },
    {
        id: "control-variate",
        term: "control variate",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "adjusting the estimator using a correlated quantity whose expectation is known exactly.",
        definition: "Ŷ = Y − β(C − E[C]). optimal β is cov(Y,C)/var(C). classic example: geometric asian as control for arithmetic asian under black–scholes.",
        intuition: "subtract the part of the noise you can explain with something you already know the average of.",
        why: "can dramatically cut variance when a close solvable cousin of the payoff exists.",
        inWork: "ammc validation and pricing paths use control variates where analytical cousins exist (e.g. geometric asian).",
        related: ["variance-reduction", "asian-payoff", "monte-carlo-pricing"]
    },
    {
        id: "pathwise-greek",
        term: "pathwise Greek",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a sensitivity estimated by differentiating the simulated payoff along each path with respect to a parameter.",
        definition: "when the payoff is smooth enough in the parameter, δ = E[∂(discounted payoff)/∂θ]. implemented via automatic differentiation or analytic path derivatives. fails or biases at discontinuities unless smoothed or replaced by likelihood-ratio methods.",
        intuition: "ask each simulated world how its payout would wiggle if the input parameter wiggled.",
        why: "greeks are as important as price for trading intuition; pathwise estimates are efficient when valid.",
        inWork: "ammc propagates forward-mode dual numbers through dynamics and smooth payoffs; discontinuous cases fall back to documented score/likelihood-ratio estimators.",
        related: ["dual-number-ad", "likelihood-ratio-greek", "barrier-payoff"]
    },
    {
        id: "dual-number-ad",
        term: "dual-number automatic differentiation",
        categories: ["num-methods", "math"],
        status: "used",
        level: "advanced",
        short: "forward-mode ad using dual numbers (value, derivative) packed through arithmetic to accumulate pathwise sensitivities.",
        definition: "each intermediate quantity carries a derivative slot; chain rule is applied locally at every operation. suitable for pathwise greeks when the computational graph is smooth.",
        intuition: "every number walks around with its slope taped to it.",
        why: "avoids hand-derived jacobians through constitutive updates and long path maps.",
        inWork: "ammc’s automatic differentiation module uses dual numbers for pathwise greek accumulation on smooth payoffs.",
        related: ["pathwise-greek", "monte-carlo-pricing"]
    },
    {
        id: "likelihood-ratio-greek",
        term: "likelihood-ratio Greek",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "a sensitivity estimator that differentiates the path density (score) instead of the payoff, useful for discontinuous payoffs.",
        definition: "under regularity conditions, ∂E[f]/∂θ = E[f · score], where score is the derivative of the log-density of the simulated path measure. variance can be high; often combined with smoothing or regularization.",
        intuition: "don’t differentiate the cliff-shaped payoff — differentiate how likely each path was.",
        why: "barriers and digitals break pure pathwise differentiation at the discontinuity.",
        inWork: "ammc documents likelihood-ratio / score estimators for discontinuous payoffs and compares them to finite-difference benchmarks.",
        related: ["pathwise-greek", "barrier-payoff", "digital-payoff"]
    },
    {
        id: "barrier-payoff",
        term: "barrier payoff",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a path-dependent payoff that knocks in or out when the underlying crosses a prescribed level.",
        definition: "monitoring may be continuous or discrete. continuous barriers make timestep bias near the barrier a dominant error source; adaptive temporal refinement is often motivated here.",
        intuition: "the option lives or dies if the path touches a tripwire.",
        why: "classic stress test for discretization quality and greek methods.",
        inWork: "ammc barrier modules are primary drivers for temporal adaptation experiments and discontinuous-greek handling.",
        related: ["path-dependent-derivative", "adaptive-path-refinement", "likelihood-ratio-greek"]
    },
    {
        id: "asian-payoff",
        term: "Asian payoff",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a payoff based on an average of the underlying over a monitoring window (arithmetic or geometric).",
        definition: "geometric asians admit closed forms under black–scholes and are standard control variates for arithmetic asians. path averages make temporal mesh design part of the pricing problem.",
        intuition: "you get paid on the average weather, not the final day’s temperature.",
        why: "standard path-dependent benchmark with known geometric reference cases for validation.",
        inWork: "ammc validates geometric asian cases analytically and uses them as controls for arithmetic asian experiments.",
        related: ["path-dependent-derivative", "control-variate", "monte-carlo-pricing"]
    },
    {
        id: "constitutive-volatility",
        term: "constitutive volatility model",
        categories: ["eng-method", "math"],
        status: "used",
        level: "advanced",
        short: "a mathematical evolution law for volatility (or variance) written in the style of nonlinear material constitutive equations — analogy only.",
        definition: "internal state variables, memory kernels, relaxation, or damage-style updates modify vol dynamics. the framework is explicitly not a claim that markets are viscoelastic solids.",
        intuition: "borrow the bookkeeping of material memory to express vol hysteresis and path memory — then stress-test whether it helps pricing numerics.",
        why: "gives a flexible research dial for memory effects without hard-wiring a single named vol model.",
        inWork: "ammc’s constitutive module evolves auxiliary vol state alongside the spot sde; docs repeat the non-physical-analogy disclaimer.",
        related: ["stochastic-volatility", "internal-state-variable", "path-dependent-derivative"]
    },
    {
        id: "stochastic-volatility",
        term: "stochastic volatility",
        categories: ["eng-method", "math"],
        status: "used",
        level: "intermediate",
        short: "dynamics where instantaneous variance is itself a stochastic process, often correlated with the underlying.",
        definition: "heston-style sdss couple dS and dv with correlation ρ. simulation requires careful discretization of the variance process (positivity, bias).",
        intuition: "the size of the random kicks changes randomly over time — and can move with the price.",
        why: "vanilla constant-σ assumptions miss skew/smile and path-dependent vol risk.",
        inWork: "ammc supports heston-style stochastic volatility among its multi-factor dynamics for path-dependent experiments.",
        related: ["constitutive-volatility", "monte-carlo-pricing"]
    },
    {
        id: "strict-deterministic-mode",
        term: "strict deterministic mode",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "an execution profile that records seeds, path ids, threading, reduction order, and toolchain so runs can be replayed within a declared environment.",
        definition: "bitwise reproducibility is guaranteed only inside a stated compiler/arch/mpi/cuda profile. a numerical-equivalence mode allows cross-platform comparison within tolerances.",
        intuition: "same config, same seeds, same path ids — same numbers, or a documented reason why not.",
        why: "adaptive + parallel mc is easy to make unreproducible; manifests are part of the science.",
        inWork: "ammc writes reproducibility manifests per experiment and supports a strict deterministic scheduling path for openmp reductions.",
        related: ["monte-carlo-pricing", "error-budget"]
    },
    {
        id: "internal-state-variable",
        term: "internal state variable",
        categories: ["math", "eng-method"],
        status: "used",
        level: "advanced",
        short: "an auxiliary variable in a constitutive-style model that carries memory (relaxation, damage, hysteresis) beyond the instantaneous observable.",
        definition: "evolves via its own ode/sde coupled to the primary factors. in the vol analogy it may represent accumulated stress-like memory affecting future variance.",
        intuition: "the hidden fatigue of the model — not quoted on the screen, but it changes what happens next.",
        why: "lets path-dependent vol response be expressed without stuffing everything into a single Markov factor.",
        inWork: "ammc constitutive-memory paths expose internal state updates for research on memory-sensitive path-dependent risk.",
        related: ["constitutive-volatility", "path-dependent-derivative"]
    },
    // ========== CONTINUUM-LOB ==========
    {
        id: "coarse-graining-lob",
        term: "LOB coarse-graining",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "advanced",
        short: "mapping discrete limit-order-book depth onto continuum density (and related) fields via kernels.",
        definition: "kernels (gaussian, compact, triangular, histogram) turn price-level sizes into fields ρ_bid(x), ρ_ask(x) on a continuous price coordinate. the discrete book remains authoritative for matching.",
        intuition: "blur the ladder of orders into a smooth density so a pde or neural operator can act on it.",
        why: "bridges event-driven microstructure to continuum and operator-learning layers without replacing the book.",
        inWork: "continuum-lob’s coarse-graining stage feeds the finite-volume solver and fno training data; mass leakage at domain edges is measured and documented.",
        related: ["liquidity-density-field", "finite-volume-continuum", "limit-order-book"]
    },
    {
        id: "liquidity-density-field",
        term: "liquidity density field",
        categories: ["eng-method", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "continuum representation of standing liquidity as ρ(x,t), often split into bid and ask components.",
        definition: "ρ lives on a normalized price displacement x from mid. separate ρ_bid and ρ_ask avoid collapsing side information into one signed scalar without documenting the loss.",
        intuition: "how thick the book is at each price, as a field instead of discrete levels.",
        why: "continuity and pressure laws need a density-like state variable.",
        inWork: "continuum-lob evolves ρ_bid/ρ_ask under a continuity equation with sources for arrivals and cancels.",
        related: ["coarse-graining-lob", "liquidity-pressure", "continuum-continuity"]
    },
    {
        id: "liquidity-pressure",
        term: "liquidity pressure",
        categories: ["eng-method", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "a constitutive p(ρ) relation used in the continuum momentum-like equation — modeling device only.",
        definition: "linear, nonlinear, or saturating maps from density to pressure. saturating forms limit runaway response when mass piles near the touch. not a calibrated market law.",
        intuition: "a springiness assigned to crowded liquidity so the continuum solver has a flux structure.",
        why: "closes the continuum system so finite-volume fluxes are well-defined.",
        inWork: "continuum-lob exposes pressure constitutive switches; docs stress the non-fundamental status of p(ρ).",
        related: ["liquidity-density-field", "finite-volume-continuum", "rusanov-flux"]
    },
    {
        id: "continuum-continuity",
        term: "continuum continuity (LOB)",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "∂ρ/∂t + ∂(ρu)/∂x = S_ρ as a modeling balance for liquidity density with sources.",
        definition: "S_ρ represents exogenous limit arrivals and cancellations projected onto the continuum mesh. not a fundamental market identity.",
        intuition: "liquidity is conserved except where orders are added or removed.",
        why: "gives a residual that physics-informed training can penalize.",
        inWork: "continuum-lob’s physics residual loss includes the continuity residual against finite-volume rollouts.",
        related: ["liquidity-density-field", "physics-informed-residual", "finite-volume-continuum"]
    },
    {
        id: "finite-volume-continuum",
        term: "finite-volume continuum solver",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "conservative discrete scheme for the continuum continuity/momentum-like system on a price mesh.",
        definition: "cell averages updated by numerical fluxes; designed so global mass is preserved under zero source up to machine precision on appropriate tests.",
        intuition: "what goes out of one price cell enters the next — bookkeeping first, cleverness second.",
        why: "high-fidelity reference trajectories for operator learning and conservation checks.",
        inWork: "continuum-lob’s fv layer is the reference against which fno surrogates are validated sim-to-sim.",
        related: ["rusanov-flux", "muscl-reconstruction", "coarse-graining-lob"]
    },
    {
        id: "rusanov-flux",
        term: "Rusanov flux",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "a local lax–friedrichs-style numerical flux using a spectral radius estimate for artificial diffusion.",
        definition: "robust first-order flux for hyperbolic systems; dissipative but simple. often paired with higher-order reconstruction when sharper queue walls are needed.",
        intuition: "add just enough numerical viscosity that shocks and contacts stay stable.",
        why: "reliable baseline flux before investing in limiters and higher-order schemes.",
        inWork: "continuum-lob’s default continuum step uses rusanov with cfl control; muscl is optional.",
        related: ["finite-volume-continuum", "muscl-reconstruction"]
    },
    {
        id: "muscl-reconstruction",
        term: "MUSCL reconstruction",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "limited linear reconstruction of cell states before flux evaluation to raise spatial order and reduce smearing.",
        definition: "monotone upstream-centered schemes for conservation laws; slope limiters prevent new extrema. improves resolution of sharp density walls vs first-order godunov.",
        intuition: "guess a slope inside each cell, but clamp it so you don’t create fake peaks.",
        why: "queue walls in coarse-grained books are sharp; pure first-order fluxes blur them heavily.",
        inWork: "continuum-lob offers optional muscl before rusanov; conservation tests remain required when it is on.",
        related: ["rusanov-flux", "finite-volume-continuum"]
    },
    {
        id: "fourier-neural-operator",
        term: "Fourier neural operator (FNO)",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a neural operator that performs global convolutions in Fourier space to learn maps between function spaces.",
        definition: "lift → spectral convolution blocks (FFT, mode truncation, linear transform on modes) → project. aims to approximate solution operators of parametric pdes from data.",
        intuition: "learn the whole input-field → output-field map, with spectral layers handling long-range structure.",
        why: "surrogate for expensive continuum rollouts once enough fv trajectories exist.",
        inWork: "continuum-lob ships a pure c++ fno prototype trained on fv density/velocity fields; sharp touch edges remain the hard residual region.",
        related: ["deeponet-surrogate", "operator-learning", "physics-informed-residual"]
    },
    {
        id: "deeponet-surrogate",
        term: "DeepONet surrogate",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "advanced",
        short: "deep operator network with branch and trunk nets that approximate nonlinear operators from paired input–output functions.",
        definition: "branch encodes the input function at sensors; trunk encodes query locations; combination yields the output field. alternative operator-learning architecture to fno.",
        intuition: "one network reads the input field, another reads ‘where do you want the answer,’ then they combine.",
        why: "gives a second operator-learning path for continuum lob fields and execution-related maps.",
        inWork: "continuum-lob documents deeponet-style surrogates alongside fno as research options, not production pricers.",
        related: ["fourier-neural-operator", "operator-learning"]
    },
    {
        id: "operator-learning",
        term: "operator learning",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "advanced",
        short: "learning maps between function spaces (e.g. initial continuum fields → later fields) rather than finite-dimensional regression only.",
        definition: "fno, deeponet, and related architectures approximate solution operators from simulation data. generalization depends on data coverage and physics constraints.",
        intuition: "teach a model the solver’s behavior, not just one fixed grid’s numbers.",
        why: "speeds repeated continuum queries for execution experiments once the classical solver is trusted.",
        inWork: "continuum-lob’s neural phase is explicitly operator learning on fv-generated fields after classical verification passes.",
        related: ["fourier-neural-operator", "deeponet-surrogate", "sim-to-sim-validation"]
    },
    {
        id: "physics-informed-residual",
        term: "physics-informed residual loss",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "advanced",
        short: "training penalty on continuum equation residuals (continuity, momentum-like) evaluated on model outputs.",
        definition: "adds terms like ‖∂ρ/∂t + ∂(ρu)/∂x − S_ρ‖ to the data loss so the surrogate respects conservation structure even off the training trajectories.",
        intuition: "don’t just fit snapshots — also punish violations of the balance laws you claim to model.",
        why: "reduces conservation drift compared with pure data loss on continuum rollouts.",
        inWork: "continuum-lob weights continuity residual more heavily than noisy momentum residual in the reported experiments.",
        related: ["continuum-continuity", "fourier-neural-operator", "operator-learning"]
    },
    {
        id: "sim-to-sim-validation",
        term: "sim-to-sim validation",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "comparing a learned surrogate against the high-fidelity simulator that generated its training data.",
        definition: "held-out fv trajectories score fno/deeponet accuracy. success is surrogate fidelity to the continuum model — not proof against real markets or the discrete lob.",
        intuition: "if the student can’t copy the teacher simulator, don’t promote it.",
        why: "keeps neural claims scoped to the modeling stack you actually control.",
        inWork: "continuum-lob reports sim-to-sim residual metrics for operator surrogates; discrete matching remains a separate truth path.",
        related: ["operator-learning", "finite-volume-continuum", "fourier-neural-operator"]
    },
    {
        id: "optimal-execution-env",
        term: "optimal execution environment",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a simulated control setting where an agent schedules child orders under inventory, impact, and adverse-selection costs.",
        definition: "episode metrics include remaining inventory penalty, temporary impact, and adverse selection. baselines such as twap provide reference policies. research sandbox only.",
        intuition: "a flight simulator for ‘how do i get out of this position without stepping on myself.’",
        why: "connects continuum/surrogate state to decision-making questions without live trading.",
        inWork: "continuum-lob’s execution env supports twap and market baselines and exposes hooks for sac-style agents.",
        related: ["twap-baseline", "market-impact-cost", "soft-actor-critic-interface"]
    },
    {
        id: "twap-baseline",
        term: "TWAP baseline",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "time-weighted average price execution that splits a parent order evenly over a horizon.",
        definition: "simple reference policy: trade at a roughly constant rate until the horizon ends. used to benchmark learned or heuristic execution policies.",
        intuition: "drip the order out evenly instead of dumping it.",
        why: "every execution study needs a boring baseline that is hard to game in the writeup.",
        inWork: "continuum-lob compares agent rewards against twap and a naive market dump in the same episode setup.",
        related: ["optimal-execution-env", "market-impact-cost"]
    },
    {
        id: "market-impact-cost",
        term: "market impact cost",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "modeled price concession from trading, often split into temporary and permanent components in execution research.",
        definition: "temporary impact recovers after the trade; permanent impact shifts the mid. continuum-lob uses simplified impact terms inside the execution reward — not a venue-calibrated impact model.",
        intuition: "the more aggressively you hit the book, the worse your fill price gets.",
        why: "without impact, optimal execution collapses to trivial policies.",
        inWork: "continuum-lob’s reward includes temporary impact and adverse-selection style penalties alongside inventory.",
        related: ["optimal-execution-env", "adverse-selection-cost", "twap-baseline"]
    },
    {
        id: "adverse-selection-cost",
        term: "adverse selection cost",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "penalty for fills that occur just before adverse mid-price moves, proxying informed flow.",
        definition: "in simplified envs, measured by post-fill mid movement against the agent’s trade direction. research proxy, not a full microstructure decomposition.",
        intuition: "getting filled right before the market runs away from you.",
        why: "stops ‘always post passive’ from looking free in a naive simulator.",
        inWork: "continuum-lob folds an adverse-selection term into episode reward for execution experiments.",
        related: ["market-impact-cost", "optimal-execution-env"]
    },
    {
        id: "soft-actor-critic-interface",
        term: "Soft Actor-Critic interface",
        categories: ["ml-ai", "eng-method"],
        status: "used",
        level: "advanced",
        short: "actor-critic rl scaffolding (policy + value + entropy temperature) with replay buffer hooks for continuous control.",
        definition: "sac maximizes expected return plus policy entropy. continuum-lob provides interface and buffer plumbing against the execution env; this release does not claim a trained optimal policy.",
        intuition: "an agent that learns actions while being encouraged to keep exploring.",
        why: "standard continuous-control baseline for execution research interfaces.",
        inWork: "continuum-lob documents sac hooks and reward plumbing; published results emphasize baselines over claimed rl superiority.",
        related: ["optimal-execution-env", "twap-baseline"]
    },
    {
        id: "stochastic-order-book-fluid",
        term: "stochastic order-book fluid (analogy)",
        categories: ["eng-method", "math"],
        status: "used",
        level: "advanced",
        short: "modeling frame that treats coarse-grained lob fields as a stochastic continuum with sources and forcing — explicitly not a physical fluid claim.",
        definition: "continuity and momentum-like pdes with stochastic forcing terms provide structure for fv discretization and operator learning. the analogy stops where market evidence stops.",
        intuition: "borrow continuum bookkeeping to organize density and flow of liquidity — then measure whether it helps.",
        why: "names the research aesthetic without overclaiming physics.",
        inWork: "continuum-lob’s readme and docs repeat the non-navier–stokes disclaimer next to every continuum equation block.",
        related: ["liquidity-density-field", "continuum-continuity", "coarse-graining-lob"]
    },
    // ========== VERITASLAB ==========
    {
        id: "independent-analytic-oracle",
        term: "independent analytic oracle",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a closed-form or series solution used as an external reference that no candidate solver is allowed to define.",
        definition: "the oracle is computed from the mathematical problem statement, not from any registered implementation. candidate outputs are scored against it with error norms and boundary residuals.",
        intuition: "an answer key written before the solvers sit the exam.",
        why: "two implementations can agree and both be wrong; an independent reference breaks that tie.",
        inWork: "veritaslab’s heat-equation case uses a series solution as the oracle. reports fail a solver that misses it even if another solver misses it the same way.",
        related: ["observed-convergence-order", "fast-but-wrong", "boundary-residual"]
    },
    {
        id: "fast-but-wrong",
        term: "fast-but-wrong",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "an implementation that wins on wall-clock by skipping required physics or boundary updates.",
        definition: "runtime is recorded, but correctness is decided by reference error and invariant residuals. a faster kernel that violates a boundary condition is labeled fail.",
        intuition: "the shortcut that finishes first and gets the problem wrong.",
        why: "benchmarks that rank by speed alone promote broken solvers.",
        inWork: "veritaslab ships a heat stepper that omits the boundary update. it is faster and fails the analytic oracle.",
        related: ["independent-analytic-oracle", "boundary-residual", "kernel-time"]
    },
    {
        id: "observed-convergence-order",
        term: "observed convergence order",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the rate at which a measured error drops under systematic refinement, estimated from successive grids.",
        definition: "from errors e_h and e_{h/2}, an observed order is log2(e_h / e_{h/2}). it is compared with the order the discretization claims. a stalled order is evidence of a defect.",
        intuition: "if halving the mesh does not cut the error the way the method promised, something is wrong.",
        why: "a single-grid error number cannot tell discretization quality from a bug.",
        inWork: "veritaslab reports observed order on the heat-equation smoke suite. the correct solver tracks the expected order; the faulty one does not.",
        related: ["independent-analytic-oracle", "discretization-error"]
    },
    {
        id: "boundary-residual",
        term: "boundary residual",
        categories: ["num-methods"],
        status: "used",
        level: "foundational",
        short: "a measure of how far a discrete solution sits from the prescribed boundary condition.",
        definition: "for dirichlet data, the residual is the difference between the stored boundary values and the required values after a step. a correct update drives it to roundoff; a skipped update leaves a constant residual.",
        intuition: "did the solver actually pin the edges where it was told to?",
        why: "interior error can look small while the boundary is simply ignored.",
        inWork: "veritaslab’s faulty heat fixture is detected by a non-zero boundary residual even before the series error is inspected.",
        related: ["fast-but-wrong", "independent-analytic-oracle"]
    },
    {
        id: "cross-implementation-agreement",
        term: "cross-implementation agreement",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the fact that two registered solvers produce similar outputs on the same workload.",
        definition: "pairwise agreement is recorded as weak evidence. it does not pass a case when both disagree with an independent reference.",
        intuition: "they copied each other’s homework. that is not the answer key.",
        why: "shared setup bugs and shared conventions make agreement cheap and misleading.",
        inWork: "veritaslab methodology ranks analytic agreement above cross-implementation agreement. a planted shared initial-condition bug is the documented counterexample.",
        related: ["independent-analytic-oracle", "verification-report"]
    },
    {
        id: "verification-report",
        term: "verification report",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a structured artifact that records reference, errors, order, residuals, performance, and a pass/fail against stated tolerances.",
        definition: "required fields cannot be omitted as a silent success. the report is the evidence object, not a narrative summary.",
        intuition: "a lab sheet with every box filled, including the ones that fail.",
        why: "without a fixed schema, slow failures get edited out of the writeup.",
        inWork: "veritaslab’s report template locks those fields for every registered solver on a workload.",
        related: ["independent-analytic-oracle", "reproducibility-manifest"]
    },
    {
        id: "reproducibility-manifest",
        term: "reproducibility manifest",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "recorded config, seed, dependency versions, and machine metadata attached to a numerical experiment.",
        definition: "a reload command re-executes from the manifest and compares outputs within declared tolerances. bitwise identity across platforms is not claimed.",
        intuition: "the packing list that lets someone else rerun the same exam.",
        why: "a number without its environment is not a result.",
        inWork: "veritaslab writes manifests on smoke runs and compares re-execution within tolerances.",
        related: ["verification-report", "kernel-time"]
    },
    {
        id: "kernel-time",
        term: "kernel time",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "foundational",
        short: "wall-clock spent inside the numerical kernel, separated from setup, allocation, and language-binding conversion.",
        definition: "performance reports split phases so a faster language is not credited for skipped work or blamed for binding overhead.",
        intuition: "how long the actual math ran, not how long it took to hand the arrays over.",
        why: "python vs c++ comparisons are meaningless if conversion dominates or is hidden.",
        inWork: "veritaslab’s python/c++ heat comparison reports kernel time separately from ctypes overhead.",
        related: ["fast-but-wrong", "reproducibility-manifest"]
    },
    {
        id: "identical-workload",
        term: "identical workload",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the same mesh, timestep, initial condition, and boundary data handed to every registered solver.",
        definition: "fair comparison requires the problem instance to be generated once and consumed by all candidates. solver-specific grids are a different experiment.",
        intuition: "same test paper for every student.",
        why: "otherwise differences are setup, not method.",
        inWork: "veritaslab generates one workload per experiment and feeds it to every registered implementation.",
        related: ["verification-report", "independent-analytic-oracle"]
    },
    {
        id: "solver-registration",
        term: "solver registration",
        categories: ["soft-eng"],
        status: "used",
        level: "intermediate",
        short: "declaring an implementation, its language, and its claimed discretization so the framework can invoke it on a workload.",
        definition: "registered solvers expose a common step or solve entry point. claims (order, boundary treatment) are stored next to measured evidence.",
        intuition: "signing up for the comparison with your method’s stated rules.",
        why: "without registration, ad-hoc scripts cannot be scored the same way.",
        inWork: "veritaslab registers the correct and faulty heat solvers, plus the optional c++ kernel, through the same interface.",
        related: ["identical-workload", "verification-report"]
    },
    {
        id: "invariant-violation",
        term: "invariant violation",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "a broken required property of the discrete solution, such as a boundary condition or a conservation statement.",
        definition: "invariants are checked after steps. a violation is recorded even if the interior error looks moderate.",
        intuition: "a rule the solution was not allowed to break.",
        why: "some bugs preserve a pretty interior plot and still fail the problem statement.",
        inWork: "veritaslab treats a non-zero dirichlet residual as an invariant violation and fails the solver.",
        related: ["boundary-residual", "fast-but-wrong"]
    },
    {
        id: "reference-uncertainty",
        term: "reference uncertainty",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the known limit on how exact the independent reference itself is.",
        definition: "series truncations, quadrature of an oracle, or a high-accuracy reference solver carry their own error. tolerances should not demand more agreement than the reference supports.",
        intuition: "the answer key has a margin too.",
        why: "failing a solver for missing digits the oracle does not have is a framework bug.",
        inWork: "veritaslab docs require reference uncertainty to be stated before a pass/fail tolerance is applied.",
        related: ["independent-analytic-oracle", "verification-report"]
    },
    {
        id: "tolerance-pass-fail",
        term: "tolerance pass/fail",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a binary decision against predeclared error and residual limits, not a narrative judgment.",
        definition: "pass requires reference error and invariant residuals inside stated tolerances. speed is not an input to the decision.",
        intuition: "the cutoff was written before the run.",
        why: "otherwise every close result becomes a pass in the writeup.",
        inWork: "veritaslab reports label solvers pass or fail against the smoke tolerances. the faulty heat stepper fails.",
        related: ["verification-report", "independent-analytic-oracle"]
    },
    {
        id: "discretization-claim",
        term: "discretization claim",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "the order and boundary treatment a solver says it implements, stored next to what was measured.",
        definition: "claims are hypotheses. observed order and residuals confirm or contradict them.",
        intuition: "what the author said the method does, versus what the grid actually did.",
        why: "a first-order code labeled second-order should fail the order check.",
        inWork: "veritaslab stores the claimed spatial order with each heat solver and compares it to the observed order.",
        related: ["observed-convergence-order", "solver-registration"]
    },
    {
        id: "shared-setup-bug",
        term: "shared setup bug",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "an error in the common workload or initial data that makes multiple solvers wrong in the same way.",
        definition: "cross-implementation agreement cannot detect it. an independent oracle can.",
        intuition: "everyone used the same wrong starting number.",
        why: "it is the standard reason pairwise tests pass and the science is still wrong.",
        inWork: "veritaslab’s planted off-by-one initial condition is the documented shared-setup case.",
        related: ["cross-implementation-agreement", "independent-analytic-oracle"]
    },

    // ========== EXCHANGELAB ==========
    {
        id: "deterministic-event-kernel",
        term: "deterministic event kernel",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "an event loop that orders messages by timestamp and insertion sequence so a seed replays the same trade tape.",
        definition: "the priority queue key is (timestamp, sequence). equal timestamps keep insertion order. no wall-clock races decide priority.",
        intuition: "the exchange’s clock and a tie-break that does not depend on which thread woke up first.",
        why: "agent experiments are incomparable if the same config produces different fills.",
        inWork: "exchangelab’s c++ kernel uses this ordering. replay tests lock the trade sequence.",
        related: ["price-time-book", "insertion-sequence", "synthetic-exchange"]
    },
    {
        id: "insertion-sequence",
        term: "insertion sequence",
        categories: ["soft-eng"],
        status: "used",
        level: "foundational",
        short: "a monotonic counter assigned when an event is enqueued, used to break timestamp ties.",
        definition: "two events with the same timestamp are ordered by sequence, not by map iteration or thread id.",
        intuition: "who got in line first when the clock did not move.",
        why: "without it, equal-time cancels and posts are nondeterministic.",
        inWork: "exchangelab stamps every event with an insertion sequence before the priority queue sees it.",
        related: ["deterministic-event-kernel", "price-time-book"]
    },
    {
        id: "price-time-book",
        term: "price-time book",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a limit order book that matches best price first and, within a price, earliest order first.",
        definition: "bids and asks live in ordered maps of price levels; each level is a fifo queue of order ids. matching consumes resting size in that order.",
        intuition: "better price wins; at the same price, earlier order wins.",
        why: "it is the standard exchange rule synthetic agents have to live under.",
        inWork: "exchangelab’s c++ book uses integer ticks, integer lots, and per-level deques with an id index.",
        related: ["deterministic-event-kernel", "book-invariant", "fixed-spread-mm"]
    },
    {
        id: "book-invariant",
        term: "book invariant",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a property the live book must satisfy after every event: no crossed market, queue totals match remaining size, unique live ids.",
        definition: "checked in debug and test builds. a violation fails the run instead of continuing with a corrupt book.",
        intuition: "the exchange’s self-check that the shelf of orders still adds up.",
        why: "cancel-during-match bugs hide in cash numbers and show up as crossed books.",
        inWork: "exchangelab’s invariant checks caught a residual-quantity bug on market orders that exhausted a level.",
        related: ["price-time-book", "crossed-book"]
    },
    {
        id: "crossed-book",
        term: "crossed book",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a book state where the best bid is at or above the best ask.",
        definition: "a correct matcher should not leave a crossed book after an event. it is an invariant failure, not a market regime.",
        intuition: "buyers and sellers have walked through each other and the book did not clear.",
        why: "downstream mid and mark calculations become meaningless on a crossed book.",
        inWork: "exchangelab treats a crossed book as a hard invariant failure in debug builds.",
        related: ["book-invariant", "price-time-book"]
    },
    {
        id: "fixed-spread-mm",
        term: "fixed-spread market maker",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "an agent that continuously posts bid and ask a constant number of ticks around a reference.",
        definition: "baseline liquidity provider. under noise-only flow it captures spread and accumulates inventory. not an optimized strategy.",
        intuition: "always quoting a fixed width around the mid.",
        why: "every microstructure study needs a boring liquidity provider before informed flow is added.",
        inWork: "exchangelab’s smoke run uses one fixed-spread mm against noise market orders.",
        related: ["noise-trader", "spread-capture", "markout"]
    },
    {
        id: "noise-trader",
        term: "noise trader",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "an agent that sends market orders with random side and size on a poisson-like schedule.",
        definition: "provides uninformed flow so a market maker can be studied without an informed-flow model.",
        intuition: "random people hitting the quote, no view on the next move.",
        why: "isolates spread capture from adverse selection.",
        inWork: "exchangelab’s baseline flow is noise traders. informed flow is a later experiment, not the smoke default.",
        related: ["fixed-spread-mm", "spread-capture"]
    },
    {
        id: "spread-capture",
        term: "spread capture",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "cash gained by buying at the bid and selling at the ask in the absence of adverse moves.",
        definition: "under idealized noise flow a market maker’s positive cash with drifting inventory is mostly spread capture. it is not evidence of an edge once informed flow or fees appear.",
        intuition: "getting paid the width for standing in the middle.",
        why: "without naming it, smoke pnl looks like a strategy result.",
        inWork: "exchangelab’s single-mm smoke is documented as pure spread capture: mid pinned, cash up, inventory down.",
        related: ["fixed-spread-mm", "markout", "pnl-attribution"]
    },
    {
        id: "markout",
        term: "markout",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the mid-price move over a fixed window after a fill, signed by the agent’s trade direction.",
        definition: "positive markout means the market moved in the agent’s favor after the fill; negative means adverse selection. windows are analysis choices, not exchange fields.",
        intuition: "did the price run toward you or away from you after you got filled?",
        why: "cash alone hides whether fills were picked off.",
        inWork: "exchangelab computes markouts on fills. under noise-only flow they sit near zero after the spread is taken.",
        related: ["spread-capture", "adverse-selection-proxy", "pnl-attribution"]
    },
    {
        id: "adverse-selection-proxy",
        term: "adverse-selection proxy",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a measured post-fill mid move against the agent, used as a stand-in for informed flow.",
        definition: "not a full decomposition of permanent impact. a negative markout is the proxy. research metric inside the synthetic exchange.",
        intuition: "getting filled and then watching the mid leave.",
        why: "stops a positive cash number from being read as skill.",
        inWork: "exchangelab uses markout sign as the adverse-selection proxy when informed agents are enabled.",
        related: ["markout", "fixed-spread-mm"]
    },
    {
        id: "pnl-attribution",
        term: "pnl attribution",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "splitting an agent’s equity change into cash from trades and inventory marked to mid.",
        definition: "end equity should match cash plus inventory at the chosen mark. a sign error in the mark breaks that identity.",
        intuition: "what you banked versus what you are still holding.",
        why: "without the split, inventory risk looks like trading profit.",
        inWork: "exchangelab’s analysis enforces cash + inventory-at-mid. a wrong-side mark was caught by that identity.",
        related: ["spread-capture", "markout"]
    },
    {
        id: "integer-tick",
        term: "integer tick",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "foundational",
        short: "price stored as an integer number of minimum price increments.",
        definition: "avoids binary floating-point ties in price ordering. quantities are integer lots for the same reason.",
        intuition: "prices as whole steps, not as floats that almost match.",
        why: "float prices create fake crosses and unstable map keys.",
        inWork: "exchangelab’s book is integer ticks and integer lots throughout the c++ core.",
        related: ["price-time-book", "crossed-book"]
    },
    {
        id: "agent-latency",
        term: "agent latency",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a configurable delay between an agent’s decision and the event hitting the book.",
        definition: "optional per agent. same seed without latency matches the baseline; with latency, late cancels lose priority.",
        intuition: "the agent is slow, so someone else is already in line.",
        why: "queue races are invisible if every agent is infinitely fast.",
        inWork: "exchangelab can inject per-agent delay before enqueue. published numbers still come from the c++ engine.",
        related: ["deterministic-event-kernel", "price-time-book"]
    },
    {
        id: "synthetic-exchange",
        term: "synthetic exchange",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a simulated matching venue with controlled agents, used to study mechanisms rather than historical prices.",
        definition: "not a replay of a real tape and not a claim about a live market. mechanisms (priority, latency, competition) are the experimental factors.",
        intuition: "a lab exchange you can rewind.",
        why: "historical backtests hide the mechanisms the project exists to measure.",
        inWork: "exchangelab is a synthetic exchange. results are mechanism findings, not strategy recommendations.",
        related: ["price-time-book", "fixed-spread-mm", "deterministic-event-kernel"]
    },
    {
        id: "competing-liquidity",
        term: "competing liquidity",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "more than one market maker posting on the same book.",
        definition: "additional fixed-spread makers compress the effective edge relative to a single-maker smoke. still not an optimized strategy study.",
        intuition: "someone else is quoting too, so the easy spread shrinks.",
        why: "a one-maker book overstates capture.",
        inWork: "exchangelab’s two-maker run shows both ending closer to flat than the single-maker smoke.",
        related: ["fixed-spread-mm", "spread-capture"]
    },
    // ========== EXCHANGELAB ==========
    {
        id: "deterministic-event-kernel",
        term: "deterministic event kernel",
        categories: ["soft-eng", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "an event loop that orders messages by timestamp and insertion sequence so a seed replays the same trade tape.",
        definition: "the priority queue key is (timestamp, sequence). equal timestamps keep insertion order. no wall-clock races decide priority.",
        intuition: "the exchange’s clock and a tie-break that does not depend on which thread woke up first.",
        why: "agent experiments are incomparable if the same config produces different fills.",
        inWork: "exchangelab’s c++ kernel uses this ordering. replay tests lock the trade sequence.",
        related: ["price-time-book", "insertion-sequence", "synthetic-exchange"]
    },
    {
        id: "insertion-sequence",
        term: "insertion sequence",
        categories: ["soft-eng"],
        status: "used",
        level: "foundational",
        short: "a monotonic counter assigned when an event is enqueued, used to break timestamp ties.",
        definition: "two events with the same timestamp are ordered by sequence, not by map iteration or thread id.",
        intuition: "who got in line first when the clock did not move.",
        why: "without it, equal-time cancels and posts are nondeterministic.",
        inWork: "exchangelab stamps every event with an insertion sequence before the priority queue sees it.",
        related: ["deterministic-event-kernel", "price-time-book"]
    },
    {
        id: "price-time-book",
        term: "price-time book",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a limit order book that matches best price first and, within a price, earliest order first.",
        definition: "bids and asks live in ordered maps of price levels; each level is a fifo queue of order ids. matching consumes resting size in that order.",
        intuition: "better price wins; at the same price, earlier order wins.",
        why: "it is the standard exchange rule synthetic agents have to live under.",
        inWork: "exchangelab’s c++ book uses integer ticks, integer lots, and per-level deques with an id index.",
        related: ["deterministic-event-kernel", "book-invariant", "fixed-spread-mm"]
    },
    {
        id: "book-invariant",
        term: "book invariant",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a property the live book must satisfy after every event: no crossed market, queue totals match remaining size, unique live ids.",
        definition: "checked in debug and test builds. a violation fails the run instead of continuing with a corrupt book.",
        intuition: "the exchange’s self-check that the shelf of orders still adds up.",
        why: "cancel-during-match bugs hide in cash numbers and show up as crossed books.",
        inWork: "exchangelab’s invariant checks caught a residual-quantity bug on market orders that exhausted a level.",
        related: ["price-time-book", "crossed-book"]
    },
    {
        id: "crossed-book",
        term: "crossed book",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a book state where the best bid is at or above the best ask.",
        definition: "a correct matcher should not leave a crossed book after an event. it is an invariant failure, not a market regime.",
        intuition: "buyers and sellers have walked through each other and the book did not clear.",
        why: "downstream mid and mark calculations become meaningless on a crossed book.",
        inWork: "exchangelab treats a crossed book as a hard invariant failure in debug builds.",
        related: ["book-invariant", "price-time-book"]
    },
    {
        id: "fixed-spread-mm",
        term: "fixed-spread market maker",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "an agent that continuously posts bid and ask a constant number of ticks around a reference.",
        definition: "baseline liquidity provider. under noise-only flow it captures spread and accumulates inventory. not an optimized strategy.",
        intuition: "always quoting a fixed width around the mid.",
        why: "every microstructure study needs a boring liquidity provider before informed flow is added.",
        inWork: "exchangelab’s smoke run uses one fixed-spread mm against noise market orders.",
        related: ["noise-trader", "spread-capture", "markout"]
    },
    {
        id: "noise-trader",
        term: "noise trader",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "an agent that sends market orders with random side and size on a poisson-like schedule.",
        definition: "provides uninformed flow so a market maker can be studied without an informed-flow model.",
        intuition: "random people hitting the quote, no view on the next move.",
        why: "isolates spread capture from adverse selection.",
        inWork: "exchangelab’s baseline flow is noise traders. informed flow is a later experiment, not the smoke default.",
        related: ["fixed-spread-mm", "spread-capture"]
    },
    {
        id: "spread-capture",
        term: "spread capture",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "cash gained by buying at the bid and selling at the ask in the absence of adverse moves.",
        definition: "under idealized noise flow a market maker’s positive cash with drifting inventory is mostly spread capture. it is not evidence of an edge once informed flow or fees appear.",
        intuition: "getting paid the width for standing in the middle.",
        why: "without naming it, smoke pnl looks like a strategy result.",
        inWork: "exchangelab’s single-mm smoke is documented as pure spread capture: mid pinned, cash up, inventory down.",
        related: ["fixed-spread-mm", "markout", "pnl-attribution"]
    },
    {
        id: "markout",
        term: "markout",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the mid-price move over a fixed window after a fill, signed by the agent’s trade direction.",
        definition: "positive markout means the market moved in the agent’s favor after the fill; negative means adverse selection. windows are analysis choices, not exchange fields.",
        intuition: "did the price run toward you or away from you after you got filled?",
        why: "cash alone hides whether fills were picked off.",
        inWork: "exchangelab computes markouts on fills. under noise-only flow they sit near zero after the spread is taken.",
        related: ["spread-capture", "adverse-selection-proxy", "pnl-attribution"]
    },
    {
        id: "adverse-selection-proxy",
        term: "adverse-selection proxy",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a measured post-fill mid move against the agent, used as a stand-in for informed flow.",
        definition: "not a full decomposition of permanent impact. a negative markout is the proxy. research metric inside the synthetic exchange.",
        intuition: "getting filled and then watching the mid leave.",
        why: "stops a positive cash number from being read as skill.",
        inWork: "exchangelab uses markout sign as the adverse-selection proxy when informed agents are enabled.",
        related: ["markout", "fixed-spread-mm"]
    },
    {
        id: "pnl-attribution",
        term: "pnl attribution",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "splitting an agent’s equity change into cash from trades and inventory marked to mid.",
        definition: "end equity should match cash plus inventory at the chosen mark. a sign error in the mark breaks that identity.",
        intuition: "what you banked versus what you are still holding.",
        why: "without the split, inventory risk looks like trading profit.",
        inWork: "exchangelab’s analysis enforces cash + inventory-at-mid. a wrong-side mark was caught by that identity.",
        related: ["spread-capture", "markout"]
    },
    {
        id: "integer-tick",
        term: "integer tick",
        categories: ["eng-method", "soft-eng"],
        status: "used",
        level: "foundational",
        short: "price stored as an integer number of minimum price increments.",
        definition: "avoids binary floating-point ties in price ordering. quantities are integer lots for the same reason.",
        intuition: "prices as whole steps, not as floats that almost match.",
        why: "float prices create fake crosses and unstable map keys.",
        inWork: "exchangelab’s book is integer ticks and integer lots throughout the c++ core.",
        related: ["price-time-book", "crossed-book"]
    },
    {
        id: "agent-latency",
        term: "agent latency",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a configurable delay between an agent’s decision and the event hitting the book.",
        definition: "optional per agent. same seed without latency matches the baseline; with latency, late cancels lose priority.",
        intuition: "the agent is slow, so someone else is already in line.",
        why: "queue races are invisible if every agent is infinitely fast.",
        inWork: "exchangelab can inject per-agent delay before enqueue. published numbers still come from the c++ engine.",
        related: ["deterministic-event-kernel", "price-time-book"]
    },
    {
        id: "synthetic-exchange",
        term: "synthetic exchange",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a simulated matching venue with controlled agents, used to study mechanisms rather than historical prices.",
        definition: "not a replay of a real tape and not a claim about a live market. mechanisms (priority, latency, competition) are the experimental factors.",
        intuition: "a lab exchange you can rewind.",
        why: "historical backtests hide the mechanisms the project exists to measure.",
        inWork: "exchangelab is a synthetic exchange. results are mechanism findings, not strategy recommendations.",
        related: ["price-time-book", "fixed-spread-mm", "deterministic-event-kernel"]
    },
    {
        id: "competing-liquidity",
        term: "competing liquidity",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "more than one market maker posting on the same book.",
        definition: "additional fixed-spread makers compress the effective edge relative to a single-maker smoke. still not an optimized strategy study.",
        intuition: "someone else is quoting too, so the easy spread shrinks.",
        why: "a one-maker book overstates capture.",
        inWork: "exchangelab’s two-maker run shows both ending closer to flat than the single-maker smoke.",
        related: ["fixed-spread-mm", "spread-capture"]
    },

    // ========== EQUATIONFOUNDRY ==========
    {
        id: "equation-discovery",
        term: "equation discovery",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "advanced",
        short: "inferring a governing equation from measurements by selecting terms from a candidate library.",
        definition: "pipeline: estimate derivatives or weak forms, build features, sparse-regress active terms, integrate, test on held-out trajectories. not a curve fit of the observations themselves.",
        intuition: "guess the formula, not just the next point.",
        why: "a good interpolant can be a bad model of the dynamics.",
        inWork: "equationfoundry is built around this pipeline and reports when the library or the derivatives do not support a confident equation.",
        related: ["sindy-regression", "candidate-library", "held-out-trajectory"]
    },
    {
        id: "sindy-regression",
        term: "SINDy regression",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "sequential thresholded least squares used to pick a sparse set of library terms for a dynamical system.",
        definition: "fit, drop coefficients below a threshold, refit, repeat. aims for a small active set. unstable when columns are collinear or derivatives are noisy.",
        intuition: "keep throwing away tiny terms until a short equation remains.",
        why: "dense polynomial fits are not interpretable governing equations.",
        inWork: "equationfoundry’s primary sparse selector is sindy-style thresholding, with scaling and a condition diagnostic.",
        related: ["candidate-library", "equation-discovery", "identifiability-diagnostic"]
    },
    {
        id: "candidate-library",
        term: "candidate library",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the menu of possible terms (polynomials, interactions, known inputs) the sparse step is allowed to use.",
        definition: "if the true term is missing, no threshold will recover it. a dense surrogate may still fit short windows.",
        intuition: "you can only discover equations written with the ingredients you brought.",
        why: "library misspecification is a first-class failure, not a tuning issue.",
        inWork: "equationfoundry builds polynomial libraries and has an experiment that drops the true nonlinear term on purpose.",
        related: ["sindy-regression", "library-misspecification"]
    },
    {
        id: "library-misspecification",
        term: "library misspecification",
        categories: ["eng-method"],
        status: "used",
        level: "advanced",
        short: "a candidate library that does not contain the true governing terms.",
        definition: "sparse regression then returns a surrogate. derivative fit can look fine; integrated trajectories diverge on longer horizons.",
        intuition: "the real term was never on the menu.",
        why: "it is the honest negative result for equation discovery.",
        inWork: "equationfoundry’s misspecification experiment documents the dense surrogate and the held-out failure.",
        related: ["candidate-library", "held-out-trajectory"]
    },
    {
        id: "derivative-amplification",
        term: "derivative amplification",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "noise growth caused by numerical differentiation of measured states.",
        definition: "finite differences boost high-frequency noise. spurious library terms appear. local polynomial or weak-form paths reduce the effect.",
        intuition: "taking slopes of a noisy curve invents wiggles.",
        why: "most false discoveries in this setting start here.",
        inWork: "equationfoundry’s noisy pendulum case blew up under finite differences and improved under local polynomials and the weak form.",
        related: ["weak-form-regression", "sindy-regression"]
    },
    {
        id: "weak-form-regression",
        term: "weak-form regression",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "fitting dynamics through integrated or weighted residuals so explicit derivatives of the data are not required.",
        definition: "test functions move derivatives onto smooth weights. prototype path in the discovery stack for noisy series.",
        intuition: "integrate against a smooth bump instead of differentiating the noise.",
        why: "avoids the worst of derivative amplification.",
        inWork: "equationfoundry’s weak-form prototype recovered dominant pendulum terms with less spurious structure than finite differences.",
        related: ["derivative-amplification", "equation-discovery"]
    },
    {
        id: "held-out-trajectory",
        term: "held-out trajectory",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "an independent time series, not used in regression, on which the discovered model is integrated and scored.",
        definition: "structural recovery (which terms) is reported separately from predictive horizon (how long the integration stays close).",
        intuition: "the exam trajectory the fitter never saw.",
        why: "in-sample derivative fit overstates the model.",
        inWork: "equationfoundry always integrates and scores on held-out trajectories, including the chaotic case.",
        related: ["equation-discovery", "predictive-horizon"]
    },
    {
        id: "predictive-horizon",
        term: "predictive horizon",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "how long an integrated discovered model stays close to a reference trajectory.",
        definition: "short-time agreement can coexist with long-horizon divergence, especially under chaos or misspecification.",
        intuition: "it tracked for a while, then left.",
        why: "a single error number hides that split.",
        inWork: "equationfoundry reports horizon separately from term recovery on chaotic and misspecified cases.",
        related: ["held-out-trajectory", "library-misspecification"]
    },
    {
        id: "identifiability-diagnostic",
        term: "identifiability diagnostic",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a check that library columns are not so collinear that term selection flips across nearby seeds.",
        definition: "condition number of the scaled library, plus stability of the active set under small noise changes.",
        intuition: "two terms are saying the same thing, so the picker cannot choose.",
        why: "unstable selection is not a governing equation.",
        inWork: "equationfoundry scales columns and records a condition diagnostic before sindy thresholding.",
        related: ["sindy-regression", "candidate-library"]
    },
    {
        id: "local-polynomial-derivative",
        term: "local polynomial derivative",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "estimating a derivative by fitting a short polynomial in a window and differentiating the fit.",
        definition: "smoother than raw finite differences on noisy samples. still an estimate, not the true derivative.",
        intuition: "fit a small curve nearby, then take its slope.",
        why: "a practical middle step when finite differences invent terms.",
        inWork: "equationfoundry uses local polynomial derivatives on the noisy pendulum after finite differences failed.",
        related: ["derivative-amplification", "weak-form-regression"]
    },
    {
        id: "ground-truth-separation",
        term: "ground-truth separation",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "keeping the synthetic generator’s true equation out of the discovery path until scoring.",
        definition: "generators produce observations. discovery sees measurements only. truth is used for evaluation, not as a feature.",
        intuition: "the answer is in a sealed envelope.",
        why: "otherwise the pipeline is not discovering anything.",
        inWork: "equationfoundry’s synthetic systems keep ground truth in a separate module from the regressor.",
        related: ["equation-discovery", "held-out-trajectory"]
    },
    {
        id: "active-term-set",
        term: "active term set",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "the library columns that survive thresholding and appear in the reported equation.",
        definition: "reported with coefficients in original units after unscaling. instability of this set is an identifiability failure.",
        intuition: "the short list of terms the method kept.",
        why: "the scientific claim is this set, not the training loss.",
        inWork: "equationfoundry reports the active set next to coefficient uncertainty and trajectory error.",
        related: ["sindy-regression", "identifiability-diagnostic"]
    },
    {
        id: "coefficient-unscaling",
        term: "coefficient unscaling",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "mapping regression coefficients from scaled library columns back to original state units.",
        definition: "scaling stabilizes the fit; unscaling makes the equation readable in the units of the measurements.",
        intuition: "undo the normalization so the formula means something again.",
        why: "scaled coefficients are not the governing equation people think they recovered.",
        inWork: "equationfoundry unscales sindy coefficients before reporting the discovered model.",
        related: ["sindy-regression", "active-term-set"]
    },
    {
        id: "irregular-sampling",
        term: "irregular sampling",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "observations that are not on a uniform time grid.",
        definition: "finite differences need care; weak forms and local polynomials are more natural. a discovery stack should not assume dt is constant.",
        intuition: "the measurements arrived whenever, not on a metronome.",
        why: "real series are rarely uniform, and uniform-only methods hide that.",
        inWork: "equationfoundry experiments include irregular sampling as a stress case for derivative estimation.",
        related: ["local-polynomial-derivative", "weak-form-regression"]
    },
    {
        id: "residual-structure",
        term: "residual structure",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "patterns left in the regression or integration residual after a model is selected.",
        definition: "white residuals support the active set; structured residuals suggest a missing term or bad derivatives. reported rather than forced clean.",
        intuition: "what the equation still cannot explain.",
        why: "a low loss with structured leftovers is a warning.",
        inWork: "equationfoundry reports residual structure on noisy and misspecified cases instead of only a scalar error.",
        related: ["library-misspecification", "equation-discovery"]
    },
    // ========== CONTINUUMX ==========
    {
        id: "partitioned-fsi",
        term: "partitioned FSI",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a fluid–structure interaction scheme that advances separate fluid and structural solvers and exchanges interface data.",
        definition: "explicit staggered or strongly coupled iteration. correctness of each solver does not imply correctness of the coupled result.",
        intuition: "two specialists trading forces and velocities at the boundary each step.",
        why: "it is the practical way to reuse existing fluid and solid codes, and the place coupling bugs live.",
        inWork: "continuumx is a partitioned loop: lbm fluid, nonlinear beam, immersed-boundary exchange.",
        related: ["immersed-boundary-coupling", "added-mass-instability", "coupling-residual-fsi"]
    },
    {
        id: "immersed-boundary-coupling",
        term: "immersed-boundary coupling",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "enforcing the moving structure on a fixed fluid grid by interpolating velocity and spreading force.",
        definition: "discrete delta functions transfer data between structural nodes and fluid cells. power consistency of those operators is a diagnostic, not automatic.",
        intuition: "the beam lives on its own line; the fluid feels it through smeared forces.",
        why: "avoids remeshing the fluid every step, at the cost of interface accuracy.",
        inWork: "continuumx couples the cantilever to the lbm grid with immersed-boundary interpolation and spreading.",
        related: ["partitioned-fsi", "discrete-delta", "interface-power"]
    },
    {
        id: "discrete-delta",
        term: "discrete delta",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "a compact kernel used to interpolate and spread quantities between a structure and a fixed grid.",
        definition: "choice of kernel affects smoothness and approximate conservation of interface work. an inconsistent pair of interpolate/spread operators shows up in energy diagnostics.",
        intuition: "a small hat function that moves values between the beam and the lattice.",
        why: "the interface is only as consistent as this kernel.",
        inWork: "continuumx checks that its discrete delta approximately satisfies a power identity.",
        related: ["immersed-boundary-coupling", "interface-power"]
    },
    {
        id: "interface-power",
        term: "interface power",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "the mechanical power exchanged at the fluid–structure interface.",
        definition: "fluid-side work and structural-side work should match up to discretization error. a mismatch is a coupling bug, not a physical source.",
        intuition: "energy handed to the beam should equal energy taken from the fluid.",
        why: "inconsistent transfer operators create or destroy energy.",
        inWork: "continuumx energy diagnostics flag a deliberately inconsistent force-transfer operator through interface power.",
        related: ["discrete-delta", "coupling-residual-fsi"]
    },
    {
        id: "added-mass-instability",
        term: "added-mass instability",
        categories: ["comp-mech", "num-methods"],
        status: "used",
        level: "advanced",
        short: "coupled instability when a light structure is advanced explicitly against an incompressible fluid.",
        definition: "the fluid’s instantaneous pressure response acts like extra mass. explicit staggered coupling can diverge when the density ratio is low. strong coupling is the usual fix.",
        intuition: "the fluid pushes back harder and faster than the explicit step assumed.",
        why: "it is the classic partitioned-fsi failure mode.",
        inWork: "continuumx documents the density-ratio regime where explicit staggered coupling blows up and switches to a residual-controlled iteration.",
        related: ["partitioned-fsi", "strong-coupling-iteration"]
    },
    {
        id: "strong-coupling-iteration",
        term: "strong coupling iteration",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "repeating the fluid–structure exchange within a timestep until the interface residual is small.",
        definition: "more expensive than a single staggered pass. required when explicit coupling is unstable. tolerance is part of the experiment config.",
        intuition: "keep trading forces until both sides agree on this step.",
        why: "explicit coupling is not always stable.",
        inWork: "continuumx uses strong coupling on low density-ratio cantilever cases.",
        related: ["added-mass-instability", "coupling-residual-fsi"]
    },
    {
        id: "coupling-residual-fsi",
        term: "coupling residual",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the interface mismatch between fluid and structural kinematics or forces after a coupling pass.",
        definition: "recorded each step. growth of the residual is the practical signal that explicit coupling is failing.",
        intuition: "how much the two solvers still disagree at the boundary.",
        why: "a stable-looking tip plot can hide a growing interface error.",
        inWork: "continuumx logs coupling residuals and uses them as the stop criterion for strong coupling.",
        related: ["strong-coupling-iteration", "partitioned-fsi"]
    },
    {
        id: "d2q9-bgk",
        term: "D2Q9 BGK",
        categories: ["num-methods", "comp-mech"],
        status: "used",
        level: "advanced",
        short: "a two-dimensional nine-velocity lattice boltzmann collision model with a single relaxation time.",
        definition: "fluid baseline in continuumx. viscosity is tied to the relaxation time. verified on a periodic shear wave before any structure is attached.",
        intuition: "fluid as particles hopping on a grid with nine directions, relaxing toward equilibrium.",
        why: "simple incompressible-style flow solver that pairs with immersed boundary.",
        inWork: "continuumx’s fluid is d2q9 bgk, with a c++ kernel checked against the python reference.",
        related: ["lattice-relaxation-time", "partitioned-fsi"]
    },
    {
        id: "lattice-relaxation-time",
        term: "lattice relaxation time",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "the bgk parameter that sets how fast distributions relax, and therefore the fluid viscosity.",
        definition: "too close to the stability bound and the lattice is noisy or unstable. the shear-wave decay is the check that the implied viscosity is real.",
        intuition: "how quickly the fluid forgets a disturbance.",
        why: "wrong relaxation means the coupled case is not the fluid you think it is.",
        inWork: "continuumx locks relaxation against a shear-wave viscosity measurement before fsi runs.",
        related: ["d2q9-bgk"]
    },
    {
        id: "geometric-beam-nonlinearity",
        term: "geometric beam nonlinearity",
        categories: ["comp-mech"],
        status: "used",
        level: "advanced",
        short: "large-deflection beam kinematics where axial stretch and rotation change the stiffness.",
        definition: "the reduced-order cantilever is stiffer in large deflection than the linear beam. the small-deflection limit must recover the linear formula.",
        intuition: "a big bend tightens the beam; a tiny bend should still match the textbook line.",
        why: "linear beams understate tip stiffness once the cantilever moves.",
        inWork: "continuumx’s structure is a geometrically nonlinear reduced-order beam with a small-deflection regression test.",
        related: ["partitioned-fsi", "tip-displacement"]
    },
    {
        id: "tip-displacement",
        term: "tip displacement",
        categories: ["comp-mech", "eng-method"],
        status: "used",
        level: "foundational",
        short: "the motion of the free end of the cantilever, the primary coupled observable.",
        definition: "tracked versus fluid resolution and structural node count. movement under refinement is reported; grid independence beyond the tested range is not claimed.",
        intuition: "how far the end of the beam actually went.",
        why: "it is the number the coupled loop is judged on.",
        inWork: "continuumx sweeps tip displacement against grid and node resolution on the channel-cantilever case.",
        related: ["geometric-beam-nonlinearity", "partitioned-fsi"]
    },
    {
        id: "conservation-diagnostic",
        term: "conservation diagnostic",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "tracked mass, momentum, and energy balances used to catch coupling and boundary bugs.",
        definition: "not a proof of correctness by themselves. a growing energy with a bad force transfer is a useful fail signal.",
        intuition: "the books on mass and energy, checked every step.",
        why: "interface bugs often show up here before the tip plot looks wrong.",
        inWork: "continuumx records mass, momentum, and energy diagnostics on every coupled run.",
        related: ["interface-power", "coupling-residual-fsi"]
    },
    {
        id: "channel-cantilever",
        term: "channel cantilever",
        categories: ["comp-mech", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the demonstration case: two-dimensional channel flow past a flexible beam fixed at one end.",
        definition: "fluid is lbm; structure is the nonlinear beam; coupling is immersed boundary. research target, not an industrial geometry.",
        intuition: "flow in a duct pushing on a flexible fin.",
        why: "small enough to verify, rich enough to expose coupling issues.",
        inWork: "continuumx’s initial demonstration is the channel cantilever.",
        related: ["partitioned-fsi", "tip-displacement"]
    },
    {
        id: "density-ratio-regime",
        term: "density-ratio regime",
        categories: ["comp-mech"],
        status: "used",
        level: "intermediate",
        short: "the structural density relative to the fluid, which decides whether explicit coupling is stable.",
        definition: "low ratio (light structure) favors added-mass instability. the regime is part of the experiment record, not a hidden parameter.",
        intuition: "how heavy the beam is compared with the fluid it displaces.",
        why: "the same loop can be stable or explosive depending on this number.",
        inWork: "continuumx documents the density-ratio range where explicit staggered coupling is not enough.",
        related: ["added-mass-instability", "strong-coupling-iteration"]
    },
    {
        id: "force-transfer-operator",
        term: "force-transfer operator",
        categories: ["num-methods"],
        status: "used",
        level: "advanced",
        short: "the discrete map that spreads structural forces onto the fluid grid.",
        definition: "must be consistent with the velocity interpolation if interface power is to be preserved. a deliberately inconsistent operator is a test fixture.",
        intuition: "how the beam’s push is painted onto the lattice.",
        why: "a wrong map creates energy even if both solvers are fine alone.",
        inWork: "continuumx includes a bad force-transfer fixture that energy diagnostics are expected to catch.",
        related: ["discrete-delta", "interface-power"]
    },
    // ========== MACRODYNAMICS ==========
    {
        id: "macro-financial-state",
        term: "macro-financial state vector",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the five-dimensional state (π, y, c, r, i) tracked by the continuous-time macrodynamics model.",
        definition: "inflation, output gap, credit, policy rate, and investment evolve jointly under nonlinear couplings and optional stochastic shocks. the vector is the object of integration, linearization, and recovery.",
        intuition: "the minimal dashboard of the toy economy the lab actually integrates.",
        why: "every experiment is a statement about this vector’s path, spectrum, or posterior.",
        inWork: "macrodynamics’ core type is the five-state vector integrated by ode and sde solvers.",
        related: ["local-linearization-spectrum", "parameter-continuation"]
    },
    {
        id: "local-linearization-spectrum",
        term: "local linearization spectrum",
        categories: ["math", "num-methods"],
        status: "used",
        level: "advanced",
        short: "eigenvalues of the jacobian of the drift at a reference state, used as a local stability diagnostic.",
        definition: "forward-mode ad builds the jacobian; eigenvalues classify the local equilibrium. positive real parts signal local instability. global behavior still requires nonlinear simulation.",
        intuition: "a local weather report for the equilibrium — not a climate forecast.",
        why: "it is the first filter before continuation or long sde runs.",
        inWork: "macrodynamics reports spectra at baseline and shocked parameters; docs warn against treating them as global guarantees.",
        related: ["macro-financial-state", "parameter-continuation"]
    },
    {
        id: "parameter-continuation",
        term: "parameter continuation",
        categories: ["num-methods", "math"],
        status: "used",
        level: "advanced",
        short: "tracing equilibria or periodic solutions as a parameter varies, to map bifurcation structure.",
        definition: "predictor–corrector or similar steps follow a branch. folds and stability changes are recorded. not a full numerical bifurcation package claim.",
        intuition: "slowly turn a knob and watch where the steady state goes or dies.",
        why: "single-point spectra miss the global shape of the parameter landscape.",
        inWork: "macrodynamics runs continuation on selected couplings and logs branch points next to spectrum checks.",
        related: ["local-linearization-spectrum", "bifurcation-diagnostic"]
    },
    {
        id: "bifurcation-diagnostic",
        term: "bifurcation diagnostic",
        categories: ["math", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a recorded change in qualitative behavior (stability loss, fold) along a continuation path.",
        definition: "reported when a real eigenvalue crosses zero or a fold is detected under the project’s numerical tolerances. research diagnostic, not a proof of all bifurcations in the model.",
        intuition: "the place on the dial where the system’s personality changes.",
        why: "without it, continuation is just a list of points.",
        inWork: "macrodynamics tags bifurcation diagnostics in continuation reports.",
        related: ["parameter-continuation", "local-linearization-spectrum"]
    },
    {
        id: "ensemble-sde-paths",
        term: "ensemble SDE paths",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "many independent stochastic integrations used to summarize distributional behavior under shocks.",
        definition: "same drift, independent noise draws. fan charts and quantiles are descriptive of the model, not predictive of a real economy.",
        intuition: "run the movie many times with different random kicks and stack the frames.",
        why: "a single sde path is an anecdote; the ensemble is the experiment.",
        inWork: "macrodynamics ships ensemble drivers and quantile summaries for shock scenarios.",
        related: ["macro-financial-state", "shock-scenario"]
    },
    {
        id: "shock-scenario",
        term: "shock scenario",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a configured impulse or path for exogenous noise or parameter jumps used in experiments.",
        definition: "examples: credit shock, policy-rate impulse, persistent demand disturbance. always synthetic and labeled as such.",
        intuition: "press a specific bruise on the model and watch the five states respond.",
        why: "keeps experiments comparable across seeds and parameter sets.",
        inWork: "macrodynamics scenario configs name the shocked channel and the recovery window.",
        related: ["ensemble-sde-paths", "macro-financial-state"]
    },
    {
        id: "bayesian-recovery-synthetic",
        term: "Bayesian recovery (synthetic)",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "posterior inference on model parameters from synthetic trajectories generated by the same lab.",
        definition: "recovery tests whether the observation window and noise level identify selected couplings. not estimation on real national accounts.",
        intuition: "hide the knobs, show the paths, see if you can find the knobs again.",
        why: "identifiability claims need this loop, not only in-sample fit.",
        inWork: "macrodynamics runs recovery on held-out synthetic series and reports posterior width honestly.",
        related: ["identifiability-window", "ensemble-sde-paths"]
    },
    {
        id: "identifiability-window",
        term: "identifiability window",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the length and richness of data required before posterior mass on key parameters concentrates.",
        definition: "short windows leave posteriors wide even when the ode path is known. reported as a diagnostic, not a guarantee for field data.",
        intuition: "how long you have to watch before the knobs stop looking interchangeable.",
        why: "prevents overclaiming recovery from a short demo series.",
        inWork: "macrodynamics recovery reports include window length next to posterior summaries.",
        related: ["bayesian-recovery-synthetic"]
    },
    {
        id: "policy-rate-channel",
        term: "policy-rate channel",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the model pathway linking the policy rate r to output, credit, and inflation in the five-state system.",
        definition: "a structural coupling inside the research model. strength is a parameter under continuation and recovery — not an estimated taylor rule from a central bank.",
        intuition: "the interest-rate lever inside the toy economy.",
        why: "shock and continuation experiments often turn this lever first.",
        inWork: "macrodynamics documents the policy-rate channel coefficients as experimental factors.",
        related: ["macro-financial-state", "shock-scenario"]
    },
    {
        id: "credit-output-feedback",
        term: "credit–output feedback",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "two-way coupling between credit c and the output gap y in the nonlinear system.",
        definition: "credit supports activity; activity feeds credit demand. nonlinear terms can amplify stress in shock scenarios.",
        intuition: "loans and activity pushing on each other.",
        why: "it is a primary source of nonlinear response under financial shocks.",
        inWork: "macrodynamics treats credit–output feedback as a continuation and recovery target.",
        related: ["macro-financial-state", "parameter-continuation"]
    },
    {
        id: "forwarddiff-jacobian",
        term: "ForwardDiff Jacobian",
        categories: ["num-methods", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "jacobian matrices obtained by forward-mode automatic differentiation in julia.",
        definition: "used for local spectra without hand-coded derivatives. dual-number propagation through the drift function.",
        intuition: "the computer carries the derivatives while it evaluates the equations.",
        why: "hand jacobians rot when the five-state couplings change.",
        inWork: "macrodynamics builds spectra from forwarddiff jacobians at evaluation points.",
        related: ["local-linearization-spectrum"]
    },
    {
        id: "nonclaim-macro-model",
        term: "non-claim (macro model)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "explicit documentation that the five-state system is not a forecasting model or calibrated national economy.",
        definition: "research software for dynamics, stability, and recovery methodology. results are about the model, not about next quarter’s inflation.",
        intuition: "a wind tunnel, not a weather service.",
        why: "prevents the portfolio from reading as amateur macro forecasting.",
        inWork: "macrodynamics readme and reports repeat the non-claim next to every fan chart.",
        related: ["macro-financial-state", "ensemble-sde-paths"]
    },
    {
        id: "drift-diffusion-split",
        term: "drift–diffusion split",
        categories: ["math", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "separation of the deterministic drift from the diffusion term in the sde formulation.",
        definition: "ode experiments use drift only; sde experiments add diffusion. both share the same structural couplings where possible.",
        intuition: "the skeleton of the equations versus the random kicks on top.",
        why: "lets stability work stay clean before noise is introduced.",
        inWork: "macrodynamics code paths share drift definitions between ode and sde drivers.",
        related: ["ensemble-sde-paths", "macro-financial-state"]
    },
    {
        id: "recovery-prior",
        term: "recovery prior",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "the prior distribution placed on parameters in synthetic bayesian recovery experiments.",
        definition: "chosen to be weakly informative relative to the true synthetic values. prior sensitivity is noted when posteriors remain prior-dominated.",
        intuition: "what you believed about the knobs before seeing the paths.",
        why: "recovery results are meaningless without stating the prior.",
        inWork: "macrodynamics recovery configs log prior families next to posterior summaries.",
        related: ["bayesian-recovery-synthetic", "identifiability-window"]
    },
    {
        id: "trajectory-score",
        term: "trajectory score",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a path-wise error metric between integrated model output and a reference trajectory.",
        definition: "used for ode checks and for posterior predictive draws. separate from spectral diagnostics.",
        intuition: "how far the simulated movie drifted from the reference movie.",
        why: "spectra can look fine while the nonlinear path is already wrong.",
        inWork: "macrodynamics reports trajectory scores alongside eigenvalue tables.",
        related: ["local-linearization-spectrum", "ensemble-sde-paths"]
    },
    {
        id: "investment-acceleration",
        term: "investment acceleration channel",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "the model link from investment i into output and credit capacity in the five-state system.",
        definition: "structural coupling under study, not an estimated accelerator from national statistics.",
        intuition: "investment feeding activity and the balance sheet in the toy model.",
        why: "shock experiments often move investment and watch the rest of the vector.",
        inWork: "macrodynamics includes investment among continuation and recovery targets.",
        related: ["macro-financial-state", "credit-output-feedback"]
    },
    {
        id: "stability-region-map",
        term: "stability region map",
        categories: ["eng-method", "math"],
        status: "used",
        level: "advanced",
        short: "a coarse chart of parameter combinations where local spectra remain stable under the model’s linearization.",
        definition: "built from grid or continuation samples. approximate and model-specific — not a theorem for the real economy.",
        intuition: "a sketch of where the local weather stays calm.",
        why: "gives a visual companion to single-point eigenvalue tables.",
        inWork: "macrodynamics exports simple stability maps for selected two-parameter slices.",
        related: ["parameter-continuation", "local-linearization-spectrum"]
    },
    {
        id: "julia-de-stack",
        term: "Julia DE stack",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the differentialequations.jl and related tooling used for ode/sde integration in the lab.",
        definition: "solvers, callbacks, and ensemble interfaces wrap the five-state drift and diffusion. version pins belong in the reproducibility notes.",
        intuition: "the integration engine under the model.",
        why: "reproducible dynamics work needs the solver stack named.",
        inWork: "macrodynamics pins and documents its julia de stack in project metadata.",
        related: ["ensemble-sde-paths", "forwarddiff-jacobian"]
    },

    // ========== AIGRIDTWIN ==========
    {
        id: "ai-cluster-utilization",
        term: "AI cluster utilization",
        categories: ["eng-method", "cps"],
        status: "used",
        level: "intermediate",
        short: "the fraction of scheduled ai compute capacity that is actively drawing power in a scenario timestep.",
        definition: "drives it load and, with a thermal model, cooling load. synthetic schedules include training spikes and steadier inference floors.",
        intuition: "how hard the gpu hall is working right now.",
        why: "it is the primary exogenous driver of the twin’s demand side.",
        inWork: "aigridtwin scenarios parameterize utilization trajectories before power flow and thermal steps.",
        related: ["cooling-load-fraction", "workload-placement-feedback"]
    },
    {
        id: "cooling-load-fraction",
        term: "cooling load fraction",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "electrical power for cooling relative to it load, allowed to vary with utilization and ambient conditions.",
        definition: "not a fixed pue knob in every scenario. high utilization and hot ambient raise the fraction in the twin’s simplified plant model.",
        intuition: "the extra electricity that only exists because the hall is hot.",
        why: "fixed fractions understate peaks when training and weather stack.",
        inWork: "aigridtwin cooling modules expose utilization- and ambient-dependent fractions.",
        related: ["ai-cluster-utilization", "facility-pue-simplified"]
    },
    {
        id: "facility-pue-simplified",
        term: "facility PUE (simplified)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "a simplified power-usage-effectiveness style ratio used only inside synthetic scenarios.",
        definition: "total facility power over it power under the twin’s assumptions. not a measured data-center audit metric.",
        intuition: "how many watts the site draws for each watt the computers use, in the model.",
        why: "gives a readable summary without claiming field pue certification.",
        inWork: "aigridtwin reports simplified pue alongside utilization and cooling traces.",
        related: ["cooling-load-fraction", "ai-cluster-utilization"]
    },
    {
        id: "regional-dc-grid",
        term: "regional DC grid model",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a susceptance-based dc power-flow network standing in for a regional transmission system in the twin.",
        definition: "synthetic buses, lines, and transformers. sufficient for loading and redistribution studies — not an ac security analysis.",
        intuition: "a simplified map of who supplies whom when the data center ramps.",
        why: "ties facility demand to network constraints without a full ems.",
        inWork: "aigridtwin’s c++ core solves dc power flow each coupling step on the synthetic region.",
        related: ["transformer-thermal-lag-grid", "corridor-congestion"]
    },
    {
        id: "transformer-thermal-lag-grid",
        term: "transformer thermal lag (grid)",
        categories: ["eng-method", "dynamics"],
        status: "used",
        level: "intermediate",
        short: "first-order thermal dynamics on transformers feeding the data-center and regional loads.",
        definition: "temperature state lags electrical loading. high multi-hour utilization raises failure risk proxies and can trigger operational limits in scenarios.",
        intuition: "the iron does not heat instantly — and it does not cool instantly either.",
        why: "peak it load and peak thermal stress are not the same timestamp.",
        inWork: "aigridtwin advances transformer thermal states alongside dc power flow.",
        related: ["regional-dc-grid", "thermal-limit-proxy"]
    },
    {
        id: "thermal-limit-proxy",
        term: "thermal limit proxy",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "a model threshold on transformer temperature or cumulative stress used to flag operational risk.",
        definition: "not a vendor hot-spot standard. a scenario dial for when the twin should report constraint stress or force load response.",
        intuition: "the line on the thermometer where the twin starts complaining.",
        why: "without a limit, thermal lag is only a pretty state variable.",
        inWork: "aigridtwin scenarios set thermal limit proxies and log hours above threshold.",
        related: ["transformer-thermal-lag-grid", "grid-stress-signal"]
    },
    {
        id: "grid-stress-signal",
        term: "grid stress signal",
        categories: ["eng-method", "cps"],
        status: "used",
        level: "intermediate",
        short: "a scalar or vector summary of network loading, thermal headroom, and unserved energy used for feedback.",
        definition: "feeds workload placement and expansion experiments. definition is declared per scenario so metrics stay comparable.",
        intuition: "a single dashboard number for “how unhappy is the grid right now.”",
        why: "coupling needs a clear signal, not an ad-hoc pile of line flows.",
        inWork: "aigridtwin publishes the stress-signal definition next to each feedback experiment.",
        related: ["workload-placement-feedback", "corridor-congestion"]
    },
    {
        id: "workload-placement-feedback",
        term: "workload placement feedback",
        categories: ["eng-method", "cps"],
        status: "used",
        level: "advanced",
        short: "adjusting ai job placement or utilization caps in response to grid stress signals inside the twin.",
        definition: "research control loop only. can defer training bursts or shift load across synthetic sites. not a production orchestrator.",
        intuition: "the cluster listens when the grid is stressed and eases off.",
        why: "closes the loop from network back to demand — the point of a twin.",
        inWork: "aigridtwin experiments compare open-loop utilization schedules to feedback-capped schedules on the same seed.",
        related: ["grid-stress-signal", "ai-cluster-utilization"]
    },
    {
        id: "corridor-congestion",
        term: "corridor congestion",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "binding flow limits on synthetic transmission corridors serving the data-center region.",
        definition: "after dc power flow, overloaded corridors are flagged and may reduce effective deliverable capacity in the scenario logic.",
        intuition: "the highway into the campus is full.",
        why: "generation expansion without corridor capacity still fails the site.",
        inWork: "aigridtwin expansion cases track corridor congestion hours separately from energy balance.",
        related: ["regional-dc-grid", "expansion-scenario-grid"]
    },
    {
        id: "expansion-scenario-grid",
        term: "expansion scenario (grid)",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "intermediate",
        short: "a configured add of generation, corridor capacity, or on-site resources evaluated under the same demand seed.",
        definition: "compared on stress hours, unserved energy, and thermal-limit breaches. synthetic only.",
        intuition: "build something extra, replay the same ai load, see if the stress chart improves.",
        why: "turns the twin into a comparison tool instead of a single scary plot.",
        inWork: "aigridtwin cli compares baseline vs expansion packs under identical utilization traces.",
        related: ["corridor-congestion", "grid-stress-signal"]
    },
    {
        id: "on-site-resource",
        term: "on-site resource",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "generation or storage located at the data-center bus in the synthetic model.",
        definition: "reduces net import under peaks. simplified dispatch — not a full microgrid market model.",
        intuition: "power made next to the gpus instead of hauled across the corridor.",
        why: "one of the expansion levers that interacts with thermal and congestion metrics.",
        inWork: "aigridtwin expansion packs can enable on-site resources with simple availability profiles.",
        related: ["expansion-scenario-grid", "ai-cluster-utilization"]
    },
    {
        id: "unserved-energy-twin",
        term: "unserved energy (twin)",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "energy demand not met under the solved network and thermal constraints in a scenario.",
        definition: "primary reliability-style metric for comparisons. zero in baseline does not mean the model is “safe” outside the synthetic assumptions.",
        intuition: "the load that never got power in this run.",
        why: "stress signals need a consequence metric, not only line loadings.",
        inWork: "aigridtwin reports unserved energy next to congestion and thermal breach hours.",
        related: ["grid-stress-signal", "expansion-scenario-grid"]
    },
    {
        id: "coupling-timestep-grid",
        term: "coupling timestep (grid twin)",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the shared time step at which utilization, cooling, power flow, and thermal states exchange data.",
        definition: "too coarse misses peaks; too fine wastes compute and can chatter against controls. chosen per scenario family.",
        intuition: "how often the campus and the grid compare notes.",
        why: "multi-physics twins fail quietly when the step is wrong.",
        inWork: "aigridtwin documents coupling timesteps alongside solver tolerances in experiment configs.",
        related: ["workload-placement-feedback", "transformer-thermal-lag-grid"]
    },
    {
        id: "synthetic-region",
        term: "synthetic region",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "the fictional geography and network used by the twin — not a real balancing authority model.",
        definition: "buses, corridors, and facilities are research fixtures. results do not transfer to a named grid without a separate validation program.",
        intuition: "a made-up service territory sized for experiments.",
        why: "keeps the project honest about external validity.",
        inWork: "aigridtwin readme states synthetic-region limits next to every map-like figure.",
        related: ["regional-dc-grid", "nonclaim-grid-twin"]
    },
    {
        id: "nonclaim-grid-twin",
        term: "non-claim (grid twin)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "explicit statement that aigridtwin is not a utility planning tool, iso model, or operational digital twin.",
        definition: "research coupling of simplified demand, thermal, and dc network models. no certified planning use.",
        intuition: "a lab bench, not a control room.",
        why: "“digital twin” language otherwise overclaims.",
        inWork: "aigridtwin release notes and reports repeat the non-claim.",
        related: ["synthetic-region", "grid-stress-signal"]
    },
    {
        id: "utilization-schedule",
        term: "utilization schedule",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "a time series of target ai cluster utilization used as a scenario input.",
        definition: "may include training bursts, idle valleys, and inference floors. feedback experiments modify realized utilization relative to the schedule.",
        intuition: "the planned busyness chart before the grid talks back.",
        why: "reproducible demand needs a declared schedule, not ad-hoc random load.",
        inWork: "aigridtwin stores utilization schedules as first-class scenario artifacts.",
        related: ["ai-cluster-utilization", "workload-placement-feedback"]
    },
    {
        id: "ambient-coupling",
        term: "ambient coupling",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "dependence of cooling power on outdoor temperature in the simplified plant model.",
        definition: "hot ambient raises cooling load fraction for the same it load. synthetic weather traces drive the effect.",
        intuition: "the same compute job costs more electricity when it is already hot outside.",
        why: "weather and utilization stack in real peaks; the twin should allow that stack.",
        inWork: "aigridtwin scenarios can enable ambient coupling on the cooling module.",
        related: ["cooling-load-fraction", "facility-pue-simplified"]
    },
    {
        id: "cpp-python-boundary",
        term: "C++/Python boundary",
        categories: ["soft-eng"],
        status: "used",
        level: "intermediate",
        short: "the split where power-flow and thermal kernels run in c++ and scenario orchestration runs in python.",
        definition: "data crossing the boundary is explicit (arrays, configs, result tables). avoids hidden dual implementations of the network solve.",
        intuition: "heavy math in c++, experiment glue in python.",
        why: "performance and clarity without maintaining two solvers.",
        inWork: "aigridtwin keeps dc power flow and thermal integration on the c++ side of the boundary.",
        related: ["regional-dc-grid", "coupling-timestep-grid"]
    },
    // ========== NEURALSDE ==========
    {
        id: "neural-sde",
        term: "neural SDE",
        categories: ["ml-ai", "math", "num-methods"],
        status: "used",
        level: "advanced",
        short: "a stochastic differential equation whose drift and/or diffusion are parameterized by neural networks.",
        definition: "an itô sde dx = μ_θ(x,t) dt + σ_φ(x,t) dW where μ and/or σ are neural maps. training uses path simulations and trajectory- or moment-based losses rather than a closed-form likelihood in the general case.",
        intuition: "let the network write the instantaneous mean and noise scale of a continuous-time random process.",
        why: "flexible dynamics without committing to a single classical specification — at the cost of harder identification and calibration.",
        inWork: "neuralsde trains lux-based drift and diffusion heads on synthetic processes and judges them with calibration and shift tests, not path mse alone.",
        related: ["ito-sde", "diffusion-recovery", "path-mse"]
    },
    {
        id: "ito-sde",
        term: "Itô SDE",
        categories: ["math", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a stochastic differential equation interpreted in the itô sense, with drift and diffusion coefficients driving an itô integral.",
        definition: "dx = μ(x,t) dt + σ(x,t) dW under itô calculus. discrete training schemes must respect the discretisation bias of the chosen integrator.",
        intuition: "the continuous-time random walk whose local mean and local noise width are prescribed by μ and σ.",
        why: "it is the default modeling frame for the lab’s synthetic truths and neural models.",
        inWork: "neuralsde’s process library and neural models are formulated as itô sdes integrated with sciml/stablediff eq tooling.",
        related: ["neural-sde", "euler-maruyama", "diffusion-coefficient"]
    },
    {
        id: "diffusion-coefficient",
        term: "diffusion coefficient",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "the σ factor that scales instantaneous brownian increments in an sde; governs conditional variance structure.",
        definition: "may be constant, diagonal, or state-dependent. must stay positive definite (or positive in 1d) for the sde to remain well-posed in standard forms.",
        intuition: "how wide the random kicks are right now.",
        why: "path-matching can hide wrong σ behind a compensating drift; recovery of σ is a first-class scientific target.",
        inWork: "neuralsde supports constant, diagonal, and state-dependent diffusion heads and clamps scales positive during training.",
        related: ["diffusion-recovery", "neural-sde", "softplus-clamp"]
    },
    {
        id: "diffusion-recovery",
        term: "diffusion recovery",
        categories: ["eng-method", "ml-ai"],
        status: "used",
        level: "advanced",
        short: "the ability of a trained model to reproduce the true diffusion structure, not only sample paths.",
        definition: "assessed via conditional variance, increment moments, and calibration of predictive intervals against synthetic truth. low path mse alone is insufficient evidence.",
        intuition: "did you learn the noise, or only the average curve?",
        why: "it is the central failure mode neural sde work must confront.",
        inWork: "neuralsde’s experiments deliberately contrast path fit with diffusion recovery metrics on known synthetic processes.",
        related: ["path-mse", "moment-matching-loss", "predictive-calibration"]
    },
    {
        id: "path-mse",
        term: "path MSE",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "foundational",
        short: "mean squared error between simulated model trajectories and observed (or synthetic) paths.",
        definition: "a pragmatic training signal for neural sdes. does not uniquely identify drift and diffusion from discrete observations.",
        intuition: "how close the drawn curves sit to the data curves.",
        why: "necessary but not sufficient for claiming correct stochastic dynamics.",
        inWork: "neuralsde uses path mse as one term and pairs it with moment and calibration diagnostics so it cannot stand alone in reports.",
        related: ["diffusion-recovery", "moment-matching-loss"]
    },
    {
        id: "moment-matching-loss",
        term: "moment-matching loss",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "advanced",
        short: "penalty on discrepancies between empirical moments of increments (or states) and model-implied moments.",
        definition: "added alongside path mse to pressure the diffusion structure toward the observed variability. still not an exact sde likelihood.",
        intuition: "make the average size of the kicks match, not only the center line of the path.",
        why: "reduces the drift-compensates-diffusion failure mode under discrete sampling.",
        inWork: "neuralsde training objectives combine path mse with moment terms; docs refuse to call this exact likelihood training.",
        related: ["path-mse", "diffusion-recovery"]
    },
    {
        id: "predictive-calibration",
        term: "predictive calibration",
        categories: ["ml-ai", "eng-method"],
        status: "used",
        level: "advanced",
        short: "agreement between nominal predictive interval coverage and empirical hit rates on held-out paths.",
        definition: "a model is calibrated if about 90% of outcomes fall in its 90% intervals. miscalibration can coexist with small path mse.",
        intuition: "when the model says ‘90% sure,’ is it right 90% of the time?",
        why: "uncertainty estimates are otherwise decorative.",
        inWork: "neuralsde’s calibration module and evaluate_calibration.jl report coverage and related scores per experiment.",
        related: ["diffusion-recovery", "distribution-shift-sde"]
    },
    {
        id: "distribution-shift-sde",
        term: "distribution shift (SDE)",
        categories: ["ml-ai", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "evaluation under process parameters, noise scales, or initial conditions different from the training distribution.",
        definition: "deliberate shifts expose whether learned dynamics generalize or only interpolate the training measure.",
        intuition: "train on calm weather, test in a storm — does the model’s uncertainty still make sense?",
        why: "financial and physical regimes move; shift suites are part of trustworthiness.",
        inWork: "neuralsde’s run_distribution_shift.jl sweeps drift, diffusion, and initial-condition shifts and logs calibration under each.",
        related: ["predictive-calibration", "neural-sde"]
    },
    {
        id: "euler-maruyama",
        term: "Euler–Maruyama",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "a first-order discretisation of itô sdes: x_{n+1} = x_n + μΔt + σΔW.",
        definition: "simple and ubiquitous; introduces discretisation bias that interacts with training objectives when Δt is not tiny.",
        intuition: "take a small step with the drift, then add a gaussian kick scaled by σ√Δt.",
        why: "default workhorse for synthetic generation and many neural sde train loops.",
        inWork: "neuralsde’s early training paths use fixed-step euler–maruyama through sciml-compatible integrators.",
        related: ["ito-sde", "neural-sde"]
    },
    {
        id: "ornstein-uhlenbeck",
        term: "Ornstein–Uhlenbeck process",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "a mean-reverting gaussian diffusion; standard classical baseline for neural sde recovery tests.",
        definition: "dx = κ(θ − x) dt + σ dW. known transition densities make it a sharp test for calibration and diffusion recovery.",
        intuition: "noise around a spring pulling back to a mean level.",
        why: "if a neural sde cannot recover ou structure under synthetic truth, more complex claims are premature.",
        inWork: "neuralsde’s baseline and training scripts use ou as a primary synthetic process.",
        related: ["geometric-brownian-motion", "diffusion-recovery"]
    },
    {
        id: "geometric-brownian-motion",
        term: "geometric Brownian motion",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "dx = μx dt + σx dW; classic multiplicative-noise process used as a financial baseline.",
        definition: "log-state is arithmetic brownian motion. provides a second classical check beyond ou for neural drift/diffusion learning.",
        intuition: "random growth where noise scales with the level itself.",
        why: "state-dependent noise is a minimal step toward realistic financial dynamics.",
        inWork: "neuralsde includes gbm generators and baseline comparisons alongside ou.",
        related: ["ornstein-uhlenbeck", "state-dependent-diffusion"]
    },
    {
        id: "state-dependent-diffusion",
        term: "state-dependent diffusion",
        categories: ["math", "ml-ai"],
        status: "used",
        level: "advanced",
        short: "σ = σ(x,t) rather than a constant scale; diffusion varies with the state.",
        definition: "harder to identify from discrete paths. neural parameterizations must keep σ positive and well-conditioned.",
        intuition: "quiet in some regions of state space, noisy in others.",
        why: "many real systems are heteroskedastic; constant-σ models are often misspecified.",
        inWork: "neuralsde implements state-dependent diffusion heads and tests recovery against synthetic state-dependent truths.",
        related: ["diffusion-coefficient", "softplus-clamp", "diffusion-recovery"]
    },
    {
        id: "softplus-clamp",
        term: "softplus diffusion clamp",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "mapping raw network outputs through softplus (and a small floor) so diffusion scales stay positive.",
        definition: "σ = max(softplus(raw), ε) prevents non-positive diffusion that breaks sde steps and calibration.",
        intuition: "a smooth one-way door that keeps noise width above zero.",
        why: "unconstrained outputs routinely wander negative during training and crash integrators.",
        inWork: "neuralsde clamps constant, diagonal, and state-dependent diffusion scales with softplus + ε.",
        related: ["state-dependent-diffusion", "diffusion-coefficient"]
    },
    {
        id: "regime-unaware-model",
        term: "regime-unaware model",
        categories: ["ml-ai", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "a neural sde without explicit latent regime indicators, trained against data that may include switches.",
        definition: "used as a deliberate misspecification in showcase experiments to show calibration and residual failure modes.",
        intuition: "one set of weights trying to cover two weather systems.",
        why: "honest demos of failure under misspecification beat silent averaging.",
        inWork: "neuralsde’s regime showcase pairs switching synthetic truth with a regime-unaware neural model on purpose.",
        related: ["distribution-shift-sde", "predictive-calibration"]
    },
    {
        id: "diagonal-diffusion",
        term: "diagonal diffusion",
        categories: ["math", "ml-ai"],
        status: "used",
        level: "intermediate",
        short: "a diffusion matrix restricted to diagonal form; coordinates are driven by independent brownian motions after scaling.",
        definition: "reduces parameters and keeps positivity checks simple. cannot represent instantaneous cross-noise without extension.",
        intuition: "each state variable gets its own noise knob, no direct instantaneous noise coupling.",
        why: "a deliberate scope limit for v0.1 experiments and implementation simplicity.",
        inWork: "neuralsde documents diagonal diffusion as a design choice for the current experiment suite, not a universal claim.",
        related: ["diffusion-coefficient", "neural-sde"]
    },
    {
        id: "sciml-sde-stack",
        term: "SciML SDE stack",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "the julia sciml tooling (stochasticdiffeq, scimlbase, related) used to define and integrate sdes.",
        definition: "provides integrators, problem types, and hooks used by both classical baselines and neural-forced dynamics in the lab.",
        intuition: "the numerical engine under the models.",
        why: "reproducible sde research needs a named, versioned integrator stack.",
        inWork: "neuralsde pins and uses stochasticdiffeq / scimlbase with stablerngs for seeded experiments.",
        related: ["euler-maruyama", "ito-sde"]
    },
    {
        id: "lux-drift-head",
        term: "Lux drift head",
        categories: ["ml-ai", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a lux.jl neural network parameterizing the sde drift μ_θ(x,t).",
        definition: "explicit, trainable drift map composed with the integrator. parameters stored for checkpointing and mutation in the custom train loop.",
        intuition: "the network that proposes the instantaneous mean change.",
        why: "separating drift and diffusion heads makes ablation and positivity constraints clearer.",
        inWork: "neuralsde builds drift and diffusion as lux models and trains them under path and moment losses.",
        related: ["neural-sde", "lux-diffusion-head"]
    },
    {
        id: "lux-diffusion-head",
        term: "Lux diffusion head",
        categories: ["ml-ai", "soft-eng"],
        status: "used",
        level: "intermediate",
        short: "a lux.jl network (or parameterized map) for σ_φ, with constraints to keep scales positive.",
        definition: "paired with the drift head; outputs pass through softplus/floor before the sde step.",
        intuition: "the network that proposes the instantaneous noise width.",
        why: "diffusion is the scientifically fragile part of neural sde learning.",
        inWork: "neuralsde’s diffusion heads implement constant, diagonal, and state-dependent forms under lux.",
        related: ["lux-drift-head", "softplus-clamp", "diffusion-recovery"]
    },
    {
        id: "synthetic-truth-process",
        term: "synthetic truth process",
        categories: ["eng-method", "experimental"],
        status: "used",
        level: "foundational",
        short: "a classical sde with known parameters used to generate training and evaluation paths.",
        definition: "ground truth remains available for recovery metrics. not a substitute for real-market validation.",
        intuition: "a known machine that prints paths so you can grade the student model.",
        why: "without synthetic truth, diffusion recovery claims are unfalsifiable in a small lab setting.",
        inWork: "neuralsde’s data generation writes paths and parameter sidecars from ou, gbm, and state-dependent truths.",
        related: ["diffusion-recovery", "ornstein-uhlenbeck", "geometric-brownian-motion"]
    },
    {
        id: "nonclaim-neural-sde",
        term: "non-claim (neural SDE)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "explicit statement that neuralsde is research tooling for calibration and recovery — not a trading system or market-edge claim.",
        definition: "results are about synthetic processes, numerical experiments, and failure modes under shift and misspecification.",
        intuition: "a lab bench for stochastic models, not a blotter.",
        why: "scientific-ml finance repos are easy to over-read as product promises.",
        inWork: "neuralsde readme, status, and publish notes repeat the non-claim next to every showcase result.",
        related: ["neural-sde", "predictive-calibration"]
    },
    // ========== ENERGY PDE ==========
    {
        id: "stochastic-partial-differential-equation",
        term: "stochastic PDE (SPDE)",
        categories: ["num-methods", "math", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a partial differential equation driven by noise in space and/or time.",
        definition: "an evolution equation for a field u(x,t) that includes a stochastic forcing term (additive, multiplicative, or spatially correlated). solutions are random fields; statistics are estimated by ensemble methods.",
        intuition: "the heat equation, but the right-hand side keeps getting random kicks that may be smoother in space than white noise.",
        why: "energy-system abstractions that only use ODEs miss spatial structure; spdes are a controlled way to put that structure under uncertainty.",
        inWork: "energypde’s core models are deterministic pdes plus configurable stochastic forcing on 1-d and 2-d domains.",
        related: ["spatial-energy-field", "spatially-correlated-forcing", "monte-carlo-spde-ensemble"]
    },
    {
        id: "spatial-energy-field",
        term: "spatial energy field",
        categories: ["eng-method", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "a continuous field u(x,t) used as a research abstraction of regional energy-system stress or imbalance.",
        definition: "not a bus voltage or a real locational marginal price. it is a scalar field whose diffusion, reaction, and noise terms stand in for spatial equalization, local imbalance, and unresolved uncertainty.",
        intuition: "a map of pressure across a simplified region that spreads, recovers, and fluctuates.",
        why: "keeps the numerics honest without claiming a full power-flow twin.",
        inWork: "energypde evolves u on corridor and surface domains under configurable reaction and forcing.",
        related: ["corridor-domain-1d", "regional-surface-2d", "transmission-diffusion-analogy"]
    },
    {
        id: "corridor-domain-1d",
        term: "1-D corridor domain",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "foundational",
        short: "a line segment [0, L] used as the simplest spatial domain for energy-field experiments.",
        definition: "uniform cell-centered grid with configurable length, resolution, and boundary conditions. first place analytical diffusion tests and correlated forcing are validated.",
        intuition: "a single transmission corridor reduced to a stick.",
        why: "cheap enough for ensembles and exact enough for manufactured-solution checks.",
        inWork: "energypde’s 1-d corridor is the default for convergence and supply-shock ensemble studies.",
        related: ["regional-surface-2d", "spatial-energy-field"]
    },
    {
        id: "regional-surface-2d",
        term: "2-D regional surface",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "a rectangular domain [0,Lx]×[0,Ly] for spatially distributed energy-field runs.",
        definition: "uniform 2-d grid with the same reaction, diffusion, and forcing machinery as the corridor, at higher cost.",
        intuition: "a flat map of a simplified region instead of a single line.",
        why: "some pattern formation and localized imbalance effects need two dimensions.",
        inWork: "energypde uses the 2-d surface for reaction-form comparisons and cost baselining.",
        related: ["corridor-domain-1d", "spatial-energy-field"]
    },
    {
        id: "transmission-diffusion-analogy",
        term: "transmission–diffusion analogy",
        categories: ["eng-method"],
        status: "used",
        level: "intermediate",
        short: "interpreting diffusion of the energy field as idealized spatial equalization, not as physical power flow.",
        definition: "the laplacian term spreads local imbalance across the domain. it is explicitly not a dc or ac power-flow model.",
        intuition: "stress leaks to neighbors the way heat leaks — a metaphor with numerical consequences, not a grid code.",
        why: "without the non-claim, readers over-read the model as operational.",
        inWork: "energypde docs and publish notes state the analogy limit next to every diffusion experiment.",
        related: ["spatial-energy-field", "reaction-diffusion-energy"]
    },
    {
        id: "reaction-diffusion-energy",
        term: "reaction–diffusion (energy field)",
        categories: ["num-methods", "math"],
        status: "used",
        level: "intermediate",
        short: "∂u/∂t = D∇²u + R(u,s,d) with local reaction driven by generation–demand imbalance.",
        definition: "reaction forms in energypde include linear recovery, logistic growth, and cubic bistable dynamics, each plus an imbalance source.",
        intuition: "the field spreads and also tries to relax (or tip) based on local supply and demand.",
        why: "pure diffusion cannot hold a persistent local stress pattern; reaction supplies that mechanism.",
        inWork: "energypde’s reaction-form comparison experiment swaps R while holding D and forcing fixed.",
        related: ["linear-recovery-reaction", "logistic-reaction-energy", "cubic-bistable-reaction"]
    },
    {
        id: "linear-recovery-reaction",
        term: "linear recovery reaction",
        categories: ["math", "eng-method"],
        status: "used",
        level: "foundational",
        short: "R = −γu + (s − d); mean-reverting local pressure plus imbalance.",
        definition: "the simplest local term: pull toward zero stress at rate γ while supply minus demand acts as a source.",
        intuition: "a spring on the field value, plus a push from local mismatch.",
        why: "baseline reaction before nonlinear forms are introduced.",
        inWork: "energypde uses linear recovery as the default smooth reaction in many corridor runs.",
        related: ["reaction-diffusion-energy", "logistic-reaction-energy"]
    },
    {
        id: "logistic-reaction-energy",
        term: "logistic reaction (energy)",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "R = r u (1 − u/K) + (s − d); bounded growth with carrying capacity.",
        definition: "nonlinear reaction that saturates the field instead of allowing unbounded linear growth under persistent imbalance.",
        intuition: "the system can only get so stressed before the local term flattens.",
        why: "tests whether saturation changes ensemble tails versus pure linear recovery.",
        inWork: "energypde’s 2-d reaction comparison includes logistic as the saturating case.",
        related: ["reaction-diffusion-energy", "cubic-bistable-reaction"]
    },
    {
        id: "cubic-bistable-reaction",
        term: "cubic bistable reaction",
        categories: ["math", "eng-method"],
        status: "used",
        level: "advanced",
        short: "R = u − u³ + (s − d); allen–cahn-like local dynamics with two preferred states.",
        definition: "allows patch-like structures under strong local imbalance; stiffer for explicit time integrators.",
        intuition: "the field prefers sitting near ±1 and pays a cost to stay in between.",
        why: "stresses both the numerics and the interpretation of ‘imbalance’ as a multistable process.",
        inWork: "energypde’s euler vs rk4 experiment uses cubic reaction to expose stability limits.",
        related: ["reaction-diffusion-energy", "logistic-reaction-energy"]
    },
    {
        id: "spatially-correlated-forcing",
        term: "spatially correlated forcing",
        categories: ["num-methods", "math"],
        status: "used",
        level: "advanced",
        short: "stochastic forcing whose values at nearby points are correlated, not independent white noise.",
        definition: "often built from a gaussian field with an exponential or similar kernel; correlation length is a first-class parameter.",
        intuition: "a weather system hits a whole region together instead of raining independently on every grid cell.",
        why: "independent cell noise understates regional co-movement of supply and demand shocks.",
        inWork: "energypde’s correlated-forcing prototype and supply-shock ensembles set correlation length relative to domain size.",
        related: ["additive-noise-forcing", "monte-carlo-spde-ensemble", "stochastic-partial-differential-equation"]
    },
    {
        id: "additive-noise-forcing",
        term: "additive noise forcing",
        categories: ["num-methods", "math"],
        status: "used",
        level: "intermediate",
        short: "stochastic term added to the pde right-hand side, independent of the state u.",
        definition: "simplest random drive; intensity can be constant or modulated in time. multiplicative noise is left for later scope.",
        intuition: "random kicks that do not get stronger just because the field is already large.",
        why: "clear baseline before state-dependent noise complicates well-posedness and numerics.",
        inWork: "energypde supports additive forcing on top of the deterministic diffusion/reaction operators.",
        related: ["spatially-correlated-forcing", "stochastic-partial-differential-equation"]
    },
    {
        id: "monte-carlo-spde-ensemble",
        term: "Monte Carlo SPDE ensemble",
        categories: ["num-methods", "experimental"],
        status: "used",
        level: "intermediate",
        short: "many independent spde paths under fixed seeds, summarized by quantiles and spread — not single anecdotes.",
        definition: "ensemble diagnostics for mean field, variance, and regional concentration of uncertainty under shocks.",
        intuition: "run the storm a hundred times and plot the fan, not one scary path.",
        why: "stochastic field models without ensembles are storytelling.",
        inWork: "energypde’s supply-shock experiment reports quantiles on the corridor domain.",
        related: ["spatially-correlated-forcing", "stochastic-partial-differential-equation"]
    },
    {
        id: "analytical-diffusion-oracle",
        term: "analytical diffusion oracle",
        categories: ["num-methods", "experimental"],
        status: "used",
        level: "intermediate",
        short: "closed-form heat-equation solution used to score spatial and temporal convergence.",
        definition: "sinusoidal initial data under homogeneous dirichlet conditions yields an exact decaying mode; l2 error vs this oracle validates the scheme before reaction or noise is added.",
        intuition: "a known answer key for the pure diffusion homework.",
        why: "if the code cannot hit the oracle under refinement, nothing downstream is trustworthy.",
        inWork: "energypde’s convergence experiment is gated on the analytical diffusion oracle.",
        related: ["corridor-domain-1d", "finite-volume-energy-scheme"]
    },
    {
        id: "finite-volume-energy-scheme",
        term: "finite-volume energy scheme",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "cell-centered finite-volume discretization of diffusion/advection fluxes for the energy field.",
        definition: "conserves discrete mass when face fluxes are consistent; compared against finite-difference on the same grids.",
        intuition: "account for what flows through each cell face instead of only sampling derivatives at nodes.",
        why: "mass leaks under advection are easier to see and fix in flux form.",
        inWork: "energypde’s fv vs fd experiment and the open-boundary mass-leak fix both live in the finite-volume path.",
        related: ["analytical-diffusion-oracle", "advection-diffusion-energy"]
    },
    {
        id: "advection-diffusion-energy",
        term: "advection–diffusion (energy field)",
        categories: ["num-methods", "math"],
        status: "used",
        level: "intermediate",
        short: "∂u/∂t + ∇·(v u) = ∇·(D ∇u) + f with an abstract transport field v.",
        definition: "v is idealized directed coupling, not electrical power flow. discrete divergence must include the advective face flux or mass leaks.",
        intuition: "the stress is carried along a preferred direction while still spreading.",
        why: "tests flux accounting and boundary conditions harder than pure diffusion.",
        inWork: "energypde’s mass-leak debug was on the advection–diffusion configuration.",
        related: ["finite-volume-energy-scheme", "transmission-diffusion-analogy"]
    },
    {
        id: "pde-ode-region-coupling",
        term: "PDE–ODE region coupling",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "a global scalar z(t) exchanged with the spatial field u through a linear coupling term.",
        definition: "lets a region-level state co-evolve with the field without expanding into a full multi-market model.",
        intuition: "one dial for the whole region that talks to the map.",
        why: "bridge between pure field models and aggregate macro-style states.",
        inWork: "energypde’s pde–ode smoke logs field norms and z together under moderate coupling strength.",
        related: ["spatial-energy-field", "reaction-diffusion-energy"]
    },
    {
        id: "energy-field-nonclaim",
        term: "non-claim (energy field)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "explicit statement that energypde is a research spde abstraction — not an operational market or transmission simulator.",
        definition: "results are about numerics, ensembles, and modeling choices on synthetic domains.",
        intuition: "a lab bench for spatial stress under noise, not a utility planning tool.",
        why: "spatial energy software is easy to over-read as a digital twin.",
        inWork: "energypde readme, docs, and publish journal entry repeat the non-claim next to capabilities.",
        related: ["spatial-energy-field", "transmission-diffusion-analogy"]
    },

    // ========== DIFFERENTIABLE MARKETS ==========
    {
        id: "gradient-trustworthiness",
        term: "gradient trustworthiness",
        categories: ["eng-method", "num-methods", "ml-ai"],
        status: "used",
        level: "advanced",
        short: "whether a computed gradient faithfully represents the intended mathematical sensitivity for calibration or optimization.",
        definition: "assessed by comparison to analytical references, adjoint-style checks, cosine similarity, sign agreement, and calibration outcomes under controlled step sizes and noise.",
        intuition: "the arrow the optimizer follows might be pointing the wrong way even if the code ‘ran ad.’",
        why: "differentiable programming is not a free correctness theorem.",
        inWork: "differentiablemarkets is built around measuring gradient trustworthiness across fd and forward-mode backends.",
        related: ["cosine-similarity-gradient", "sign-agreement-metric", "fd-step-sensitivity"]
    },
    {
        id: "cosine-similarity-gradient",
        term: "cosine similarity (gradients)",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "cos(θ) between two gradient vectors; near 1 means they point the same way regardless of scale.",
        definition: "used to compare finite-difference and automatic-differentiation gradients (or either against an analytical reference) without requiring identical magnitudes.",
        intuition: "same direction, maybe different length — still useful for optimizer steps.",
        why: "relative error alone can look bad on small components while the overall direction is fine (or vice versa).",
        inWork: "differentiablemarkets reports cosine similarity on every backend comparison experiment.",
        related: ["sign-agreement-metric", "gradient-trustworthiness"]
    },
    {
        id: "sign-agreement-metric",
        term: "sign agreement metric",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "foundational",
        short: "fraction of gradient components that share the same sign across two methods.",
        definition: "a coarse but critical check: if signs disagree on a stiff parameter, the optimizer may climb the wrong way.",
        intuition: "are we at least both saying ‘increase’ or both saying ‘decrease’?",
        why: "catches catastrophic fd failures that average error metrics can soft-pedal.",
        inWork: "differentiablemarkets logs sign agreement alongside abs/rel error in the unified gradient api.",
        related: ["cosine-similarity-gradient", "fd-step-sensitivity"]
    },
    {
        id: "fd-step-sensitivity",
        term: "finite-difference step sensitivity",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "dependence of fd gradient quality on the perturbation size h.",
        definition: "too large → truncation error; too small → floating-point cancellation. the usable window is problem-dependent and often narrow under noisy path objectives.",
        intuition: "the derivative estimate has a goldilocks zone for h.",
        why: "a single default h is a common silent failure mode in calibration pipelines.",
        inWork: "differentiablemarkets’ step-size sweep experiment maps error and cosine vs log-spaced h.",
        related: ["gradient-trustworthiness", "sign-agreement-metric"]
    },
    {
        id: "forward-mode-calibration-grad",
        term: "forward-mode gradient (calibration)",
        categories: ["num-methods", "ml-ai"],
        status: "used",
        level: "intermediate",
        short: "gradient obtained by forward-mode automatic differentiation (e.g. dual numbers / jvp) through the model and loss.",
        definition: "exact for smooth elementary code up to floating-point; cost scales with parameter dimension. used as a high-quality baseline against finite differences.",
        intuition: "push a tiny dual perturbation through the whole program and read the derivative off the dual part.",
        why: "gives a reproducible reference when analytical greeks are unavailable.",
        inWork: "differentiablemarkets’ compute_gradient api exposes a forward-mode backend via forwarddiff.",
        related: ["fd-step-sensitivity", "unified-gradient-api"]
    },
    {
        id: "unified-gradient-api",
        term: "unified gradient API",
        categories: ["soft-eng", "num-methods"],
        status: "used",
        level: "foundational",
        short: "single entry point that runs fd or forward-mode backends and returns shared error metrics.",
        definition: "keeps experiment code from forking per method so comparisons stay controlled.",
        intuition: "one switch, same report columns.",
        why: "without it, every notebook reinvents slightly different metrics.",
        inWork: "differentiablemarkets experiments 01–10 call the unified compute_gradient path.",
        related: ["forward-mode-calibration-grad", "cosine-similarity-gradient"]
    },
    {
        id: "black-scholes-greeks-reference",
        term: "Black–Scholes Greeks reference",
        categories: ["math", "eng-method"],
        status: "used",
        level: "intermediate",
        short: "closed-form delta, vega, theta, rho used as ground truth for gradient checks on the call/put price.",
        definition: "analytical sensitivities of the black–scholes formula; locked in unit tests and experiment 01.",
        intuition: "the answer key for ‘did our gradient of price w.r.t. σ actually match vega?’",
        why: "if a stack cannot hit analytical vega, pathwise claims later are premature.",
        inWork: "differentiablemarkets’ bs module and ad-vs-analytic vega experiment use these references.",
        related: ["price-fitting-objective", "gradient-trustworthiness"]
    },
    {
        id: "price-fitting-objective",
        term: "price-fitting objective",
        categories: ["eng-method", "ml-ai"],
        status: "used",
        level: "intermediate",
        short: "calibration loss that matches model prices (or a price surface) to observed or synthetic targets.",
        definition: "typically a squared error in price space; gradients w.r.t. parameters drive projected gd or similar.",
        intuition: "make the model’s sticker prices line up with the targets.",
        why: "standard first calibration story before moment or path objectives.",
        inWork: "differentiablemarkets uses price-fitting in fd step-size and backend comparison experiments.",
        related: ["moment-recovery-objective", "projected-gd-box"]
    },
    {
        id: "moment-recovery-objective",
        term: "moment-recovery objective",
        categories: ["eng-method", "ml-ai"],
        status: "used",
        level: "intermediate",
        short: "calibration loss on statistical moments of a process (means, variances, covariances) rather than full prices.",
        definition: "useful for ou/gbm-style recovery checks where closed-form moments exist.",
        intuition: "match the average size and spread of the noise, not only a single price number.",
        why: "separates ‘got the distribution shape’ from ‘got one option quote.’",
        inWork: "differentiablemarkets’ init-sensitivity experiment uses an ou moment-recovery objective.",
        related: ["price-fitting-objective", "ou-adjoint-reference"]
    },
    {
        id: "projected-gd-box",
        term: "projected gradient descent (box)",
        categories: ["num-methods", "ml-ai"],
        status: "used",
        level: "intermediate",
        short: "gradient step followed by projection onto a box of admissible parameter values.",
        definition: "after θ ← θ − η∇L, each coordinate is clipped to [lo, hi]. active-set frequency is a useful diagnostic.",
        intuition: "take a step, then shove parameters back inside the legal fence.",
        why: "volatilities and rates often cannot be negative; unconstrained steps wander.",
        inWork: "differentiablemarkets’ projected-gd experiment reports how often the projection is active.",
        related: ["softplus-parameter-reparam", "price-fitting-objective"]
    },
    {
        id: "softplus-parameter-reparam",
        term: "softplus parameter reparameterization",
        categories: ["ml-ai", "num-methods"],
        status: "used",
        level: "intermediate",
        short: "mapping an unconstrained variable through softplus so a positive parameter stays positive without hard clipping.",
        definition: "θ = softplus(z) keeps σ > 0 and yields smooth gradients; compared against hard box projection.",
        intuition: "a soft one-way door instead of a brick wall at zero.",
        why: "hard clips can stall with zero gradient on the boundary; softplus keeps motion in the interior.",
        inWork: "differentiablemarkets compares softplus vs hard clip on volatility calibration runs.",
        related: ["projected-gd-box", "gradient-trustworthiness"]
    },
    {
        id: "heston-euler-path-grad",
        term: "Heston Euler path gradient",
        categories: ["num-methods", "eng-method"],
        status: "used",
        level: "advanced",
        short: "gradient of a loss on euler-discretized heston trajectories via fd or forward-mode ad.",
        definition: "path noise interacts with fd step size; cosine similarity can drop even when the deterministic bs case looked perfect.",
        intuition: "same gradient machinery, but the path keeps jittering under the finite-difference probe.",
        why: "exposes reliability limits that smooth analytical models hide.",
        inWork: "differentiablemarkets’ heston path experiment documents fd vs forward-mode under stochastic jitter.",
        related: ["fd-step-sensitivity", "gradient-trustworthiness"]
    },
    {
        id: "ou-adjoint-reference",
        term: "OU adjoint reference",
        categories: ["num-methods", "math"],
        status: "used",
        level: "advanced",
        short: "exact sensitivity of a terminal cost on the ornstein–uhlenbeck ode used as a gradient reference.",
        definition: "adjoint-style (or closed linear) sensitivity compared to forward-mode through the discretized trajectory.",
        intuition: "a cheap ‘known answer’ for pathwise derivatives on a linear mean-reverting system.",
        why: "validates the ad pipeline before noisier models.",
        inWork: "differentiablemarkets’ ou adjoint vs forward-mode experiment locks this check.",
        related: ["moment-recovery-objective", "forward-mode-calibration-grad"]
    },
    {
        id: "truncation-cancellation-tradeoff",
        term: "truncation–cancellation tradeoff",
        categories: ["num-methods"],
        status: "used",
        level: "intermediate",
        short: "the competing errors in finite differences: large h biases the derivative; small h loses digits to floating-point cancellation.",
        definition: "visible as a U-shaped error curve versus log h on smooth problems; the floor rises under noisy objectives.",
        intuition: "squeeze h and the estimate first gets better, then turns to mush.",
        why: "explains why ‘just use 1e-8’ is not a strategy.",
        inWork: "differentiablemarkets’ fd step-size sweep is the explicit map of this tradeoff.",
        related: ["fd-step-sensitivity", "cosine-similarity-gradient"]
    },
    {
        id: "init-sensitivity-calibration",
        term: "initialization sensitivity (calibration)",
        categories: ["eng-method", "ml-ai"],
        status: "used",
        level: "intermediate",
        short: "dependence of recovered parameters on the starting point inside the feasible set.",
        definition: "multi-start experiments under the same objective and backend; spread of endpoints diagnoses landscape difficulty and gradient quality interaction.",
        intuition: "drop the ball from different hillsides — do they roll to the same valley?",
        why: "a ‘good’ gradient method that only works from one magic start is not operationally reliable.",
        inWork: "differentiablemarkets’ init-sensitivity experiment varies starts on the moment-recovery objective.",
        related: ["moment-recovery-objective", "gradient-trustworthiness"]
    },
    {
        id: "calibration-nonclaim-markets",
        term: "non-claim (differentiable markets)",
        categories: ["eng-method"],
        status: "used",
        level: "foundational",
        short: "explicit statement that differentiablemarkets is gradient-reliability research — not a trading system or edge claim.",
        definition: "results concern synthetic models, numerical experiments, and failure modes under noise and step-size choice.",
        intuition: "a bench for derivatives, not a blotter.",
        why: "finance + autodiff repos are routinely misread as product promises.",
        inWork: "differentiablemarkets readme and publish notes repeat the non-claim beside every showcase table.",
        related: ["gradient-trustworthiness", "black-scholes-greeks-reference"]
    }
];

/* =========================================================
   GLOSSARY UI CONTROLLER
   ========================================================= */

class GlossaryController {
    constructor() {
        this.data = GLOSSARY_DATA;
        this.categories = GLOSSARY_CATEGORIES;
        this.activeCategory = "all";
        this.activeLetter = "all";
        this.activeStatus = "all";
        this.activeLevel = "all";
        this.searchQuery = "";
        this.currentTermId = null;
        this.init();
    }

    init() {
        this.cacheDom();
        this.bindEvents();
        this.renderCategoryPills();
        this.renderAlphabet();
        this.renderList();
    }

    cacheDom() {
        this.page = document.getElementById("page-glossary");
        this.listView = document.getElementById("glossary-list-view");
        this.detailView = document.getElementById("glossary-detail-view");
        this.searchInput = document.getElementById("glossary-search");
        this.termList = document.getElementById("glossary-term-list");
        this.categoryPills = document.getElementById("glossary-category-pills");
        this.alphabetBar = document.getElementById("glossary-alphabet");
        this.statusFilters = document.getElementById("glossary-status-filters");
        this.levelFilters = document.getElementById("glossary-level-filters");
        this.resultCount = document.getElementById("glossary-result-count");
        this.detailContent = document.getElementById("glossary-detail-content");
        this.backToListBtn = document.getElementById("glossary-back-to-list");
    }

    bindEvents() {
        if (this.searchInput) {
            this.searchInput.addEventListener("input", (e) => {
                this.searchQuery = e.target.value.trim().toLowerCase();
                this.renderList();
            });
        }

        if (this.backToListBtn) {
            this.backToListBtn.addEventListener("click", () => this.showList());
        }

        // status filters
        if (this.statusFilters) {
            this.statusFilters.querySelectorAll("[data-status]").forEach(btn => {
                btn.addEventListener("click", () => {
                    this.statusFilters.querySelectorAll("[data-status]").forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                    this.activeStatus = btn.dataset.status;
                    this.renderList();
                });
            });
        }

        // level filters
        if (this.levelFilters) {
            this.levelFilters.querySelectorAll("[data-level]").forEach(btn => {
                btn.addEventListener("click", () => {
                    this.levelFilters.querySelectorAll("[data-level]").forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                    this.activeLevel = btn.dataset.level;
                    this.renderList();
                });
            });
        }
    }

    renderCategoryPills() {
        if (!this.categoryPills) return;
        this.categoryPills.innerHTML = "";

        // "all" pill
        const allBtn = document.createElement("button");
        allBtn.className = "glossary-cat-pill active";
        allBtn.dataset.cat = "all";
        allBtn.innerHTML = `<span class="cat-dot" style="background:#fff"></span> all`;
        allBtn.addEventListener("click", () => this.setCategory("all"));
        this.categoryPills.appendChild(allBtn);

        this.categories.forEach(cat => {
            const btn = document.createElement("button");
            btn.className = "glossary-cat-pill";
            btn.dataset.cat = cat.id;
            btn.innerHTML = `<span class="cat-dot" style="background:${cat.color}"></span> ${cat.name}`;
            btn.addEventListener("click", () => this.setCategory(cat.id));
            this.categoryPills.appendChild(btn);
        });
    }

    setCategory(id) {
        this.activeCategory = id;
        this.categoryPills.querySelectorAll(".glossary-cat-pill").forEach(b => {
            b.classList.toggle("active", b.dataset.cat === id);
        });
        this.renderList();
    }

    renderAlphabet() {
        if (!this.alphabetBar) return;
        this.alphabetBar.innerHTML = "";

        const all = document.createElement("button");
        all.className = "glossary-letter active";
        all.textContent = "all";
        all.addEventListener("click", () => this.setLetter("all"));
        this.alphabetBar.appendChild(all);

        "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
            const btn = document.createElement("button");
            btn.className = "glossary-letter";
            btn.textContent = letter;
            btn.addEventListener("click", () => this.setLetter(letter));
            this.alphabetBar.appendChild(btn);
        });
    }

    setLetter(letter) {
        this.activeLetter = letter;
        this.alphabetBar.querySelectorAll(".glossary-letter").forEach(b => {
            b.classList.toggle("active", b.textContent.toLowerCase() === letter.toLowerCase() || (letter === "all" && b.textContent === "all"));
        });
        this.renderList();
    }

    getFiltered() {
        return this.data.filter(t => {
            if (this.activeCategory !== "all" && !t.categories.includes(this.activeCategory)) return false;
            if (this.activeStatus !== "all" && t.status !== this.activeStatus) return false;
            if (this.activeLevel !== "all" && t.level !== this.activeLevel) return false;
            if (this.activeLetter !== "all") {
                const first = t.term.replace(/^\(/, "").charAt(0).toUpperCase();
                if (first !== this.activeLetter) return false;
            }
            if (this.searchQuery) {
                const hay = (t.term + " " + t.short + " " + (t.definition || "")).toLowerCase();
                if (!hay.includes(this.searchQuery)) return false;
            }
            return true;
        }).sort((a, b) => a.term.localeCompare(b.term));
    }

    renderList() {
        if (!this.termList) return;
        const filtered = this.getFiltered();
        if (this.resultCount) {
            this.resultCount.textContent = `${filtered.length} term${filtered.length === 1 ? "" : "s"}`;
        }

        this.termList.innerHTML = "";
        if (filtered.length === 0) {
            this.termList.innerHTML = `<div class="glossary-empty">no results found :(</div>`;
            return;
        }

        filtered.forEach(t => {
            const card = document.createElement("button");
            card.className = "glossary-term-card";
            card.innerHTML = `
        <div class="term-card-top">
          <span class="term-name">${t.term}</span>
          <div class="term-badges">
            <span class="status-badge status-${t.status}">${t.status}</span>
            <span class="level-badge level-${t.level}">${t.level}</span>
          </div>
        </div>
        <p class="term-short">${t.short}</p>
        <div class="term-cats">
          ${t.categories.map(cid => {
            const cat = this.categories.find(c => c.id === cid);
            return cat ? `<span class="mini-cat" style="--cat-color:${cat.color}">${cat.name}</span>` : "";
          }).join("")}
        </div>
      `;
            card.addEventListener("click", () => this.showDetail(t.id));
            this.termList.appendChild(card);
        });
    }

    _transitionMs = 280;

    _fadeSwap(fromEl, toEl, afterHide) {
        if (!fromEl || !toEl) {
            if (afterHide) afterHide();
            if (toEl) {
                toEl.classList.remove("hidden", "is-fading-out");
                toEl.classList.add("is-fading-in");
            }
            return;
        }

        // already on the target view (e.g. related → related)
        if (fromEl === toEl) {
            fromEl.classList.add("is-fading-out");
            setTimeout(() => {
                if (afterHide) afterHide();
                fromEl.classList.remove("is-fading-out");
                fromEl.classList.add("is-fading-in");
                // force reflow so the fade-in plays
                void fromEl.offsetWidth;
                fromEl.classList.remove("is-fading-in");
            }, this._transitionMs * 0.55);
            return;
        }

        fromEl.classList.add("is-fading-out");
        fromEl.classList.remove("is-fading-in");

        setTimeout(() => {
            fromEl.classList.add("hidden");
            fromEl.classList.remove("is-fading-out");

            if (afterHide) afterHide();

            toEl.classList.remove("hidden");
            toEl.classList.add("is-fading-in");
            // start from transparent
            toEl.style.opacity = "0";
            void toEl.offsetWidth;
            toEl.style.opacity = "";
            toEl.classList.remove("is-fading-in");
        }, this._transitionMs);
    }

    showList() {
        this.currentTermId = null;
        this._fadeSwap(this.detailView, this.listView, null);
        if (this.page) {
            setTimeout(() => this.page.scrollTo({
                top: 0,
                behavior: "smooth"
            }), 40);
        }
    }

    _buildDetailHtml(t) {
        const catHtml = t.categories.map(cid => {
            const cat = this.categories.find(c => c.id === cid);
            return cat ? `<span class="detail-cat" style="--cat-color:${cat.color}">${cat.name}</span>` : "";
        }).join("");

        const eqHtml = (t.equations || []).map(eq => {
            if (eq.tex) {
                return `<div class="eq-block"><div class="eq-label">${eq.label || ""}</div><div class="eq-tex">${eq.tex}</div></div>`;
            }
            return `<div class="eq-block"><div class="eq-label">${eq.label || ""}</div><div class="eq-note">${eq.note || ""}</div></div>`;
        }).join("");

        const relatedHtml = (t.related || []).map(rid => {
            const rt = this.data.find(x => x.id === rid);
            if (!rt) return `<span class="related-missing">${rid}</span>`;
            return `<button class="related-term" data-id="${rt.id}" title="${rt.short}">${rt.term}</button>`;
        }).join("");

        return `
      <div class="detail-header">
        <h2 class="detail-title">${t.term}</h2>
        <div class="detail-meta">
          <span class="status-badge status-${t.status}">${t.status} in my work</span>
          <span class="level-badge level-${t.level}">${t.level}</span>
        </div>
        <div class="detail-cats">${catHtml}</div>
      </div>

      <hr class="detail-divider">

      <section class="detail-section">
        <h3>quick definition</h3>
        <p>${t.short}</p>
      </section>

      <section class="detail-section">
        <h3>definition</h3>
        <p>${t.definition || t.short}</p>
      </section>

      <section class="detail-section">
        <h3>in plain english</h3>
        <p>${t.intuition || ""}</p>
      </section>

      ${eqHtml ? `
      <section class="detail-section">
        <h3>mathematical formulation</h3>
        ${eqHtml}
      </section>` : ""}

      <section class="detail-section">
        <h3>why it matters</h3>
        <p>${t.why || ""}</p>
      </section>

      <section class="detail-section">
        <h3>in my work</h3>
        <p>${t.inWork || "not yet applied in a finished project."}</p>
      </section>

      <section class="detail-section">
        <h3>related concepts</h3>
        <div class="related-row">${relatedHtml || "<span class='muted'>none linked yet</span>"}</div>
      </section>
    `;
    }

    _bindDetailLinks() {
        if (!this.detailContent) return;
        this.detailContent.querySelectorAll(".related-term").forEach(btn => {
            btn.addEventListener("click", () => this.showDetail(btn.dataset.id));
        });
    }

    showDetail(id) {
        const t = this.data.find(x => x.id === id);
        if (!t || !this.detailContent) return;

        const comingFromDetail = this.currentTermId && this.detailView && !this.detailView.classList.contains("hidden");
        this.currentTermId = id;

        const fill = () => {
            this.detailContent.innerHTML = this._buildDetailHtml(t);
            this._bindDetailLinks();
            if (this.page) this.page.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        };

        if (comingFromDetail) {
            // related concept → related concept: soft crossfade on the same view
            this._fadeSwap(this.detailView, this.detailView, fill);
        } else {
            // list → detail
            this._fadeSwap(this.listView, this.detailView, fill);
        }
    }
}

// bootstrap when the glossary page is first opened
window.initGlossary = function() {
    if (!window._glossaryController) {
        window._glossaryController = new GlossaryController();
    }
};
