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
     * @return {number}
     */
    maxPathSum(root: TreeNode | null): number {
        let maxSum = -Infinity;

        const traverse = (node: TreeNode) => {
            if (node.left) {
                traverse(node.left);
            }
            if (node.right) {
                traverse(node.right);
            }

            let leftSum = 0;
            let rightSum = 0;

            if (node.left && node.left.val > 0) {
                leftSum = node.left.val;
            }
            if (node.right && node.right.val > 0) {
                rightSum = node.right.val;
            }

            maxSum = Math.max(maxSum, node.val + leftSum + rightSum);
            node.val += Math.max(leftSum, rightSum);
        };

        traverse(root);
        return maxSum;
    }
}
