class TreeNode {
    key: number;
    value: number;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(key: number, value: number) {
        this.key = key;
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class TreeMap {
    root: TreeNode | null;
    constructor() {
        this.root = null;
    }

    /**
     * @param {number} key
     * @param {number} val
     * @returns {void}
     */
    insert(key: number, val: number): void {
        const node = new TreeNode(key, val);
        if (this.root === null) {
            this.root = node;
            return;
        }
        let cur = this.root;
        while(true) {
            if (key < cur.key) {
                if (cur.left === null) {
                    cur.left = node;
                    return;
                }
                cur = cur.left;
            } else if (key > cur.key) {
                if (cur.right === null) {
                    cur.right = node;
                    return;
                }
                cur = cur.right;
            } else {
                cur.value = val;
                return;
            }
        }
    }

    /**
     * @param {number} key
     * @returns {number}
     */
    get(key: number): number {
        let cur = this.root;
        while (cur !== null) {
            if (key < cur.key) {
                cur = cur.left;
            } else if (key > cur.key) {
                cur = cur.right;
            } else {
                return cur.value;
            }
        }
        return -1;
    }

    /**
     * @returns {number}
     */
    getMin(): number {
        if (this.root === null) return -1;
        let cur = this.root;
        while (cur.left !== null) {
            cur = cur.left;
        }
        return cur.value;
    }

    /**
     * @returns {number}
     */
    getMax(): number {
        if (this.root === null) return -1;
        let cur = this.root;
        while (cur.right !== null) {
            cur = cur.right;
        }
        return cur.value;
    }

    /**
     * @param {number} key
     * @returns {void}
     */
    remove(key: number): void {
        const removeNode = (node: TreeNode | null, key: number): TreeNode | null => {
            if (node === null) return null;
            if (key < node.key) {
                node.left = removeNode(node.left, key);
            } else if (key > node.key) {
                node.right = removeNode(node.right, key);
            } else {
                if (node.left === null) return node.right;
                if (node.right === null) return node.left;
                let minNode = node.right;
                while (minNode.left !== null) {
                    minNode = minNode.left;
                }
                node.key = minNode.key;
                node.value = minNode.value;
                node.right = removeNode(node.right, minNode.key);
            }
            return node;
        };
        this.root = removeNode(this.root, key);
    }

    /**
     * @returns {number[]}
     */
    getInorderKeys(): number[] {
        const res: number[] = [];
        const inorder = (node: TreeNode | null): void => {
            if (node === null) return;
            inorder(node.left);
            res.push(node.key);
            inorder(node.right);
        };
        inorder(this.root);
        return res;
    }
}
