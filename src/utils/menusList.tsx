import type { MenuItem } from "@/types/user.type";
import {
  Home,
  Users,
  Calendar,
  FileText,
  Activity,
  DollarSign,
  Settings,
  Stethoscope,
  TestTube,
  Pill,
  BedDouble,
  Ambulance,
  BarChart3,
  UserCog,
  Building2,
  Shield,
  Database,
  Video,
  ClipboardList,
  CreditCard,
  Upload,
} from "lucide-react";

export const superAdminMenuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Home size={20} />,
    path: "/admin",
  },
  {
    id: "hospitals",
    label: "Hospitals",
    icon: <Building2 size={20} />,
    path: "/admin/hospitals",
    badge: 5,
  },
  {
    id: "analytics",
    label: "Global Analytics",
    icon: <BarChart3 size={20} />,
    path: "/admin/analytics",
  },
  {
    id: "compliance",
    label: "Compliance",
    icon: <Shield size={20} />,
    path: "/admin/compliance",
  },
  {
    id: "services",
    label: "Services",
    icon: <Database size={20} />,
    path: "/admin/services",
  },
  {
    id: "settings",
    label: "System Settings",
    icon: <Settings size={20} />,
    path: "/admin/settings",
    children: [
      {
        id: "general",
        label: "General",
        icon: <Settings size={18} />,
        path: "/admin/settings/general",
      },
      {
        id: "users",
        label: "User Management",
        icon: <UserCog size={20} />,
        path: "/admin/users",
      },
      {
        id: "security",
        label: "Security",
        icon: <Shield size={18} />,
        path: "/admin/settings/security",
      },
      {
        id: "notifications",
        label: "Notifications",
        icon: <Activity size={18} />,
        path: "/admin/settings/notifications",
      },
    ],
  },
];

export const hospitalStaffMenuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Home size={20} />,
    path: "/staff",
  },
  {
    id: "patients",
    label: "Patients",
    icon: <Users size={20} />,
    path: "/staff/patients",
    children: [
      {
        id: "patient-list",
        label: "Patient List",
        icon: <Users size={18} />,
        path: "/staff/patients/list",
      },
      {
        id: "patient-register",
        label: "Register New",
        icon: <UserCog size={18} />,
        path: "/staff/patients/register",
      },
      {
        id: "patient-emr",
        label: "Medical Records",
        icon: <FileText size={18} />,
        path: "/staff/patients/emr",
      },
    ],
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: <Calendar size={20} />,
    path: "/staff/appointments",
    badge: 12,
  },
  {
    id: "consultations",
    label: "Consultations",
    icon: <Stethoscope size={20} />,
    path: "/staff/consultations",
    children: [
      {
        id: "video-consult",
        label: "Video Consultation",
        icon: <Video size={18} />,
        path: "/staff/consultations/video",
      },
      {
        id: "prescriptions",
        label: "Prescriptions",
        icon: <FileText size={18} />,
        path: "/staff/consultations/prescriptions",
      },
      {
        id: "clinical-notes",
        label: "Clinical Notes",
        icon: <ClipboardList size={18} />,
        path: "/staff/consultations/notes",
      },
    ],
  },
  {
    id: "laboratory",
    label: "Laboratory",
    icon: <TestTube size={20} />,
    path: "/staff/laboratory",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    icon: <Pill size={20} />,
    path: "/staff/pharmacy",
  },
  {
    id: "ipd",
    label: "IPD/Wards",
    icon: <BedDouble size={20} />,
    path: "/staff/ipd",
  },
  {
    id: "emergency",
    label: "Emergency",
    icon: <Ambulance size={20} />,
    path: "/staff/emergency",
    badge: 3,
  },
  {
    id: "billing",
    label: "Billing",
    icon: <DollarSign size={20} />,
    path: "/staff/billing",
  },
  {
    id: "reports",
    label: "Reports",
    icon: <BarChart3 size={20} />,
    path: "/staff/reports",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings size={20} />,
    path: "/staff/settings",
  },
];

export const patientMenuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Home size={20} />,
    path: "/patient",
  },
  {
    id: "appointments",
    label: "My Appointments",
    icon: <Calendar size={20} />,
    path: "/patient/appointments",
  },
  {
    id: "medical-records",
    label: "Medical Records",
    icon: <FileText size={20} />,
    path: "/patient/records",
  },
  {
    id: "prescriptions",
    label: "Prescriptions",
    icon: <Pill size={20} />,
    path: "/patient/prescriptions",
  },
  {
    id: "lab-results",
    label: "Lab Results",
    icon: <TestTube size={20} />,
    path: "/patient/lab-results",
  },
  {
    id: "bills",
    label: "Bills & Payments",
    icon: <CreditCard size={20} />,
    path: "/patient/bills",
  },
  {
    id: "health-tracker",
    label: "Health Tracker",
    icon: <Activity size={20} />,
    path: "/patient/health-tracker",
  },
  {
    id: "consultations",
    label: "Video Consultations",
    icon: <Video size={20} />,
    path: "/patient/consultations",
  },
  {
    id: "documents",
    label: "Documents",
    icon: <Upload size={20} />,
    path: "/patient/documents",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings size={20} />,
    path: "/patient/settings",
  },
];
