# Sync Setup & Installation Guide

Welcome to the Sync development guide. Follow these steps to get the full-stack ecosystem running on your local machine.

## Prerequisites
Before starting, ensure you have the following installed:
- **[Bun](https://bun.sh/)**: The fast all-in-one JavaScript runtime (Package manager & Bundler).
- **[Python 3.12+](https://www.python.org/)**: The core backend language.
- **[UV](https://github.com/astral-sh/uv)**: Extremely fast Python package manager.

---

## 1. Backend Setup (FastAPI)

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Install Dependencies**:
   Use `uv` to create a virtual environment and sync packages instantly:
   ```bash
   uv sync
   ```

3. **Initialize the Database & Demo Data**:
   Sync uses SQLite for simplicity. Run the seed script to populate branches, halls, inventory, and demo leads:
   ```bash
   # Create tables and add core data
   uv run seed.py
   
   # Optional: Add extra leads and call records for a rich demo
   uv run add_more_leads.py
   uv run add_demo_call.py
   ```

4. **Start the Development Server**:
   ```bash
   uv run uvicorn main:app --reload --port 8000
   ```
   *The backend will be available at `http://localhost:8000`.*

---

## 2. Frontend Setup (React + Vite)

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install Dependencies**:
   We use `bun` for ultra-fast dependency resolution:
   ```bash
   bun install
   ```

3. **Start the Dev Server**:
   ```bash
   bun run dev
   ```
   *The UI will be available at `http://localhost:5173` (or the port shown in your terminal).*

---

## 3. Authentication & Access
The seed script creates default users for testing:
- **Username**: `owner` | **Password**: `admin123` (Access to all branches)
- **Username**: `manager` | **Password**: `manager123` (Branch-specific access)

---

## 4. Troubleshooting

### Module not found in Frontend
If you see missing component errors, ensure you are running commands from the `/frontend` directory, not the root. Run `bun install` again.

### SQLite Connection Issues
If the backend fails to start, delete `banquet.db` and re-run `uv run seed.py` to regenerate a fresh database.

### Port Conflicts
- Backend uses **8000**.
- Frontend uses **5173**.
Ensure no other services (like old uvicorn instances) are using these ports.

---

## Pro Tip: VS Code Integration
This project includes a `.vscode/tasks.json`. You can press `Ctrl + Shift + B` in VS Code to **Start All Services** simultaneously in split terminals!
