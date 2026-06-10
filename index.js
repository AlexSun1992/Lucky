[0, 1, 0, 3, 12];

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
  for (let i = 0; i <= nums.length - 1; i++) {
    let zero;
    for (let j = 0; j <= nums.length - 1; j++) {
      if (nums[j] === 0 && nums[j + 1]) {
        zero = nums[j];
        nums[j] = nums[j + 1];
        nums[j + 1] = zero;
      }
    }
  }
  return nums;
};

const result = moveZeroes([0, 1, 0, 3, 12]);
console.log("result:", result);
