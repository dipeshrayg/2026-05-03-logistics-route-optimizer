let graphData = { nodes: [], edges: [] };

function renderGraph() {
    const container = d3.select("#graph-container");
    container.selectAll("*").remove(); // Clear any existing visualization

    const width = parseInt(container.style("width"));
    const height = parseInt(container.style("height"));

    const svg = container.append("svg")
        .attr("width", width)
        .attr("height", height);

    // Draw edges
    svg.selectAll(".edge")
        .data(graphData.edges)
        .enter()
        .append("line")
        .attr("class", d => `edge ${d.active ? 'active' : ''}`)
        .attr("x1", d => graphData.nodes[d.source].x)
        .attr("y1", d => graphData.nodes[d.source].y)
        .attr("x2", d => graphData.nodes[d.target].x)
        .attr("y2", d => graphData.nodes[d.target].y);

    // Draw nodes
    svg.selectAll(".node")
        .data(graphData.nodes)
        .enter()
        .append("circle")
        .attr("class", "node")
        .attr("cx", d => d.x)
        .attr("cy", d => d.y)
        .attr("r", 10)
        .call(d3.drag()
            .on("start", dragStarted)
            .on("drag", dragged)
            .on("end", dragEnded));
}

function addNode() {
    const id = graphData.nodes.length;
    const x = Math.random() * 400 + 100;
    const y = Math.random() * 400 + 100;

    graphData.nodes.push({ id, x, y });
    saveGraphData();
    renderGraph();
    updateStatus(`Node ${id} added at (${x.toFixed(1)}, ${y.toFixed(1)}).`);
}

function addEdge() {
    if (graphData.nodes.length < 2) {
        updateStatus("At least 2 nodes are required to add an edge.");
        return;
    }

    const source = parseInt(prompt("Enter source node ID:"));
    const target = parseInt(prompt("Enter target node ID:"));

    if (isNaN(source) || isNaN(target) || source === target ||
        source < 0 || source >= graphData.nodes.length ||
        target < 0 || target >= graphData.nodes.length) {
        updateStatus("Invalid node IDs provided. Try again.");
        return;
    }

    graphData.edges.push({ source, target, active: false });
    saveGraphData();
    renderGraph();
    updateStatus(`Edge added between node ${source} and node ${target}.`);
}

function removeNode() {
    const nodeId = parseInt(prompt("Enter the ID of the node to remove:"));

    if (isNaN(nodeId) || nodeId < 0 || nodeId >= graphData.nodes.length) {
        updateStatus("Invalid node ID provided. Try again.");
        return;
    }

    graphData.nodes = graphData.nodes.filter(node => node.id !== nodeId);
    graphData.edges = graphData.edges.filter(edge => edge.source !== nodeId && edge.target !== nodeId);

    // Update remaining node and edge indices
    graphData.nodes.forEach((node, index) => {
        node.id = index;
    });
    graphData.edges = graphData.edges.map(edge => ({
        source: edge.source > nodeId ? edge.source - 1 : edge.source,
        target: edge.target > nodeId ? edge.target - 1 : edge.target,
        active: edge.active
    }));

    saveGraphData();
    renderGraph();
    updateStatus(`Node ${nodeId} and its edges have been removed.`);
}

function calculateOptimalPath() {
    if (graphData.nodes.length < 2 || graphData.edges.length === 0) {
        updateStatus("At least 2 nodes and 1 edge are required to calculate a path.");
        return;
    }

    const startId = parseInt(prompt("Enter the start node ID:"));
    const endId = parseInt(prompt("Enter the end node ID:"));

    if (isNaN(startId) || isNaN(endId) || startId < 0 || startId >= graphData.nodes.length ||
        endId < 0 || endId >= graphData.nodes.length) {
        updateStatus("Invalid start or end node ID provided. Try again.");
        return;
    }

    const path = dijkstra(graphData, startId, endId);

    if (path.length === 0) {
        updateStatus("No path found between the selected nodes.");
    } else {
        // Mark edges in the path as active
        graphData.edges.forEach(edge => {
            edge.active = path.includes(edge);
        });
        saveGraphData();
        renderGraph();
        updateStatus(`Optimal path found: ${path.join(" -> ")}`);
    }
}

function dragStarted(event, d) {
    d3.select(this).raise().attr("stroke", "red");
}

function dragged(event, d) {
    d.x = event.x;
    d.y = event.y;
    renderGraph();
}

function dragEnded(event, d) {
    d3.select(this).attr("stroke", null);
    saveGraphData();
}

function saveGraphData() {
    sessionStorage.setItem("graphData", JSON.stringify(graphData));
}

function loadGraphData() {
    const data = sessionStorage.getItem("graphData");
    if (data) {
        graphData = JSON.parse(data);
    }
    renderGraph();
}

function updateStatus(message) {
    const statusDiv = document.getElementById("status");
    statusDiv.textContent = message;
}

document.addEventListener("DOMContentLoaded", function () {
    loadGraphData();

    document.getElementById("addNodeBtn").addEventListener("click", addNode);
    document.getElementById("addEdgeBtn").addEventListener("click", addEdge);
    document.getElementById("removeNodeBtn").addEventListener("click", removeNode);
    document.getElementById("calculatePathBtn").addEventListener("click", calculateOptimalPath);
    document.getElementById("clearGraphBtn").addEventListener("click", function () {
        if (confirm("Are you sure you want to clear the entire graph?")) {
            sessionStorage.clear();
            graphData = { nodes: [], edges: [] };
            saveGraphData(); // Ensure data is also cleared from sessionStorage
            renderGraph();
            updateStatus("Graph cleared.");
        }
    });
    document.getElementById("fullscreenBtn").addEventListener("click", function () {
        const graphContainer = document.getElementById("graph-container");
        if (!document.fullscreenElement) {
            if (graphContainer.requestFullscreen) {
                graphContainer.requestFullscreen();
                updateStatus("Entered fullscreen mode.");
            } else {
                updateStatus("Fullscreen mode is not supported by your browser.");
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                updateStatus("Exited fullscreen mode.");
            } else {
                updateStatus("Exiting fullscreen mode is not supported by your browser.");
            }
        }
    });
});