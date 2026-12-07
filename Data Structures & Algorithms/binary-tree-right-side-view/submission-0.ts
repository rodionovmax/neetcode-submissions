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
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        const res = [];
        const queue = new Queue();

        if (root) {
            queue.push(root);
        }

        while (!queue.isEmpty()) {
            let rightSide = null;
            const qLen = queue.size();
            for (let i = 0; i < qLen; i++) {
                const node = queue.pop();
                if (node) {
                    rightSide = node;
                    queue.push(node.left);
                    queue.push(node.right);
                    console.log(node.val)
                }
            }
            if (rightSide) {
                res.push(rightSide.val);
            }
        }

        console.log(res);
        return res;
    }
}
