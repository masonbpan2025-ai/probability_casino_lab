const games = [
    {
        id: "top_hat_draw",
        description: "Game 1: A top hat contains 3 red chips and 2 green chips. Chips are drawn without replacement until either all 3 reds are drawn or both greens are drawn. Win $50 if all 3 reds are drawn first.",
        outcomes: [
            { description: "All 3 Reds drawn first", probability: 2/5, payout: 50 },
            { description: "Both Greens drawn first", probability: 3/5, payout: 0 }
        ],
        domain: ["Reds First", "Greens First"],
        simulateOne: () => {
            const hat = ['R', 'R', 'R', 'G', 'G'];
            let reds = 0, greens = 0;
            while(reds < 3 && greens < 2) {
                const idx = Math.floor(Math.random() * hat.length);
                const chip = hat.splice(idx, 1)[0];
                if(chip === 'R') reds++;
                else greens++;
            }
            const win = (reds === 3);
            return {
                payout: win ? 50 : 0,
                outcome: win ? "Reds First" : "Greens First",
                isWin: win
            };
        }
    },
    {
        id: "winning_pair",
        description: "Game 2: Two cards are dealt from an 8-card deck containing 4 Red cards (A, B, C, D) and 4 Green cards (A, B, C, D). Win $35 if the two cards share the same color OR the same letter.",
        outcomes: [
            { description: "Same Color or Same Letter", probability: 16/28, payout: 35 },
            { description: "Different Color and Letter", probability: 12/28, payout: 0 }
        ],
        domain: ["Same Color", "Same Letter", "Different"],
        simulateOne: () => {
            const deck = [
                {c:'R',l:'A'},{c:'R',l:'B'},{c:'R',l:'C'},{c:'R',l:'D'},
                {c:'G',l:'A'},{c:'G',l:'B'},{c:'G',l:'C'},{c:'G',l:'D'}
            ];
            const i = Math.floor(Math.random()*8);
            let j = Math.floor(Math.random()*7);
            if (j >= i) j++;
            const card1 = deck[i], card2 = deck[j];
            
            const sameColor = card1.c === card2.c;
            const sameLetter = card1.l === card2.l;
            const win = sameColor || sameLetter;
            let outcome = "Different";
            if (sameColor) outcome = "Same Color";
            else if (sameLetter) outcome = "Same Letter";
            
            return { payout: win ? 35 : 0, outcome: outcome, isWin: win };
        }
    },
    {
        id: "lucky_seven",
        description: "Game 3: Roll two fair 6-sided dice. Win $36 if the sum is exactly 7.",
        outcomes: [
            { description: "Sum is 7", probability: 1/6, payout: 36 },
            { description: "Sum is not 7", probability: 5/6, payout: 0 }
        ],
        domain: ["2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
        simulateOne: () => {
            const d1 = Math.floor(Math.random()*6)+1;
            const d2 = Math.floor(Math.random()*6)+1;
            const sum = d1+d2;
            return { payout: sum===7 ? 36 : 0, outcome: sum.toString(), isWin: sum===7 };
        }
    },
    {
        id: "perfect_square_spinner",
        description: "Game 4: Spin Spinner A {5, 6, 8} and Spinner B {1, 2, 3, 4, 7}. Form a number N = 10×A + B. Win $45 if N is a perfect square.",
        outcomes: [
            { description: "N is a Perfect Square (64 or 81)", probability: 2/15, payout: 45 },
            { description: "N is not a Perfect Square", probability: 13/15, payout: 0 }
        ],
        domain: ["51","52","53","54","57", "61","62","63","64","67", "81","82","83","84","87"],
        simulateOne: () => {
            const A = [5,6,8][Math.floor(Math.random()*3)];
            const B = [1,2,3,4,7][Math.floor(Math.random()*5)];
            const N = 10*A + B;
            const win = (N === 64 || N === 81);
            return { payout: win ? 45 : 0, outcome: N.toString(), isWin: win };
        }
    },
    {
        id: "consecutive_heads",
        description: "Game 5: A coin is flipped 3 times. Win $24 if the sequence contains at least two consecutive heads (HH).",
        outcomes: [
            { description: "Contains HH (HHH, HHT, THH)", probability: 3/8, payout: 24 },
            { description: "Does not contain HH", probability: 5/8, payout: 0 }
        ],
        domain: ["HHH", "HHT", "HTH", "HTT", "THH", "THT", "TTH", "TTT"],
        simulateOne: () => {
            const flips = Array.from({length:3}, () => Math.random() < 0.5 ? "H" : "T").join('');
            const win = flips.includes("HH");
            return { payout: win ? 24 : 0, outcome: flips, isWin: win };
        }
    },
    {
        id: "apple_roulette",
        description: "Game 6: A bag has 9 red apples and 3 green apples. Draw one apple and set it aside. Then 3 red apples go bad and are removed. Draw again. Win $60 if both drawn apples are red.",
        outcomes: [
            { description: "Both apples drawn are Red", probability: 15/32, payout: 60 },
            { description: "Not both Red", probability: 17/32, payout: 0 }
        ],
        domain: ["Red, Red", "Red, Green", "Green, Red", "Green, Green"],
        simulateOne: () => {
            let reds = 9, greens = 3;
            const total1 = reds + greens;
            let first = "Green";
            if (Math.random() < reds/total1) {
                first = "Red";
                reds--;
            } else {
                greens--;
            }
            reds = Math.max(0, reds - 3);
            const total2 = reds + greens;
            let second = "Green";
            if (total2 > 0 && Math.random() < reds/total2) {
                second = "Red";
            }
            const res = `${first}, ${second}`;
            const win = (first === "Red" && second === "Red");
            return { payout: win ? 60 : 0, outcome: res, isWin: win };
        }
    },
    {
        id: "octagon_triangle",
        description: "Game 7: Three random vertices of a regular octagon are chosen to form a triangle. Win $35 if at least one side of the triangle is also a side of the octagon.",
        outcomes: [
            { description: "Triangle shares side(s) with octagon", probability: 40/56, payout: 35 },
            { description: "Triangle shares no sides", probability: 16/56, payout: 0 }
        ],
        domain: ["Shares Side(s)", "No Shared Sides"],
        simulateOne: () => {
            const vertices = [];
            while(vertices.length < 3) {
                const v = Math.floor(Math.random()*8);
                if(!vertices.includes(v)) vertices.push(v);
            }
            vertices.sort((a,b) => a-b);
            let hasAdj = false;
            if(vertices[1]-vertices[0] === 1) hasAdj = true;
            if(vertices[2]-vertices[1] === 1) hasAdj = true;
            if(vertices[2]-vertices[0] === 7) hasAdj = true;
            return { payout: hasAdj ? 35 : 0, outcome: hasAdj ? "Shares Side(s)" : "No Shared Sides", isWin: hasAdj };
        }
    },
    {
        id: "sock_drawer_special",
        description: "Game 8: Jamal's drawer has 6 green, 18 purple, and 12 orange socks. After adding some purple socks, the probability of picking purple is exactly 60%. Win $40 by figuring out how many purple socks were added.",
        outcomes: [
            { description: "Correctly solving for X (X = 9)", probability: 1.0, payout: 40 }
        ],
        domain: ["Solved!"],
        simulateOne: () => {
            return { payout: 40, outcome: "Solved!", isWin: true };
        }
    },
    {
        id: "even_product_table",
        description: "Game 9: Two different numbers are drawn from {1, 2, 3, 4, 5}. If their product is even, you win $10. If odd, you LOSE $15.",
        outcomes: [
            { description: "Product is Even", probability: 7/10, payout: 10 },
            { description: "Product is Odd", probability: 3/10, payout: -15 }
        ],
        domain: ["Even Product", "Odd Product"],
        simulateOne: () => {
            const pool = [1, 2, 3, 4, 5];
            const i1 = Math.floor(Math.random() * 5);
            let i2 = Math.floor(Math.random() * 4);
            if(i2 >= i1) i2++;
            const prod = pool[i1] * pool[i2];
            const isEven = (prod % 2 === 0);
            return { payout: isEven ? 10 : -15, outcome: isEven ? "Even Product" : "Odd Product", isWin: isEven };
        }
    },
    {
        id: "oddball_dartboard",
        description: "Game 10: A dartboard has an inner circle (radius 3) scoring {2, 1, 2} and outer ring (radius 6) scoring {1, 2, 1}. Darts hit uniformly by area. Throw two darts. Win $54 if the total score is odd.",
        outcomes: [
            { description: "Odd Total Score", probability: 35/72, payout: 54 },
            { description: "Even Total Score", probability: 37/72, payout: 0 }
        ],
        domain: ["Sum 2", "Sum 3", "Sum 4"],
        simulateOne: () => {
            const throwDart = () => {
                const r2 = Math.random() * 36;
                const angle = Math.floor(Math.random() * 3);
                if (r2 <= 9) return [2, 1, 2][angle];
                else return [1, 2, 1][angle];
            };
            const sum = throwDart() + throwDart();
            const isOdd = (sum % 2 !== 0);
            return { payout: isOdd ? 54 : 0, outcome: "Sum " + sum, isWin: isOdd };
        }
    },
    {
        id: "birthday_roulette",
        description: "Game 11: Three players each independently roll a 4-sided die (faces 1–4). Win $64 if all three players roll the same number.",
        outcomes: [
            { description: "All three roll the same number", probability: 1/16, payout: 64 },
            { description: "Not all match", probability: 15/16, payout: 0 }
        ],
        domain: ["All Match", "Not All Match"],
        simulateOne: () => {
            const d1 = Math.floor(Math.random() * 4) + 1;
            const d2 = Math.floor(Math.random() * 4) + 1;
            const d3 = Math.floor(Math.random() * 4) + 1;
            const win = (d1 === d2 && d2 === d3);
            return { payout: win ? 64 : 0, outcome: win ? "All Match" : "Not All Match", isWin: win };
        }
    },
    {
        id: "zero_product_wheel",
        description: "Game 12: Two different numbers are drawn from {-2, -1, 0, 3, 4, 5}. Win $18 if their product is zero.",
        outcomes: [
            { description: "Product is Zero", probability: 1/3, payout: 18 },
            { description: "Product is Non-Zero", probability: 2/3, payout: 0 }
        ],
        domain: ["Product Zero", "Product Non-Zero"],
        simulateOne: () => {
            const pool = [-2, -1, 0, 3, 4, 5];
            const i1 = Math.floor(Math.random() * 6);
            let i2 = Math.floor(Math.random() * 5);
            if (i2 >= i1) i2++;
            const prod = pool[i1] * pool[i2];
            const win = (prod === 0);
            return { payout: win ? 18 : 0, outcome: win ? "Product Zero" : "Product Non-Zero", isWin: win };
        }
    },
    {
        id: "boys_and_girls",
        description: "Game 13: Four children are born. Assume each is equally likely to be a boy or a girl. Win $48 if there are exactly 2 boys and 2 girls.",
        outcomes: [
            { description: "Exactly 2 Boys, 2 Girls", probability: 3/8, payout: 48 },
            { description: "Other combinations", probability: 5/8, payout: 0 }
        ],
        domain: ["4B, 0G", "3B, 1G", "2B, 2G", "1B, 3G", "0B, 4G"],
        simulateOne: () => {
            let boys = 0;
            for (let i = 0; i < 4; i++) {
                if (Math.random() < 0.5) boys++;
            }
            const girls = 4 - boys;
            const win = (boys === 2);
            return { payout: win ? 48 : 0, outcome: `${boys}B, ${girls}G`, isWin: win };
        }
    },
    {
        id: "marble_switcheroo",
        description: "Game 14: Alice and Bob each have a bag with 1 Blue, 1 Green, 1 Orange, 1 Red, 1 Violet ball. Alice gives Bob a random ball. Then Bob gives Alice a random ball from his 6. Win $65 if the bags end up with their original contents.",
        outcomes: [
            { description: "Bags Restored (Bob picks EITHER of the 2 duplicate colored balls)", probability: 1/3, payout: 65 },
            { description: "Bags Mixed", probability: 2/3, payout: 0 }
        ],
        domain: ["Bags Restored", "Bags Mixed"],
        simulateOne: () => {
            const aliceBag = ['B', 'G', 'O', 'R', 'V'];
            const bobBag = ['B', 'G', 'O', 'R', 'V'];
            const aIdx = Math.floor(Math.random() * aliceBag.length);
            const aBall = aliceBag.splice(aIdx, 1)[0];
            bobBag.push(aBall);
            const bIdx = Math.floor(Math.random() * bobBag.length);
            const bBall = bobBag.splice(bIdx, 1)[0];
            const win = (aBall === bBall); 
            return { payout: win ? 65 : 0, outcome: win ? "Bags Restored" : "Bags Mixed", isWin: win };
        }
    },
    {
        id: "sunglasses_and_caps",
        description: "Game 15: 50 guests wear sunglasses and 35 wear caps. A guest wearing a cap is randomly selected; the probability they also wear sunglasses is 2/5. Win $25 by correctly calculating the probability that a randomly selected sunglasses-wearer is also wearing a cap.",
        outcomes: [
            { description: "P(Cap | Sunglasses) = 14/50 = 7/25", probability: 1.0, payout: 25 }
        ],
        domain: ["Solved!"],
        simulateOne: () => {
            return { payout: 25, outcome: "Solved!", isWin: true };
        }
    },
    {
        id: "three_digit_lucky",
        description: "Game 16: Three digits are chosen — one each from {1, 2, 3}, {1, 2, 3}, and {1, 2, 3} — to form a 3-digit number. Win $27 if the number is divisible by 3.",
        outcomes: [
            { description: "Sum of digits is Divisible by 3", probability: 1/3, payout: 27 },
            { description: "Not Divisible by 3", probability: 2/3, payout: 0 }
        ],
        domain: ["Divisible by 3", "Not Divisible by 3"],
        simulateOne: () => {
            const d1 = Math.floor(Math.random() * 3) + 1;
            const d2 = Math.floor(Math.random() * 3) + 1;
            const d3 = Math.floor(Math.random() * 3) + 1;
            const win = ((d1 + d2 + d3) % 3 === 0);
            return { payout: win ? 27 : 0, outcome: win ? "Divisible by 3" : "Not Divisible by 3", isWin: win };
        }
    },
    {
        id: "five_card_largest",
        description: "Game 17: A box holds five cards numbered 1–5. Three are drawn at random without replacement. Win $50 if the card labeled 4 is the LARGEST value among the three drawn.",
        outcomes: [
            { description: "4 is the largest (implies 5 is not drawn)", probability: 3/10, payout: 50 },
            { description: "Other value is largest", probability: 7/10, payout: 0 }
        ],
        domain: ["Largest is 3", "Largest is 4", "Largest is 5"],
        simulateOne: () => {
            const deck = [1, 2, 3, 4, 5];
            const drawn = [];
            for(let i=0; i<3; i++) {
                const idx = Math.floor(Math.random() * deck.length);
                drawn.push(deck.splice(idx, 1)[0]);
            }
            const max = Math.max(...drawn);
            const win = (max === 4);
            return { payout: win ? 50 : 0, outcome: `Largest is ${max}`, isWin: win };
        }
    },
    {
        id: "tetrahedral_triple",
        description: "Game 18: Roll three fair 4-sided dice (faces 1–4). Win $48 if the sum of all three dice equals exactly 7.",
        outcomes: [
            { description: "Sum is 7 (12 combinations out of 64)", probability: 3/16, payout: 48 },
            { description: "Sum is not 7", probability: 13/16, payout: 0 }
        ],
        domain: ["Sum 3", "Sum 4", "Sum 5", "Sum 6", "Sum 7", "Sum 8", "Sum 9", "Sum 10", "Sum 11", "Sum 12"],
        simulateOne: () => {
            const d1 = Math.floor(Math.random() * 4) + 1;
            const d2 = Math.floor(Math.random() * 4) + 1;
            const d3 = Math.floor(Math.random() * 4) + 1;
            const sum = d1 + d2 + d3;
            return { payout: sum === 7 ? 48 : 0, outcome: `Sum ${sum}`, isWin: sum === 7 };
        }
    },
    {
        id: "dartboard_double_ring",
        description: "Game 19: A circular dartboard has a bullseye (radius 1), middle ring (radius 3), and outer ring (radius 5). A dart lands uniformly at random within the circle. Win $50 if the dart hits the bullseye or the outer ring.",
        outcomes: [
            { description: "Hits Bullseye or Outer Ring", probability: 17/25, payout: 50 },
            { description: "Hits Middle Ring", probability: 8/25, payout: 0 }
        ],
        domain: ["Bullseye", "Middle Ring", "Outer Ring"],
        simulateOne: () => {
            const r2 = Math.random() * 25;
            let region = "Outer Ring";
            if (r2 <= 1) region = "Bullseye";
            else if (r2 <= 9) region = "Middle Ring";
            const win = (region === "Bullseye" || region === "Outer Ring");
            return { payout: win ? 50 : 0, outcome: region, isWin: win };
        }
    },
    {
        id: "seat_grid_standoff",
        description: "Game 20: Two players are randomly assigned seats in a 5×5 grid of 25 chairs. Win $35 if the two players do NOT share the same row or column.",
        outcomes: [
            { description: "Do not share row or column", probability: 2/3, payout: 35 },
            { description: "Share row or column", probability: 1/3, payout: 0 }
        ],
        domain: ["Safe Placement", "Same Row or Column"],
        simulateOne: () => {
            const p1 = Math.floor(Math.random() * 25);
            let p2 = Math.floor(Math.random() * 24);
            if (p2 >= p1) p2++;
            
            const r1 = Math.floor(p1 / 5);
            const c1 = p1 % 5;
            const r2 = Math.floor(p2 / 5);
            const c2 = p2 % 5;
            
            const win = (r1 !== r2 && c1 !== c2);
            return { payout: win ? 35 : 0, outcome: win ? "Safe Placement" : "Same Row or Column", isWin: win };
        }
    }
];
