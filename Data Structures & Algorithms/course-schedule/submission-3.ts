class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const adjList = new Map<number, number[]>();
        const visiting = new Set<number>();

        for (const course of prerequisites) {
            if (!adjList.has(course[0])) {
                adjList.set(course[0], []);
            }
            adjList.get(course[0]).push(course[1]);
        }

        const dfs = (course: number) => {
            if (visiting.has(course)) return false;
            const neigbhors = adjList.get(course);
            if (!neigbhors || neigbhors.length === 0) return true;

            visiting.add(course);

            for (const neigbhor of neigbhors) {
                if (!dfs(neigbhor)) {
                    return false;
                }
            }

            visiting.delete(course);
            adjList.set(course, []);
            return true;
        };

        for (const course of adjList.keys()) {
            if (!dfs(course)) {
                return false;
            }
        }

        return true;
    }
}
