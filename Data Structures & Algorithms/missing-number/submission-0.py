class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        supposed_sum = 0
        nums_sum = 0

        for i in range(1, len(nums) + 1):
            supposed_sum += i
            nums_sum += nums[i - 1]

        return supposed_sum - nums_sum