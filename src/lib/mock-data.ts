import type { AlertItem, Patient, Priority, StaffMember } from "./types";

const doctors = [
  "Dr. Meera Nair",
  "Dr. Rajesh Iyer",
  "Dr. Sandra Coelho",
  "Dr. Vikram Rao",
  "Dr. Hannah Fischer",
];
const nurses = [
  "N. Kavitha R",
  "N. Joseph M",
  "N. Anita George",
  "N. Daniel Lee",
  "N. Fatima Sheikh",
];

const areas = [
  "Resuscitation",
  "Critical Care",
  "Emergency Room",
  "Observation",
  "General Treatment",
  "Waiting Area",
];

type Seed = [
  string,
  number,
  Patient["gender"],
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  Priority,
  number,
  number,
];

// name, age, gender, complaint, hr, spo2, sys, dia, temp, gcs, resp, priority, confidence, waitMin
const seeds: Seed[] = [
  ["Arun Kumar", 54, "Male", "Chest pain", 118, 89, 168, 102, 38.2, 13, 26, "CRITICAL", 98, 0],
  ["Priya S", 32, "Female", "Breathing difficulty", 105, 93, 142, 88, 37.5, 15, 24, "HIGH", 94, 6],
  ["Mohammed Yusuf", 67, "Male", "Unconsciousness", 126, 86, 178, 108, 36.4, 8, 28, "CRITICAL", 97, 0],
  ["Lakshmi Devi", 45, "Female", "Severe bleeding", 122, 92, 96, 58, 36.8, 14, 25, "CRITICAL", 96, 1],
  ["Daniel Thomas", 28, "Male", "Road traffic injury", 112, 95, 132, 84, 37.1, 14, 22, "HIGH", 91, 9],
  ["Sneha Menon", 39, "Female", "Abdominal pain", 96, 97, 128, 82, 38.6, 15, 20, "MODERATE", 88, 22],
  ["Rahul Verma", 61, "Male", "Palpitations", 134, 94, 156, 96, 37.0, 15, 21, "HIGH", 93, 12],
  ["Aisha Rahman", 24, "Female", "Fever and chills", 98, 98, 118, 76, 39.1, 15, 19, "MODERATE", 85, 27],
  ["George Mathew", 72, "Male", "Shortness of breath", 108, 90, 148, 92, 37.4, 13, 27, "CRITICAL", 95, 2],
  ["Divya Pillai", 35, "Female", "Migraine", 84, 99, 122, 78, 36.9, 15, 16, "LOW", 90, 41],
  ["Sanjay Gupta", 50, "Male", "Chest tightness", 110, 94, 152, 94, 37.2, 15, 22, "HIGH", 92, 8],
  ["Emily Fernandes", 19, "Female", "Allergic reaction", 116, 93, 104, 64, 37.8, 15, 24, "HIGH", 89, 5],
  ["Ravi Shankar", 58, "Male", "Dizziness", 88, 96, 138, 86, 36.7, 15, 18, "MODERATE", 84, 31],
  ["Nadia Khan", 41, "Female", "Burn injury", 104, 96, 126, 80, 37.6, 15, 20, "HIGH", 90, 14],
  ["Peter D'Souza", 66, "Male", "Stroke symptoms", 92, 94, 182, 104, 36.5, 11, 19, "CRITICAL", 97, 0],
  ["Anjali Sharma", 30, "Female", "Vomiting and dehydration", 102, 97, 108, 68, 38.0, 15, 20, "MODERATE", 86, 25],
  ["Karthik Raman", 47, "Male", "Fracture — left arm", 90, 98, 130, 84, 36.8, 15, 17, "LOW", 92, 38],
  ["Sara Joseph", 27, "Female", "Asthma attack", 114, 91, 124, 78, 37.0, 15, 28, "HIGH", 93, 4],
  ["Vinod Menon", 55, "Male", "Back pain", 82, 98, 134, 86, 36.6, 15, 16, "LOW", 91, 46],
  ["Farida Begum", 70, "Female", "Confusion", 96, 93, 158, 90, 37.9, 12, 21, "HIGH", 94, 11],
  ["Alok Nath", 38, "Male", "Laceration — hand", 86, 99, 120, 76, 36.7, 15, 15, "LOW", 93, 52],
  ["Rekha Iyer", 44, "Female", "Hypertensive episode", 94, 96, 176, 106, 36.9, 15, 18, "MODERATE", 87, 19],
  ["Suresh Babu", 63, "Male", "Diabetic hypoglycemia", 100, 95, 112, 70, 36.3, 13, 19, "HIGH", 90, 7],
  ["Meenakshi R", 33, "Female", "Pregnancy — abdominal pain", 98, 97, 118, 74, 37.3, 15, 20, "MODERATE", 88, 23],
  ["James Wilson", 52, "Male", "Eye injury", 84, 99, 128, 82, 36.8, 15, 16, "LOW", 92, 34],
  ["Harini Suresh", 22, "Female", "Sprained ankle", 80, 99, 116, 72, 36.6, 15, 15, "LOW", 94, 57],
];

const conditionsPool = [
  "Type 2 Diabetes",
  "Hypertension",
  "Asthma",
  "Coronary artery disease",
  "None reported",
  "Hypothyroidism",
];
const allergyPool = ["Penicillin", "None known", "Sulfa drugs", "Peanuts", "Latex", "None known"];
const medsPool = [
  "Metformin 500mg BD",
  "Amlodipine 5mg OD",
  "Salbutamol inhaler PRN",
  "None",
  "Atorvastatin 20mg OD",
  "Levothyroxine 50mcg OD",
];

function arrivalFor(waitMinutes: number, offset: number) {
  const base = new Date();
  base.setHours(9, 0, 0, 0);
  base.setMinutes(base.getMinutes() + offset * 7 - waitMinutes / 4);
  return base.toTimeString().slice(0, 5);
}

export const patients: Patient[] = seeds.map((s, i) => {
  const [
    name,
    age,
    gender,
    chiefComplaint,
    hr,
    spo2,
    systolic,
    diastolic,
    temp,
    gcs,
    respRate,
    priority,
    confidence,
    waitingMinutes,
  ] = s;
  const area =
    priority === "CRITICAL"
      ? i % 2 === 0
        ? "Resuscitation"
        : "Critical Care"
      : priority === "HIGH"
        ? "Emergency Room"
        : priority === "MODERATE"
          ? "Observation"
          : areas[5]!;
  return {
    id: `ER-${1001 + i}`,
    name,
    age,
    gender,
    phone: `+91 98${(400000 + i * 1237).toString().slice(0, 6)}`,
    emergencyContact: `+91 99${(310000 + i * 911).toString().slice(0, 6)}`,
    arrivalTime: arrivalFor(waitingMinutes, i),
    chiefComplaint,
    vitals: { hr, spo2, systolic, diastolic, temp, gcs, respRate },
    priority,
    confidence,
    waitingMinutes,
    area,
    status:
      priority === "CRITICAL"
        ? "In Treatment"
        : priority === "HIGH"
          ? i % 3 === 0
            ? "In Treatment"
            : "Waiting"
          : priority === "MODERATE"
            ? "Under Observation"
            : "Waiting",
    doctor: doctors[i % doctors.length]!,
    nurse: nurses[i % nurses.length]!,
    allergies: allergyPool[i % allergyPool.length]!,
    conditions: conditionsPool[i % conditionsPool.length]!,
    medications: medsPool[i % medsPool.length]!,
    notes: "Mock demonstration record — not real patient data.",
  };
});

export const alerts: AlertItem[] = [
  {
    id: "AL-2201",
    category: "CRITICAL",
    patientId: "ER-1001",
    title: "SpO₂ below critical threshold",
    description: "Patient ER-1001 (Arun Kumar) has SpO₂ 89% — below the 92% configured threshold.",
    time: "09:41",
    acknowledged: false,
  },
  {
    id: "AL-2202",
    category: "CRITICAL",
    patientId: "ER-1003",
    title: "GCS deterioration detected",
    description: "Patient ER-1003 (Mohammed Yusuf) GCS dropped from 11 to 8 in the last 10 minutes.",
    time: "09:38",
    acknowledged: false,
  },
  {
    id: "AL-2203",
    category: "HIGH PRIORITY",
    patientId: "ER-1007",
    title: "Extended waiting time",
    description: "Patient ER-1007 has been waiting for 26 minutes with HIGH priority classification.",
    time: "09:34",
    acknowledged: false,
  },
  {
    id: "AL-2204",
    category: "VITAL ABNORMALITY",
    patientId: "ER-1015",
    title: "Blood pressure spike",
    description: "Patient ER-1015 systolic BP recorded at 182 mmHg.",
    time: "09:30",
    acknowledged: false,
  },
  {
    id: "AL-2205",
    category: "SENSOR WARNING",
    title: "MLX90614 temperature sensor disconnected",
    description: "Bay 4 sensor stopped reporting. Last reading received 4 minutes ago.",
    time: "09:27",
    acknowledged: true,
  },
  {
    id: "AL-2206",
    category: "SYSTEM ALERT",
    title: "AI inference latency elevated",
    description: "Average triage prediction time rose to 820 ms (threshold 1000 ms).",
    time: "09:12",
    acknowledged: true,
  },
  {
    id: "AL-2207",
    category: "HIGH PRIORITY",
    patientId: "ER-1018",
    title: "Respiratory rate rising",
    description: "Patient ER-1018 respiratory rate 28/min sustained over 5 minutes.",
    time: "09:08",
    acknowledged: false,
  },
];

export const staff: StaffMember[] = [
  { id: "ST-01", name: "Dr. Meera Nair", role: "doctor", department: "Emergency Medicine", status: "Active", lastActive: "2 min ago", email: "meera.nair@hospital.org" },
  { id: "ST-02", name: "Dr. Rajesh Iyer", role: "doctor", department: "Cardiology", status: "Active", lastActive: "just now", email: "rajesh.iyer@hospital.org" },
  { id: "ST-03", name: "Dr. Sandra Coelho", role: "doctor", department: "Trauma", status: "On Break", lastActive: "18 min ago", email: "sandra.coelho@hospital.org" },
  { id: "ST-04", name: "Dr. Vikram Rao", role: "doctor", department: "Emergency Medicine", status: "Active", lastActive: "5 min ago", email: "vikram.rao@hospital.org" },
  { id: "ST-05", name: "N. Kavitha R", role: "nurse", department: "Triage", status: "Active", lastActive: "1 min ago", email: "kavitha.r@hospital.org" },
  { id: "ST-06", name: "N. Joseph M", role: "nurse", department: "Resuscitation", status: "Active", lastActive: "3 min ago", email: "joseph.m@hospital.org" },
  { id: "ST-07", name: "N. Anita George", role: "nurse", department: "Observation", status: "Off Duty", lastActive: "6 hr ago", email: "anita.george@hospital.org" },
  { id: "ST-08", name: "N. Daniel Lee", role: "nurse", department: "Critical Care", status: "Active", lastActive: "just now", email: "daniel.lee@hospital.org" },
  { id: "ST-09", name: "S. Priyanka Das", role: "admin", department: "IT / Systems", status: "Active", lastActive: "12 min ago", email: "priyanka.das@hospital.org" },
  { id: "ST-10", name: "S. Robert Alvarez", role: "admin", department: "Hospital Administration", status: "Active", lastActive: "40 min ago", email: "robert.alvarez@hospital.org" },
];

export const hourlyVolume = [
  { hour: "00", patients: 6, critical: 1 },
  { hour: "02", patients: 4, critical: 0 },
  { hour: "04", patients: 3, critical: 1 },
  { hour: "06", patients: 8, critical: 1 },
  { hour: "08", patients: 17, critical: 3 },
  { hour: "10", patients: 24, critical: 4 },
  { hour: "12", patients: 21, critical: 2 },
  { hour: "14", patients: 19, critical: 3 },
  { hour: "16", patients: 26, critical: 5 },
  { hour: "18", patients: 31, critical: 6 },
  { hour: "20", patients: 22, critical: 3 },
  { hour: "22", patients: 12, critical: 2 },
];

export const waitTrend = [
  { time: "08:00", avg: 11, critical: 1, high: 6 },
  { time: "09:00", avg: 14, critical: 0, high: 7 },
  { time: "10:00", avg: 18, critical: 1, high: 9 },
  { time: "11:00", avg: 16, critical: 0, high: 8 },
  { time: "12:00", avg: 21, critical: 2, high: 11 },
  { time: "13:00", avg: 17, critical: 1, high: 8 },
  { time: "14:00", avg: 14, critical: 0, high: 6 },
];

export const occupancy = [
  { area: "Resuscitation", beds: 6, occupied: 4 },
  { area: "Critical Care", beds: 10, occupied: 6 },
  { area: "Emergency Room", beds: 18, occupied: 14 },
  { area: "Observation", beds: 16, occupied: 12 },
  { area: "General Treatment", beds: 14, occupied: 7 },
];

export const alertFrequency = [
  { day: "Mon", critical: 9, high: 14, sensor: 3 },
  { day: "Tue", critical: 7, high: 18, sensor: 2 },
  { day: "Wed", critical: 12, high: 16, sensor: 5 },
  { day: "Thu", critical: 8, high: 12, sensor: 1 },
  { day: "Fri", critical: 14, high: 21, sensor: 4 },
  { day: "Sat", critical: 17, high: 25, sensor: 6 },
  { day: "Sun", critical: 11, high: 19, sensor: 3 },
];

export const modelComparison = [
  { model: "Decision Tree", accuracy: 86.54, r2: 0.812, mae: 0.221, rmse: 0.301 },
  { model: "Random Forest", accuracy: 90.62, r2: 0.874, mae: 0.176, rmse: 0.244 },
  { model: "Gradient Boosting", accuracy: 91.84, r2: 0.901, mae: 0.153, rmse: 0.212 },
  { model: "LightGBM", accuracy: 93.12, r2: 0.922, mae: 0.131, rmse: 0.181 },
  { model: "XGBoost", accuracy: 95.43, r2: 0.945, mae: 0.104, rmse: 0.153 },
];

export const priorityColorVar: Record<Priority, string> = {
  CRITICAL: "var(--critical)",
  HIGH: "var(--high)",
  MODERATE: "var(--moderate)",
  LOW: "var(--low)",
};

export function priorityCounts(list: Patient[]) {
  return {
    CRITICAL: list.filter((p) => p.priority === "CRITICAL").length,
    HIGH: list.filter((p) => p.priority === "HIGH").length,
    MODERATE: list.filter((p) => p.priority === "MODERATE").length,
    LOW: list.filter((p) => p.priority === "LOW").length,
  };
}

export function makeVitalSeries(base: number, points = 24, jitter = 4) {
  const now = Date.now();
  return Array.from({ length: points }, (_, i) => ({
    t: new Date(now - (points - i) * 60000).toTimeString().slice(0, 5),
    value: Math.round((base + (Math.random() - 0.5) * jitter) * 10) / 10,
  }));
}
