var count = 0; // отслеживает текущую песню

// список песен в проигрователе и обязательно песни должны быть локально загружены в папку "muz"!
var songs = ["ARTUSH-strastnaya_sladkaya",
			 "arash remix",
			 "Dua Lipa – New Rules",
			 "J Balvin – Mi Gente",
			 "lady_waks - lime_kid"
			 ];


window.onload = function(){
	var mp3 = document.getElementById("mp3");  //Получаем ссылку на audio элемент

	document.getElementById("next").onclick = next;  /* *********************** */
	document.getElementById("stop").onclick = stop;	 //Получаем ссылки на кнопоки
	document.getElementById("play").onclick = play;
	document.getElementById("prev").onclick = prev;  /* *********************** */



/* *** Инициализируем теги li и добавляем список названии песен **** */

	var ul = document.getElementById("ul");
			
	for(var i = 0; i < songs.length; i++){
		var li = document.createElement("li");
		li.innerHTML = songs[i];
		ul.appendChild(li);
	}			
}


/* *** определяем текущую музыку и добавляем класс active что-бы окрасить фон вплейлисте *** */

function changeColor(){
	var color = document.getElementsByTagName('li');

	for(var x = 0; x < color.length; x++){
		if(count == x){
			color[x].classList.add("active");
		}else{
			color[x].classList.remove("active");
		}
	}
}

/* *** далее функции callback'и для кнопок *** */

function next(){
	if(count < songs.length-1){
		count++;
		play();
	}
}

function prev(){
	if(count > 0){
		count--;
		play();
	}
}

function play(){
	changeColor();
	mp3.src = "muz\\"+songs[count]+".mp3";
}

function stop(){
	mp3.pause();
}