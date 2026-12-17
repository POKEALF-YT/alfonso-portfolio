import type { FieldPreset } from "../scripts/field-presets";

type Project = { id: string; title: string; href: string; summary?: string; field: FieldPreset; mark: number };

export const groups: { title: string; projects: Project[] }[] = [
  {
    title: "Business Intelligence",
    projects: [
      { id: "sales-revenue-dashboard", title: "Sales & Revenue Dashboard", href: "/projects/business-intelligence/#sales-revenue-dashboard", field: "glacier", mark: 2 },
      { id: "student-performance-dashboard", title: "Student Performance Dashboard", href: "/projects/business-intelligence/#student-performance-dashboard", field: "moss", mark: 3 },
    ],
  },
  {
    title: "Agentic AI",
    projects: [
      { id: "ai-operations", title: "AI-Powered Operations Intelligence", href: "/projects/agentic-ai/#ai-operations", summary: "Centralized operational data into a decision-support system combining dashboards, business KPIs and AI-assisted analysis.", field: "ember", mark: 0 },
      { id: "orchestrate-2026", title: "Multi-Agent Marketing Intelligence — Orchestrate 2026", href: "/projects/agentic-ai/#orchestrate-2026", field: "dusk", mark: 1 },
    ],
  },
  {
    title: "Predictive Analytics",
    projects: [
      { id: "demand-forecasting", title: "Demand Forecasting & Purchasing Automation", href: "/projects/demand-forecasting/", summary: "Built forecasting and analytical workflows to support purchasing decisions, identify demand patterns and improve cost control.", field: "glacier", mark: 2 },
    ],
  },
  {
    title: "End-to-End Business Solutions",
    projects: [
      { id: "operations-management", title: "Operations Management System", href: "/projects/operations-management/", summary: "Designed an internal workflow for incident tracking, prioritization and operational follow-up across multiple business locations.", field: "moss", mark: 3 },
      { id: "customer-journey-automation", title: "Customer Journey Automation", href: "/projects/customer-journey-automation/", summary: "Automated payments, enrollment, collections and customer communications to reduce manual work and improve process consistency.", field: "copper", mark: 4 },
    ],
  },
];
