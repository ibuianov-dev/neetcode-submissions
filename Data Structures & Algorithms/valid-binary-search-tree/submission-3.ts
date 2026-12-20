/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isValidBST(root: TreeNode | null): boolean {
        const isValid = (
            node: TreeNode | null,
            min: number | typeof Infinity = -Infinity,
            max: number | typeof Infinity = Infinity,
        ) => {
            if (node === null) {
                return true;
            }
            if (min >= node.val || node.val >= max) {
                return false;
            }

            return isValid(node.left, min, node.val) && isValid(node.right, node.val, max);
        };

        return isValid(root);
    }
}
