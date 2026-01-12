let apiUrl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
let apiKey="9fda3f8649664c97d66b2564345e7c86&";
let temp=document.getElementById("temp");
let city=document.getElementById("city");
let humidity=document.getElementById("dh");
let wind=document.getElementById("dw");
let search=document.querySelector(".search input")
let btn=document.getElementById("btn");
async function cheackWeather(cityy) {
    let response=await fetch(apiUrl + cityy + `&appid=${apiKey}`);
    let data= await response.json();
    console.log(data);
    temp.innerHTML=Math.round(data.main.temp) + "°C";
    city.innerHTML=data.name;
    humidity.innerHTML=data.main.humidity + "%";
    wind.innerHTML=data.wind.speed + "km/h";
}

btn.addEventListener("click", ()=>{
    cheackWeather(search.value);
})