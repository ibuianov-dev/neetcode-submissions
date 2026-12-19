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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        const layers = new Map<number, number[]>();

        const traverse = (node: TreeNode | null, layer: number) => {
            if (node === null) return;

            if (!layers.has(layer)) {
                layers.set(layer, []);
            }
            layers.get(layer).push(node.val);

            traverse(node.left, layer + 1);
            traverse(node.right, layer + 1);
        };

        traverse(root, 0);
        return Array.from(layers.values());
    }
}
