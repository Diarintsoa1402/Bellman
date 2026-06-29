export function bellmanKalaba(edges, start, end, mode = "min") {

    const nodes = [...new Set(edges.flatMap(e => [e.from, e.to]))];

    const V = {};

    const next = {};

    const steps = [];

    // Initialisation

    nodes.forEach(node => {

        if (node === end)

            V[node] = 0;

        else

            V[node] =
                mode === "min"
                    ? Infinity
                    : -Infinity;

    });

    steps.push({

        iteration: 1,

        values: { ...V }

    });

    let change = true;

    let iteration = 2;

    while (change) {

        change = false;

        const newV = { ...V };

        edges.forEach(edge => {

            if (V[edge.to] === Infinity && mode === "min")
                return;

            if (V[edge.to] === -Infinity && mode === "max")
                return;

            const value =
                edge.weight + V[edge.to];

            if (mode === "min") {

                if (value < newV[edge.from]) {

                    newV[edge.from] = value;

                    next[edge.from] = edge.to;

                    change = true;

                }

            }

            else {

                if (value > newV[edge.from]) {

                    newV[edge.from] = value;

                    next[edge.from] = edge.to;

                    change = true;

                }

            }

        });

        Object.assign(V, newV);

        steps.push({

            iteration,

            values: { ...V }

        });

        iteration++;

    }

    const path = [];

    let current = start;

    while (current) {

        path.push(current);

        if (current === end)

            break;

        current = next[current];

    }

    return {

        path,

        cost: V[start],

        steps

    };

}