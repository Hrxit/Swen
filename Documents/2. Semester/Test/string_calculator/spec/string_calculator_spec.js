describe('findSpaceship', function() {
	it('should return the location of the spaceship', function() {
	  expect(findSpaceship('X\nX\nX')).toEqual([0, 0]);
	});
  
	it('should return the location of the spaceship with multiple lines', function() {
	  expect(findSpaceship('X\n.\n.\nX')).toEqual([1, 2]);
	});
  
	it('should return "Spaceship lost forever" if the spaceship is not found', function() {
	  expect(findSpaceship('.\n.\n.\n.')).toEqual("Spaceship lost forever");
	});
  });