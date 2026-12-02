const fs = require('node:fs');

class Day8 {
    constructor(filePath) {
        this.filePath = filePath;
        this.getInput();
    }

    run() {
        this.part1(); // 252
        this.part2(); // 839
    }

    part1() {
        const rows = this.grid.length;
        const cols = rows > 0 ? this.grid[0].length : 0;
        const antennasByFreq = this.getAntenaByFreq(rows, cols);
    
        const antinodes = new Set();
    
        for (const [freq, coords] of antennasByFreq) {
            const n = coords.length;
            if (n < 2) continue;
    
            for (let i = 0; i < n; i++) {
                const [rA, cA] = coords[i];
                for (let j = i + 1; j < n; j++) {
                    const [rB, cB] = coords[j];
    
                    const p1_r = 2 * rB - rA;
                    const p1_c = 2 * cB - cA;
                    if (p1_r >= 0 && p1_r < rows && p1_c >= 0 && p1_c < cols) {
                        antinodes.add(`${p1_r},${p1_c}`);
                    }

                    const p2_r = 2 * rA - rB;
                    const p2_c = 2 * cA - cB;
                    if (p2_r >= 0 && p2_r < rows && p2_c >= 0 && p2_c < cols) {
                        antinodes.add(`${p2_r},${p2_c}`);
                    }
                }
            }
        }

        console.log('total 1: ', antinodes.size);
    }

    getAntenaByFreq(rows, cols) {
        const antennasByFreq = new Map();

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const ch = this.grid[r][c];
                if (ch !== '.') {
                    if (!antennasByFreq.has(ch)) {
                        antennasByFreq.set(ch, []);
                    }
                    antennasByFreq.get(ch).push([r, c]);
                }
            }
        }
        return antennasByFreq;
    }

    part2() {
        const rows = this.grid.length;
        const cols = rows > 0 ? this.grid[0].length : 0;
        const antennasByFreq = this.getAntenaByFreq(rows, cols);

        const antinodes = new Set();

        for (const [freq, coords] of antennasByFreq) {
            const n = coords.length;
            if (n < 2) continue;

            for (let i = 0; i < n; i++) {
                const [rA, cA] = coords[i];
                for (let j = i + 1; j < n; j++) {
                    const [rB, cB] = coords[j];
                    this.addPoints(rA, cA, rB, cB, rows, cols, antinodes);
                }
            }
        }

        console.log('total 2: ', antinodes.size);
    }

    addPoints(rA, cA, rB, cB, rows, cols, antinodes) {
        let dr = rB - rA;
        let dc = cB - cA;
        const g = this.gcd(Math.abs(dr), Math.abs(dc));
        dr /= g;
        dc /= g;
    
        // Add points in the forward direction
        let rP = rA, cP = cA;
        while (rP >= 0 && rP < rows && cP >= 0 && cP < cols) {
            antinodes.add(`${rP},${cP}`);
            rP += dr;
            cP += dc;
        }
    
        // Add points in the backward direction
        rP = rA - dr;
        cP = cA - dc;
        while (rP >= 0 && rP < rows && cP >= 0 && cP < cols) {
            antinodes.add(`${rP},${cP}`);
            rP -= dr;
            cP -= dc;
        }
    }

    gcd(a, b) {
        return b === 0 ? a : this.gcd(b, a % b);
    }

    getInput() {
        const data = fs.readFileSync(this.filePath, 'utf-8').trim().split('\r\n');

        this.grid = data;
    }
}

module.exports = Day8;
