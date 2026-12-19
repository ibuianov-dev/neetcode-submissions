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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        const dfs = (rootNode: TreeNode | null) => {
            if (rootNode === null) {
                return false;
            }
            if (isSameTree(rootNode, subRoot)) {
                return true;
            }
            return dfs(rootNode.left) || dfs(rootNode.right);
        };

        const isSameTree = (node1: TreeNode | null, node2: TreeNode | null): boolean => {
            if (node1 === null && node2 === null) {
                return true;
            }
            if (node1 === null || node2 === null) {
                return false;
            }
            if (node1.val !== node2.val) {
                return false;
            }
            return isSameTree(node1.left, node2.left) && isSameTree(node1.right, node2.right);
        };

        return dfs(root);
    }
}
