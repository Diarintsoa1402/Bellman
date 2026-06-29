import { useState } from "react";
import { bellmanKalaba } from "../algorithms/bellmanKalaba";
import { saveHistory } from "../services/historyService";

function GraphForm({
  edges,
  setEdges,
  mode,
  setResult,
  setSteps,
}) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");

  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  // Liste des sommets existants
  const vertices = [...new Set(edges.flatMap((e) => [e.from, e.to]))];

  const addEdge = () => {
    if (from.trim() === "") {
      alert("Veuillez saisir le sommet de départ.");
      return;
    }

    if (to.trim() === "") {
      alert("Veuillez saisir le sommet d'arrivée.");
      return;
    }

    if (weight === "") {
      alert("Veuillez saisir le poids.");
      return;
    }

    if (Number(weight) < 0) {
      alert("Le poids doit être positif.");
      return;
    }

    const newEdge = {
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      weight: Number(weight),
    };

    setEdges([...edges, newEdge]);

    setFrom("");
    setTo("");
    setWeight("");
  };

  const calculate = () => {
    if (edges.length === 0) {
      alert("Ajoutez au moins un arc.");
      return;
    }

    if (!start || !end) {
      alert("Choisissez le sommet de départ et d'arrivée.");
      return;
    }

    const result = bellmanKalaba(
      edges,
      start.toUpperCase(),
      end.toUpperCase(),
      mode
    );

    setResult(result);
    setSteps(result.steps);

    saveHistory({
      date: new Date().toLocaleString(),
      mode,
      start,
      end,
      cost: result.cost,
      path: result.path,
      edges,
    });
  };

  const resetAll = () => {
    setEdges([]);
    setResult(null);
    setSteps([]);

    setFrom("");
    setTo("");
    setWeight("");

    setStart("");
    setEnd("");
  };

  return (
    <>
      <h4 className="mb-3">Ajouter un arc</h4>

      <div className="row g-3">

        <div className="col-md-3">
          <label className="form-label">Départ</label>

          <input
            className="form-control"
            placeholder="Ex : A"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Arrivée</label>

          <input
            className="form-control"
            placeholder="Ex : B"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Poids</label>

          <input
            type="number"
            className="form-control"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="col-md-2 d-grid">
          <label className="form-label">&nbsp;</label>

          <button
            className="btn btn-success"
            onClick={addEdge}
          >
            Ajouter
          </button>
        </div>

      </div>

      <hr />

      <h4>Calcul du chemin optimal</h4>

      <div className="row g-3">

        <div className="col-md-4">

          <label className="form-label">

            Sommet de départ

          </label>

          <select
            className="form-select"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          >
            <option value="">Choisir...</option>

            {vertices.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>

        </div>

        <div className="col-md-4">

          <label className="form-label">

            Sommet d'arrivée

          </label>

          <select
            className="form-select"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          >
            <option value="">Choisir...</option>

            {vertices.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>

        </div>

      </div>

      <div className="row mt-4">

        <div className="col-md-6 d-grid">

          <button
            className="btn btn-primary btn-lg"
            onClick={calculate}
          >
            Calculer
          </button>

        </div>

        <div className="col-md-6 d-grid">

          <button
            className="btn btn-danger btn-lg"
            onClick={resetAll}
          >
            Réinitialiser
          </button>

        </div>

      </div>
    </>
  );
}

export default GraphForm;