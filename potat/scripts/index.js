/*
 * vsauce moment h
 * */

var haspotat		= false;
var hasfri		= false;
var isfri		= false;
var potatclicked	= 0;

function
isLetter (ck)
{
	return( /^[A-Za-z]$/.test(ck) );
}

function
potatCur ()
{
	document.body.style.cursor = "url('media/potatcur.png'), auto";
	haspotat = true;
}

function
microwavePotat ()
{
	const wave = document.getElementById( "lemicrowav" );
	
	if( haspotat === true ) {
		wave.src = "media/potatmicrod.png";
		haspotat = false;
		potatclicked = 1;
		document.body.style.cursor = "auto";
	} else if( potatclicked === 4 ) {
		var audio = new Audio( "media/10smicro.mp3" );
		audio.play();
		potatclicked = 5;
		audio.addEventListener( "ended", function(  ) {
			wave.src = "media/microwav.png";
			document.body.style.cursor = "url('media/fricur.png'), auto";
			hasfri = true;
		} );
	} else if( potatclicked > 0 && potatclicked < 4 ) {
		var audio = new Audio( "media/microwav.mp3" );
		audio.play();
		potatclicked++;
	}
}

function
friGif ()
{
	const potatgif = document.getElementById( "potatgif" );

	if( hasfri === true ) {
		console.log( potatgif.src );

		if( isfri === true ) {
			potatgif.src = "media/potat.gif"
			isfri = false;
		} else {
			potatgif.src = "media/fri.gif"
			isfri = true;
		}
	}
}

const MAX_ROWS	= 6;
const MAX_CHARS	= 5;
const SQUARES	= 30;

const board = document.getElementById("wordle-board");
const input = document.getElementById("wordle-input");
const wintx = document.getElementById("potatle_win");
const targetWord = "POTAT";
var currentRow = 0;

for( var i = 0; i < SQUARES; i++ ) {
	var cell = document.createElement( "div" );
	cell.style.border = "2px solid red";
	cell.style.height = "55px";
	cell.style.display = "flex";
	cell.style.alignItems = "center";
	cell.style.justifyContent = "center";
	cell.style.fontSize = "24px";
	cell.style.color = "yellow";
	cell.style.fontWeight = "bold";
	cell.style.textTransform = "uppercase";
	cell.id = "cell-" + i;

	board.appendChild( cell );
}

input.addEventListener( "keypress", function( e ) {
	if( !isLetter( e.key ) && e.key !== "Enter" )
		e.preventDefault(  );
	if( e.key === "Enter" ) {
		var guess = input.value.toUpperCase(  );

		if( guess.length !== MAX_CHARS )	return;
		if( currentRow >= MAX_ROWS )		return;
	
		var tempTarget = targetWord.split( "" );
		
		/* První kontrola: přesná shoda (zelená) */
		for( var i = 0; i < MAX_CHARS; i++ ) {
			var cell = document.getElementById(
				 "cell-" + (currentRow * MAX_CHARS + i));
			cell.innerText = guess[i];

			if( guess[i] === targetWord[i] ) {
				cell.style.backgroundColor = "green";
				cell.style.color = "white";
				tempTarget[i] = null;
			}
		}
		/* Kontrola jestli je barva správna -
		 * žlutá pro písmena na špatných pozicích,
		 * šedá pro neexistující písmena
		*/
		for( var i = 0; i < MAX_CHARS; i++ ) {
			var cell = document.getElementById(
				"cell-" + (currentRow * MAX_CHARS + i));

			if( guess[i] !== targetWord[i] ) {
				var matchIndex = tempTarget.indexOf( guess[i] );

				if( matchIndex > -1 ) {
					cell.style.backgroundColor = "goldenrod";
					cell.style.color = "black";
					tempTarget[matchIndex] = null;
				} else {
					cell.style.backgroundColor = "gray";
					cell.style.color = "black";
				}
			}
		}
		
		currentRow++;
		input.value = "";

		if( guess === targetWord ) {
			wintx.innerText = "YOU WIN :D !!!";
			input.disabled = true;
			input.placeholder = "POTAT!!!"; /* YIPPEE */
		} else if( currentRow === MAX_ROWS ) {
			wintx.innerText = "YOU LOSE :( !!!";
			input.disabled = true;
		}
	}
} );
