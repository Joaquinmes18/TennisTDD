class Tennis {
    constructor() {
        this.player1Points = 0;
        this.player2Points = 0;
        this.scoreNames = ["Love", "15", "30", "40"]; 
    }

    player1Scores() {
        this.player1Points++;
    }

    player2Scores() {
        this.player2Points++;
    }

    score() {
        // Reglas de Ventaja y Game (más de 3 puntos)
        if (this.player1Points >= 4 || this.player2Points >= 4) {
            let difference = this.player1Points - this.player2Points;
            
            if (difference === 1) return "Advantage Player 1";
            if (difference === -1) return "Advantage Player 2";
            if (difference >= 2) return "Game for Player 1";
            if (difference <= -2) return "Game for Player 2";
        }

        // Regla de Deuce (empate a 40)
        if (this.player1Points >= 3 && this.player2Points >= 3 && this.player1Points === this.player2Points) {
            return "Deuce";
        }

        // Puntuación regular
        let p1ScoreName = this.scoreNames[this.player1Points];
        let p2ScoreName = this.scoreNames[this.player2Points];

        return `${p1ScoreName} - ${p2ScoreName}`;
    }
}

export default Tennis;