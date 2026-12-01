class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let rows = matrix.length;
        let cols = matrix[0].length;
        let l = 0;
        let r = rows * cols - 1;
        
        while (l <= r) {
            let m = l + Math.floor((r - l) / 2);
            let row = Math.floor(m / cols);
            let col = m % cols;
            console.log(m, row, col, matrix[row][col])
            if (target < matrix[row][col]) {
                r = m - 1;
            } else if (target > matrix[row][col]) {
                l = m + 1;
            } else {
                return matrix[row][col] === target;
            }
        }
        return false;
    }
}
