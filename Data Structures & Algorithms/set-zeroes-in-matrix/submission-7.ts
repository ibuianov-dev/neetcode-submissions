class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        let isFirstRowZero = false;
        let isFirstColumnZero = false;

        const setRowZero = (row: number) => {
            for (let i = 0; i < matrix[0].length; i++) {
                matrix[row][i] = 0;
            }
        }

        const setColumnZero = (col: number) => {
            for (let i = 0; i < matrix.length; i++) {
                matrix[i][col] = 0;
            }
        }

        for (let row = 0; row < matrix.length; row++) {
            if (matrix[row][0] === 0) {
                isFirstColumnZero = true;
                break;
            }
        }

        for (let col = 0; col < matrix[0].length; col++) {
            if (matrix[0][col] === 0) {
                isFirstRowZero = true;
                break;
            }
        }

        for (let row = 1; row < matrix.length; row++) {
            for (let col = 1; col < matrix[0].length; col++) {
                if (matrix[row][col] === 0) {
                    matrix[row][0] = 0;
                    matrix[0][col] = 0;
                }
            }
        }

        for (let row = 1; row < matrix.length; row++) {
            if (matrix[row][0] === 0) {
                setRowZero(row);
            }
        }

        for (let col = 1; col < matrix[0].length; col++) {
            if (matrix[0][col] === 0) {
                setColumnZero(col);
            }
        }

        if (isFirstRowZero) {
            setRowZero(0);
        }

        if (isFirstColumnZero) {
            setColumnZero(0);
        }
    }
}
