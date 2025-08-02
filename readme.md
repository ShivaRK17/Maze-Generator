# Maze Generator 🧩

A simple maze generation visualizer using the **Randomized Depth-First Search** algorithm (also known as recursive backtracking), built with JavaScript and HTML5 Canvas.

## 📌 Features
- Dynamically sized maze grid.
- Real-time visualization of maze generation.
- Smooth rendering on Canvas.
- Maze walls updated as cells are visited.

## 🧠 Algorithm Used
This project uses the **Randomized Depth-First Search** maze generation algorithm:
1. Start with a random cell.
2. Mark it as visited.
3. While unvisited neighbors exist:
   - Pick a random unvisited neighbor.
   - Remove the wall between current cell and chosen neighbor.
   - Move to the neighbor and repeat.
4. Backtrack when no unvisited neighbors remain.

More info: [Maze Generation – DFS (Wikipedia)](https://en.wikipedia.org/wiki/Maze_generation_algorithm#Randomized_depth-first_search)