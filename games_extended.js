const solutions1_20 = {
    "top_hat_draw": "The game ends when the decisive color runs out. The reds win if the very LAST chip remaining is Green. P(last chip is Green) = 2/5.",
    "winning_pair": "Total pairs from 8 cards = C(8,2) = 28. Same color = C(4,2) + C(4,2) = 12. Same letter = 4. 12 + 4 = 16. P = 16/28 = 4/7.",
    "lucky_seven": "There are 36 outcomes. Sums of 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6 outcomes. 6/36 = 1/6.",
    "perfect_square_spinner": "There are 15 combinations for 10A+B. Perfect squares in range are 64 and 81, which are both achievable. 2 winning outcomes out of 15.",
    "consecutive_heads": "Listing all 8 outcomes, those with HH are HHH, HHT, and THH. That's 3 out of 8.",
    "apple_roulette": "P(1st is Red) = 9/12 = 3/4. Bag then loses 3 red apples. Remaining are 5 red and 3 green. P(2nd is Red) = 5/8. (3/4) * (5/8) = 15/32.",
    "octagon_triangle": "Total triangles = C(8,3) = 56. Triangles with NO shared sides = 16. Winning triangles = 56 - 16 = 40. P = 40/56 = 5/7.",
    "sock_drawer_special": "Jamal originally has 18 purple socks out of 36. After adding X purple socks, we solve (18+X)/(36+X) = 0.60. X = 9.",
    "even_product_table": "Complementary counting: the product is odd only if BOTH are odd (1, 3, or 5). C(3,2)/C(5,2) = 3/10. So P(even) = 7/10.",
    "oddball_dartboard": "Area-weighted: Inner circle P = 1/4, Outer P = 3/4. Overall P(score=1) = 7/12, P(score=2) = 5/12. Odd sum requires one 1 and one 2. P = 2 × (7/12) × (5/12) = 35/72.",
    "birthday_roulette": "The first player rolls any number. Player 2 has a 1/4 chance to match, Player 3 has a 1/4 chance to match. Independent events: 1/4 × 1/4 = 1/16.",
    "zero_product_wheel": "The product is zero only when 0 is chosen. There are 5 pairs including 0. Total pairs = C(6,2) = 15. P = 5/15 = 1/3.",
    "boys_and_girls": "Using binomial probability: exactly 2 boys is C(4,2) / 2⁴ = 6 / 16 = 3/8.",
    "marble_switcheroo": "After Alice gives Bob a ball, Bob has 6 balls total, and exactly 2 are of the color Alice gave him. P(he picks one of those 2) = 2/6 = 1/3.",
    "sunglasses_and_caps": "14 people wear both (2/5 of the 35 cap wearers). So out of 50 sunglasses wearers, 14 wear caps. P = 14/50 = 7/25.",
    "three_digit_lucky": "A number is divisible by 3 if its digit sum is a multiple of 3. For any first two digits, exactly one of the 3 choices for the third digit makes the sum a multiple of 3. P = 1/3.",
    "five_card_largest": "To have 4 be the largest, you must draw the 4 (1 way) and choose 2 more cards from {1,2,3} (C(3,2)=3 ways). Total draws = C(5,3) = 10. P = 3/10.",
    "tetrahedral_triple": "Ordered triples summing to 7: permutations of (1,2,4) = 6; (1,3,3) = 3; (2,2,3) = 3. Total = 12. Outcomes = 4³ = 64. P = 12/64 = 3/16.",
    "dartboard_double_ring": "Bullseye area = π. Outer ring area = 25π - 9π = 16π. Winning area = 17π. Total area = 25π. P = 17/25.",
    "seat_grid_standoff": "Player 1 sits anywhere. Player 2 has 24 seats available. The forbidden seats are the 4 other seats in Player 1's row and the 4 in their column (8 forbidden). Safe seats = 24 - 8 = 16. P = 16/24 = 2/3."
};

games.forEach(g => {
    if (solutions1_20[g.id]) {
        g.solution = solutions1_20[g.id];
    }
});

games.push(
    {
        id: "prime_roller",
        description: "Game 21: Roll a single fair 6-sided die. Win $12 if the result is prime.",
        outcomes: [
            { description: "Result is Prime (2, 3, 5)", probability: 1/2, payout: 12 },
            { description: "Result is Composite or 1", probability: 1/2, payout: 0 }
        ],
        domain: ["1", "2", "3", "4", "5", "6"],
        solution: "The primes on a 6-sided die are 2, 3, and 5 (remember, 1 is not prime!). That is exactly 3 out of 6 faces. P = 3/6 = 1/2.",
        simulateOne: () => {
            const roll = Math.floor(Math.random() * 6) + 1;
            const win = (roll === 2 || roll === 3 || roll === 5);
            return { payout: win ? 12 : 0, outcome: roll.toString(), isWin: win };
        }
    },
    {
        id: "color_chip_countdown",
        description: "Game 22: A velvet bag holds 4 blue chips and 3 gold chips. Two chips are drawn without replacement. Win $35 if both chips are the same color.",
        outcomes: [
            { description: "Both chips are the same color", probability: 3/7, payout: 35 },
            { description: "Different colors", probability: 4/7, payout: 0 }
        ],
        domain: ["Both Blue", "Both Gold", "Mixed"],
        solution: "P(both blue) = (4/7)×(3/6) = 12/42. P(both gold) = (3/7)×(2/6) = 6/42. Total P(same color) = 18/42 = 3/7.",
        simulateOne: () => {
            const bag = ['B','B','B','B','G','G','G'];
            const c1 = bag.splice(Math.floor(Math.random() * 7), 1)[0];
            const c2 = bag.splice(Math.floor(Math.random() * 6), 1)[0];
            const win = (c1 === c2);
            let outcome = "Mixed";
            if(c1==='B' && c2==='B') outcome = "Both Blue";
            if(c1==='G' && c2==='G') outcome = "Both Gold";
            return { payout: win ? 35 : 0, outcome: outcome, isWin: win };
        }
    },
    {
        id: "divisor_lottery",
        description: "Game 23: A positive integer divisor of 60 is chosen at random. Win $110 if the chosen divisor is prime.",
        outcomes: [
            { description: "Divisor is Prime", probability: 1/4, payout: 110 },
            { description: "Divisor is Composite or 1", probability: 3/4, payout: 0 }
        ],
        domain: ["Prime Divisor", "Composite/1 Divisor"],
        solution: "60 = 2² × 3 × 5, so there are (2+1)(1+1)(1+1) = 12 total divisors. The prime divisors are exactly 2, 3, and 5. P = 3/12 = 1/4.",
        simulateOne: () => {
            const divisors = [1,2,3,4,5,6,10,12,15,20,30,60];
            const d = divisors[Math.floor(Math.random() * 12)];
            const win = (d === 2 || d === 3 || d === 5);
            return { payout: win ? 110 : 0, outcome: win ? "Prime Divisor" : "Composite/1 Divisor", isWin: win };
        }
    },
    {
        id: "craps_complement",
        description: "Game 24: Roll two fair 6-sided dice. Win $9 if the sum is NOT 7 and NOT 11.",
        outcomes: [
            { description: "Sum is neither 7 nor 11", probability: 7/9, payout: 9 },
            { description: "Sum is 7 or 11", probability: 2/9, payout: 0 }
        ],
        domain: ["2","3","4","5","6","7","8","9","10","11","12"],
        solution: "Complementary counting: P(sum=7) = 6/36, P(sum=11) = 2/36. P(sum is 7 or 11) = 8/36 = 2/9. P(win) = 1 - 2/9 = 7/9.",
        simulateOne: () => {
            const sum = Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6) + 2;
            const win = (sum !== 7 && sum !== 11);
            return { payout: win ? 9 : 0, outcome: sum.toString(), isWin: win };
        }
    },
    {
        id: "odd_one_out",
        description: "Game 25: Three fair coins are flipped. Win $16 if the number of heads is odd (1 or 3 heads).",
        outcomes: [
            { description: "Odd number of heads", probability: 1/2, payout: 16 },
            { description: "Even number of heads", probability: 1/2, payout: 0 }
        ],
        domain: ["0 Heads", "1 Head", "2 Heads", "3 Heads"],
        solution: "Outcomes with odd heads (1 or 3) are HHH, HTT, THT, TTH. That's exactly 4 out of 8 outcomes. P = 4/8 = 1/2.",
        simulateOne: () => {
            let heads = 0;
            for(let i=0; i<3; i++) if(Math.random() < 0.5) heads++;
            const win = (heads % 2 !== 0);
            return { payout: win ? 16 : 0, outcome: `${heads} Head(s)`, isWin: win };
        }
    },
    {
        id: "matching_suit_draw",
        description: "Game 26: Five cards are drawn from a standard 52-card deck. Win $130 if all five cards are the same suit (a flush).",
        outcomes: [
            { description: "Flush (All same suit)", probability: 5148/2598960, payout: 130 },
            { description: "Not a Flush", probability: 1 - (5148/2598960), payout: 0 }
        ],
        domain: ["Flush", "Not a Flush"],
        solution: "Choose a suit (4 ways) × choose 5 from 13 cards of that suit C(13,5) = 1287. Total 5-card hands C(52,5) = 2,598,960. P = 5148 / 2598960 ≈ 1/505.",
        simulateOne: () => {
            const deck = Array.from({length: 52}, (_, i) => Math.floor(i / 13));
            const hand = [];
            for(let i=0; i<5; i++) {
                const idx = Math.floor(Math.random() * deck.length);
                hand.push(deck.splice(idx, 1)[0]);
            }
            const win = hand.every(c => c === hand[0]);
            return { payout: win ? 130 : 0, outcome: win ? "Flush" : "Not a Flush", isWin: win };
        }
    },
    {
        id: "number_line_jump",
        description: "Game 27: A number is chosen uniformly at random from the continuous interval [0, 10]. Win $25 if the number is between 3 and 7 (inclusive).",
        outcomes: [
            { description: "Number is between 3 and 7", probability: 2/5, payout: 25 },
            { description: "Number is outside [3, 7]", probability: 3/5, payout: 0 }
        ],
        domain: ["Between 3 and 7", "Outside"],
        solution: "For geometric continuous probability, divide the length of the winning interval by the total interval: (7 - 3) / 10 = 4/10 = 2/5.",
        simulateOne: () => {
            const num = Math.random() * 10;
            const win = (num >= 3 && num <= 7);
            return { payout: win ? 25 : 0, outcome: win ? "Between 3 and 7" : "Outside", isWin: win };
        }
    },
    {
        id: "relay_race",
        description: "Game 28: Three relay runners each independently have a probability of finishing their leg successfully: A (3/4), B (2/3), C (4/5). Win $50 if all three succeed.",
        outcomes: [
            { description: "Team succeeds", probability: 2/5, payout: 50 },
            { description: "Team fails", probability: 3/5, payout: 0 }
        ],
        domain: ["Success", "Failure"],
        solution: "Multiply independent probabilities: (3/4) × (2/3) × (4/5) = 24/60 = 2/5.",
        simulateOne: () => {
            const win = (Math.random() < 3/4) && (Math.random() < 2/3) && (Math.random() < 4/5);
            return { payout: win ? 50 : 0, outcome: win ? "Success" : "Failure", isWin: win };
        }
    },
    {
        id: "letter_scramble",
        description: "Game 29: The letters of the word MATH are scrambled randomly into one of their 24 equally likely arrangements. Win $24 if the arrangement starts with M or ends with H (or both).",
        outcomes: [
            { description: "Starts with M or Ends with H", probability: 5/12, payout: 24 },
            { description: "Neither", probability: 7/12, payout: 0 }
        ],
        domain: ["Starts M / Ends H", "Neither"],
        solution: "PIE: P(starts with M) = 6/24, P(ends with H) = 6/24, P(both) = 2/24. P(M or H) = (6+6-2)/24 = 10/24 = 5/12.",
        simulateOne: () => {
            let letters = ['M', 'A', 'T', 'H'];
            let word = "";
            while(letters.length > 0) word += letters.splice(Math.floor(Math.random() * letters.length), 1)[0];
            const win = (word[0] === 'M' || word[3] === 'H');
            return { payout: win ? 24 : 0, outcome: win ? "Starts M / Ends H" : "Neither", isWin: win };
        }
    },
    {
        id: "at_least_one_ace",
        description: "Game 30: Two cards are drawn without replacement from a deck of 10 cards: 2 aces and 8 non-aces. Win $20 if at least one of the two drawn cards is an ace.",
        outcomes: [
            { description: "At least one Ace", probability: 17/45, payout: 20 },
            { description: "No Aces", probability: 28/45, payout: 0 }
        ],
        domain: ["At least 1 Ace", "No Aces"],
        solution: "Complementary counting: P(no aces) = (8/10) × (7/9) = 56/90 = 28/45. P(at least one ace) = 1 - 28/45 = 17/45.",
        simulateOne: () => {
            const deck = ['A','A','N','N','N','N','N','N','N','N'];
            const c1 = deck.splice(Math.floor(Math.random() * 10), 1)[0];
            const c2 = deck.splice(Math.floor(Math.random() * 9), 1)[0];
            const win = (c1 === 'A' || c2 === 'A');
            return { payout: win ? 20 : 0, outcome: win ? "At least 1 Ace" : "No Aces", isWin: win };
        }
    },
    {
        id: "recursive_staircase",
        description: "Game 31: A gambler climbs a staircase of 5 steps. On each step, they independently flip a coin: heads they go up 1 step, tails they go up 2 steps. Win $32 if they land exactly on step 5.",
        outcomes: [
            { description: "Lands exactly on step 5", probability: 21/32, payout: 32 },
            { description: "Overshoots to step 6", probability: 11/32, payout: 0 }
        ],
        domain: ["Landed on 5", "Overshot to 6"],
        solution: "If we compute probabilities of exact paths: 11111 (1/32), 2111-variants (4 × 1/16 = 8/32), 221-variants (3 × 1/8 = 12/32). Sum = 21/32. (Warning: counting '8 valid paths out of 16' ignores that paths have different lengths and thus different probabilities!)",
        simulateOne: () => {
            let pos = 0;
            while(pos < 5) pos += (Math.random() < 0.5 ? 1 : 2);
            const win = (pos === 5);
            return { payout: win ? 32 : 0, outcome: win ? "Landed on 5" : "Overshot to 6", isWin: win };
        }
    },
    {
        id: "colored_marble_pie",
        description: "Game 32: A bag contains 30 marbles: 18 are red, 15 are large, and 10 are both red and large. One marble is chosen at random. Win $30 if the marble is red OR large (or both).",
        outcomes: [
            { description: "Red or Large", probability: 23/30, payout: 30 },
            { description: "Neither", probability: 7/30, payout: 0 }
        ],
        domain: ["Red/Large", "Neither"],
        solution: "Principle of Inclusion-Exclusion: P(red or large) = 18/30 + 15/30 - 10/30 = 23/30.",
        simulateOne: () => {
            const r = Math.floor(Math.random() * 30);
            let isRed = r < 18;
            let isLarge = (r < 10) || (r >= 18 && r < 23); // 10 both, 8 red-only, 5 large-only, 7 neither.
            const win = (isRed || isLarge);
            return { payout: win ? 30 : 0, outcome: win ? "Red/Large" : "Neither", isWin: win };
        }
    },
    {
        id: "even_sum_grid",
        description: "Game 33: Two numbers are independently chosen: one from {1, 2, 3, 4} and one from {1, 2, 3, 4, 5}. Win $20 if their sum is even.",
        outcomes: [
            { description: "Even Sum", probability: 1/2, payout: 20 },
            { description: "Odd Sum", probability: 1/2, payout: 0 }
        ],
        domain: ["Even Sum", "Odd Sum"],
        solution: "Sum is even if both are even or both are odd. P(even sum) = P(both even) + P(both odd) = (2/4)(2/5) + (2/4)(3/5) = 4/20 + 6/20 = 10/20 = 1/2.",
        simulateOne: () => {
            const n1 = Math.floor(Math.random() * 4) + 1;
            const n2 = Math.floor(Math.random() * 5) + 1;
            const win = ((n1 + n2) % 2 === 0);
            return { payout: win ? 20 : 0, outcome: win ? "Even Sum" : "Odd Sum", isWin: win };
        }
    },
    {
        id: "circular_seating",
        description: "Game 34: Five people sit randomly around a circular table. Win $10 if two specific friends — Alex and Bea — end up seated directly next to each other.",
        outcomes: [
            { description: "Seated adjacent", probability: 1/2, payout: 10 },
            { description: "Not adjacent", probability: 1/2, payout: 0 }
        ],
        domain: ["Adjacent", "Not Adjacent"],
        solution: "Fix Alex's seat. There are 4 remaining seats for Bea, and exactly 2 of them are next to Alex. P = 2/4 = 1/2.",
        simulateOne: () => {
            const seats = [0,1,2,3,4];
            for(let i=seats.length-1; i>0; i--) {
                const j = Math.floor(Math.random() * (i+1));
                [seats[i], seats[j]] = [seats[j], seats[i]];
            }
            const iA = seats.indexOf(0);
            const iB = seats.indexOf(1);
            let diff = Math.abs(iA - iB);
            const win = (diff === 1 || diff === 4);
            return { payout: win ? 10 : 0, outcome: win ? "Adjacent" : "Not Adjacent", isWin: win };
        }
    },
    {
        id: "product_multiple_six",
        description: "Game 35: Two dice are rolled — one standard 6-sided and one 4-sided. Win $24 if the product of the two results is a multiple of 6.",
        outcomes: [
            { description: "Product is multiple of 6", probability: 1/3, payout: 24 },
            { description: "Not multiple of 6", probability: 2/3, payout: 0 }
        ],
        domain: ["Multiple of 6", "Not Multiple of 6"],
        solution: "In the 24 outcome grid, the pairs multiplying to a multiple of 6 are (2,3), (3,2), (3,4), (4,3), (6,1), (6,2), (6,3), (6,4). Exactly 8 pairs. P = 8/24 = 1/3.",
        simulateOne: () => {
            const d1 = Math.floor(Math.random() * 6) + 1;
            const d2 = Math.floor(Math.random() * 4) + 1;
            const win = ((d1 * d2) % 6 === 0);
            return { payout: win ? 24 : 0, outcome: win ? "Multiple of 6" : "Not Multiple of 6", isWin: win };
        }
    },
    {
        id: "repeated_letter_draw",
        description: "Game 36: A bag holds tiles for each letter: A, A, B, B, C. Two tiles are drawn without replacement. Win $28 if the two tiles show the same letter.",
        outcomes: [
            { description: "Same letter drawn", probability: 1/5, payout: 28 },
            { description: "Different letters", probability: 4/5, payout: 0 }
        ],
        domain: ["Same Letter", "Different Letters"],
        solution: "Treating tiles as distinct (A1, A2, B1, B2, C), there are C(5,2) = 10 possible pairs. The matching pairs are {A1,A2} and {B1,B2}. P = 2/10 = 1/5.",
        simulateOne: () => {
            const bag = ['A','A','B','B','C'];
            const i1 = Math.floor(Math.random() * 5);
            let i2 = Math.floor(Math.random() * 4);
            if(i2 >= i1) i2++;
            const win = (bag[i1] === bag[i2]);
            return { payout: win ? 28 : 0, outcome: win ? "Same Letter" : "Different Letters", isWin: win };
        }
    },
    {
        id: "maximum_card",
        description: "Game 37: Three cards are drawn without replacement from a deck numbered 1 through 8. Win $56 if the highest card drawn is exactly 6.",
        outcomes: [
            { description: "Maximum is 6", probability: 5/28, payout: 56 },
            { description: "Maximum is not 6", probability: 23/28, payout: 0 }
        ],
        domain: ["Max is 6", "Max is not 6"],
        solution: "You must draw the 6 (1 way), and choose 2 more cards from {1,2,3,4,5} (C(5,2) = 10 ways). Total draws is C(8,3) = 56. P = 10/56 = 5/28.",
        simulateOne: () => {
            const deck = [1,2,3,4,5,6,7,8];
            const drawn = [];
            for(let i=0; i<3; i++) drawn.push(deck.splice(Math.floor(Math.random()*deck.length), 1)[0]);
            const win = (Math.max(...drawn) === 6);
            return { payout: win ? 56 : 0, outcome: win ? "Max is 6" : "Max is not 6", isWin: win };
        }
    },
    {
        id: "switching_doors",
        description: "Game 38: Three doors hide prizes: one hides $90, two hide nothing. You pick a door. The dealer reveals a goat behind one of the other two doors. You ALWAYS switch your choice. Win $90 if you find the prize.",
        outcomes: [
            { description: "Win by Switching", probability: 2/3, payout: 90 },
            { description: "Lose by Switching", probability: 1/3, payout: 0 }
        ],
        domain: ["Won by Switching", "Lost by Switching"],
        solution: "Because you always switch, you win if and only if your original pick was a goat. Your chance of originally picking a goat is 2/3. EV = 2/3 × $90 = $60.",
        simulateOne: () => {
            const prize = Math.floor(Math.random() * 3);
            const pick = Math.floor(Math.random() * 3);
            const win = (pick !== prize);
            return { payout: win ? 90 : 0, outcome: win ? "Won by Switching" : "Lost by Switching", isWin: win };
        }
    },
    {
        id: "lucky_multiple",
        description: "Game 39: A number is chosen at random from 1 to 30. Win $30 if the number is divisible by 2 or by 5.",
        outcomes: [
            { description: "Divisible by 2 or 5", probability: 3/5, payout: 30 },
            { description: "Not divisible by either", probability: 2/5, payout: 0 }
        ],
        domain: ["Multiple of 2 or 5", "Neither"],
        solution: "PIE: Multiples of 2 (15) + Multiples of 5 (6) - Multiples of 10 (3) = 18. P = 18/30 = 3/5.",
        simulateOne: () => {
            const n = Math.floor(Math.random() * 30) + 1;
            const win = (n % 2 === 0 || n % 5 === 0);
            return { payout: win ? 30 : 0, outcome: win ? "Multiple of 2 or 5" : "Neither", isWin: win };
        }
    },
    {
        id: "triangle_inequality",
        description: "Game 40: Three sticks have lengths chosen independently and uniformly at random from {1, 2, 3, 4, 5}. Win $25 if the three lengths can form a valid triangle.",
        outcomes: [
            { description: "Forms a valid triangle", probability: 17/25, payout: 25 },
            { description: "Cannot form a triangle", probability: 8/25, payout: 0 }
        ],
        domain: ["Valid Triangle", "Invalid Triangle"],
        solution: "Total combinations = 5³ = 125. A triangle is valid if the largest side is strictly less than the sum of the other two. Enumerating these gives 85 valid combinations. P = 85/125 = 17/25.",
        simulateOne: () => {
            const s1 = Math.floor(Math.random()*5)+1;
            const s2 = Math.floor(Math.random()*5)+1;
            const s3 = Math.floor(Math.random()*5)+1;
            const max = Math.max(s1, s2, s3);
            const win = (max < s1 + s2 + s3 - max);
            return { payout: win ? 25 : 0, outcome: win ? "Valid Triangle" : "Invalid Triangle", isWin: win };
        }
    },
    {
        id: "first_greater_roll",
        description: "Game 41: Two fair 6-sided dice are rolled. Win $12 if the first die shows a strictly greater number than the second.",
        outcomes: [
            { description: "First die is greater", probability: 5/12, payout: 12 },
            { description: "First die is equal or lesser", probability: 7/12, payout: 0 }
        ],
        domain: ["d1 > d2", "d1 = d2", "d1 < d2"],
        solution: "By symmetry, P(d1 > d2) = P(d1 < d2). The probability of a tie is 6/36 = 1/6. So P(d1 > d2) = (1 - 1/6) / 2 = 5/12.",
        simulateOne: () => {
            const d1 = Math.floor(Math.random()*6)+1;
            const d2 = Math.floor(Math.random()*6)+1;
            const win = (d1 > d2);
            let outcome = "d1 = d2";
            if(d1 > d2) outcome = "d1 > d2";
            else if (d1 < d2) outcome = "d1 < d2";
            return { payout: win ? 12 : 0, outcome: outcome, isWin: win };
        }
    },
    {
        id: "perfect_power_slot",
        description: "Game 42: A number is chosen at random from 1 to 50. Win $50 if the number is a perfect square or a perfect cube.",
        outcomes: [
            { description: "Perfect square or cube", probability: 9/50, payout: 50 },
            { description: "Neither", probability: 41/50, payout: 0 }
        ],
        domain: ["Perfect Power", "Neither"],
        solution: "Squares ≤ 50: 7 numbers. Cubes ≤ 50: 3 numbers. Perfect sixth powers (both): 1 number. PIE gives 7 + 3 - 1 = 9. P = 9/50.",
        simulateOne: () => {
            const n = Math.floor(Math.random() * 50) + 1;
            const isSq = Number.isInteger(Math.sqrt(n));
            const isCb = Number.isInteger(Math.cbrt(n));
            const win = isSq || isCb;
            return { payout: win ? 50 : 0, outcome: win ? "Perfect Power" : "Neither", isWin: win };
        }
    },
    {
        id: "committee_of_three",
        description: "Game 43: A club has 5 boys and 4 girls. Three members are chosen at random. Win $42 if the committee has at least one boy and at least one girl (a mixed committee).",
        outcomes: [
            { description: "Mixed Committee", probability: 5/6, payout: 42 },
            { description: "All Boys or All Girls", probability: 1/6, payout: 0 }
        ],
        domain: ["Mixed", "All Boys", "All Girls"],
        solution: "Complementary counting: Total committees = C(9,3) = 84. All-boy = C(5,3) = 10. All-girl = C(4,3) = 4. Mixed = 84 - 14 = 70. P = 70/84 = 5/6.",
        simulateOne: () => {
            const club = ['B','B','B','B','B','G','G','G','G'];
            let b=0, g=0;
            for(let i=0; i<3; i++) {
                const p = club.splice(Math.floor(Math.random()*club.length), 1)[0];
                if(p === 'B') b++; else g++;
            }
            const win = (b > 0 && g > 0);
            let outcome = "Mixed";
            if (b === 3) outcome = "All Boys";
            if (g === 3) outcome = "All Girls";
            return { payout: win ? 42 : 0, outcome: outcome, isWin: win };
        }
    },
    {
        id: "two_pair_poker",
        description: "Game 44: Five cards are drawn from a 52-card deck. Win $500 if the hand is exactly two pair.",
        outcomes: [
            { description: "Exactly Two Pair", probability: 123552/2598960, payout: 500 },
            { description: "Other Hand", probability: 1 - 123552/2598960, payout: 0 }
        ],
        domain: ["Two Pair", "Other Hand"],
        solution: "C(13,2) ways to pick the two ranks. C(4,2)² ways to pick suits for each pair. 44 remaining cards for the fifth. Total = 78 × 6 × 6 × 44 = 123,552. P ≈ 1/21.",
        simulateOne: () => {
            const hand = [];
            while(hand.length < 5) {
                const c = Math.floor(Math.random()*52);
                if(!hand.includes(c)) hand.push(c);
            }
            const counts = {};
            hand.map(c => c % 13).forEach(r => counts[r] = (counts[r]||0)+1);
            const pairs = Object.values(counts).filter(x => x === 2).length;
            const triples = Object.values(counts).filter(x => x === 3).length;
            const win = (pairs === 2 && triples === 0);
            return { payout: win ? 500 : 0, outcome: win ? "Two Pair" : "Other Hand", isWin: win };
        }
    },
    {
        id: "symmetry_flip",
        description: "Game 45: Four fair coins are flipped. Win $32 if the number of heads equals the number of tails (exactly 2 heads and 2 tails).",
        outcomes: [
            { description: "Exactly 2H, 2T", probability: 3/8, payout: 32 },
            { description: "Other outcome", probability: 5/8, payout: 0 }
        ],
        domain: ["0H 4T", "1H 3T", "2H 2T", "3H 1T", "4H 0T"],
        solution: "The number of ways to arrange 2 Heads and 2 Tails is C(4,2) = 6. Total outcomes = 2⁴ = 16. P = 6/16 = 3/8.",
        simulateOne: () => {
            let h = 0;
            for(let i=0; i<4; i++) if(Math.random()<0.5) h++;
            const win = (h === 2);
            return { payout: win ? 32 : 0, outcome: `${h}H ${4-h}T`, isWin: win };
        }
    },
    {
        id: "random_walk_finish",
        description: "Game 46: A chip starts at 0. Each turn it moves +1 or −1 with equal probability. After exactly 4 flips, win $32 if the chip is at position 0 or position +2.",
        outcomes: [
            { description: "Ends at 0 or +2", probability: 5/8, payout: 32 },
            { description: "Ends elsewhere", probability: 3/8, payout: 0 }
        ],
        domain: ["-4", "-2", "0", "2", "4"],
        solution: "Position 0 requires 2 Heads, 2 Tails (C(4,2) = 6/16). Position +2 requires 3 Heads, 1 Tail (C(4,3) = 4/16). 6/16 + 4/16 = 10/16 = 5/8.",
        simulateOne: () => {
            let pos = 0;
            for(let i=0; i<4; i++) pos += (Math.random()<0.5 ? 1 : -1);
            const win = (pos === 0 || pos === 2);
            return { payout: win ? 32 : 0, outcome: pos.toString(), isWin: win };
        }
    },
    {
        id: "handshake_table",
        description: "Game 47: 8 players sit at a round table. Every player shakes hands with every other player exactly once. One handshake is chosen at random. Win $56 if it involves two players seated directly next to each other.",
        outcomes: [
            { description: "Adjacent Handshake", probability: 2/7, payout: 56 },
            { description: "Non-adjacent Handshake", probability: 5/7, payout: 0 }
        ],
        domain: ["Adjacent", "Non-adjacent"],
        solution: "Total possible handshakes is C(8,2) = 28. Since there are 8 players in a circle, there are exactly 8 adjacent pairs. P = 8/28 = 2/7.",
        simulateOne: () => {
            const p1 = Math.floor(Math.random()*8);
            let p2 = Math.floor(Math.random()*7);
            if(p2 >= p1) p2++;
            const diff = Math.abs(p1 - p2);
            const win = (diff === 1 || diff === 7);
            return { payout: win ? 56 : 0, outcome: win ? "Adjacent" : "Non-adjacent", isWin: win };
        }
    },
    {
        id: "weighted_spinner",
        description: "Game 48: A spinner has four sectors with probabilities 1/2, 1/4, 1/8, and 1/8, paying $2, $4, $8, and $32 respectively.",
        outcomes: [
            { description: "Pays $2", probability: 1/2, payout: 2 },
            { description: "Pays $4", probability: 1/4, payout: 4 },
            { description: "Pays $8", probability: 1/8, payout: 8 },
            { description: "Pays $32", probability: 1/8, payout: 32 }
        ],
        domain: ["$2", "$4", "$8", "$32"],
        solution: "EV = (1/2)×$2 + (1/4)×$4 + (1/8)×$8 + (1/8)×$32 = $1 + $1 + $1 + $4 = $7. The rare $32 sector drives the positive expected value!",
        simulateOne: () => {
            const r = Math.random();
            let payout = 2;
            if(r > 0.5 && r <= 0.75) payout = 4;
            else if(r > 0.75 && r <= 0.875) payout = 8;
            else if(r > 0.875) payout = 32;
            return { payout: payout, outcome: `$${payout}`, isWin: true };
        }
    },
    {
        id: "binary_string",
        description: "Game 49: A random string of 5 binary digits (each 0 or 1) is generated. Win $32 if the string contains at least two consecutive 1s.",
        outcomes: [
            { description: "Contains '11'", probability: 19/32, payout: 32 },
            { description: "No consecutive 1s", probability: 13/32, payout: 0 }
        ],
        domain: ["Contains '11'", "No '11'"],
        solution: "Complementary counting: strings without consecutive 1s follow the Fibonacci sequence. For length 5, there are exactly 13 such strings. 32 - 13 = 19. P = 19/32.",
        simulateOne: () => {
            const str = Array.from({length:5}, () => Math.random() < 0.5 ? '1' : '0').join('');
            const win = str.includes("11");
            return { payout: win ? 32 : 0, outcome: win ? "Contains '11'" : "No '11'", isWin: win };
        }
    },
    {
        id: "simultaneous_equation",
        description: "Game 50: Two numbers x and y are independently chosen at random from {1, 2, 3, 4, 5, 6}. Win $36 if x + y = 7 AND x × y is even.",
        outcomes: [
            { description: "x+y=7 AND xy is even", probability: 1/6, payout: 36 },
            { description: "Condition not met", probability: 5/6, payout: 0 }
        ],
        domain: ["Condition Met", "Condition Not Met"],
        solution: "There are 6 pairs that sum to 7. Every such pair has one odd and one even number, so their product is ALWAYS even! P = 6/36 = 1/6.",
        simulateOne: () => {
            const x = Math.floor(Math.random()*6)+1;
            const y = Math.floor(Math.random()*6)+1;
            const win = (x+y === 7 && (x*y)%2 === 0);
            return { payout: win ? 36 : 0, outcome: win ? "Condition Met" : "Condition Not Met", isWin: win };
        }
    }
);
