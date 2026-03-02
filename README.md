# Sync: AI-Driven Multi-Branch Banquet Management System

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh/)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)

**Sync** is a premium, enterprise-grade ERP designed to revolutionize how banquet hall businesses operate. Built with a focus on modern aesthetics and data-driven insights, it centralizes lead management, event planning, and financial tracking into a single, high-performance ecosystem.

---

## Background and Context
Banquet halls are one of the most operationally intensive segments of the hospitality industry. Managers often juggle hundreds of leads, diverse menus, vendor coordination, and complex payment cycles across multiple branches. 

In many traditional setups, this is handled through manual registers, disconnected spreadsheets, and verbal communication. This fragmented approach leads to several critical pain points that **Sync** was built to solve:

### Industry Pain Points
- **Lead Leakage**: Without a centralized pipeline, leads are forgotten during the long "Visit → Tasting → Booking" cycle, resulting in massive revenue loss.
- **Operational Chaos**: Managers at different branches lack a unified view of hall availability, leading to double-bookings and scheduling conflicts.
- **Inventory Invisibility**: There is often no real-time link between a client's menu choice and the actual stock in the pantry, causing last-minute shortages or food wastage.
- **Financial Ambiguity**: Tracking advances, partial payments, and total settlement across 100+ events a month becomes an accounting nightmare without automated tracking.
- **Owner Disconnect**: Business owners and stakeholders are often blind to real-time performance, unable to see which branches are thriving and which are struggling.

## The Sync Solution
Sync bridges these gaps with a state-of-the-art suite:

### Sales and CRM
- **Intelligent Pipeline**: A dedicated 11-stage workflow from Initial Call to Post-Event Feedback.
- **AI Call Coaching**: Integrated analysis of client recordings to suggest better conversion strategies.
- **Partner Ecosystem**: Track and reward referrals from wedding planners, jewelry shops, and third-party vendors.

### Event Logistics
- **Precision Menu Builder**: Create custom menus with real-time cost-per-plate calculations.
- **Live Inventory Sync**: Linked menu choices automatically deduct raw materials from stock, preventing shortages.
- **Hall Management**: Conflict-free booking calendar with property-specific capacity and pricing control.

### Business Intelligence
- **Owner Dashboard**: Bird's-eye view of revenue, source distribution, and team performance across all branches.
- **Financial Integrity**: Tracking of advance payments, outstanding balances, and automated tax calculations.

---

## Tech Stack

### Frontend
- **Framework**: React 18 with [Vite](https://vitejs.dev/)
- **State & Logic**: TypeScript for type-safety and robust data flow.
- **Aesthetics**: Custom-built **Sync Design System** featuring glassmorphism, dynamic gradients, and tailored light/dark themes.
- **Analytics**: [Recharts](https://recharts.org/) for high-performance financial visualizations.
- **Package Manager**: [Bun](https://bun.sh/) for ultra-fast installs and task running.

### Backend
- **Engine**: [FastAPI](https://fastapi.tiangolo.com/) for high-concurrency, asynchronous API performance.
- **ORM**: [SQLAlchemy 2.0](https://www.sqlalchemy.org/) with multi-branch ForeignKey architectures.
- **Environment**: [UV](https://github.com/astral-sh/uv) the next-generation Python package manager and resolver.
- **Telephony**: Integrated for AI coaching and automated call tracking.

---

## Key Modules
| Module | Description | Implementation Highlight |
| :--- | :--- | :--- |
| **Lead Engine** | Manages the full event lifecycle | 11-stage pipeline tracking |
| **Inventory** | Automated raw material management | Dynamic stock alerts & deduction |
| **Reports** | Cross-branch revenue and sourcing data | Real-time Recharts visualizations |
| **Menu Builder** | High-granularity food planning | Ingredient-inventory integration |
| **AI Coach** | Automated call analysis | NLP-based conversion suggestions |

---

## Roadmap
- [ ] **WhatsApp Automation**: Seamless follow-up triggers for lead milestones.
- [ ] **Customer Portal**: Self-service menu selection and payment interface for clients.
- [ ] **Dynamic Pricing**: ML-based suggestions for off-season vs. peak-season pricing.
- [ ] **Staff Mobile App**: On-the-ground management for kitchen and site-ops teams.

---

## Contributing
We value clean code and performance. Please refer to the [Setup Guide](./SETUP_GUIDE.md) to initialize your local environment.

---

*This project was developed with a focus on solving real-world operational challenges in the hospitality sector.*

