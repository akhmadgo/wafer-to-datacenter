// Words for each stage. parts: name -> [caption while it is being added, explanation]
const STAGES = [
 {
  "id": "wafer",
  "nav": "Wafer",
  "title": "It starts as a disc of silicon",
  "zoom": 0.74,
  "dir": [
   0.35,
   0.95,
   1
  ],
  "text": "Pure silicon is melted, pulled into a single crystal and sliced into mirror-flat wafers. A scanner then prints the chip pattern with light, one rectangle at a time. That print, etch and deposit cycle repeats for dozens of layers and takes months.",
  "facts": [
   [
    "300 mm",
    "wafer diameter"
   ],
   [
    "26 × 33 mm",
    "largest area one exposure can print"
   ],
   [
    "about 60",
    "GPU dies fit at that size"
   ],
   [
    "4 nm class",
    "TSMC process for Blackwell"
   ]
  ],
  "note": "The failed dies here are examples. Real yields are not public.",
  "ends": "Blank wafer to cut dies",
  "parts": {
   "Silicon wafer": [
    "",
    "A slice of one silicon crystal, under a millimetre thick. Bigger dies mean fewer per wafer, and a bigger chance that a speck of dust ruins each one."
   ],
   "Printed die": [
    "",
    "One complete GPU chip. Blackwell uses two of these side by side, because one die cannot be made larger than the scanner can print."
   ],
   "Failed die": [
    "",
    "Probes touch every die and test it before cutting. Dead ones are thrown away. Partly damaged ones can often be saved by switching off the broken block."
   ],
   "Mask and light": [
    "",
    "Light passes through a mask that holds one layer of the design, then is shrunk onto the wafer. The most detailed layers use extreme ultraviolet light and mirrors, since glass lenses absorb it."
   ]
  }
 },
 {
  "id": "die",
  "nav": "GPU die",
  "title": "Inside one die",
  "dir": [
   0.6,
   0.95,
   1
  ],
  "zoom": 0.95,
  "text": "The die is mostly thousands of small math units, repeated. They are grouped into cores, cores into clusters, and all clusters share a cache in the middle. The edges are given over to getting data in and out.",
  "facts": [
   [
    "208 billion",
    "transistors in the two-die GPU"
   ],
   [
    "32",
    "threads run together as one warp"
   ],
   [
    "2",
    "dies act as one GPU"
   ],
   [
    "10 TB/s",
    "link between the two dies"
   ]
  ],
  "note": "Colours and block positions are illustrative, not a die photo.",
  "ends": "Blocks apart to one chip",
  "parts": {
   "Silicon base": [
    "Transistors are formed in the silicon surface",
    "The transistors sit in the top sliver of this slab. The rest is there for strength and to carry heat away."
   ],
   "Compute clusters": [
    "Cores are grouped into clusters",
    "Each cluster (NVIDIA calls it a GPC) holds many cores. Work arriving at the GPU is split across the clusters."
   ],
   "Cores (SMs)": [
    "Each cluster is filled with cores",
    "A streaming multiprocessor runs warps of 32 threads. It holds math units, tensor units for matrix multiplies, registers and fast local memory. When one warp waits for memory, it switches to another."
   ],
   "Shared L2 cache": [
    "A shared cache goes in the middle",
    "Memory every cluster can reach. A hit here avoids a far slower trip out to the memory stacks."
   ],
   "Memory interfaces": [
    "Memory connections line two edges",
    "Thousands of wires run from here to the memory stacks beside the die. Short, wide connections are what give it so much bandwidth."
   ],
   "Die-to-die link": [
    "One edge joins the twin die",
    "Connects to the second die at about 10 TB/s, fast enough that software sees a single GPU."
   ],
   "NVLink and PCIe": [
    "The opposite edge talks to other chips",
    "NVLink carries traffic to other GPUs and PCIe to ordinary devices."
   ],
   "Metal wiring": [
    "Layers of copper wire everything together",
    "More than a dozen layers of copper, stacked on the transistors, connect the blocks. It is shown transparent here."
   ]
  }
 },
 {
  "id": "package",
  "nav": "Package",
  "title": "Two dies become one GPU",
  "dir": [
   0.75,
   0.7,
   1
  ],
  "zoom": 0.9,
  "text": "Bare dies are too delicate to solder to a board, and memory has to sit millimetres away. So both dies and eight memory stacks are mounted on a fine wiring layer, and that goes onto a sturdier base. TSMC calls this version CoWoS-L.",
  "facts": [
   [
    "2 + 8",
    "GPU dies and memory stacks"
   ],
   [
    "about 190 GB",
    "memory in the package"
   ],
   [
    "up to 1,200 W",
    "per GPU in a GB200"
   ],
   [
    "3",
    "layers of ever-coarser wiring"
   ]
  ],
  "note": "Vertical thickness is exaggerated.",
  "ends": "Exploded to packaged",
  "parts": {
   "Silicon bridges": [
    "Tiny silicon bridges are placed first",
    "Small slivers of silicon with very fine wiring. They sit under the gaps between chips, where the densest connections run."
   ],
   "Interposer": [
    "The bridges are moulded into a wiring layer",
    "Joins all ten chips together. Coarser copper wiring surrounds the embedded bridges, which is cheaper than one huge slab of silicon."
   ],
   "GPU dies": [
    "The two GPU dies are bonded face down",
    "Attached by thousands of microscopic solder bumps, with resin run underneath to hold them. Dies are tested first, because one bad part wastes the whole package."
   ],
   "Memory stacks (HBM3E)": [
    "Eight memory stacks go alongside",
    "Each stack is a pile of memory dies wired vertically through the silicon. Eight stacks together feed the GPU about 8 TB/s."
   ],
   "Substrate": [
    "The assembly is mounted on a base",
    "A stiff, multi-layer board that spreads tiny connections out to a spacing a circuit board can handle."
   ],
   "Contacts": [
    "Contacts are added underneath",
    "Power comes up through many of these contacts. At around a thousand watts and under one volt, the GPU draws over a thousand amps."
   ],
   "Stiffener frame": [
    "A metal frame keeps it flat",
    "Materials expand by different amounts as they heat. The frame stops the package from bending and cracking its joints."
   ],
   "Moulding compound": [
    "Black resin fills the gaps",
    "Holds the dies and memory stacks firmly in one flat slab, then it is ground level so a cold plate can sit flush on top."
   ]
  }
 },
 {
  "id": "board",
  "nav": "Board",
  "title": "The board replaces the graphics card",
  "dir": [
   0.7,
   0.85,
   1
  ],
  "zoom": 0.95,
  "text": "A desktop GPU ships as a card that plugs into a slot. A data center GPU is mounted flat on a board with its processor. This one, the GB200 superchip, pairs one Grace CPU with two Blackwell GPUs.",
  "facts": [
   [
    "1 + 2",
    "CPU and GPUs per board"
   ],
   [
    "72",
    "Arm cores in the Grace CPU"
   ],
   [
    "900 GB/s",
    "CPU to GPU link"
   ],
   [
    "1.8 TB/s",
    "NVLink bandwidth per GPU"
   ]
  ],
  "note": "Component placement is illustrative.",
  "ends": "Bare board to populated",
  "parts": {
   "Circuit board": [
    "Start with a many-layer circuit board",
    "Glass fibre and copper in many layers. Some carry signals, others are solid sheets that carry power."
   ],
   "Voltage regulators": [
    "Power converters are soldered close to the chips",
    "They step the supply down to under a volt right beside each chip. Low voltage means huge current, so the distance must be tiny."
   ],
   "Grace CPU": [
    "The processor goes on",
    "Runs the operating system, prepares data and feeds the GPUs. NVIDIA designed it with a direct link in place of the usual PCIe slot."
   ],
   "CPU memory": [
    "Low-power memory surrounds the CPU",
    "Up to 480 GB of LPDDR5X, a type also used in phones and laptops, chosen because it uses less power."
   ],
   "Blackwell GPUs": [
    "Two finished GPU packages are fitted",
    "The packages from the previous stage. Each will get its own cold plate, since air cannot remove this much heat in a thin tray."
   ],
   "NVLink connectors": [
    "High-speed connectors go on the rear edge",
    "These lead to the cable backplane, and from there to every other GPU in the rack."
   ],
   "Power input": [
    "Power feeds in at the front edge",
    "Takes 12 volts from the tray’s power distribution board."
   ]
  }
 },
 {
  "id": "tray",
  "nav": "Tray",
  "title": "Boards go into a server tray",
  "dir": [
   0.8,
   0.85,
   1
  ],
  "zoom": 0.92,
  "text": "Two boards sit side by side in a steel tray about 4.4 cm high, one rack unit. The tray is a complete server. Its front has the network ports and drives; its back has everything that plugs into the rack.",
  "facts": [
   [
    "4 + 2",
    "GPUs and CPUs per tray"
   ],
   [
    "about 6 kW",
    "maximum draw, by one estimate"
   ],
   [
    "4 × 400 Gb/s",
    "cluster network ports"
   ],
   [
    "1U",
    "height, 44 mm"
   ]
  ],
  "note": "Laid out after NVIDIA’s own top-view photo. Turn it around to see the rack connections.",
  "ends": "Exploded to closed tray",
  "parts": {
   "Steel chassis": [
    "Start with an empty chassis",
    "A shallow steel box with guides on each side that match the rack’s rails."
   ],
   "Power distribution board": [
    "The power board goes in near the front",
    "Thick red and black cables bring about 50 volts from the rear connector. This board steps it down to 12 volts for everything in the tray."
   ],
   "Two superchip boards": [
    "Both boards are screwed down",
    "Two of the boards from the last stage, for four GPUs and two CPUs."
   ],
   "Cold plates": [
    "Cold plates are clamped onto each chip",
    "Copper blocks with fine channels inside. Coolant runs through the channels, and a soft thermal layer fills the gap to the chip."
   ],
   "Coolant hoses": [
    "Hoses link the plates to the rear",
    "Cool liquid arrives through one line, passes over the chips and leaves warm through the other."
   ],
   "Fans": [
    "Fans cool everything else",
    "Drives, network cards and power parts are still cooled by air. Liquid handles the hot chips."
   ],
   "Drives": [
    "Drives fill the bays in the middle",
    "Four 3.84 TB solid-state drives cache training data close to the GPUs. A separate small drive starts the system."
   ],
   "Rear connectors": [
    "Blind-mate connectors finish the back",
    "Power in the centre, NVLink either side and water at the outer corners. All connect by pushing the tray home."
   ],
   "Lid": [
    "The lid closes the tray",
    "Guides the airflow and shields the electronics. It is transparent here so you can see inside."
   ],
   "ConnectX network cards": [
    "Four ConnectX cards sit beside the CPUs",
    "One 400 Gb/s port for each GPU. They carry traffic to GPUs in other racks."
   ],
   "BlueField cards": [
    "Two BlueField cards go in the front corners",
    "Small computers on network cards. They handle storage, management and security, so the main CPUs do not have to."
   ],
   "Front panel": [
    "The front panel and handles go on",
    "The bronze panel holds the network ports, drive bays and air vents."
   ]
  }
 },
 {
  "id": "mount",
  "nav": "Mounting",
  "title": "How a tray mounts in the rack",
  "dir": [
   1.15,
   0.5,
   0.75
  ],
  "zoom": 0.9,
  "text": "Each tray rides on a pair of rails and slides in from the front. At the back, power, coolant and NVLink sit at fixed positions, so the last few centimetres of travel connect all three at once.",
  "facts": [
   [
    "3",
    "connections made in one push"
   ],
   [
    "19 in",
    "standard equipment width"
   ],
   [
    "about 50 V DC",
    "on the bus bar"
   ],
   [
    "6,000 lb",
    "mating force the rack must withstand"
   ]
  ],
  "note": "This is a cut-down rack with one side removed. The mating force is the total for the rack, not one tray.",
  "ends": "Outside to locked in",
  "parts": {
   "Rack posts": [
    "",
    "Four upright posts with evenly spaced mounting points. One rack unit (1U) is 44.45 mm."
   ],
   "Rails": [
    "",
    "Bolted between the front and rear posts. They carry the weight and keep the tray lined up with the connectors behind."
   ],
   "Bus bar": [
    "",
    "A solid copper bar down the back of the rack. Every tray clips onto it, so there are no separate power cords. NVIDIA’s version is rated for 1,400 amps."
   ],
   "Coolant manifolds": [
    "",
    "Two vertical pipes, one supplying cool liquid and one returning warm. Drip-free quick connectors let a tray come out while the rest keep running."
   ],
   "NVLink cable cartridge": [
    "",
    "A pre-built block of copper cables with connectors at each tray height. It is installed once, and trays plug into it."
   ],
   "Installed trays": [
    "",
    "Trays already in place. Heavy items such as power shelves often go in low to keep the rack stable."
   ],
   "Tray being installed": [
    "",
    "Trays are heavy, so technicians use a lift to bring them to height. They then slide one along the rails until the connectors engage."
   ],
   "Locking levers": [
    "",
    "Levers at the front corners pull the tray the last few millimetres and lock it. They multiply hand force enough to seat all the connectors."
   ]
  }
 },
 {
  "id": "rack",
  "nav": "Rack",
  "title": "One rack works as one giant GPU",
  "dir": [
   0.85,
   0.32,
   1
  ],
  "zoom": 1,
  "text": "A GB200 NVL72 rack links 72 GPUs so tightly that each can reach any other at full NVLink speed. The switch trays sit in the middle to keep every copper cable short. Short copper needs no optical parts, which saves power.",
  "facts": [
   [
    "72 + 36",
    "GPUs and CPUs"
   ],
   [
    "about 120 kW",
    "power, by NVIDIA’s guide"
   ],
   [
    "5,000+",
    "copper NVLink cables"
   ],
   [
    "about 1.5 t",
    "fully loaded, by HPE’s sheet"
   ]
  ],
  "note": "Turn it around to see the bus bar, pipes and cable cartridges.",
  "ends": "Exploded to complete",
  "parts": {
   "Frame": [
    "A reinforced frame is set in place",
    "Carries about 1.5 tonnes and resists the force of seating every tray. NVIDIA added over 100 lb of steel to a standard design."
   ],
   "Bus bar": [
    "The bus bar runs down the back",
    "Carries about 50 volts DC from the power shelves to every tray, rated at 1,400 amps."
   ],
   "Coolant manifolds": [
    "Coolant pipes go either side",
    "NVIDIA describes liquid entering at 25°C, about two litres a second, and leaving some 20 degrees warmer."
   ],
   "NVLink cartridges": [
    "Four cable cartridges are bolted on",
    "Together they hold over 5,000 copper cables that join every GPU to every NVLink switch."
   ],
   "Power shelves": [
    "Eight power shelves slide in",
    "Turn building AC into about 50 volts DC. Each holds six 5.5 kW supplies, for 33 kW. Eight shelves leave enough spare that some can fail safely."
   ],
   "NVLink switch trays": [
    "Nine NVLink switch trays go in the middle",
    "Two switch chips per tray, 18 in the rack. Every GPU has 18 links, one to each switch chip, so any GPU is one hop from any other."
   ],
   "Compute trays": [
    "Eighteen compute trays go above and below",
    "The trays from the earlier stage: ten above the switches and eight below. 18 trays of four GPUs make 72."
   ],
   "Management switches": [
    "Management switches go on top",
    "A separate small network for monitoring, power control and recovery. It works even when the servers are down."
   ]
  }
 },
 {
  "id": "row",
  "nav": "Row",
  "title": "Eight racks form a unit",
  "dir": [
   0.75,
   0.6,
   1
  ],
  "zoom": 0.8,
  "flows": true,
  "text": "Operators do not place racks one by one. They repeat a tested block. NVIDIA’s is eight racks plus networking, which needs 1.2 MW. To grow, you add more blocks.",
  "facts": [
   [
    "576",
    "GPUs in eight racks"
   ],
   [
    "1.2 MW",
    "design power per unit"
   ],
   [
    "4",
    "separate physical networks"
   ],
   [
    "128+",
    "racks in the largest designs"
   ]
  ],
  "note": "Real layouts vary. Many sites put the cooling units in a separate corridor.",
  "ends": "Empty floor to running row",
  "parts": {
   "Reinforced floor": [
    "The floor is prepared for the weight",
    "Eight racks weigh about 12 tonnes before pipes and cooling gear. Many AI halls use a concrete slab in place of a raised floor."
   ],
   "GPU racks": [
    "Eight loaded racks are rolled in and bolted down",
    "Racks often arrive built and tested, on their own wheels. Doorways, lifts and ramps have to be checked against their weight first."
   ],
   "Network racks": [
    "Network racks join the row",
    "Leaf switches connect to every tray and spine switches connect the leaves. Four parallel paths, called rails, match the four GPUs in a tray."
   ],
   "Coolant units (CDUs)": [
    "Coolant distribution units go at the end",
    "Pumps and a heat exchanger. Clean coolant for the racks and building water pass each other without mixing, so a problem in one loop stays there."
   ],
   "Coolant pipes": [
    "Pipes are welded, flushed and pressure tested",
    "Supply and return lines feed every rack. They are flushed for a long time, since grit would block the cold plates’ tiny channels."
   ],
   "Power busway": [
    "Overhead power bars drop to each rack",
    "Enclosed bars carry AC, commonly 415 V, along the row. A second, independent feed keeps racks running if one fails or needs work."
   ],
   "Fiber trays": [
    "Fiber runs overhead to the switches",
    "Racks connect to each other by light over glass fiber, since the runs are too long for copper at this speed."
   ]
  }
 },
 {
  "id": "build",
  "nav": "Build it",
  "title": "Building the data center",
  "dir": [
   0.7,
   0.75,
   1
  ],
  "zoom": 0.78,
  "site": true,
  "text": "The order is set by what takes longest. Securing grid power and ordering transformers can take over a year before site work starts, so those come first. The expensive GPUs come last, once power and cooling are proven.",
  "facts": [
   [
    "64",
    "racks in this example"
   ],
   [
    "4,608",
    "GPUs, or eight units"
   ],
   [
    "about 10 MW",
    "for the IT equipment"
   ],
   [
    "N+1 or 2N",
    "usual levels of spare equipment"
   ]
  ],
  "note": "An example site using eight of NVIDIA’s units. It is not a real building.",
  "ends": "Bare land to finished site",
  "parts": {
   "Land and grid deal": [
    "Secure land, a grid connection, water and fiber",
    "The site is chosen for available power first, then fiber routes, water, climate, risk and permits."
   ],
   "Foundation": [
    "Grade the site and pour the foundation",
    "Buried pipes, conduit and grounding go in before the concrete. The slab must carry 1.5-tonne racks standing close together."
   ],
   "Substation": [
    "Build the substation",
    "Steps transmission voltage, often over 100 kV, down to medium voltage, roughly 13 to 35 kV. It often sets the schedule for the whole project."
   ],
   "Steel frame and walls": [
    "Put up the frame and walls",
    "A tall, wide, windowless shell with few interior columns, so rows can be laid out freely. Two walls are left out here."
   ],
   "Switchgear": [
    "Install the power distribution",
    "Large breakers that split, protect and isolate each circuit. Transformers just outside bring the voltage down to about 415 V."
   ],
   "UPS and batteries": [
    "Add batteries for the first seconds",
    "Batteries carry the load instantly when the grid drops, long enough for the generators to start. They also smooth out short dips."
   ],
   "Backup generators": [
    "Set the backup generators",
    "Usually diesel, with fuel for many hours on site. They start within seconds and take over from the batteries."
   ],
   "Pump room": [
    "Build the cooling plant",
    "Pumps move building water between the coolant units and the outdoor coolers. Spare pumps are always ready."
   ],
   "Outdoor coolers": [
    "Set the coolers outside",
    "Fans blow air across coils of warm water. Because the racks accept fairly warm liquid, these can often do the job without chillers, using far less energy."
   ],
   "Pipes and busway": [
    "Run pipes and power bars above the rows",
    "Everything overhead is installed before the racks, while there is room to work. Joints are welded, then pressure tested."
   ],
   "Test with dummy loads": [
    "Test everything with heaters in place of servers",
    "Load banks draw full power and make full heat. Teams then cut the grid feed on purpose and check that batteries, generators and pumps all respond."
   ],
   "GPU racks": [
    "Roll in the racks and connect them",
    "Sixty-four racks, eight units of eight. Each is bolted down, plumbed, powered, leak checked and stress tested."
   ],
   "Fiber and network core": [
    "Connect the network and hand over",
    "Two separate fiber routes enter the building. The core switches link all the rows, so a training job can span every GPU."
   ]
  }
 },
 {
  "id": "run",
  "nav": "Run it",
  "title": "Power in, heat out, data through",
  "dir": [
   -0.7,
   0.8,
   1
  ],
  "zoom": 0.78,
  "site": true,
  "flows": true,
  "still": true,
  "text": "A running data center has three flows. Power steps down from the grid to under a volt at the chip. Nearly all of it becomes heat, which water carries outside. Data moves over fiber between racks and to the internet.",
  "facts": [
   [
    "9,216",
    "GPU dies in this building"
   ],
   [
    "150 or so",
    "wafers, if every die worked"
   ],
   [
    "nearly all",
    "chip power leaves as heat"
   ],
   [
    "5",
    "main voltage steps, grid to chip"
   ]
  ],
  "note": "Switch the flows on and off to follow one at a time.",
  "ends": "",
  "parts": {
   "Land and grid deal": [
    "Secure land, a grid connection, water and fiber",
    "The site is chosen for available power first, then fiber routes, water, climate, risk and permits."
   ],
   "Foundation": [
    "Grade the site and pour the foundation",
    "Buried pipes, conduit and grounding go in before the concrete. The slab must carry 1.5-tonne racks standing close together."
   ],
   "Substation": [
    "Build the substation",
    "Steps transmission voltage, often over 100 kV, down to medium voltage, roughly 13 to 35 kV. It often sets the schedule for the whole project."
   ],
   "Steel frame and walls": [
    "Put up the frame and walls",
    "A tall, wide, windowless shell with few interior columns, so rows can be laid out freely. Two walls are left out here."
   ],
   "Switchgear": [
    "Install the power distribution",
    "Large breakers that split, protect and isolate each circuit. Transformers just outside bring the voltage down to about 415 V."
   ],
   "UPS and batteries": [
    "Add batteries for the first seconds",
    "Batteries carry the load instantly when the grid drops, long enough for the generators to start. They also smooth out short dips."
   ],
   "Backup generators": [
    "Set the backup generators",
    "Usually diesel, with fuel for many hours on site. They start within seconds and take over from the batteries."
   ],
   "Pump room": [
    "Build the cooling plant",
    "Pumps move building water between the coolant units and the outdoor coolers. Spare pumps are always ready."
   ],
   "Outdoor coolers": [
    "Set the coolers outside",
    "Fans blow air across coils of warm water. Because the racks accept fairly warm liquid, these can often do the job without chillers, using far less energy."
   ],
   "Pipes and busway": [
    "Run pipes and power bars above the rows",
    "Everything overhead is installed before the racks, while there is room to work. Joints are welded, then pressure tested."
   ],
   "GPU racks": [
    "Roll in the racks and connect them",
    "Sixty-four racks, eight units of eight. Each is bolted down, plumbed, powered, leak checked and stress tested."
   ],
   "Fiber and network core": [
    "Connect the network and hand over",
    "Two separate fiber routes enter the building. The core switches link all the rows, so a training job can span every GPU."
   ]
  }
 }
];
