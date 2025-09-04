/**
 * @param {number} x - Position of Person 1
 * @param {number} y - Position of Person 2
 * @param {number} z - Position of Person 3 (stationary)
 * @return {number} - 1 if Person 1 is closer, 2 if Person 2 is closer, 0 if equal
 */
function findClosest(x, y, z) {
    const dist1 = Math.abs(x - z);
    const dist2 = Math.abs(y - z);

    if (dist1 === dist2) return 0;
    return dist1 < dist2 ? 1 : 2;
}

// 🔹 Example usage:
console.log(findClosest(2, 7, 4)); // Output: 1
console.log(findClosest(1, 5, 3)); // Output: 0
console.log(findClosest(10, 2, 5)); // Output: 2
