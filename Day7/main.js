const fs = require('node:fs');

class Day7 {
    constructor(filePath) {
        this.filePath = filePath;
        this.getInput();
    }

    run() {
        this.part1(); // 663613490587
        this.part2(); // 110365987435001
    }

    part1() {
        let count = 0;

        for(let i = 0; i < this.data.length; i++) {
            if (this.leftToRight(this.data[i])) {
                count += this.data[i][0];
            }
        }

        console.log('total 1: ', count);
    }

    leftToRight(data) {
        const [target, first, ...rest] = data;
        for (let i = 0; i < 2 ** rest.length; i++) {
            let val = first;
            for (let bit = 0; bit < rest.length; bit++) {
                if ((i >> bit) & 1) {
                    val += rest[bit];
                } else {
                    val *= rest[bit];
                }
            }

            if (val === target) {
                return true;
            }
        }

        return false;
    }

    leftToRightWithConcatenation(data) {
        if (this.leftToRight(data)) {
            return true;
        }
        
        const [target, first, ...rest] = data;

        for (let i = 0; i < 3 ** rest.length; i++) {
            let val = first;
            for (let bit = 0; bit < rest.length; bit++) {
                const num = rest[bit];
                switch (Math.floor(i / (3 ** bit)) % 3) {
                    case 0:
                        val += num;
                        break;
                    case 1:
                        val *= num;
                        break;
                    case 2:
                        val = val * (10 ** num.toString().length) + num;
                        break;
                }
            }
            if (val === target) {
                return true;
            }
        }
        return false;
    }

    part2() {
        let count = 0;

        for(let i = 0; i < this.data.length; i++) {
            if (this.leftToRightWithConcatenation(this.data[i])) {
                count += this.data[i][0];
            }
        }

        console.log('total 2: ', count);
    }

    getInput() {
        const data = fs.readFileSync(this.filePath, 'utf8');

        this.data = data.trim().split('\r\n').map(line => line.split(':').map(i => i));
        this.data = this.data.map(i => [parseInt(i[0]), ...i[1].split(' ').filter(i => i !== '').map(i => parseInt(i))]);
    }
}

module.exports = Day7;
