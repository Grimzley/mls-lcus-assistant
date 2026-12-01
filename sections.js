/* =====================================================================
   GR & OTR CONFIGURATION  —  edit this file to change the layout
   =====================================================================

   Each section has three lists of boxes:
     left   – drawn top → bottom on the left side of the U
     right  – drawn top → bottom on the right side of the U
     bottom – drawn left → right along the bottom of the U

   To add an OTR, add a line to the right list. To remove one, delete its line.
   A side can have any number of boxes (even zero).

   Each box looks like:
     { numbers: ["91901", "91902", "91910-91919"], label: "optional text" }

     numbers  – every ZIP that goes in this OTR.
                Single numbers: "91911"
                Inclusive ranges: "91913-91915"
     label    – (optional) text shown inside the box instead of the numbers.
                Useful when a box holds many numbers. If you leave it out,
                the app shows a short summary of the numbers automatically.
     catchAll – (optional) true on the ONE box that receives every number
                not starting with 919, 920 or 921. GR 6 bottom by default.

   Box IDs (L1, L2, R1, B1, ...) are generated automatically from position.
   ===================================================================== */

const VALID_PREFIXES = ["919", "920", "921"];

const SECTIONS = [
  {
    name: "GR 1",
    left: [
      { numbers: ["92055"] },
      { numbers: ["92011"] },
      { numbers: ["92009", "92013"] },
      { numbers: ["92008", "92010", "92018"] },
      { numbers: ["91902", "91908"] },
    ],
    right: [
      { numbers: ["92007"] },
      { numbers: ["92014"] },
      { numbers: ["91910", "91912"] },
      { numbers: ["91909", "91911"] },
    ],
    bottom: [
      { numbers: ["92024", "92023"] },
      { numbers: ["91913-91915", "91921"] },
    ],
  },
  {
    name: "GR 2",
    left: [
      { numbers: ["92026"] },
      { numbers: ["92025", "92029", "92033", "92046"] },
      { numbers: ["92021"] },
      { numbers: ["92020", "92022", "92090"] },
    ],
    right: [
      { numbers: ["91932", "91933"] },
      { numbers: ["92028", "92088"] },
      { numbers: ["92027", "92030"] },
      { numbers: ["92040"] },
    ],
    bottom: [
      { numbers: ["92019"] },
      { numbers: ["92037"] },
    ],
  },
  {
    name: "GR 3",
    left: [
      { numbers: ["91945", "91946"] },
      { numbers: ["91942"] },
      { numbers: ["91941", "91943", "91944"] },
      { numbers: ["91950", "91947", "91951"] },
    ],
    right: [
      { numbers: ["92064", "92074"] },
      { numbers: ["92057", "92052"] },
      { numbers: ["92056"] },
      { numbers: ["92054", "92058", "92049", "92051"] },
    ],
    bottom: [
      { numbers: ["92054", "92058", "92049", "92051"] },
    ],
  },
  {
    name: "GR 4",
    left: [
      { numbers: ["92075"] },
      { numbers: ["92073", "92143"] },
      { numbers: ["92069", "92078", "92079", "92096"] },
      { numbers: ["92071", "92072"] },
    ],
    right: [
      { numbers: ["92084"] },
      { numbers: ["92083"] },
      { numbers: ["92081", "92085"] },
      { numbers: ["92065"] },
    ],
    bottom: [
      { numbers: ["91976-91979"] },
      { numbers: 
        [
          "92003", "92004", "91905", "91906", "91916", "91917", "91931", "91934", "91935", 
          "92036", "91948", "92158", "92161", "92153", "92059", "92060", "92061", "91962",
          "91963", "92066", "92068", "92070", "91980", "92086", "92168", "92179"
        ], label: "Residue" 
      },
    ],
  },
  {
    name: "GR 5",
    left: [
      { numbers: [] },
      { numbers: [] },
      { numbers: [] },
      { numbers: [] },
    ],
    right: [
      { numbers: [] },
      { numbers: [] },
      { numbers: [] },
      { numbers: [] },
    ],
    bottom: [
      { numbers: [] },
      { numbers: [] },
    ],
  },
  {
    name: "GR 6",
    left: [
      { numbers: ["92104", "92164"] },
      { numbers: ["92103", "92163"] },
      { numbers: ["92102", "92162"] },
      { numbers: ["92101"] },
    ],
    right: [
      { numbers: ["92107", "92167"] },
      { numbers: ["92106", "92166"] },
      { numbers: ["92105", "92155"] },
    ],
    bottom: [
      // Every ZIP that does NOT start with 919, 920 or 921 goes here.
      { numbers: [], label: "CALIFORNIA/STATES", catchAll: true },
    ],
  },
  {
    name: "GR 7",
    left: [
      { numbers: ["92113", "92170"] },
      { numbers: ["92111", "92171"] },
      { numbers: ["92110"] },
      { numbers: ["92109", "92169"] },
    ],
    right: [
      { numbers: ["92114", "92174"] },
      { numbers: ["92115", "92175", "92195"] },
      { numbers: ["92116", "92176"] },
      { numbers: ["92117", "92177"] },
    ],
    bottom: [
      { numbers: ["92108"] },
      { numbers: ["92118", "92178"] },
    ],
  },
  {
    name: "GR 8",
    left: [
      { numbers: ["92119", "92159"] },
      { numbers: ["92120", "92160", "92190"] },
      { numbers: ["92121", "92191"] },
      { numbers: ["92122", "92192"] },
    ],
    right: [
      { numbers: [], label: "FSS #1" },
      { numbers: [], label: "FSS #2" },
      { numbers: [], label: "FSS #1" },
      { numbers: [], label: "FSS #2" },
    ],
    bottom: [
      { numbers: ["92123", "92193", "92194"] },
    ],
  },
  {
    name: "GR 9",
    left: [
      { numbers: ["92129", "92172"] },
      { numbers: ["92128", "92198"] },
      { numbers: ["92127"] },
      { numbers: ["92126", "92196"] },
    ],
    right: [
      { numbers: ["92139", "92149"] },
      { numbers: ["92131"] },
      { numbers: ["92130"] },
      { numbers: ["92132-92136", "92140", "92145", "92147", "92152", "92155"], label: "921NC/NAVY" },
    ],
    bottom: [
      { numbers: ["92124", "92142"] },
      { numbers: ["92154"] },
    ],
  },
  {
    name: "GR 10",
    left: [
      { numbers: ["92038"] },
      { numbers: ["92039"] },
      { numbers: ["92092"] },
      { numbers: ["92093"] },
    ],
    right: [
      { numbers: ["92186", "92137", "92138"] },
      { numbers: ["92112"] },
      { numbers: ["92082"] },
      { numbers: ["92067", "92091"] },
      { numbers: ["91901", "91903"] },
    ],
    bottom: [
      { numbers: ["92150", "92199"] },
    ],
  },
];
