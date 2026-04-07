fetch("https://api.weatherapi.com")
.then(res=>res.json())
.then(data=>console.log(data));
