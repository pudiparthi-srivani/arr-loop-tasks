function spiralMatrix(n) {
    let arr = [];

    for (let i = 0; i < 9; i++) {
        arr[i] = [];
    }

    let startRow = 0;
    let endRow = n - 1;
    let startCol = 0;
    let endCol = n - 1;

    let num = 1;

    while (num <= 9) {

      
        for (let i = startCol; i <= endCol; i++) {
            arr[startRow][i] = num;
            num++;
        }
        startRow++;
      
        for (let i = startRow; i <= endRow; i++) {
            arr[i][endCol] = num;
            num++;
        }
        endCol--;
 
        for (let i = endCol; i >= startCol; i--) {
            if (startRow <= endRow) {
                arr[endRow][i] = num;
                num++;
            }
        }
        endRow--;

        for (let i = endRow; i >= startRow; i--) {
            if (startCol <= endCol) {
                arr[i][startCol] = num;
                num++;
            }
        }
        startCol++;
    }

    for (let i = 0; i < 3; i++) {
        console.log(arr[i].join(" "));
    }
}

spiralMatrix(3);