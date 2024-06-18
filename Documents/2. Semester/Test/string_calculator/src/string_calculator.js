function findSpaceship(map) {
	const lines = map.split('\n');
	let maxX = 0;
	let maxY = 0;
  
	for (let i = 0; i < lines.length; i++) {
	  for (let j = 0; j < lines[i].length; j++) {
		if (lines[i][j] === 'X') {
		  maxX = Math.max(maxX, j);
		  maxY = Math.max(maxY, i);
		}
	  }
	}
  
	if (maxX === 0 || maxY === 0) {
	  return "Spaceship lost forever";
	} else {
	  return [maxX, maxY];
	}
  }