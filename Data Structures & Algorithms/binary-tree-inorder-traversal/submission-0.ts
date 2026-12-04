/**
 * Definition for a binary tree node.
 */ 
// class TreeNode {
//     val: number;
//     left: TreeNode;
//     right: TreeNode;
//     constructor(val = 0, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    inorderTraversal(root: TreeNode | null): number[] {
        if (!root) {
            return [];
        }

        const res: number[] = [];

        // return [...this.inorderTraversal(root.left), root.val, ...this.inorderTraversal(root.right)];
        
        const inorder = (node) => {
            if (!node) return;
            inorder(node.left);
            res.push(node.val);
            inorder(node.right);
        }

        inorder(root);
        return res;
    }
}
