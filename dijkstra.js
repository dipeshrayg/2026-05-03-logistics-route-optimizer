function dijkstra(graphData, startId, endId) {
    const distances = {};
    const previous = {};
    const visited = new Set();

    // Initialize distances and previous nodes
    graphData.nodes.forEach(node => {
        distances[node.id] = Infinity;
        previous[node.id] = null;
    });
    distances[startId] = 0;

    const nodes = Object.keys(distances);

    while (nodes.length > 0) {
        const currentNodeId = nodes.reduce((min, nodeId) => {
            if (!visited.has(parseInt(nodeId)) && distances[nodeId] < distances[min]) {
                return nodeId;
            }
            return min;
        }, nodes[0]);

        const currentDistance = distances[currentNodeId];
        visited.add(parseInt(currentNodeId));

        if (currentNodeId == endId) {
            const path = [];
            let pathNode = endId;
            while (pathNode !== null) {
                path.unshift(pathNode);
                pathNode = previous[pathNode];
            }
            return path;
        }

        graphData.edges.forEach(edge => {
            if (edge.source == currentNodeId || edge.target == currentNodeId) {
                const neighbor = edge.source == currentNodeId ? edge.target : edge.source;
                if (!visited.has(neighbor)) {
                    const newDistance = currentDistance + 1; // Assuming all edges have weight 1
                    if (newDistance < distances[neighbor]) {
                        distances[neighbor] = newDistance;
                        previous[neighbor] = parseInt(currentNodeId);
                    }
                }
            }
        });

        nodes.splice(nodes.indexOf(currentNodeId), 1);
    }

    return [];
}

window.dijkstra = dijkstra;