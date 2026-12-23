# ER Triage AI

Create a complete, modern, professional frontend web application for:

"AI-Based Emergency Room Triage Assistant"

This is a healthcare clinical decision-support dashboard designed for emergency departments to help doctors and nurses quickly assess, prioritize, monitor, and manage patients during overcrowded emergency-room situations.

IMPORTANT:

This is NOT a generic healthcare website and NOT a marketing landing page.

Build it as a real hospital emergency-room management application/dashboard with multiple screens, realistic interactions, responsive layouts, charts, patient queues, alerts, forms, AI prediction results, and role-based interfaces.

The frontend technology must be:

- React.js

- Tailwind CSS

- Modern component-based architecture

- Responsive design

- Reusable UI components

- Lucide React icons

- Chart library such as Recharts

- Clean folder/component structure

- Prepared for REST API integration with a Flask backend

- Prepared for PostgreSQL-backed patient data

- Prepared for WebSocket/Firebase real-time alerts

- JWT-based authentication UI

- Role-based access for Doctor, Nurse, and Admin

Do not build a backend. Build the complete frontend UI with realistic mock data and API-ready service functions.

==================================================

1. DESIGN DIRECTION

==================================================

Create a premium medical-tech interface.

Visual style:

- Professional hospital environment

- Modern clinical dashboard

- Clean and minimal

- High information density without feeling cluttered

- White / very light gray backgrounds

- Deep navy / medical blue as the primary brand color

- Teal/cyan for positive medical states

- Red for Critical emergencies

- Orange/amber for High priority

- Yellow for Moderate priority

- Green for Low priority

- Dark text with excellent contrast

- Soft borders

- Subtle shadows

- Rounded cards

- Minimal gradients

- No excessive glassmorphism

- No flashy startup-style UI

The application should feel like software used inside a modern emergency department.

Use typography similar to Inter, Geist, or another highly readable professional sans-serif.

Prioritize:

1. Readability

2. Fast scanning

3. Emergency visibility

4. Clear hierarchy

5. Accessibility

6. Responsive behavior

7. Clinical professionalism

==================================================

2. APPLICATION STRUCTURE

==================================================

Create these main sections:

PUBLIC / AUTHENTICATION

1. Login

2. Forgot Password

3. Reset Password

APPLICATION

4. Main Dashboard

5. Patient Queue

6. New Patient Registration

7. AI Triage Assessment

8. Patient Details

9. Real-Time Vital Monitoring

10. Alerts & Notifications

11. Patient Routing

12. Waiting Time Management

13. Analytics & Reports

14. AI Model Performance

15. Medical Staff Management

16. System Settings

17. Profile

Different navigation should be available depending on the user's role.

Roles:

DOCTOR:

- Dashboard

- Patient Queue

- New Patient

- AI Triage

- Patient Details

- Alerts

- Analytics

- Profile

NURSE:

- Dashboard

- Patient Queue

- New Patient

- Vital Monitoring

- Alerts

- Patient Details

- Profile

ADMIN:

- Dashboard

- Staff Management

- Patient Management

- Analytics

- AI Model Performance

- System Settings

- Profile

==================================================

3. LOGIN PAGE

==================================================

Create a professional hospital login screen.

Layout:

Left side:

- AI emergency healthcare illustration / abstract medical visualization

- Brand name

- Short tagline:

  "Intelligent Triage. Faster Decisions. Safer Emergency Care."

Right side:

- Login card

- Hospital / organization logo placeholder

- "Welcome Back"

- Email field

- Password field

- Show/hide password

- Remember me

- Forgot password

- Login button

- Demo login option

Add role indication after login.

Include a subtle security message:

"Protected clinical decision-support environment"

Do NOT make the page look like a consumer healthcare app.

==================================================

4. MAIN DASHBOARD

==================================================

The dashboard is the most important screen.

Create a desktop-first emergency room command center.

Top header:

- Hospital / Emergency Department name

- Current date and time

- Live status indicator

- Search

- Notification bell

- User avatar

- User role

- Profile menu

Sidebar:

- Dashboard

- Patient Queue

- New Patient

- AI Triage

- Vital Monitoring

- Alerts

- Routing

- Analytics

- AI Performance

- Settings

Main dashboard:

TOP KPI CARDS

Create 5–6 KPI cards:

1. Total Patients

Example: 48

2. Critical

Example: 4

3. High Priority

Example: 9

4. Moderate

Example: 17

5. Low Priority

Example: 18

6. Average Waiting Time

Example: 14 min

Each card should include:

- Icon

- Large number

- Label

- Small trend indicator

- Comparison with previous hour/day

CRITICAL ALERT BANNER

At the top of the dashboard show a prominent emergency alert if critical patients exist.

Example:

"4 Critical Patients Require Immediate Attention"

Button:

"View Critical Patients"

Make this visually obvious without making the entire dashboard alarming.

==================================================

5. LIVE PATIENT QUEUE

==================================================

Create a large patient queue table.

Columns:

- Patient ID

- Patient Name

- Age

- Arrival Time

- Chief Complaint

- HR

- SpO₂

- BP

- Temperature

- GCS

- AI Priority

- Confidence

- Waiting Time

- Assigned Area

- Status

- Actions

Priority badges:

CRITICAL

Red badge + emergency icon

HIGH

Orange badge

MODERATE

Yellow/amber badge

LOW

Green badge

Example patients:

ER-1042

Arun Kumar

54

Chest pain

HR 118

SpO₂ 89%

BP 168/102

Temp 38.2°C

GCS 13

CRITICAL

98%

ER-1043

Priya S

32

Breathing difficulty

HR 105

SpO₂ 93%

BP 142/88

Temp 37.5°C

GCS 15

HIGH

94%

Make the table interactive:

- Search

- Filter by priority

- Filter by status

- Filter by waiting time

- Sort

- Pagination

- Quick patient preview

- Open patient details

==================================================

6. NEW PATIENT REGISTRATION

==================================================

Create a multi-step patient intake form.

STEP 1 — BASIC INFORMATION

Fields:

- Patient ID

- Full Name

- Age

- Gender

- Phone

- Emergency contact

- Arrival time

STEP 2 — CHIEF COMPLAINT

Large text field:

"Describe the patient's primary complaint"

Add example suggestions:

- Chest pain

- Difficulty breathing

- Severe bleeding

- Abdominal pain

- Fever

- Injury

- Unconsciousness

STEP 3 — MEDICAL HISTORY

Fields:

- Existing conditions

- Allergies

- Current medications

- Previous medical history

- Relevant notes

STEP 4 — CLINICAL INFORMATION

Fields:

- GCS Score

- Respiratory rate

- Heart rate

- SpO₂

- Body temperature

- Systolic BP

- Diastolic BP

STEP 5 — REVIEW

Display all collected information in a clean summary.

Button:

"Run AI Triage Assessment"

==================================================

7. AI TRIAGE ASSESSMENT SCREEN

==================================================

This is one of the most important pages.

After patient registration, display:

"AI Triage Assessment"

Patient summary at top.

Show four major input categories:

1. Demographics

2. Vital Signs

3. Clinical Information

4. Patient Symptoms

Then show an animated AI analysis state:

"Analyzing patient data..."

Show:

- Data validation

- Vital-sign analysis

- NLP symptom analysis

- ML prediction

- Multi-AI consensus

- Final classification

After processing, display a large result card.

Example:

AI TRIAGE RESULT

CRITICAL

Confidence:

98%

"Immediate medical attention recommended."

Show a visual confidence meter.

Then show:

AI Recommendation:

"Patient requires immediate emergency evaluation based on abnormal oxygen saturation, elevated heart rate, blood pressure, and GCS score."

IMPORTANT:

Clearly label this as:

"AI Clinical Decision Support"

And:

"Final clinical judgment must remain with qualified healthcare professionals."

Do not present AI output as an autonomous medical diagnosis.

==================================================

8. AI EXPLAINABILITY PANEL

==================================================

Create an "Why this prediction?" section.

Show contributing factors:

SpO₂

89%

HIGH IMPACT

Heart Rate

118 bpm

HIGH IMPACT

GCS

13

HIGH IMPACT

Blood Pressure

168/102

MEDIUM IMPACT

Temperature

38.2°C

LOW IMPACT

Chief Complaint

Chest Pain

HIGH IMPACT

Use horizontal impact bars.

Also display:

AI Consensus

XGBoost

96%

NLP Model

94%

LLM Reasoning

97%

Final Consensus

98%

Create a clean visualization showing how the models contribute to the final result.

==================================================

9. PATIENT DETAILS PAGE

==================================================

Create a complete patient profile.

Header:

Patient Name

Patient ID

Priority badge

Current status

Sections:

PATIENT INFORMATION

- Age

- Gender

- Arrival time

- Chief complaint

- Assigned doctor

- Assigned nurse

VITAL SIGNS

Display cards for:

Heart Rate

SpO₂

Temperature

Blood Pressure

Respiratory Rate

GCS

Show normal/abnormal indicators.

LIVE VITAL CHART

Create time-series charts:

- Heart Rate

- SpO₂

- Temperature

- Blood Pressure

Allow:

5 min

15 min

30 min

1 hour

AI TRIAGE

Show:

- Priority

- Confidence

- Prediction

- Explanation

- Timestamp

MEDICAL HISTORY

Show previous information.

TIMELINE

Create patient timeline:

09:32 — Patient arrived

09:35 — Vitals recorded

09:36 — AI assessment completed

09:37 — Assigned to Emergency Room

09:40 — Doctor notified

Actions:

- Assign Doctor

- Assign Nurse

- Change Priority

- Route Patient

- Add Note

- View Alerts

==================================================

10. REAL-TIME VITAL MONITORING

==================================================

Create a dedicated monitoring screen.

Title:

"Real-Time Vital Monitoring"

Show connection status:

ESP32

● Connected

Last synchronization:

2 seconds ago

Sensors:

MAX30102

Connected

Heart Rate

SpO₂

MLX90614

Connected

Temperature

Digital Blood Pressure Monitor

Connected

Blood Pressure

Display live values.

Use animated pulse indicators for heart rate.

Show sensor status cards:

CONNECTED

WARNING

DISCONNECTED

Create a patient selector on top.

Example:

"Monitoring: ER-1042 — Arun Kumar"

Show live graphs.

Include a small system information panel:

ESP32 → Wi-Fi → Flask Server → AI Engine → Dashboard

==================================================

11. EMERGENCY ALERTS

==================================================

Create a real-time notification center.

Alert categories:

CRITICAL

HIGH PRIORITY

VITAL ABNORMALITY

SENSOR WARNING

SYSTEM ALERT

Example:

CRITICAL

"Patient ER-1042 has SpO₂ below threshold."

HIGH

"Patient ER-1047 has been waiting for 26 minutes."

SENSOR

"MLX90614 temperature sensor disconnected."

Each alert:

- Timestamp

- Patient

- Type

- Description

- Status

- Action button

Buttons:

"View Patient"

"Acknowledge"

"Route Patient"

Critical alerts should remain visually prominent.

==================================================

12. PATIENT ROUTING

==================================================

Create a visual emergency department routing interface.

Areas:

- Emergency Room

- Resuscitation

- Critical Care

- Observation

- General Treatment

- Waiting Area

Show patient counts for each area.

Example:

RESUSCITATION

4 patients

CRITICAL CARE

6 patients

OBSERVATION

12 patients

WAITING

18 patients

Create a patient routing card.

Example:

ER-1042

CRITICAL

Recommended Route:

Resuscitation

Estimated Waiting Time:

Immediate

Reason:

Critical priority classification.

Buttons:

"Assign"

"Override"

"View Patient"

Allow authorized staff to manually override AI recommendations.

==================================================

13. WAITING TIME MANAGEMENT

==================================================

Create dashboard cards and charts for:

- Average waiting time

- Longest waiting patient

- Waiting patients by priority

- Waiting time trend

- Estimated treatment time

Create a queue timeline.

Example:

Critical → Immediate

High → 5 min

Moderate → 15 min

Low → 30 min

Clearly indicate these are system estimates rather than guaranteed treatment times.

==================================================

14. ANALYTICS PAGE

==================================================

Create a professional analytics dashboard.

Charts:

1. Patient volume by hour

2. Patients by triage level

3. Average waiting time

4. Emergency room occupancy

5. Patient routing distribution

6. Triage trends

7. Alert frequency

Use Recharts.

Include date filters:

Today

Last 7 Days

Last 30 Days

Custom Range

Add export buttons:

Export CSV

Export PDF

KPI cards:

Total Patients

Critical Cases

Average Wait

Average Triage Time

AI Predictions

Alert Response Rate

==================================================

15. AI MODEL PERFORMANCE PAGE

==================================================

Create a page specifically for the XGBoost model.

Title:

"AI Model Performance"

Hero KPI:

95.43%

Classification Accuracy

Other metrics:

Precision:

0.95

Recall:

0.95

F1 Score:

0.95

ROC-AUC:

0.98

R²:

0.945

MAE:

0.104

RMSE:

0.153

Prediction Time:

< 1 second

Create model comparison chart.

Models:

Decision Tree — 86.54%

Random Forest — 90.62%

Gradient Boosting — 91.84%

LightGBM — 93.12%

XGBoost — 95.43%

Clearly highlight XGBoost as the proposed model.

Create additional charts:

- Accuracy comparison

- Error metrics

- R² comparison

Add a small methodology card:

Dataset:

Emergency Room Patient Dataset

Training:

80%

Testing:

20%

Cross Validation:

5-Fold

==================================================

16. ADMIN DASHBOARD

==================================================

Create admin-specific screens.

Staff management:

Table:

Name

Role

Department

Status

Last Active

Actions

Roles:

Doctor

Nurse

Admin

Actions:

Add Staff

Edit Staff

Deactivate

Reset Password

System health:

Backend API

● Online

Database

● Connected

AI Model

● Active

ESP32 Gateway

● Connected

Notification Service

● Active

==================================================

17. SETTINGS

==================================================

Create settings pages:

Profile

Security

Notifications

Role & Permissions

System Configuration

Alert Thresholds

AI Configuration

Hospital Information

Alert threshold UI should be clearly labeled as configurable system settings.

==================================================

18. RESPONSIVE DESIGN

==================================================

Desktop:

Full sidebar + dashboard.

Tablet:

Collapsible sidebar.

Mobile:

Bottom navigation / compact sidebar.

Tables should become cards on mobile.

Charts should resize automatically.

Patient details should stack vertically.

Emergency alerts must remain highly visible on all screen sizes.

==================================================

19. ACCESSIBILITY

==================================================

Make the entire application accessible.

Requirements:

- WCAG-friendly contrast

- Keyboard navigation

- Visible focus states

- Semantic HTML

- ARIA labels where needed

- Do not rely only on color to communicate priority

- Use icons + text + badges

- Accessible forms

- Accessible tables

- Accessible charts with summaries

- Minimum comfortable touch targets

- Screen-reader friendly navigation

For priority levels, always show both text and visual indicator.

==================================================

20. COMPONENT SYSTEM

==================================================

Create reusable components:

Button

Input

Select

Textarea

Modal

Dialog

Toast

Badge

StatusBadge

PriorityBadge

Card

StatCard

DataTable

PatientCard

PatientQueue

VitalCard

VitalChart

AlertCard

NotificationPanel

AIResultCard

ConfidenceMeter

AIExplanation

Timeline

Sidebar

Header

Breadcrumb

Tabs

Dropdown

DatePicker

FilterBar

EmptyState

LoadingState

ErrorState

SkeletonLoader

==================================================

21. MOCK DATA

==================================================

Create realistic mock data for at least:

25 patients

Use varied:

- Names

- Ages

- Gender

- Chief complaints

- Vital signs

- Priority levels

- Waiting times

- Assigned doctors

- Assigned nurses

- Locations

Use patient IDs like:

ER-1001

ER-1002

ER-1003

...

Make dashboard statistics dynamically calculate from the mock dataset.

==================================================

22. INTERACTIONS

==================================================

Implement frontend interactions.

Examples:

Login → Dashboard

New Patient → Registration wizard

Registration → AI Triage

AI Triage → Result

Result → Patient Details

Patient Queue → Patient Details

Critical patient → Alert

Acknowledge alert → Alert becomes acknowledged

Assign patient → Routing updated

Filter queue → table updates

Search patient → results update

Change priority → confirmation dialog

Real-time monitoring → simulated changing vital values

Notification bell → notification panel

Sidebar → route navigation

==================================================

23. REAL-TIME SIMULATION

==================================================

Since the backend is not being implemented, simulate real-time behavior.

Create a small service that periodically updates:

- Heart rate

- SpO₂

- Temperature

- Blood pressure

- Patient waiting time

- Alert status

Use subtle animation when a vital changes.

Make architecture API-ready so later it can be replaced by WebSockets/Firebase.

==================================================

24. API-READY ARCHITECTURE

==================================================

Create frontend services such as:

/services/authService.js

/services/patientService.js

/services/triageService.js

/services/vitalService.js

/services/alertService.js

/services/analyticsService.js

Prepare API calls for:

POST /api/auth/login

GET /api/patients

POST /api/patients

GET /api/patients/:id

POST /api/triage/predict

GET /api/vitals/:patientId

GET /api/alerts

POST /api/alerts/:id/acknowledge

GET /api/analytics

GET /api/model/performance

Do not require these endpoints to actually work.

Use mock service fallback data.

==================================================

25. MEDICAL SAFETY UX

==================================================

Because this is clinical decision-support software:

Never describe the AI as replacing doctors.

Use wording such as:

"AI Clinical Decision Support"

"AI Recommendation"

"Predicted Triage Priority"

"Clinical review required"

Include:

"AI recommendations are intended to assist qualified healthcare professionals. Final clinical decisions remain under human supervision."

Do not present mock data as real patient data.

==================================================

26. VISUAL DETAILS

==================================================

Use subtle micro-interactions:

- Card hover

- Smooth page transitions

- Alert pulse

- Live connection indicator

- Animated chart updates

- Loading skeletons

- Button feedback

- Toast notifications

- Modal transitions

- Sidebar transitions

Avoid:

- Excessive animations

- Huge gradients

- Cartoon medical illustrations

- Generic hospital stock-photo landing page

- Excessive rounded elements

- Neon colors

- Cryptocurrency/dashboard aesthetics

==================================================

27. LANDING / SYSTEM INTRO SCREEN

==================================================

Also create a simple professional introductory page for demonstrations.

Hero:

"AI-Powered Emergency Room Triage"

Subtitle:

"Real-time clinical decision support for faster patient prioritization and more efficient emergency care."

Feature cards:

Real-Time Vital Monitoring

AI-Based Triage

Multi-AI Decision Support

Real-Time Alerts

Patient Routing

Emergency Analytics

Show a simple workflow:

Patient Registration

↓

Vital Sensors

↓

AI Analysis

↓

Triage Classification

↓

Clinical Review

↓

Patient Routing

CTA:

"Open Clinical Dashboard"

Secondary CTA:

"View System Overview"

==================================================

28. NAVIGATION

==================================================

Sidebar should show:

Logo

Emergency Dashboard

Overview

Patient Queue

New Patient

AI Triage

Vital Monitoring

Alerts

Patient Routing

Analytics

AI Performance

Administration

Staff

Settings

Bottom:

System Status

User Profile

Highlight the active page.

==================================================

29. DASHBOARD LAYOUT

==================================================

Use this exact hierarchy:

HEADER

Emergency Department

Live status | Search | Notifications | Profile

↓

CRITICAL ALERT

↓

KPI CARDS

↓

MAIN CONTENT

Left 65%:

Patient Queue

Right 35%:

Emergency Status

Priority Distribution

Live Alerts

↓

BOTTOM

Waiting Time Chart

Patient Volume Chart

ER Occupancy

Sensor Status

Make the dashboard immediately understandable within 3–5 seconds.

==================================================

30. FINAL QUALITY REQUIREMENT

==================================================

The final result must look like a production-quality hospital clinical application.

It should feel comparable to modern:

- Hospital management systems

- Emergency command centers

- Clinical decision-support platforms

- Medical monitoring dashboards

Do NOT make it look like a student project.

However, preserve the actual project concept and technical architecture:

Frontend:

React.js + Tailwind CSS

Backend:

Python Flask

Machine Learning:

XGBoost

Database:

PostgreSQL

Authentication:

JWT + role-based authentication

Notifications:

WebSockets / Firebase

Hardware:

ESP32

MAX30102

MLX90614

Digital Blood Pressure Monitor

AI inputs:

- Age

- Gender

- Heart Rate

- SpO₂

- Body Temperature

- Blood Pressure

- GCS Score

- Chief Complaint

AI output:

- Critical

- High

- Moderate

- Low

The system should visually communicate the complete flow:

PATIENT

→ DATA COLLECTION

→ VITAL MONITORING

→ AI ANALYSIS

→ XGBOOST PREDICTION

→ MULTI-AI CONSENSUS

→ CONFIDENCE SCORE

→ CLINICAL REVIEW

→ PATIENT ROUTING

→ REAL-TIME MONITORING

Build every screen with consistent spacing, typography, colors, components, navigation, and responsive behavior.

Use realistic mock content instead of lorem ipsum.

Create all pages and connect them through the frontend router.

The result should be a complete frontend prototype that can later be connected directly to the Flask REST API and PostgreSQL backend.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0750e41f-fd63-4c41-b66d-554c09edb51c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
