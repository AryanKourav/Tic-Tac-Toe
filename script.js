





function displayboard(gameboard){
    console.log(gameboard[0] + " | " + gameboard[1] + " | " + gameboard[2] );
    console.log(gameboard[3] + " | " + gameboard[4] + " | " + gameboard[5] );
    console.log(gameboard[6] + " | " + gameboard[7] + " | " + gameboard[8] );
}

function gamecontroler(gameboard){
    let chance = 0;

    const turn = () => {
        console.log(`Player ${chance == 0 ? 'X' : 'O'} turn:`);
        displayboard(gameboard);

        if (mark()) {
            chance = 1 - chance;
        }
    };
    const mark = () => {
        let player = chance == 0 ? 'X' : 'O';

        while (true) {
            let position = prompt(`Player ${player} turn:
    ${gameboard[0]} | ${gameboard[1]} | ${gameboard[2]}
    ${gameboard[3]} | ${gameboard[4]} | ${gameboard[5]}
    ${gameboard[6]} | ${gameboard[7]} | ${gameboard[8]}`);

            if (position === null) return false;

            let k = Number(position);

            if (!Number.isInteger(k) || k < 0 || k >= 9) {
                alert('Invalid Position');
            }
            else if (gameboard[k] !== ' ') {
                alert('Already Filled Position');
            }
            else {
                gameboard[k] = player;
                return true;
            }
        }
    };
    const check = () => {
        for(let i=0;i<7;i+=3){
            
            if(gameboard[0+i]==gameboard[1+i]&&gameboard[1+i]==gameboard[2+i]&&gameboard[0+i]!=' '){
                if(gameboard[0+i]=='X'){
                    console.log('Player X Won!!!');
                    return true;
                }
                else{
                    console.log('Player O Won!!!');
                    return true;
                }
            }
        }
        for(let i=0;i<3;i++){
            if(gameboard[0+i]==gameboard[3+i]&&gameboard[3+i]==gameboard[6+i]&&gameboard[0+i]!=' '){
                if(gameboard[0+i]=='X'){
                    console.log('Player X Won!!!');
                    return true;
                }
                else{
                    console.log('Player O Won!!!');
                    return true;
                }
            }
        }
        if(gameboard[4]!=' '&&((gameboard[0]==gameboard[4]&&gameboard[4]==gameboard[8]) || (gameboard[2]==gameboard[4]&&gameboard[4]==gameboard[6]))){
                if(gameboard[4]=='X'){
                    console.log('Player X Won!!!');
                    return true;
                }
                else{
                    console.log('Player O Won!!!');
                    return true;
                }
        }
        for(let i=0;i<9;i++){
            if(gameboard[i]==" ") return false;
        }
        console.log('It is a tie!!' );
        return true;
    };
    return {turn,mark,check};
}


function play(){
    let end=false;
    const gameboard = [
    " " , " " , " " ,
    " " , " " , " " ,
    " " , " " , " "
    ];
    const a = gamecontroler(gameboard);
    while(!end){
        a.turn();
        end=a.check();
    }
    
    displayboard(gameboard);
}
// play();