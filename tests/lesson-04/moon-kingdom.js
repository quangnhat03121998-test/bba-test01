const characters = [
    { name: "Mario", level: 1, health: 400 },
    { name: "Luigi", level: 2, health: 300 },
    { name: "Peach", level: 3, health: 800 }
];

function createCharacters(characters) {
    const charactersPowerUp = characters.map(x =>
    ({
        name: x.name.toUpperCase(),
        level: x.level * 2,
        health: x.health * 3
    })
    );

    const possibleWinners = charactersPowerUp.filter(y => y.health > 1000);
    return {
        charactersPowerUp,
        possibleWinners
    };
};

console.log(createCharacters(characters));

const players = [
    { name: "Mario", score: 1000 },
    { name: "Luigi", score: 900 },
    { name: "Peach", score: 900 },
    { name: "Nhat", score: 500 }
];

function printLeaderboard(players) {
    const order = players.sort((a, b) => b.score - a.score);
    order.forEach((player, index) => {
        let medal = "";
        if (index === 0) {
            medal = "🥇";
        }
        else if (index === 1) {
            medal = "🥈";
        }
        else if (index === 2) {
            medal = "🥉";
        }
        else {
            medal = " ";
        };
    console.log(`${medal} ${index + 1}.${player.name} - ${player.score} pts`);
    });
};

printLeaderboard(players);



