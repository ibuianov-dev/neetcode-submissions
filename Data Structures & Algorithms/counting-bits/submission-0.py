class Solution:
    def countBits(self, n: int) -> List[int]:
        dp = [0] * (n + 1)
        leading_1 = 1

        for i in range(1, n + 1):
            if leading_1 * 2 == i:
                leading_1 *= 2
            dp[i] = 1 + dp[i - leading_1]

        return dp