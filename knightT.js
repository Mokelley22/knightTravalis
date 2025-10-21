function chessMoves(start, end) {
  function getValidMoves([x, y]) {
    const moves = [
      [2, 1],
      [1, 2],
      [-1, 2],
      [-2, 1],
      [-2, -1],
      [-1, -2],
      [1, -2],
      [2, -1],
    ];

    return moves
      .map(([dx, dy]) => [x + dx, y + dy])
      .filter(([nx, ny]) => nx >= 0 && nx < 8 && ny >= 0 && ny < 8);
  }
  const queue = [[start]];
  const visited = new Set([start.toString()]);
  while (queue.length > 0) {
    const path = queue.shift();
    const node = path[path.length - 1];
    console.log(node);
    if (node[0] === end[0] && node[1] === end[1]) {
      console.log("Shortest path found:");
      path.forEach((pos, i) => {
        console.log(`Move ${i}: [${pos[0]}, ${pos[1]}]`);
      });
      console.log(`Total moves: ${path.length - 1}`);
      return path;
    }
    for (let move of getValidMoves(node)) {
      if (!visited.has(move.toString())) {
        visited.add(move.toString());
        queue.push([...path, move]);
      }
    }
  }
}
console.log(chessMoves([0, 0], [3, 3]));
