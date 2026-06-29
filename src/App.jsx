import { useState } from "react";
import { Link } from "react-router-dom";
import GraphForm from "./components/GraphForm";
import GraphTable from "./components/GraphTable";
import Result from "./components/Result";
import StepTable from "./components/StepTable";
import GraphView from "./components/GraphView";
 
import "./App.css";

function App() {

    const [edges, setEdges] = useState([]);

    const [result, setResult] = useState(null);

    const [steps, setSteps] = useState([]);

    const [mode, setMode] = useState("min");

    return (

        <div className="container mt-4">

    <div className="card shadow p-4">

        <div className="d-flex justify-content-between align-items-center">

            <h2 className="text-primary">

                Algorithme de Bellman-Kalaba

            </h2>

            <div>

                <Link
                    to="/history"
                    className="btn btn-warning"
                >
                    📜 Historique
                </Link>

            </div>

        </div>

        <hr />
                <div className="row mb-3">

                    <div className="col-md-4">

                        <label className="form-label">

                            Mode

                        </label>

                        <select

                            className="form-select"

                            value={mode}

                            onChange={(e) => setMode(e.target.value)}

                        >

                            <option value="min">

                                Minimisation

                            </option>

                            <option value="max">

                                Maximisation

                            </option>

                        </select>

                    </div>

                </div>

                <GraphForm

                    edges={edges}

                    setEdges={setEdges}

                    mode={mode}

                    setResult={setResult}

                    setSteps={setSteps}

                />

                <GraphTable

                    edges={edges}

                    setEdges={setEdges}

                />

                <Result

                    result={result}

                />

                <StepTable

                    steps={steps}

                />
    
                <GraphView

                    edges={edges}

                    result={result}

                />

            </div>

        </div>

    );

}

export default App;