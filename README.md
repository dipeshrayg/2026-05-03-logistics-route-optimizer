# Logistics Route Optimizer

## Overview
Logistics Route Optimizer is an interactive tool that helps users design and optimize delivery routes using a visual network graph. It leverages the power of D3.js for dynamic visualizations and employs Dijkstra's algorithm to calculate the shortest path between delivery locations. The tool allows users to add or remove nodes (locations), create or delete edges (routes), and compute the optimal route for deliveries.

This application is web-based and provides a user-friendly interface with intuitive controls for managing the network graph. User data is saved in `sessionStorage` to persist state across page refreshes, ensuring a seamless user experience.

---

## Features
- **Dynamic Graph Visualization:** Nodes and edges are rendered in real-time using D3.js, allowing users to visually interact with the delivery network.
- **Add and Remove Nodes:** Users can easily add new locations or delete existing ones.
- **Add and Remove Edges:** Define and remove connections between locations, with customizable weights to represent distances or costs.
- **Calculate Optimal Path:** Utilize Dijkstra's algorithm to compute and display the shortest route between two selected locations.
- **Session Persistence:** User-created graph data is stored in `sessionStorage`, ensuring it is retained even after refreshing the page.
- **Responsive Design:** The application is fully responsive and works across different devices, ensuring a great user experience on both desktop and mobile.
- **Interactive Controls:** The interface includes buttons to manage nodes, edges, and graph-related actions efficiently.

---

## How It Works
1. **Setup:** On visiting the page, the graph is initialized using `setupGraph()`. If any graph data exists in `sessionStorage`, it will be loaded automatically.
2. **Adding and Removing Nodes:**
   - Click the "Add Node" button and input a node identifier to add a new location to the graph.
   - Click the "Remove Node" button and input a node identifier to remove a location and all its associated connections.
3. **Adding and Removing Edges:**
   - Click the "Add Edge" button to connect two nodes with a specified weight.
   - Edges can be removed if needed by using the appropriate button.
4. **Calculating Optimal Path:**
   - Click "Calculate Optimal Path" and input two node identifiers to compute the shortest path between them.
   - The application will highlight the calculated shortest path in the visualization, along with the total distance.
5. **Clearing the Graph:**
   - Click the "Clear Graph" button to reset the entire graph. All nodes, edges, and saved session data will be removed.

---

## Controls
- **Add Node:** Adds a new node (location) to the graph by specifying its unique identifier.
- **Add Edge:** Creates a connection between two nodes (route) by specifying the source, target, and weight.
- **Remove Node:** Deletes an existing node and all its associated edges.
- **Calculate Optimal Path:** Computes the shortest route between two nodes using Dijkstra's algorithm and visually highlights the route.
- **Clear Graph:** Clears all graph data and resets the visualization.

---

## Technical Details
### Technology Stack
- **D3.js (v7.1.1):** Used for network graph visualization.
- **Lodash.js (v4.17.21):** Utility functions for data manipulation.
- **JavaScript (vanilla):** Main programming language used for interaction and business logic.
- **CSS:** For responsive and visually appealing styling.
- **HTML:** Provides structure and layout for the application.

### Architecture
- This is a single-page application.
- Graph data (nodes and edges) is dynamically managed and visualized using D3.js.
- Dijkstra's algorithm is implemented in a separate module (`dijkstra.js`) and is used for optimal route computation.
- Graph data and user interactions are managed using `sessionStorage` to retain state during browser sessions.

### Key Algorithms
1. **Dijkstra's Algorithm:** Used to compute the shortest path between two nodes considering edge weights.
2. **D3.js Visualization:** Renders an interactive network graph with nodes and edges that react to user interactions.

---

## Safety Notes
- The application is hosted on a static server (e.g., GitHub Pages), ensuring no server-side execution or database interaction.
- The use of `sessionStorage` to store user data ensures that sensitive data is not transmitted to external servers.
- No third-party libraries/scripts are included except for D3.js and Lodash.js, which are loaded from trusted and secure CDNs.
- The application uses isolated modules and avoids global variables to minimize potential security risks.
- A confirmation prompt is displayed before clearing all graph data, preventing accidental data loss.

---

## How to Run
1. Clone the repository or download the project files.
2. Open `index.html` in any modern web browser (e.g., Chrome, Firefox, Edge).
3. Interact with the application via the available buttons to create and optimize your delivery routes.

---

## Future Enhancements
In future iterations, the following features can be added:
- Improved styling and animations for the graph.
- Option to save and load graph data to/from local files.
- Support for weighted edges with various units (time, cost, distance).
- Integration with external APIs for real-world map data.

---

## License
This project is open-source and available under the MIT License. You are free to use, modify, and distribute it subject to the license terms.

---

Thank you for exploring Logistics Route Optimizer! We hope this tool simplifies your delivery route planning and optimization.