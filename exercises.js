const lessons = ["Introduction", "Iteration", "User Input & Data Types", "Variables & Selection", "End-of-unit revision"];
const exercises = [
  {
    "id": "1-1",
    "lesson": 0,
    "title": "First corner",
    "task": "Draw a long line, turn left, then draw a shorter line.",
    "code": [
      "turtle.forward(100)",
      "turtle.left(90)",
      "turtle.forward(60)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": "Forward moves; left changes direction."
  },
  {
    "id": "1-2",
    "lesson": 0,
    "title": "Right-hand corner",
    "task": "Move 70, turn right 90\u00b0, move 110.",
    "code": [
      "turtle.forward(70)",
      "turtle.right(90)",
      "turtle.forward(110)"
    ],
    "wrong": [
      "turtle.left(90)"
    ],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "1-3",
    "lesson": 0,
    "title": "Zigzag",
    "task": "Draw the target using three different lengths.",
    "code": [
      "turtle.forward(60)",
      "turtle.left(90)",
      "turtle.forward(40)",
      "turtle.right(90)",
      "turtle.forward(100)"
    ],
    "wrong": [
      "turtle.right(45)"
    ],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "1-4",
    "lesson": 0,
    "title": "Rectangle",
    "task": "Draw a rectangle with sides 120 and 60.",
    "code": [
      "turtle.forward(120)",
      "turtle.left(90)",
      "turtle.forward(60)",
      "turtle.left(90)",
      "turtle.forward(120)",
      "turtle.left(90)",
      "turtle.forward(60)",
      "turtle.left(90)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "1-5",
    "lesson": 0,
    "title": "Triangle",
    "task": "Draw an equilateral triangle without a loop.",
    "code": [
      "turtle.forward(80)",
      "turtle.left(120)",
      "turtle.forward(80)",
      "turtle.left(120)",
      "turtle.forward(80)",
      "turtle.left(120)"
    ],
    "wrong": [
      "turtle.left(60)"
    ],
    "inputs": [],
    "hint": "Exterior turn = 360 \u00f7 3."
  },
  {
    "id": "1-6",
    "lesson": 0,
    "title": "Two colours",
    "task": "Draw a red horizontal line followed by a blue vertical line.",
    "code": [
      "turtle.pencolor(\"red\")",
      "turtle.forward(100)",
      "turtle.left(90)",
      "turtle.pencolor(\"blue\")",
      "turtle.forward(70)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "1-7",
    "lesson": 0,
    "title": "Thick and thin",
    "task": "Draw a thin line then a thick line at right angles.",
    "code": [
      "turtle.width(2)",
      "turtle.forward(80)",
      "turtle.left(90)",
      "turtle.width(8)",
      "turtle.forward(80)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "1-8",
    "lesson": 0,
    "title": "Night drawing",
    "task": "Set a black background and draw a yellow corner.",
    "code": [
      "screen.bgcolor(\"black\")",
      "turtle.pencolor(\"yellow\")",
      "turtle.forward(90)",
      "turtle.right(90)",
      "turtle.forward(60)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "2-1",
    "lesson": 1,
    "title": "Triangle",
    "task": "Use a for loop to draw the target polygon.",
    "code": [
      "for i in range(3):",
      "    turtle.forward(80)",
      "    turtle.left(120)"
    ],
    "wrong": [
      "for i in range(4):",
      "turtle.left(90)"
    ],
    "inputs": [],
    "hint": "The movement and turn both belong inside the loop."
  },
  {
    "id": "2-2",
    "lesson": 1,
    "title": "Pentagon",
    "task": "Use a for loop to draw the target polygon.",
    "code": [
      "for i in range(5):",
      "    turtle.forward(55)",
      "    turtle.left(72)"
    ],
    "wrong": [
      "for i in range(6):",
      "turtle.left(90)"
    ],
    "inputs": [],
    "hint": "The movement and turn both belong inside the loop."
  },
  {
    "id": "2-3",
    "lesson": 1,
    "title": "Octagon",
    "task": "Use a for loop to draw the target polygon.",
    "code": [
      "for i in range(8):",
      "    turtle.forward(40)",
      "    turtle.left(45)"
    ],
    "wrong": [
      "for i in range(9):",
      "turtle.left(90)"
    ],
    "inputs": [],
    "hint": "The movement and turn both belong inside the loop."
  },
  {
    "id": "2-4",
    "lesson": 1,
    "title": "Hexagon practice",
    "task": "Use a for loop to draw the target polygon.",
    "code": [
      "for i in range(6):",
      "    turtle.forward(60)",
      "    turtle.left(60)"
    ],
    "wrong": [
      "for i in range(7):",
      "turtle.left(90)"
    ],
    "inputs": [],
    "hint": "The movement and turn both belong inside the loop."
  },
  {
    "id": "2-5",
    "lesson": 1,
    "title": "Repeated corners",
    "task": "Repeat a forward movement and right turn four times.",
    "code": [
      "for i in range(4):",
      "    turtle.forward(70)",
      "    turtle.right(90)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "2-6",
    "lesson": 1,
    "title": "Rotating 3-sided shapes",
    "task": "Draw a shape repeatedly, rotating between shapes.",
    "code": [
      "for i in range(6):",
      "    for j in range(3):",
      "        turtle.forward(65)",
      "        turtle.left(120)",
      "    turtle.right(60)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": "Rotate once per completed shape, outside the inner loop."
  },
  {
    "id": "2-7",
    "lesson": 1,
    "title": "Rotating 4-sided shapes",
    "task": "Draw a shape repeatedly, rotating between shapes.",
    "code": [
      "for i in range(12):",
      "    for j in range(4):",
      "        turtle.forward(45)",
      "        turtle.left(90)",
      "    turtle.right(30)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": "Rotate once per completed shape, outside the inner loop."
  },
  {
    "id": "2-8",
    "lesson": 1,
    "title": "Rotating 5-sided shapes",
    "task": "Draw a shape repeatedly, rotating between shapes.",
    "code": [
      "for i in range(8):",
      "    for j in range(5):",
      "        turtle.forward(40)",
      "        turtle.left(72)",
      "    turtle.right(45)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": "Rotate once per completed shape, outside the inner loop."
  },
  {
    "id": "2-9",
    "lesson": 1,
    "title": "Circle flower",
    "task": "Draw eight circles, turning 45 degrees after each.",
    "code": [
      "for i in range(8):",
      "    turtle.circle(45)",
      "    turtle.right(45)"
    ],
    "wrong": [
      "turtle.right(90)"
    ],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "2-10",
    "lesson": 1,
    "title": "Colour pattern",
    "task": "Draw two groups of circles in different colours.",
    "code": [
      "turtle.pencolor(\"purple\")",
      "for i in range(4):",
      "    turtle.circle(35)",
      "    turtle.right(90)",
      "turtle.pencolor(\"orange\")",
      "for i in range(4):",
      "    turtle.circle(55)",
      "    turtle.right(90)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "3-1",
    "lesson": 2,
    "title": "Choose a distance",
    "task": "Ask for a whole-number distance and move forward.",
    "code": [
      "turtle.forward(int(input(\"Distance?\")))"
    ],
    "wrong": [
      "turtle.forward(input(\"Distance?\"))"
    ],
    "inputs": [
      [
        "80"
      ],
      [
        "130"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-2",
    "lesson": 2,
    "title": "Choose a turn",
    "task": "Draw a corner with a user-selected angle.",
    "code": [
      "turtle.forward(70)",
      "turtle.left(int(input(\"Angle?\")))",
      "turtle.forward(90)"
    ],
    "wrong": [
      "turtle.right(90)"
    ],
    "inputs": [
      [
        "45"
      ],
      [
        "120"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-3",
    "lesson": 2,
    "title": "Choose a colour",
    "task": "Ask for a colour before drawing a line.",
    "code": [
      "turtle.pencolor(input(\"Colour?\"))",
      "turtle.forward(100)"
    ],
    "wrong": [
      "turtle.pencolor(int(input(\"Colour?\")))"
    ],
    "inputs": [
      [
        "blue"
      ],
      [
        "red"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-4",
    "lesson": 2,
    "title": "Choose a width",
    "task": "Ask for a whole-number pen width before drawing.",
    "code": [
      "turtle.width(int(input(\"Width?\")))",
      "turtle.forward(100)"
    ],
    "wrong": [
      "turtle.width(input(\"Width?\"))"
    ],
    "inputs": [
      [
        "3"
      ],
      [
        "9"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-5",
    "lesson": 2,
    "title": "Repeat on demand",
    "task": "Ask how many circles to draw.",
    "code": [
      "for i in range(int(input(\"Repeats?\"))):",
      "    turtle.circle(40)",
      "    turtle.right(45)"
    ],
    "wrong": [
      "for i in range(input(\"Repeats?\")):"
    ],
    "inputs": [
      [
        "3"
      ],
      [
        "8"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-6",
    "lesson": 2,
    "title": "Decimal distance",
    "task": "Allow a decimal distance for a line.",
    "code": [
      "turtle.forward(float(input(\"Distance?\")))"
    ],
    "wrong": [
      "turtle.forward(int(input(\"Distance?\")))"
    ],
    "inputs": [
      [
        "65.5"
      ],
      [
        "110.25"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-7",
    "lesson": 2,
    "title": "Custom circles",
    "task": "Ask for a radius each time, drawing three circles.",
    "code": [
      "for i in range(3):",
      "    turtle.circle(int(input(\"Radius?\")))",
      "    turtle.right(120)"
    ],
    "wrong": [],
    "inputs": [
      [
        "25",
        "40",
        "55"
      ],
      [
        "30",
        "45",
        "60"
      ]
    ],
    "hint": ""
  },
  {
    "id": "3-8",
    "lesson": 2,
    "title": "Custom pattern",
    "task": "Ask for pen width, then number of circles.",
    "code": [
      "turtle.width(int(input(\"Width?\")))",
      "for i in range(int(input(\"Repeats?\"))):",
      "    turtle.circle(35)",
      "    turtle.right(60)"
    ],
    "wrong": [],
    "inputs": [
      [
        "4",
        "6"
      ],
      [
        "2",
        "3"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-1",
    "lesson": 3,
    "title": "Store a length",
    "task": "Store a length before drawing a line.",
    "code": [
      "length = 85",
      "turtle.forward(length)"
    ],
    "wrong": [
      "turtle.forward(\"length\")"
    ],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "4-2",
    "lesson": 3,
    "title": "Store repeats",
    "task": "Use a variable to control a pentagon loop.",
    "code": [
      "loops = 5",
      "for i in range(loops):",
      "    turtle.forward(55)",
      "    turtle.left(72)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "4-3",
    "lesson": 3,
    "title": "Store an angle",
    "task": "Use a variable for the turn in a triangle.",
    "code": [
      "angle = 120",
      "for i in range(3):",
      "    turtle.forward(75)",
      "    turtle.left(angle)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "4-4",
    "lesson": 3,
    "title": "Ask and store",
    "task": "Store the user\u2019s distance, then use it twice.",
    "code": [
      "length = int(input(\"Length?\"))",
      "turtle.forward(length)",
      "turtle.left(90)",
      "turtle.forward(length)"
    ],
    "wrong": [],
    "inputs": [
      [
        "50"
      ],
      [
        "90"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-5",
    "lesson": 3,
    "title": "Any polygon",
    "task": "Ask for sides and calculate the exterior angle.",
    "code": [
      "sides = int(input(\"Sides?\"))",
      "for i in range(sides):",
      "    turtle.forward(45)",
      "    turtle.left(360 / sides)"
    ],
    "wrong": [
      "turtle.left(360 * sides)"
    ],
    "inputs": [
      [
        "3"
      ],
      [
        "7"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-6",
    "lesson": 3,
    "title": "Choose red",
    "task": "Draw a red line only when the user chooses red; otherwise leave the default colour.",
    "code": [
      "colour = input(\"Colour?\")",
      "if colour == \"red\":",
      "    turtle.pencolor(\"red\")",
      "turtle.forward(90)"
    ],
    "wrong": [
      "if colour = \"red\":"
    ],
    "inputs": [
      [
        "red"
      ],
      [
        "blue"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-7",
    "lesson": 3,
    "title": "Two choices",
    "task": "Choose a thick or thin pen.",
    "code": [
      "choice = input(\"Thick or thin?\")",
      "if choice == \"thick\":",
      "    turtle.width(8)",
      "else:",
      "    turtle.width(2)",
      "turtle.forward(100)"
    ],
    "wrong": [],
    "inputs": [
      [
        "thick"
      ],
      [
        "thin"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-8",
    "lesson": 3,
    "title": "Three colours",
    "task": "Choose red, green or blue (default).",
    "code": [
      "colour = input(\"Colour?\")",
      "if colour == \"red\":",
      "    turtle.pencolor(\"red\")",
      "elif colour == \"green\":",
      "    turtle.pencolor(\"green\")",
      "else:",
      "    turtle.pencolor(\"blue\")",
      "turtle.forward(100)"
    ],
    "wrong": [],
    "inputs": [
      [
        "red"
      ],
      [
        "green"
      ],
      [
        "blue"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-9",
    "lesson": 3,
    "title": "Choose direction",
    "task": "Ask whether to turn left or right.",
    "code": [
      "direction = input(\"Direction?\")",
      "turtle.forward(60)",
      "if direction == \"left\":",
      "    turtle.left(90)",
      "else:",
      "    turtle.right(90)",
      "turtle.forward(90)"
    ],
    "wrong": [],
    "inputs": [
      [
        "left"
      ],
      [
        "right"
      ]
    ],
    "hint": ""
  },
  {
    "id": "4-10",
    "lesson": 3,
    "title": "Custom polygon",
    "task": "Ask for sides and colour, then draw a polygon.",
    "code": [
      "sides = int(input(\"Sides?\"))",
      "colour = input(\"Colour?\")",
      "turtle.pencolor(colour)",
      "for i in range(sides):",
      "    turtle.forward(45)",
      "    turtle.left(360 / sides)"
    ],
    "wrong": [],
    "inputs": [
      [
        "5",
        "purple"
      ],
      [
        "4",
        "orange"
      ]
    ],
    "hint": ""
  },
  {
    "id": "5-1",
    "lesson": 4,
    "title": "Sequence review",
    "task": "Move 80, turn right, move 60, turn left, move 90.",
    "code": [
      "turtle.forward(80)",
      "turtle.right(90)",
      "turtle.forward(60)",
      "turtle.left(90)",
      "turtle.forward(90)"
    ],
    "wrong": [
      "turtle.left(45)"
    ],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "5-2",
    "lesson": 4,
    "title": "Iteration review",
    "task": "Draw a pentagon using a loop.",
    "code": [
      "for i in range(5):",
      "    turtle.forward(65)",
      "    turtle.left(72)"
    ],
    "wrong": [
      "for i in range(6):",
      "turtle.left(60)"
    ],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "5-3",
    "lesson": 4,
    "title": "Input review",
    "task": "Ask how far to move backward.",
    "code": [
      "turtle.backward(int(input(\"Distance?\")))"
    ],
    "wrong": [
      "turtle.backward(input(\"Distance?\"))"
    ],
    "inputs": [
      [
        "50"
      ],
      [
        "100"
      ]
    ],
    "hint": ""
  },
  {
    "id": "5-4",
    "lesson": 4,
    "title": "Data types review",
    "task": "Draw a triangle with a decimal side length.",
    "code": [
      "length = float(input(\"Length?\"))",
      "for i in range(3):",
      "    turtle.forward(length)",
      "    turtle.left(120)"
    ],
    "wrong": [
      "length = int(input(\"Length?\"))"
    ],
    "inputs": [
      [
        "55.5"
      ],
      [
        "80.25"
      ]
    ],
    "hint": ""
  },
  {
    "id": "5-5",
    "lesson": 4,
    "title": "Variables review",
    "task": "Use two variables to draw a repeated corner pattern.",
    "code": [
      "length = 65",
      "angle = 90",
      "for i in range(4):",
      "    turtle.forward(length)",
      "    turtle.right(angle)"
    ],
    "wrong": [],
    "inputs": [],
    "hint": ""
  },
  {
    "id": "5-6",
    "lesson": 4,
    "title": "Selection review",
    "task": "Choose a pentagon or a hexagon.",
    "code": [
      "shape = input(\"Pentagon or hexagon?\")",
      "if shape == \"pentagon\":",
      "    for i in range(5):",
      "        turtle.forward(45)",
      "        turtle.left(72)",
      "else:",
      "    for i in range(6):",
      "        turtle.forward(45)",
      "        turtle.left(60)"
    ],
    "wrong": [],
    "inputs": [
      [
        "pentagon"
      ],
      [
        "hexagon"
      ]
    ],
    "hint": ""
  },
  {
    "id": "5-7",
    "lesson": 4,
    "title": "Combined review",
    "task": "Ask for colour, size, repeats and shape (circle or square). Rotate between shapes.",
    "code": [
      "colour = input(\"Colour?\")",
      "size = int(input(\"Size?\"))",
      "repeats = int(input(\"Repeats?\"))",
      "shape = input(\"Circle or square?\")",
      "turtle.pencolor(colour)",
      "for i in range(repeats):",
      "    if shape == \"circle\":",
      "        turtle.circle(size)",
      "    else:",
      "        for j in range(4):",
      "            turtle.forward(size)",
      "            turtle.left(90)",
      "    turtle.right(360 / repeats)"
    ],
    "wrong": [],
    "inputs": [
      [
        "blue",
        "35",
        "6",
        "circle"
      ],
      [
        "red",
        "40",
        "4",
        "square"
      ]
    ],
    "hint": ""
  }
];