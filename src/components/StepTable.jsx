function StepTable({ steps }) {

    if (steps.length === 0) return null;

    const nodes = Object.keys(steps[0].values);

    return (

        <>

            <h3 className="mt-4">

                Tableau Bellman-Kalaba

            </h3>

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>k</th>

                        {

                            nodes.map(node => (

                                <th key={node}>

                                    V({node})

                                </th>

                            ))

                        }

                    </tr>

                </thead>

                <tbody>

                    {

                        steps.map(step => (

                            <tr key={step.iteration}>

                                <td>

                                    {step.iteration}

                                </td>

                                {

                                    nodes.map(node => (

                                        <td key={node}>

                                            {

                                                step.values[node] === Infinity

                                                    ? "∞"

                                                    : step.values[node] === -Infinity

                                                        ? "-∞"

                                                        : step.values[node]

                                            }

                                        </td>

                                    ))

                                }

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </>

    );

}

export default StepTable;