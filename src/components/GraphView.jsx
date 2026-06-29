import React from "react";
import ReactFlow, {
    Background,
    Controls,
    MiniMap
} from "reactflow";

import "reactflow/dist/style.css";

function GraphView({ edges, result }) {

    const nodesName = [
        ...new Set(edges.flatMap(e => [e.from, e.to]))
    ];

    const nodes = nodesName.map((node, index) => ({
        id: node,
        data: {
            label: node
        },
        position: {
            x: (index % 4) * 180,
            y: Math.floor(index / 4) * 150
        }
    }));

    const flowEdges = edges.map((edge, index) => {

        const color =
            result &&
            result.path.includes(edge.from) &&
            result.path.includes(edge.to)
                ? "red"
                : "#555";

        return {

            id: String(index),

            source: edge.from,

            target: edge.to,

            label: String(edge.weight),

            animated:
                color === "red",

            style: {

                stroke: color,

                strokeWidth:
                    color === "red"
                        ? 3
                        : 2

            }

        };

    });

    return (

        <div
            style={{
                width: "100%",
                height: 500,
                marginTop: 30
            }}
        >

            <ReactFlow
                nodes={nodes}
                edges={flowEdges}
                fitView
            >

                <MiniMap />

                <Controls />

                <Background />

            </ReactFlow>

        </div>

    );

}

export default GraphView;