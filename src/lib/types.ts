export type Priority = "CRITICAL" | "HIGH" | "MODERATE" | "LOW";
export type Role = "doctor" | "nurse" | "admin";

export type PatientStatus =
  | "Waiting"
  | "In Treatment"
  | "Under Observation"
  | "Routed"
  | "Discharged";

export interface Vitals {
  hr: number;
  spo2: number;
  systolic: number;
  diastolic: number;
  temp: number;
  gcs: number;
  respRate: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  emergencyContact: string;
  arrivalTime: string;
  chiefComplaint: string;
  vitals: Vitals;
  priority: Priority;
  confidence: number;
  waitingMinutes: number;
  area: string;
  status: PatientStatus;
  doctor: string;
  nurse: string;
  allergies: string;
  conditions: string;
  medications: string;
  notes: string;
}

export interface AlertItem {
  id: string;
  category: "CRITICAL" | "HIGH PRIORITY" | "VITAL ABNORMALITY" | "SENSOR WARNING" | "SYSTEM ALERT";
  patientId?: string;
  title: string;
  description: string;
  time: string;
  acknowledged: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  role: Role;
  department: string;
  status: "Active" | "On Break" | "Off Duty";
  lastActive: string;
  email: string;
}
