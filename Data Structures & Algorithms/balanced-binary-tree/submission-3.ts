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
    isBalanced(root: TreeNode | null): boolean {
        if (!root) return true;
        const left = getHeight(root.left);
        const right = getHeight(root.right);

        if (Math.abs(left - right) > 1) return false;
        return this.isBalanced(root.left) && this.isBalanced(root.right);
    }
}

function getHeight(node: TreeNode): number {
    if (!node) return 0;
    const leftHeight = getHeight(node.left);
    // if (leftHeight === -1) return -1;
    const rightHeight = getHeight(node.right);
    // if (rightHeight === -1) return -1;

    // if (Math.abs(leftHeight - rightHeight) > 1) return -1;
    return 1 + Math.max(leftHeight, rightHeight);
}
