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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {
        const inorderElements = [];

        const traverse = (node: TreeNode | null) => {
            if (node === null) return;

            if (node.left) traverse(node.left);
            inorderElements.push(node.val);
            if (node.right) traverse(node.right);
        };

        traverse(root);
        console.log(inorderElements);
        return inorderElements[k - 1];
    }
}
