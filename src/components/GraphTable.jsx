function GraphTable({

    edges,

    setEdges

}) {

    function removeEdge(index) {

        const list = [...edges];

        list.splice(index, 1);

        setEdges(list);

    }

    return (

        <>

            <h4 className="mt-4">

                Liste des arcs

            </h4>

            <table className="table table-striped table-bordered">

                <thead>

                    <tr>

                        <th>Départ</th>

                        <th>Arrivée</th>

                        <th>Poids</th>

                        <th></th>

                    </tr>

                </thead>

                <tbody>

                    {

                        edges.map((edge, index) => (

                            <tr key={index}>

                                <td>

                                    {edge.from}

                                </td>

                                <td>

                                    {edge.to}

                                </td>

                                <td>

                                    {edge.weight}

                                </td>

                                <td>

                                    <button

                                        className="btn btn-danger btn-sm"

                                        onClick={() => removeEdge(index)}

                                    >

                                        Supprimer

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </>

    );

}

export default GraphTable;