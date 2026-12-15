export interface CaseStudy {
  mode:
    | "risk"
    | "models"
    | "budget"
    | "cube"
    | "mobile"
    | "feedback"
    | "architecture"
    | "inquiry"
    | "trace"
    | "archive"
    | "lab";
  stages: [string, string, string];
  challenge: string;
  next: string;
}
export const studies: Record<string, CaseStudy> = {
  work: {
    mode: "lab",
    stages: ["Data inspection", "Model evaluation", "Search traversal"],
    challenge:
      "Separate exploratory analysis, holdout evaluation and traversal so each exercise has an inspectable output.",
    next: "Package individual exercises with small reproducible datasets and expected outputs.",
  },
  finomaly: {
    mode: "risk",
    stages: ["Transaction events", "Rules + ML scoring", "Analyst review"],
    challenge:
      "Represent a risk score alongside the signals behind an alert so an analyst can investigate it.",
    next: "Evaluate alert quality and false positives on representative, approved test data.",
  },
  "ai-lab-magic": {
    mode: "models",
    stages: ["Hillas measurements", "Model evaluation", "Streamlit explorer"],
    challenge:
      "Compare classifiers using a held-out test set and account for the class imbalance during training.",
    next: "Compare calibration and decision thresholds alongside ROC-AUC.",
  },
  "pakistan-transparent-web": {
    mode: "budget",
    stages: ["Project lookup", "Budget and field status", "Citizen report"],
    challenge:
      "Bring project discovery, spending information and citizen reporting into one workflow.",
    next: "Validate QR lookup and reporting with real public records and representative users.",
  },
  "3d-cube-puzzle-webxr": {
    mode: "cube",
    stages: [
      "Pointer or XR input",
      "Face selection",
      "Move and completion state",
    ],
    challenge:
      "Map interaction onto a grid of individual cube faces as the camera moves around the puzzle.",
    next: "Test input and rendering on additional touch and XR devices.",
  },
  "paktransparent-app": {
    mode: "mobile",
    stages: ["Screen reference", "State store", "Service module"],
    challenge:
      "Keep the design reference separate from reusable services, types and state as the mobile app is assembled.",
    next: "Connect Flutter screens to the development kit and test the bilingual reporting flow.",
  },
  feedbackhub: {
    mode: "feedback",
    stages: ["Feedback submission", "MySQL records", "Admin review"],
    challenge:
      "Preserve feedback history while giving users and administrators distinct views and permissions.",
    next: "Add coverage for role permissions and feedback status changes.",
  },
  "fyp-management-system": {
    mode: "architecture",
    stages: [
      "Swing interface",
      "Validation and project service",
      "Repository and storage",
    ],
    challenge:
      "Keep validation, access control and persistence out of presentation components.",
    next: "Expand regression coverage for version transitions and file handling.",
  },
  "ttech-collab": {
    mode: "inquiry",
    stages: ["Service selection", "Project estimate", "Inquiry capture"],
    challenge:
      "Carry visitor input from the estimator into an inquiry workflow on the agency website.",
    next: "Test estimator clarity and inquiry completion with prospective clients.",
  },
  "ttechsolutionz-website": {
    mode: "architecture",
    stages: ["Service content", "TypeScript components", "Responsive pages"],
    challenge:
      "Present agency services consistently across different screen sizes.",
    next: "Publish an approved preview or contribution summary when available.",
  },
  "solve-it": {
    mode: "trace",
    stages: ["Problem statement", "Python module", "Output check"],
    challenge:
      "Break problem-solving scripts into reusable and testable units.",
    next: "Document public examples with expected inputs and outputs.",
  },
  "solved-codeforce": {
    mode: "trace",
    stages: ["Read inputs", "Apply the algorithm", "Check the result"],
    challenge:
      "Design a solution that handles edge cases within the problem’s time constraints.",
    next: "Annotate selected solutions with their complexity and boundary conditions.",
  },
  "solve-leetcode": {
    mode: "archive",
    stages: ["Solve a problem", "Check edge cases", "Sync via LeetHub v2"],
    challenge:
      "Maintain a structured record of interview practice across different algorithm families.",
    next: "Publish selected annotated solutions when available.",
  },
};
