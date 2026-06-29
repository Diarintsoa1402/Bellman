function Result({ result }) {

    if (!result) return null;

    return (

        <div className="alert alert-success mt-4">

            <h3>

                Résultat

            </h3>

            <hr />

            <h5>

                Chemin optimal

            </h5>

            <h4>

                {result.path.join(" ➜ ")}

            </h4>

            <hr />

            <h5>

                Valeur optimale

            </h5>

            <h2>

                {result.cost}

            </h2>

        </div>

    );

}

export default Result;