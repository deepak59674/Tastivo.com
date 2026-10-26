const form=document.getElementById("form")
const button=document.querySelector("button")
const container=document.getElementsByClassName("container")

    const printer=(event)=>{
    event.preventDefault();
  const place=document.getElementById("location").value  // isse value mil jayega
    function update(value,place){
      const element= document.getElementById("weatherinfo")
 element.innerHTML=` ${place}  Today temperature is ${value.current.temp_c}°C`
 const deep=document.getElementsByClassName("deep")
    deep[0].innerHTML=value.location.country
    deep[1].innerHTML=value.location.region
    deep[2].innerHTML=value.location.localtime
    deep[3].innerHTML=`${value.current.temp_f}°F`
    deep[4].innerHTML=value.current.wind_kph
    deep[5].innerHTML=value.current.wind_degree
    deep[6].innerHTML=value.current.wind_dir
    deep[7].innerHTML=value.current.pressure_mb
    deep[8].innerHTML=value.current.humidity
    deep[9].innerHTML=value.current.cloud
    deep[10].innerHTML=`${value.current.chance_of_rain} %`
    deep[11].innerHTML=`CO: ${value.current.air_quality.co}  NO2: ${value.current.air_quality.no2}
    O3: ${value.current.air_quality.o3}`
    }

    
  const value=  fetch(`http://api.weatherapi.com/v1/current.json?key=652babcf19bf4626af2125735261910&q=${place}&aqi=yes`) // place se kisi bhi place ke liye hai
  value.then(data=>data.json()).then(data=>update(data,place))   // function call
button.removeEventListener('click',printer)
}
button.addEventListener('click',printer)