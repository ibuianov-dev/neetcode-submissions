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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder: number[], inorder: number[]): TreeNode {
        const inorderIndexMap = new Map<number, number>();
        let preorderIndex = 0;

        for (let i = 0; i < inorder.length; i++) {
            inorderIndexMap.set(inorder[i], i);
        }

        const arrayToTree = (l: number, r: number) => {
            if (l > r) return null;

            const rootValue = preorder[preorderIndex];
            preorderIndex++;

            const root = new TreeNode(rootValue);
            const mid = inorderIndexMap.get(rootValue);

            root.left = arrayToTree(l, mid - 1);
            root.right = arrayToTree(mid + 1, r);

            return root;
        };

        return arrayToTree(0, preorder.length - 1);
    }
}
