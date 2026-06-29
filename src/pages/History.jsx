import { Link } from "react-router-dom";
import { getHistory, clearHistory } from "../services/historyService";
import { useState } from "react";

function History() {

    const [history, setHistory] = useState(getHistory());

    const vider = () => {

        clearHistory();

        setHistory([]);

    };

    return (

        <div className="container mt-4">

            <div className="card shadow p-4">

                <div className="d-flex justify-content-between">

                    <h2>Historique</h2>

                    <Link
                        to="/"
                        className="btn btn-primary"
                    >
                        ⬅ Retour
                    </Link>

                </div>

                <hr />

                <button
                    className="btn btn-danger mb-3"
                    onClick={vider}
                >
                    Vider l'historique
                </button>

                <table className="table table-bordered table-striped">

                    <thead>

                        <tr>

                            <th>Date</th>
                            <th>Mode</th>
                            <th>Départ</th>
                            <th>Arrivée</th>
                            <th>Valeur</th>
                            <th>Chemin</th>

                        </tr>

                    </thead>

                    <tbody>

                        {history.length === 0 ? (

                            <tr>

                                <td colSpan="6" className="text-center">

                                    Aucun calcul enregistré.

                                </td>

                            </tr>

                        ) : (

                            history.map((h, index) => (

                                <tr key={index}>

                                    <td>{h.date}</td>

                                    <td>{h.mode.toUpperCase()}</td>

                                    <td>{h.start}</td>

                                    <td>{h.end}</td>

                                    <td>{h.cost}</td>

                                    <td>{h.path.join(" ➜ ")}</td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default History;