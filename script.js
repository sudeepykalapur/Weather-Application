let data;
const input = document.getElementById("input");
const countryname = document.getElementById("countryname");
const statename = document.getElementById("statename");
const cityname = document.getElementById("cityname");
const humidity = document.getElementById("humidity");
const windspeed = document.getElementById("windspeed");
const temperature = document.getElementById("temperature");
const logo = document.getElementById("logo");
const weatherstatus = document.getElementById("weatherstatus");

const getData = async (event) => {
    event.preventDefault();
    if(!input.value) {
        alert("Please enter a city name");
        return;
    }

    const city = input.value;

    const fetchData = await fetch(`https://api.weatherapi.com/v1/current.json?key=3d53e015f1f24e17b03171804252706&q=${city}
`);
    const orgData = await fetchData.json();
    data = orgData;
    console.log(data);

    countryname.innerHTML = data.location.country;
    statename.innerHTML = data.location.region;
    cityname.innerHTML = data.location.name;
    humidity.innerHTML = data.current.humidity;
    windspeed.innerHTML = data.current.wind_kph+" KMPH";
    temperature.innerHTML = data.current.temp_c+"<sup>&deg;</sup>C";
    logo.src = "https:"+data.current.condition.icon;
    weatherstatus.innerHTML =data.current.condition.text;

}