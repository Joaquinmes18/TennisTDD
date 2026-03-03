import Tennis from './tennis.js';

test('Empieza el set con Love - Love', () => {
    const game = new Tennis();
    expect(game.score()).toBe('Love - Love');
});

test('Jugador 1 anota y el marcador es 15 - Love', () => {
    const game = new Tennis();
    game.player1Scores();
    expect(game.score()).toBe('15 - Love');
});

test('Ambos anotan y el marcador es 15 - 15', () => {
    const game = new Tennis();
    game.player1Scores();
    game.player2Scores();
    expect(game.score()).toBe('15 - 15');
});

test('Ambos llegan a 40 y el marcador es Deuce', () => {
    const game = new Tennis();
    // P1 anota 3 veces (40)
    game.player1Scores(); game.player1Scores(); game.player1Scores(); 
    // P2 anota 3 veces (40)
    game.player2Scores(); game.player2Scores(); game.player2Scores(); 
    expect(game.score()).toBe('Deuce');
});

test('Jugador 1 anota en Deuce y tiene Ventaja', () => {
    const game = new Tennis();
    // Llevamos a Deuce
    for(let i=0; i<3; i++) { 
        game.player1Scores(); 
        game.player2Scores(); 
    }
    // P1 anota para la ventaja
    game.player1Scores(); 
    expect(game.score()).toBe('Advantage Player 1');
});

test('Jugador 1 gana el juego directamente', () => {
    const game = new Tennis();
    // P1 anota 4 veces seguidas
    for(let i=0; i<4; i++) { game.player1Scores(); }
    expect(game.score()).toBe('Game for Player 1');
});