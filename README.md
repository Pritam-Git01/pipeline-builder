# 🚀 Pipeline Builder

A visual pipeline builder application that allows you to create, edit, and analyze workflow pipelines using a drag-and-drop interface. Built with React Flow and FastAPI, this tool enables users to design complex data processing workflows and automatically validates them as Directed Acyclic Graphs (DAGs).

![Pipeline Builder](https://img.shields.io/badge/React-19.2.0-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-latest-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue) ![Python](https://img.shields.io/badge/Python-3.11-yellow)

## ✨ Features

### Visual Pipeline Editor
- **Drag-and-Drop Interface**: Intuitive node-based editor powered by React Flow
- **Multiple Node Types**:
  - **Input Node**: Define input data sources
  - **Output Node**: Specify output destinations
  - **LLM Node**: Process text using Large Language Models (GPT-4, Claude)
  - **API Node**: Make HTTP requests (GET, POST, PUT, DELETE)
  - **Transform Node**: Apply text transformations (uppercase, lowercase, trim, split, join)
  - **Filter Node**: Filter data based on conditions
  - **Conditional Node**: Branch workflows based on boolean conditions
  - **Merge Node**: Combine multiple inputs (concatenate, merge objects, create arrays)
  - **Text Node**: Template text with variable substitution

### Advanced Functionality
- **Real-time Validation**: Automatic DAG (Directed Acyclic Graph) detection
- **Visual Feedback**: Color-coded nodes and connection handles
- **Variable Tracking**: Dynamic variable detection in text nodes ({{variable}} syntax)
- **Multiple Handles**: Support for nodes with multiple input/output connections
- **Node Selection**: Visual selection with highlighted borders
- **Delete Nodes**: Remove nodes with automatic edge cleanup
- **Handle Tooltips**: Hover labels for connection points
- **Responsive Design**: Dark mode support with modern UI

### Backend API
- **Pipeline Validation**: RESTful API for pipeline analysis
- **DAG Detection**: Two algorithms (Kahn's algorithm and DFS) for cycle detection
- **Health Checks**: Built-in health monitoring endpoints
- **CORS Support**: Ready for cross-origin requests

## 📁 Project Structure

```
pipeline-builder/
├── frontend/                    # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── ui/            # Reusable UI components (shadcn/ui)
│   │   │   └── PipelineUI.tsx # Main pipeline canvas
│   │   ├── nodes/             # Custom node components
│   │   │   ├── abstract/      # Base node implementation
│   │   │   │   └── BaseNode.tsx
│   │   │   ├── APINode.tsx
│   │   │   ├── ConditionalNode.tsx
│   │   │   ├── FilterNode.tsx
│   │   │   ├── InputNode.tsx
│   │   │   ├── LLMNode.tsx
│   │   │   ├── MergeNode.tsx
│   │   │   ├── OutputNode.tsx
│   │   │   ├── TextNode.tsx
│   │   │   ├── TransformNode.tsx
│   │   │   └── index.ts
│   │   ├── lib/               # Utility functions
│   │   ├── types/             # TypeScript type definitions
│   │   ├── store.ts           # Zustand state management
│   │   ├── App.tsx            # Root component
│   │   ├── main.tsx           # Entry point
│   │   └── globals.css        # Global styles
│   ├── package.json           # NPM dependencies
│   ├── vite.config.ts         # Vite configuration
│   └── tsconfig.json          # TypeScript configuration
│
├── backend/                    # FastAPI Python backend
│   ├── main.py                # FastAPI application
│   └── requirements.txt       # Python dependencies
│
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (version 20+)
- npm or yarn
- Python (version 3.11+)
- pip

---

## 💻 Running Locally

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment** (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the server**:
   ```bash
   python main.py
   # Or with uvicorn directly:
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

5. **Verify it's running**:
   - API: http://localhost:8000
   - Interactive Docs: http://localhost:8000/docs

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # Or with yarn:
   yarn install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   # Or with yarn:
   yarn dev
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000

### Production Build (Local)

#### Frontend
```bash
cd frontend
npm run build
npm run preview  # Preview production build
```

#### Backend
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

---

## 🎯 Usage Guide

### Creating a Pipeline

1. **Add Nodes**: Drag nodes from the sidebar to the canvas
2. **Connect Nodes**: Click and drag from output handles (right) to input handles (left)
3. **Configure Nodes**: Click on a node to edit its properties
4. **Delete Nodes**: Click the trash icon in the node header
5. **Validate**: The pipeline is automatically validated as a DAG

### Node Types Explained

| Node Type | Purpose | Inputs | Outputs |
|-----------|---------|--------|---------|
| **Input** | Data source | None | 1 |
| **Output** | Data destination | 1 | None |
| **LLM** | AI text processing | 2 (System, Prompt) | 1 |
| **API** | HTTP requests | 2 (Headers, Body) | 2 (Response, Error) |
| **Transform** | Text manipulation | 1 | 1 |
| **Filter** | Conditional filtering | 1 | 2 (Pass, Fail) |
| **Conditional** | Boolean branching | 1 | 2 (True, False) |
| **Merge** | Combine data | 3 | 1 |
| **Text** | Text templating | Dynamic (variables) | 1 |

### Text Node Variables

The Text Node supports dynamic variable substitution using `{{variableName}}` syntax:

```
Hello {{name}}, your order {{orderId}} is ready!
```

This will create two input handles automatically: `name` and `orderId`.

---

## 🔧 API Endpoints

### POST `/pipelines/parse`

Analyze a pipeline and check if it's a valid DAG.

**Request Body**:
```json
{
  "nodes": [
    {
      "id": "node-1",
      "type": "customInput",
      "position": { "x": 100, "y": 100 },
      "data": { "inputName": "input_1" }
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "node-1",
      "target": "node-2"
    }
  ]
}
```

**Response**:
```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

### GET `/health`

Health check endpoint with API information.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19.2.0 with TypeScript
- **UI Library**: React Flow (node-based editor)
- **State Management**: Zustand
- **Styling**: Tailwind CSS 4.x with shadcn/ui components
- **Icons**: Lucide React
- **Build Tool**: Vite (Rolldown)
- **Type Safety**: TypeScript 5.9.3

### Backend
- **Framework**: FastAPI
- **Runtime**: Python 3.11
- **ASGI Server**: Uvicorn
- **Validation**: Pydantic v2
- **CORS**: Built-in middleware

---

## 🔒 Security Features

- **Input validation**: Pydantic models validate all API inputs
- **CORS configuration**: Configurable origin allowlist

---

## 📝 Development

### Type Checking (Frontend)

```bash
cd frontend
npm run type-check
# Or
npx tsc --noEmit
```

### Linting (Frontend)

```bash
cd frontend
npm run lint
```

### Adding New Node Types

1. Create a new component in `frontend/src/nodes/`
2. Extend the component from `BaseNode`
3. Define the node's data interface in `frontend/src/types/index.ts`
4. Register the node type in `frontend/src/nodes/index.ts`
5. Update the `PipelineUI` component to include the new node

---

## 🐛 Troubleshooting

### Local Development Issues

**Problem**: Frontend can't connect to backend
- Ensure backend is running on port 8000
- Check CORS configuration in `backend/main.py`
- Verify API URL in frontend code

**Problem**: Type errors in frontend
```bash
cd frontend
npm run type-check
```

---

## 📄 License

This project is created for educational purposes.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📧 Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using React Flow and FastAPI**
