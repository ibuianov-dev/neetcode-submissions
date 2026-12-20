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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root: TreeNode | null): string {
        const treeToObject = (node: TreeNode | null) => {
            if (!node) {
                return null;
            }

            return {
                val: node.val,
                left: treeToObject(node.left),
                right: treeToObject(node.right),
            };
        };

        return JSON.stringify(treeToObject(root));
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data: string): TreeNode {
        const fullObject = JSON.parse(data);

        const objectToTree = (object) => {
            if (object === null || object.val === null) {
                return null;
            }

            const node = new TreeNode(object.val);
            node.left = objectToTree(object.left);
            node.right = objectToTree(object.right);

            return node;
        };

        return objectToTree(fullObject);
    }
}
