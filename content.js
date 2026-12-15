/* =====================================================================
   SITE CONTENT — edit this file to update your portfolio.
   ---------------------------------------------------------------------
   - Everything inside quotes "..." is text you can change.
   - Lists use [ ... ] with items separated by commas.
   - To add a project, copy one { ... } block in PROJECTS, paste it
     below the last one (with a comma between them), and edit it.
   - Images go in the  images/  folder; refer to them as "images/name.jpg".
     Leave an image as "" to show a placeholder instead.
   - Save the file and refresh your browser to see changes.
   ===================================================================== */

const SITE = {
  name: "Adam Zuiker",
  title: "Mechanical Engineer, M.S. Robotics Student",                 // shown under your name on the home page
  tagline: "I build robots that plan, perceive, and move through the real world.",
  email: "adamzuiker@gmail.com",
  location: "Ann Arbor, MI",
  resume: "",                                  // e.g. "files/resume.pdf" — leave "" to hide the button
  photo: "",                                   // e.g. "images/headshot.jpg"

  // Social / contact links. Remove any line you don't want; leave url "" to hide.
  links: [
    { label: "GitHub",   url: "https://github.com/Adam-Zuiker" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/adam-zuiker/" },
  ],
};

const ABOUT = {
  // Each string is one paragraph.
  bio: [
    "I'm a graduate student studying robotics, with interests in motion planning, control, and autonomous systems. Replace this paragraph with a short introduction about who you are and what drives your work.",
    "Use a second paragraph for background: where you studied, what you've worked on, and what you're looking for next (internships, full-time roles, research collaborations, etc.).",
    "Before coming to Michigan, I studied mechanical engineering with a minor in computer science at the University of Illinois Urbana-Champaign (I-L-L!). After graduating, I moved to St. Joseph, MI to kickstart my career as an engineer in the Whirlpool Engineering Rotational Leadership Development (WERLD) Program. This 2-year program allowed me to explore various areas of the company and begin building the foundations of my t-shape development through 3 rotations. More details about each rotation can be found on my LinkedIn above. After completing the program, I am spending a full calendar year in graduate school before returning to Whirlpool to continue improving lives at home."
  ],

  // Short lists, grouped by category.
  skills: [
    { group: "Languages",   items: ["Python", "C++", "Kotlin", "Java", "TypeScript"] },
    { group: "Robotics",    items: ["Motion Planning", "Kinematics & Dynamics", "Control Systems", "ROS / ROS 2"] },
    { group: "Tools",       items: ["Git", "Creo", "", ""] },
  ],

  education: [
    { degree: "M.S. Robotics", school: "University of Michigan", dates: "2026 – current", note: "Relevant coursework: Math for Robotics (ROB 501), Mobile Manipulation Systems (ROB 511), Robotics Systems Laboratory (ROB 550)" },
    { degree: "B.S. Mechanical Engineering", school: "University of Illinois Urbana-Champaign", dates: "2020 – 2024", note: "Suspension lead & vehicle dynamics lead of Baja SAE team, undergraduate course assistant for Intro to CS II and Introductory Dynamics, vice president of Illini Swim Club, Triangle STEM Fraternity" },
  ],

  experience: [
    { role: "Rotational Engineer", org: "Whirlpool", dates: "2024 – Present", note: "One sentence on what you do there." },
    { role: "SWE Intern", org: "Amazon", dates: "Summer 2023", note: "One sentence on what you accomplished." },
    { role: "Mechanical Intern", org: "General Motors", dates: "Summer 2022", note: "One sentence on what you accomplished." },
    { role: "Engineering Intern", org: "ComEd", dates: "Summer 2021", note: "One sentence on what you accomplished." },
    { role: "Grocery Stocker", org: "Jewel-Osco", dates: "Summer 2019 & 2020", note: "" },
  ],
};

/* ---------------------------------------------------------------------
   VISION — the "what I'd build" section on the home page, shown right
   under your name. Leave every field empty ("" / []) to hide it.
   --------------------------------------------------------------------- */
const VISION = {
  eyebrow: "Automating the Tedious",   // small label above the heading
  heading: "Robotics that takes chores off your plate",

  // Paragraphs under the heading. Start one with "## " for a subheading.
  intro: [
    "In today's age of AI, many are left asking the question 'When will AI automate the tasks I don't want to do instead of solving abstract math problems?'",
    "You can find questions like this in the comment sections of nearly every AI article, and countless works of science fiction picture robots doing these menial tasks for humans.",
    "This is why I believe the best use for robotics is to remove the tedious, everyday tasks from people's lives.",
    "That means no more loading and unloading the dishwasher, folding and putting away laundry, or cooking meals after a long day at work.",
    "We'll trade all that for more time doing what we want to do: spending time with family and friends, staying active, or finishing that side project you keep putting off."
  ],

  // Cards shown in a grid below the intro. Add or remove { ... } blocks.
  // Optional `projects`: ids from PROJECTS below; each becomes a link to
  // that project's page (e.g. ["path-planning", "inverse-kinematics"]).
  pillars: [
    { title: "Getting Around the Home", text: "Home robots will need a way to move around a dynamic but sensitive environment.", projects: ["path-planning", "real-robot"] },
    { title: "Reaching and Grasping", text: "Home robots will need to be able to grasp & fold while handling your possessions with the utmost care while avoiding other items in their path.", projects: ["inverse-kinematics", "rrt-motion-planning"] },
    { title: "Moving Safely Around People", text: "Home robots' movements will need precise control with built-in fail-safes to keep people and possessions safe.", projects: ["pendulum-control", "real-robot"] },
  ],

  // Optional closing paragraph, e.g. what the $20M funds and the return.
  closing: "By starting my career in appliances, a consumer-focused industry, I have seen firsthand both the care people have for their homes and the desire they have to automate away their menial household chores. I believe robots are the key that finally unlocks this dream for so many."
};

const PROJECTS = [
  {
    id: "path-planning",                       // short unique name, no spaces (used in the page link)
    title: "Graph Search Path Planning",
    summary: "Built a ROS-like publish/subscribe middleware from scratch and an A* path planner for 2D occupancy grid maps, powered by my own binary min-heap.",
    date: "Fall 2026",
    tags: ["Planning", "Python"],              // used for the filter buttons on the Projects page
    featured: true,                            // true = also shown on the home page
    image: "",                                 // e.g. "images/astar.png"
    links: [
      { label: "Code", url: "https://github.com/Adam-Zuiker/ROB511_ROS-like_publish-subscribe/tree/main" },
      { label: "Demo", url: "" },
    ],
    // Detail page content. Each string is a paragraph; start one with "## " for a subheading.
    description: [
      "Before a robot can do anything interesting, its programs need a way to talk to each other, and it needs a way to get from one place to another. This project covered both: a small ROS-like publish/subscribe system built from scratch (no ROS allowed), and an A* path planner that finds the shortest route across a 2D occupancy grid map.",
      "This runtime became the foundation for every project after it. The same middleware carried my forward kinematics, inverse kinematics, and motion planning services, and the same A* planner later navigated a real MBot Omni robot.",
      "## The Middleware",
      "My runtime exposes a rosbridge-style gateway on a local TCP port, speaking newline-delimited JSON. Any outside client (the autograder, a test script, or a visualizer) can connect to publish and subscribe to topics and call services, just like with ROS.",
      "Inside, a broker keeps track of topics, subscribers, services, and service calls that are still waiting for a reply. Each connection gets its own reader and writer threads with an outgoing message queue, so one slow client can never hold up the others. Each service runs on its own worker thread, and replies are matched back to their requests by ID, so many calls can be in flight at once.",
      "## The Heap",
      "A* needs a priority queue to decide which cell to explore next, and the assignment required building one by hand instead of using Python's built-in heapq. I implemented a binary min-heap stored as a flat list, writing the two core operations myself: sift up (move a new element up toward the root until its parent is smaller) and sift down (swap an element with its smaller child until neither child is smaller). Everything else is built from those two: heapify uses Floyd's bottom-up method to build a heap in O(n) time, and heap sort repeatedly pops the minimum for O(n log n) sorting.",
      "Both are also exposed as their own services, /heapify and /heap_sort, so outside clients can call them directly.",
      "## Maps",
      "Maps arrive as occupancy grids published on the /map topic, where each cell holds a value from 0 to 100. A cell is free only when its value is between 0 and 49; occupied cells and unknown cells (marked as −1) are both treated as blocked. Each new map replaces the previous one. Converting between world coordinates and grid cells takes the map's origin and resolution into account, so the planner works on maps of any size, scale, or position, not just the one I made.",
      "## The A* Planner",
      "The /plan_path service takes a start and goal in world coordinates, converts them to grid cells, and runs A* over the current map. Moves are 4-connected (north, south, east, west) with a cost of one each, so Manhattan distance is the natural heuristic. It never overestimates the remaining cost, which guarantees A* returns a path with the minimum number of moves.",
      "Each time the planner picks the next cell to expand, it orders the frontier by priority (cost so far plus the heuristic) using my own heap sort, as the assignment required. Because each entry is a priority paired with its cell coordinates, ties are broken by coordinates, which keeps the search deterministic. Instead of updating entries in place when a shorter route to a cell is found, the planner adds a new entry and skips the outdated one when it comes up later. Once the goal is reached, the path is rebuilt by following each cell's parent back to the start.",
      "A successful plan returns the path as a sequence of cell-center poses and also publishes it on the /path topic. Failures, such as no map yet, a start or goal that is blocked or off the map, or an unreachable goal, return a clean failure instead of crashing or hanging.",
    ],
    highlights: [
      "ROS-like publish/subscribe middleware with topics, services, and a TCP/JSON gateway, built without ROS",
      "Hand-written binary min-heap with O(n) heapify and O(n log n) heap sort",
      "A* planner that returns guaranteed-shortest paths on any occupancy grid map, with any origin or resolution",
      "Became the foundation for every later project, including navigating a real MBot Omni",
    ],
    gallery: [],                               // extra images, e.g. ["images/astar-1.png", "images/astar-2.png"]
    video: "videos/Project1_Astar.mp4",                                 // optional YouTube embed link, e.g. "https://www.youtube.com/embed/VIDEO_ID"
  },
  {
    id: "pendulum-control",
    title: "Pendulum Arm Control",
    summary: "Built a physics simulator for a 2- and 3-link robot arm from Lagrangian mechanics, with four hand-written numerical integrators, a PID servo controller, and closed-form inverse kinematics.",
    date: "Fall 2026",
    tags: ["Control", "Simulation", "Kinematics"],
    featured: true,
    image: "",
    links: [{ label: "Code", url: "https://github.com/Adam-Zuiker/project2-pendularm" }],
    description: [
      "Every real robot arm is fighting gravity and its own inertia all the time. Before you can control one, you need to know how it will move when you push on it. For this project I built that model from first principles: a physics simulation of a planar robot arm with 2 or 3 links, a PID controller that holds the arm wherever it's told, and an inverse kinematics solver that turns \"put the hand here\" into joint angles. No physics engine or ODE solver library was allowed, so the dynamics, the integrators, and the control law are all my own.",
      "All of it runs on the same ROS-like publish/subscribe middleware from my first project. The simulator publishes joint states at 60 Hz, listens for joint setpoints, and offers services to change the integrator, timestep, gravity, link masses and lengths, and controller gains while the arm is running.",
      "## The Dynamics",
      "The arm follows the standard manipulator equation, M(q) q̈ + C(q, q̇) q̇ + G(q) = τ. M is the mass matrix, C holds the Coriolis and centrifugal forces that let one joint's motion push on the others, G is the gravity load, and τ is the torque the controller applies. Each step, the simulator solves that equation for the joint accelerations using my own Gaussian elimination with partial pivoting.",
      "Instead of deriving separate formulas for the 2-link and 3-link arms, I wrote one derivation that works for any number of links. Each link is a uniform rod, so its kinetic energy is the motion of its center of mass plus its spin about that center (moment of inertia mL²/12). Because kinetic energy is ½ q̇ᵀ M q̇, I can read M straight out of my kinetic energy function. Spinning one joint at unit speed gives a diagonal entry, and spinning two joints at once gives the cross term. Gravity comes from the same velocity chain: the gravity torque on joint i is just how fast each link's center of mass rises when only joint i moves. I checked the expanded kinetic energy symbolically with SymPy before writing the numeric version.",
      "For the Coriolis term, I take central finite differences of my own mass matrix with respect to each joint angle and combine them into Christoffel symbols. Because M, C, and G all come from the same energy expressions, they stay consistent with each other, so a free-swinging arm with no friction conserves its total energy the way a real pendulum would.",
      "## Four Integrators",
      "A simulator moves forward one timestep at a time, and how it takes each step matters as much as the physics. I implemented four methods behind one shared interface, so any of them can run the live arm:",
      "1. Forward Euler: one acceleration evaluation per step. The simplest method, and visibly the least accurate.",
      "2. Midpoint: takes a trial half-step, then uses the acceleration at the midpoint for the real step.",
      "3. Velocity Verlet: predicts the new position, then averages the accelerations at both ends of the step. I used the velocity form because this arm's forces depend on velocity as well as position.",
      "4. Runge-Kutta 4: four acceleration evaluations blended with 1:2:2:1 weights. The most accurate of the four, and the most expensive.",
      "One easy-to-miss detail is that each sub-step has to evaluate the forces at the right fraction of the timestep (t, t + dt/2, or t + dt). If you freeze time across the step, midpoint and RK4 quietly lose most of their accuracy advantage over Euler on any time-varying input. To test this on its own, I built a standalone service that integrates any forcing function you type in, such as \"t^2 + 3*t - 1\". It's powered by my own recursive-descent parser, which rejects malformed input cleanly instead of crashing.",
      "## PID Control",
      "Each joint gets its own PID controller. The proportional term pulls toward the setpoint, and the derivative term damps the motion using the measured joint velocity rather than a noisy finite difference. The integral term is what makes it work against gravity. Gravity is a constant load, so a P or PD controller always settles a little short of its target. The integral builds up until that gap closes, and once the arm settles, the controller's torque exactly equals the gravity load, which is a direct check that the dynamics are right. I clamp the integral to prevent windup, and I clear it when the controller is re-enabled or the arm is reset, so old error never pulls a freshly reset arm off its home pose.",
      "## Finding the Stability Limit",
      "The lesson of this project is that integrator and timestep choice decide whether a closed-loop system works at all. I saw this firsthand. At a 10 ms timestep, the 3-link arm under RK4 blew up to unbounded values within a few tenths of a second, even with reasonable gains (kp = 80). I swept timestep against gains up to kp = 200 and found the stability boundary sits between 5 and 10 ms for moderate gains, and between 3 and 5 ms for stiff ones. I set the default to 1 ms, which stays stable across that whole range with margin to spare.",
      "Keeping the simulation in step with real time took a few tries too. Sleeping one timestep per step made simulated time fall further behind the clock as the timestep shrank, because the physics math added time on top of each sleep. Running flat out went too far the other way: the arm swung for many simulated seconds before a client could even connect. I settled on a fixed timestep with an accumulator, which waits when it's ahead of real time and steps back-to-back to catch up when it falls behind. Even that needed one more fix. During catch-up, a zero-length sleep didn't really let other threads run, and service calls got starved badly enough that one startup took about 83 seconds. Yielding with a short real sleep every 20 steps fixed it.",
      "## Inverse Kinematics",
      "Because this arm is planar and has only 2 or 3 links, inverse kinematics has a closed-form answer. For 2 links, the Law of Cosines gives the elbow angle and the shoulder angle follows from the target's direction. For 3 links with a requested hand orientation, I work backward from the hand to find the wrist point, solve the 2-link problem for that point, and give the last joint whatever rotation is left over. Targets out of reach are rejected with a clear reason. Targets exactly at full extension are accepted, using a small tolerance and clamping so floating-point rounding can't push them out of range.",
      "On top of the solver, I built an action server that drives the live arm to a solved target and only reports success once the hand has stayed within tolerance for a set hold time, measured in simulation time. A new goal preempts the old one, and a trial harness keeps sampling reachable targets to count how many the arm reaches in a fixed time window.",
    ],
    highlights: [
      "One general n-link Lagrangian derivation drives both the 2- and 3-link arms, with no special-case formulas",
      "Euler, midpoint, velocity Verlet, and RK4 integrators, all switchable on the live arm",
      "Measured the integrator's stability boundary across timesteps and PID gains, then picked a default with real margin",
      "PID with anti-windup whose steady-state torque matches the gravity load, a built-in check on the dynamics",
      "Closed-form 2- and 3-link inverse kinematics driving the live simulation through a goal-tracking action server",
    ],
    gallery: [],
    video: "videos/Project2_Pendularm.mp4",
  },
  {
    id: "forward-kinematics",
    title: "Robot Forward Kinematics",
    summary: "Built a forward kinematics engine that computes link poses for arbitrary robot descriptions.",
    date: "Fall 2026",
    tags: ["Kinematics", "Simulation"],
    featured: true,
    image: "",
    links: [{ label: "Code", url: "https://github.com/Adam-Zuiker/project3-student-kit" }],
    description: [
      "To show off my forward kinematics engine, I've embedded a video of a dance I created for a URDF-defined robot using a finite state machine.",
      "## The Robot",
      "The robot used in the demo below is an old version of the Boston Dynamics Atlas humanoid robot (70 links, 30 revolute joints) loaded into my own ROS-like runtime.",
      "Credit: Atlas robot model from the Drake project (RobotLocomotion), BSD 3-Clause; via AtlasRobot.jl. The URDF used for the Atlas robot can be found at https://github.com/tkoolen/AtlasRobot.jl",
      "I chose to use a humanoid robot in this demo for 2 reasons:",
      "1. My FK engine was developed for and tested using the default Fetch robot that came with the project download. However, I wanted to show that my engine can generalize to any robot defined by a URDF file, and Atlas is a step up in complexity from the default Fetch robot.",
      "2. Most dances appear much more natural on a humanoid robot since dances are created by humans for humans, so using Atlas provides a more aesthetic appeal to the demo.",
      "## The Choreography",
      "The dance used in this demo is the famous dance to Hot To Go by Chappell Roan. Sort of like a modern twist on the classic YMCA dance, the Hot To Go dance consists of moving your arms to spell out the letters H-O-T-T-O-G-O in rhythm with the song. At the end, the robot strikes a hands-on-hips pose and loops.",
      "Not only is it a modern dance that many people are familiar with, but it is also a dance that is easily replicated by a finite state machine since the moves are discrete and generally evenly timed.",
      "Each letter is a joint-space setpoint. A proportional servo moves the joints toward it, and the FSM advances once every joint is within tolerance and the letter has been held briefly. I found each letter's joint angles numerically: I set target elbow and wrist positions, then searched the arm joints using my forward kinematics to check each guess.",
      "## The Visualization",
      "My runtime computes every link's pose with forward kinematics (URDF parsing, quaternion rotations, 4×4 transform composition down the kinematic tree) and publishes it as a matrix. A small Python bridge relays those messages to a three.js web page, which builds each link from the URDF's visual geometry and Atlas's mesh files, then sets each link's transform directly from the published matrices about 10 times per second. The viewer only displays the poses; all the kinematics happen in my code.",
    ],
    highlights: [],
    gallery: [],
    video: "videos/Project3_FK.mp4",
  },
  {
    id: "inverse-kinematics",
    title: "Robot Inverse Kinematics",
    summary: "Solved inverse kinematics for any URDF robot using the manipulator Jacobian, with Jacobian transpose, pseudoinverse, and damped least squares methods.",
    date: "Fall 2026",
    tags: ["Kinematics", "Python"],
    featured: true,
    image: "",
    links: [{ label: "Code", url: "https://github.com/Adam-Zuiker/project4-student-kit" }],
    description: [
      "Forward kinematics answers \"where is every part of my robot, given its joint angles?\" Inverse kinematics (IK) asks the opposite question: which joint angles put the end effector where I want it? For a general robot there is no closed-form answer, so I solved it iteratively, by gradient descent on the manipulator Jacobian.",
      "I built three services on top of my forward kinematics runtime: one that returns the Jacobian of any chain of a robot, one that takes a single step toward a target, and one that iterates those steps until the end effector reaches a target position (and, optionally, orientation). Everything is written in plain Python with no numpy or linear algebra library, so the Jacobian, the matrix math, and the linear solver are all my own.",
      "## The Jacobian",
      "Given an end-effector link, I walk up the kinematic tree to the root to find the chain of joints that moves it. Running forward kinematics along that chain, I record each movable joint's frame just after its origin transform and before its motion. From those frames, each joint contributes one column of the Jacobian:",
      "Revolute joints: a linear part of z × (p_e − p_i) and an angular part of z, where z is the joint axis rotated into the root frame and normalized, p_e is the end-effector position, and p_i is the joint position.",
      "Prismatic joints: a linear part of R_i · a and no angular part. Here I deliberately use the axis exactly as written in the URDF rather than normalizing it, because a non-unit prismatic axis scales how far the joint moves.",
      "Because the chain is read from the robot description, the same code works for any URDF robot, not just one specific arm.",
      "## Stepping Toward the Target",
      "Each step turns the end-effector error e (target minus current) into a change in joint angles. I implemented three methods:",
      "1. Jacobian transpose: Δq = α · Jᵀ · e. Simple and cheap, but slow to converge.",
      "2. Jacobian pseudoinverse: Δq = α · Jᵀ (J Jᵀ)⁻¹ e. Much faster, but the step blows up near a singularity, where J Jᵀ becomes nearly impossible to invert.",
      "3. Damped least squares: Δq = α · Jᵀ (J Jᵀ + λ² I)⁻¹ e. The damping term λ keeps the step bounded near singularities, at the cost of slightly slower convergence. With λ = 0 it reduces to the plain pseudoinverse.",
      "Rather than ever forming a matrix inverse, I solve the small 3×3 (position only) or 6×6 (full pose) system directly with my own Gaussian elimination with partial pivoting, which raises an error instead of returning garbage when the system is singular.",
      "## Full Pose Targets",
      "To match orientation as well as position, the error vector gets three more entries: the rotation still needed to get from the current orientation to the target, expressed as a rotation vector (axis times angle) of R_target · R_eᵀ. I compute the angle with atan2 instead of acos so it stays accurate near 0 and π, and handle the case near π separately, where the usual formula breaks down and the axis has to be read off the diagonal of the rotation matrix instead.",
      "## The Solve Loop",
      "The full solve repeats a simple loop: measure the error, stop if it's below both tolerances, stop if the iteration budget is used up, otherwise take a step and clamp each joint to its limits. It always reports honestly whether it converged, along with the final error and the number of iterations it took, so a target that's out of reach is reported as a failure rather than a wrong answer.",
    ],
    highlights: [
      "Jacobian, step methods, and full IK solve written from scratch in standard-library Python, with no numpy",
      "Damped least squares keeps steps bounded near singularities where the plain pseudoinverse fails",
      "Full 6-DOF pose targets using a rotation-vector orientation error that stays stable near 0 and π",
      "Works on any URDF robot: revolute, continuous, and prismatic joints, including non-unit prismatic axes",
    ],
    gallery: [],
    video: "videos/Project4_IK.mp4",
  },
  {
    id: "rrt-motion-planning",
    title: "RRT-Connect Motion Planning",
    summary: "Implemented RRT-Connect with my own collision checker to plan collision-free paths for a 2D point and for a full robot arm with a mobile base.",
    date: "Fall 2026",
    tags: ["Planning", "Python"],
    featured: true,
    image: "",
    links: [{ label: "Code", url: "https://github.com/Adam-Zuiker/project5-student-kit" }],
    description: [
      "Graph search like A* works well when the space is small, like a robot base moving on a 2D grid. A robot arm is different: every joint adds a dimension to its configuration space, and a grid with 10 cells per dimension has 10 billion cells for a 7-joint arm on a planar base. Exhaustive search stops being an option.",
      "Sampling-based planners avoid this by growing a tree of collision-free configurations toward random samples instead of covering the whole space. I implemented RRT-Connect (Kuffner and LaValle, 2000) and used it for two planners: one for a point moving in a 2D world of circular obstacles, and one that plans in a robot's full configuration space, including every movable joint and, optionally, the robot's planar base.",
      "## RRT-Connect",
      "RRT-Connect grows two trees, one from the start and one from the goal. Each iteration, one tree extends a single step toward a random sample. If that step succeeds, the other tree tries to connect to the new vertex by extending toward it repeatedly until it either reaches it or hits an obstacle. Then the trees swap roles. When they meet, the path is the start tree's branch from its root to the meeting point, followed by the goal tree's branch back to its root.",
      "I wrote the planner so it never looks inside a configuration. Everything it needs comes from a small interface: sample, distance, steer, and check whether a motion is valid. A 2D space and a robot configuration space both implement that interface, so one RRT-Connect solves both problems.",
      "## The Configuration Space",
      "A robot's configuration mixes two kinds of coordinates. Revolute and prismatic joints, and the base's x and y, are ordinary numbers. Continuous joints and the base's yaw are angles on a circle, so differences between them have to be taken the short way around (3.1 to −3.1 is a small step of about 0.08, not −6.2). Revolute joints are intentionally not treated as circular, since their limits forbid going all the way around.",
      "## Collision Detection",
      "A planner is only as good as its collision checker, which gets called thousands of times per plan. I wrote my own, extending my forward kinematics to read each link's collision shape from the URDF. Each shape (box, cylinder, or sphere) becomes an axis-aligned bounding box in the link's own frame.",
      "To test a link against a spherical obstacle, I carry the sphere's center into the link's frame using the rigid-body inverse Rᵀ (c − p), which needs no general matrix inverse, then check whether it falls inside the link's box inflated by the sphere's radius. A configuration is valid only if every joint is within its limits, the base stays inside the world boundary, and no link touches any obstacle. I check joint limits first since they don't need forward kinematics at all.",
      "## Dense, Valid Paths",
      "A path is only useful if every point a robot would actually be sent to is safe. I subdivide every edge so no coordinate moves more than 0.049 between points, just under the required 0.05 so float rounding can never push a step over the limit. The same subdivision is used both to check each edge while planning and to densify the final path, so every point returned has already been collision-checked. The planner also runs against a deadline, so an unreachable goal still gets a timely \"no path\" answer.",
    ],
    highlights: [
      "One RRT-Connect implementation shared by a 2D planner and a full robot configuration-space planner",
      "Hand-written AABB-versus-sphere collision checker built on my own forward kinematics",
      "Plans over joints and a mobile base together, with correct wrap-around for continuous joints and yaw",
      "Every point on the returned trajectory is collision-checked and within the step bound",
    ],
    gallery: [],
    video: "videos/Project5_RRT.mp4",
  },
  {
    id: "real-robot",
    title: "Running on a Real Robot",
    summary: "Connected my simulation runtimes to real hardware: an RX200 robot arm driven by my forward kinematics stack and an MBot Omni navigating with my A* planner.",
    date: "Fall 2026",
    tags: ["Hardware", "Kinematics", "Planning"],
    featured: true,
    image: "",
    links: [{ label: "Arm Code", url: "https://github.com/Adam-Zuiker/project6-arm" }, {label: "MBot Code", url: "https://github.com/Adam-Zuiker/project6-omnibot"}],
    description: [
      "Up to this point, everything I built ran in simulation. For this project I took two of those runtimes onto real robots: a Trossen RX200 robot arm, driven by my forward kinematics runtime and finite state machine, and an MBot Omni mobile robot, navigated by the A* planner and middleware from my first project.",
      "In both cases the connection to the robot runs as extra nodes on my own ROS-like middleware, and the graded runtime stays unchanged. Hardware support is opt-in.",
      "## The RX200 Arm",
      "The arm is driven by a lightweight course driver that speaks the DYNAMIXEL servo protocol directly over USB and connects to my runtime as an ordinary client, with no ROS required. My finite state machine publishes joint setpoints, my forward kinematics pipeline computes every link's pose, and a 3D viewer follows the real arm in real time. I wrote choreographies for it (a wave and a short dance) as state machines that always start and end in the arm's sleep pose.",
      "I also built a network route for an arm plugged into a Linux machine running ROS 2, using rosbridge over WebSocket. Since a bug here moves a real arm, it's built to fail safe: commands are off by default, every value is clamped to the URDF's joint limits, nothing is sent if the latest joint state is more than a second old, and disabling commands holds the arm at its measured pose.",
      "## The MBot Omni",
      "For the mobile robot, I wrote a navigator node that talks to the MBot over its WebSocket bridge, reading its SLAM pose and map and sending it paths to follow. Turning a real SLAM map into something my planner can use takes four steps: convert SLAM's log-odds values into occupancy (treating unknown space as blocked), inflate obstacles by the robot's 0.18 m radius so planning for a point is safe for the whole robot, find a way out if the robot is already inside that safety band, and finally shortcut the planned path down to its visible corners so the controller gets a handful of waypoints instead of a 5 cm staircase.",
      "My original A* planner re-sorts its whole frontier on every expansion, which took about 15 seconds at full map resolution, too slow for live use. I kept it as an option on a downsampled grid (about 1 to 2 seconds) and added a faster 8-connected A* with a proper heap that plans the full map in a fraction of a second.",
      "## Debugging From Traces",
      "Early runs on the real robot would stall at corners for 8 to 20 seconds. To figure out why, I recorded every navigation run to a trace file (waypoints sent, the robot's pose at 5 Hz, and every state change) and wrote a tool to analyze them. The traces showed the robot's controller wouldn't leave a waypoint until its heading was within about 35 to 45 degrees of that waypoint's target heading, while its heading slowly drifted clockwise as it drove, so it hovered at corners indefinitely.",
      "My fix was a waypoint supervisor: as soon as the robot comes within 10 cm of a waypoint, the navigator re-sends the rest of the route without that waypoint, with the target heading set to whatever the robot's current heading is. If the robot stays inside a 10 cm circle for 3 seconds it re-sends anyway, and after three re-sends with no progress it stops and reports a failure. I also tried only re-sending when the heading drifted more than 20 degrees, but that made navigation worse. With the supervisor in place, the robot reaches goals across the room within a few centimeters in about 5 seconds, with paths planned in under 0.15 seconds.",
    ],
    highlights: [
      "Ran my own forward kinematics runtime and state machine on a real RX200 arm, with a live 3D viewer following it",
      "Fixed a macOS serial bug that dropped servo commands: lost replies went from 77/100 to 0/100",
      "Navigated a real MBot Omni using its SLAM map, with obstacle inflation and path shortcutting",
      "Diagnosed corner stalls from recorded traces and fixed them with a waypoint supervisor: goals reached in about 5 s instead of stalling",
    ],
    gallery: [],
    video: [
      { src: "videos/ROB511_FK_FSM_RX200.mp4", caption: "RX200 arm driven by my forward kinematics runtime and state machine" },
      { src: "videos/MBOT_NAV_VIDEO.mp4", caption: "MBot Omni navigating with my A* planner and waypoint supervisor" },
    ],
  },
];
