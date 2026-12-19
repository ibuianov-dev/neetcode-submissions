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
    maxDepth(root: TreeNode | null): number {
        let depth = 0;

        const dfs = (node: TreeNode | null, currentDepth: number) => {
            if (node) {
                currentDepth++;
                depth = Math.max(depth, currentDepth);

                dfs(node.left, currentDepth);
                dfs(node.right, currentDepth);
            }
        };

        dfs(root, 0);
        return depth;
    }
}
