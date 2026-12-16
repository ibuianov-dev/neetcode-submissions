class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let buyPrice = prices[0];
        let maxProfit = 0;

        for (const price of prices) {
            if (price > buyPrice) {
                maxProfit = Math.max(maxProfit, price - buyPrice);
            } else {
                buyPrice = price;
            }
        }

        return maxProfit;
    }
}
