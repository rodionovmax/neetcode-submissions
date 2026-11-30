class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums: number[]): void {
        const count = [0, 0, 0];
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                count[0]++;
            }
            if (nums[i] === 1) {
                count[1]++;
            }
            if (nums[i] === 2) {
                count[2]++;
            }
        }
        console.log(count);

        let i = 0;
        for (let n = 0; n < count.length; n++) {
            for (let j = 0; j < count[n]; j++) {
                nums[i] = n;
                i++;
            }
        }
    }
}
