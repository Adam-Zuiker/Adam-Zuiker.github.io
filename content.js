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
    "Before coming to Michigan, I got studied mechanical engineering with a minor in computer science at the University of Illinois Urbana-Champaign (I-L-L!). After graduating, I moved to St. Joseph, MI to kickstart my career as an engineer in the Whirlpool Engineering Rotational Leadership Development (WERLD) Program. This 2-year program allowed to me to explore various areas of the company and begin building the foundations of my t-shape development through 3 rotations. More details about each rotation can be found on my LinkedIn above. Following my graduation from the program, I am in graduate school for a full calendar year before returning to Whirlpool to continue improving lives at home."
  ],

  // Short lists, grouped by category.
  skills: [
    { group: "Languages",   items: ["Python", "C++", "Kotlin", "Java", "TypeScript"] },
    { group: "Robotics",    items: ["Motion Planning", "Kinematics & Dynamics", "Control Systems", "ROS / ROS 2"] },
    { group: "Tools",       items: ["Git", "Creo", "", ""] },
  ],

  education: [
    { degree: "M.S. Robotics", school: "University of Michigan", dates: "2026 – current", note: "Relevant coursework: Math for Robotics (ROB 501), Mobile Manipulation Systems (ROB 511), Robotics Systems Laboratory (ROB 550)" },
    { degree: "B.S. Mechanical Engineering", school: "University of Illinois Urbana-Champaign", dates: "2020 – 2024", note: "Suspension lead & vehicle dynamics lead of Baja SAE team, undergraduate course assistant for Intro to CS II and Introdcutory Dynamics, vice president of Illini Swim Club, Triangle STEM Fraternity" },
  ],

  experience: [
    { role: "Rotational Engineer", org: "Whirlpool", dates: "2024 – Present", note: "One sentence on what you do there." },
    { role: "SWE Intern", org: "Amazon", dates: "Summer 2023", note: "One sentence on what you accomplished." },
    { role: "Mechanical Intern", org: "General Motors", dates: "Summer 2022", note: "One sentence on what you accomplished." },
    { role: "Engineering Intern", org: "ComEd", dates: "Summer 2021", note: "One sentence on what you accomplished." },
    { role: "Grocery Stocker", org: "Jewel-Osco", dates: "Summer 2019 & 2020", note: "" },
  ],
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
    video: "",                                 // optional YouTube embed link, e.g. "https://www.youtube.com/embed/VIDEO_ID"
  },
  {
    id: "pendulum-control",
    title: "Pendulum Arm Control",
    summary: "Simulated a pendulum arm and designed PID controllers to stabilize it with different numerical integrators.",
    date: "Fall 2026",
    tags: ["Control", "Simulation"],
    featured: true,
    image: "",
    links: [{ label: "Code", url: "https://github.com/Adam-Zuiker/project2-pendularm" }],
    description: [
      "Describe the problem you were solving and why it matters.",
      "Explain your approach and what you learned.",
    ],
    highlights: [
      "A concrete result",
      "A technical detail worth calling out",
    ],
    gallery: [],
    video: "",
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
      "Not only is it a more modern dance that many are familiar with but it is also a dance that is easily replicated by a finite state machine since the moves are discrete and generally evenly timed.",
      "Each letter is a joint-space setpoint. A proportional servo moves the joints toward it, and the FSM advances once every joint is within tolerance and the letter has been held briefly. I found each letter's joint angles numerically: I set target elbow and wrist positions, then searched the arm joints using my forward kinematics to check each guess.",
      "## The Visualization",
      "My runtime computes every link's pose with forward kinematics (URDF parsing, quaternion rotations, 4×4 transform composition down the kinematic tree) and publishes it as a matrix. A small Python bridge relays those messages to a three.js web page, which builds each link from the URDF's visual geometry and Atlas's mesh files, then sets each link's transform directly from the published matrices [about 10 times per second]. The viewer only displays the poses; all the kinematics happen in my code.",
    ],
    highlights: [],
    gallery: [],
    video: "videos/FK_Hot_To_GO.mov",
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
    video: "videos/ROB511_FK_FSM_RX200.mov",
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
    video: "",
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
    video: "",
  },
];
