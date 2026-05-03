const graph = {
    nodes: [],
    edges: []
};

/**
 * Adds a new node to the graph.
 * @param {Object} graph - The graph object containing nodes and edges.
 * @param {string} nodeId - Unique identifier for the new node.
 */
function addNodeToGraph(graph, nodeId) {
    // Check if the node already exists
    const existingNode = graph.nodes.find(node => node.id === nodeId);
    if (existingNode) {
        console.error(`Node with ID '${nodeId}' already exists.`);
        return;
    }

    // Add the new node
    graph.nodes.push({ id: nodeId });
    console.log(`Node '${nodeId}' added.`);
}

/**
 * Adds a new edge to the graph.
 * @param {Object} graph - The graph object containing nodes and edges.
 * @param {string} sourceId - The ID of the source node.
 * @param {string} targetId - The ID of the target node.
 * @param {number} weight - Weight of the edge.
 */
function addEdgeToGraph(graph, sourceId, targetId, weight) {
    // Validate the existence of source and target nodes
    const sourceNode = graph.nodes.find(node => node.id === sourceId);
    const targetNode = graph.nodes.find(node => node.id === targetId);

    if (!sourceNode || !targetNode) {
        console.error('Source or target node does not exist.');
        return;
    }

    // Check if the edge already exists
    const existingEdge = graph.edges.find(edge => 
        (edge.source.id === sourceId && edge.target.id === targetId) ||
        (edge.source.id === targetId && edge.target.id === sourceId)
    );

    if (existingEdge) {
        console.error(`Edge between '${sourceId}' and '${targetId}' already exists.`);
        return;
    }

    // Add the new edge
    graph.edges.push({ source: sourceNode, target: targetNode, weight });
    console.log(`Edge from '${sourceId}' to '${targetId}' with weight ${weight} added.`);
}

/**
 * Removes a node from the graph, along with its associated edges.
 * @param {Object} graph - The graph object containing nodes and edges.
 * @param {string} nodeId - Unique identifier for the node to remove.
 */
function removeNodeFromGraph(graph, nodeId) {
    // Check if the node exists
    const nodeIndex = graph.nodes.findIndex(node => node.id === nodeId);
    if (nodeIndex === -1) {
        console.error(`Node with ID '${nodeId}' does not exist.`);
        return;
    }

    // Remove the node
    graph.nodes.splice(nodeIndex, 1);

    // Remove all edges connected to the node
    graph.edges = graph.edges.filter(edge => 
        edge.source.id !== nodeId && edge.target.id !== nodeId
    );

    console.log(`Node '${nodeId}' and its edges removed.`);
}

// Export the graph and functions for use in other modules
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = { graph, addNodeToGraph, addEdgeToGraph, removeNodeFromGraph };
}