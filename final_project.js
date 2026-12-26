// //  data required : res. img,restu.name,rating,food_type,price_for two,location,dist.from customer,offer,alco.serve,resturant_open,rest.close_time 

// const restaurent=[];
// const image=["first","second","third","fourth","fifth","sixth","seventh","eigth","nineth","tenth","eleventh","twelveth","thirteenth","fourteenth","fifteenth","sixteenth","seventeenth","eighteenth","nineteenth","twentyteeth"]
// const rest_name=["Out Of The Box Courtyard", "The Darzi Bar & Kitchen", "My Bar Headquarters", "Cafe Connaught ClubHouse", "The Immigrant Cafe", "Moti Mahal", "Yeti - The Himalayan Kitchen", "Forest Table", "Kikli", "Unico", "Dum-Pukht - ITC Maurya", "Havemore", "Sambar Ritual", "Burma Burma - Cyber Hub", "Honk - Pullman New Delhi Aerocity", "Deja Brew", "Indian Accent", "Asper", "Connaught Royale", "24/7 Restaurant - The Lalit New Delhi"];
// const ratings = [4.2, 4.5, 3.9, 4.3, 4.1, 4.6, 4.0, 4.4, 3.8, 4.2, 4.7, 4.1, 3.9, 4.5, 4.3];
// const foodTypes = ["North Indian", "South Indian", "Chinese", "Italian", "Mexican", "Continental", "Mughlai", "Thai", "Japanese", "Punjabi", "Fast Food", "Street Food", "Biryani", "Pizza", "Desserts"];

// const locations = ["Connaught Place, New Delhi", "Hauz Khas, New Delhi", "Cyber Hub, Gurugram", "Sector 29, Gurugram", "Rajouri Garden, New Delhi", "Saket, New Delhi", "Dwarka, New Delhi", "Vasant Kunj, New Delhi", "Karol Bagh, New Delhi", "Noida Sector 18", "Greater Kailash, New Delhi", "Lajpat Nagar, New Delhi", "Aerocity, New Delhi", "Pitampura, New Delhi", "Indirapuram, Ghaziabad"];
// const offers = ["50% OFF up to ₹100", "Flat 20% OFF", "30% OFF up to ₹150", "Buy 1 Get 1 Free", "40% OFF up to ₹120", "Flat ₹100 OFF", "25% OFF up to ₹200", "60% OFF up to ₹150", "20% OFF on total bill", "Free Delivery", "Flat 15% OFF", "Buy 2 Get 1 Free", "35% OFF up to ₹100", "Flat ₹150 OFF", "50% OFF on first order"];

// for(let i=0;i<=100;i++)
// {
//     const obj={};
//     obj["image"]=image[Math.floor(Math.random()*20)]
//     obj["name"]=rest_name[Math.floor(Math.random()*20)]
//     obj["rating"]=ratings[Math.floor(Math.random()*15)]
//      obj["food_type"]=foodTypes[Math.floor(Math.random()*15)]
//       obj["price_for_two"]=Math.floor(Math.random()*2401+100)
//        obj["location"]=locations[Math.floor(Math.random()*15)]
//         obj["distance"]=Math.floor(Math.random()*10+1).toFixed(1)
//    obj["offer"]=offers[Math.floor(Math.random()*15)]
//    obj["alchohol"]=Math.random()>.7  // give ans in true false
//    obj["open_time"]=Math.floor(Math.random()*24)
//    obj["close_time"]=(obj["open_time"]+12)%24
//    restaurent.push(obj)
// }

// // pure restaurent vale array ko json me convert krke alg se file bna li 
// const fs = require("fs");
// let jsonData = JSON.stringify(restaurent, null, 2);
// fs.writeFileSync("restaurants.json", jsonData);

// json file ko copy krke paste ke diya



// background color changing 39-46
<<<<<<< HEAD
window.addEventListener("load", () => {
    const popup = document.getElementById("welcomePopup");
    const closeBtn = document.getElementById("closeWelcome");
    document.body.style.overflow= "hidden"; // isse scrolloing stop ho jayega
    closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
        document.body.style.overflow= "auto"; // scrolling start ho jayega
    });
});
=======
>>>>>>> 52dd186c0e3b3f30ed9c3070ee68b7559ca0c992
const logg=document.getElementById("logg")
const signn=document.getElementById("signn")
const brand= document.getElementById("brand")
const piyus= document.getElementById("head")
const btn=document.getElementById("white" )
btn.addEventListener('click',()=>{
   if (document.body.style.backgroundColor === 'white') {
                document.body.style.backgroundColor = 'black';
               piyus.style.backgroundColor='whitesmoke';
               brand.style.color='black';
               logg.style.color='black'
               signn.style.color='black'
               document.getElementById("menu-icon").style.color='black'

            } else {
                document.body.style.backgroundColor = 'white'; 
                 piyus.style.backgroundColor='black' 
              brand.style.color='white'
              logg.style.color='white'
               signn.style.color='white'
                    document.getElementById("menu-icon").style.color='white'
            }
})

  const restaurents=[
  {
    "image": "seventh",
    "name": "Asper",
    "rating": 4.3,
    "food_type": "Fast Food",
    "price_for_two": 1822,
    "location": "Rajouri Garden, New Delhi",
    "distance": "8.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": true,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "seventeenth",
    "name": "Moti Mahal",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 864,
    "location": "Greater Kailash, New Delhi",
    "distance": "9.0",
    "offer": "Buy 2 Get 1 Free",
    "alchohol": true,
    "open_time": 4,
    "close_time": 16
  },
  {
    "image": "fifth",
    "name": "24/7 Restaurant - The Lalit New Delhi",
    "rating": 3.8,
    "food_type": "North Indian",
    "price_for_two": 1796,
    "location": "Cyber Hub, Gurugram",
    "distance": "5.0",
    "alchohol": true,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "sixteenth",
    "name": "Havemore",
    "rating": 4,
    "food_type": "North Indian",
    "price_for_two": 453,
    "location": "Hauz Khas, New Delhi",
    "distance": "10.0",
    "offer": "Buy 1 Get 1 Free",
    "alchohol": true,
    "open_time": 21,
    "close_time": 9
  },
  {
    "image": "tenth",
    "name": "Havemore",
    "rating": 4.1,
    "food_type": "Biryani",
    "price_for_two": 1235,
    "location": "Greater Kailash, New Delhi",
    "distance": "3.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 6,
    "close_time": 18
  },
  {
    "image": "second",
    "name": "Kikli",
    "rating": 4.4,
    "food_type": "Italian",
    "price_for_two": 1270,
    "location": "Indirapuram, Ghaziabad",
    "distance": "8.0",
    "offer": "50% OFF up to ₹100",
    "alchohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "image": "eleventh",
    "name": "Forest Table",
    "rating": 4.3,
    "food_type": "Italian",
    "price_for_two": 2253,
    "location": "Hauz Khas, New Delhi",
    "distance": "1.0",
    "alchohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "image": "eighteenth",
    "name": "The Immigrant Cafe",
    "rating": 3.8,
    "food_type": "Pizza",
    "price_for_two": 560,
    "location": "Greater Kailash, New Delhi",
    "distance": "6.0",
    "offer": "35% OFF up to ₹100",
    "alchohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "image": "fourteenth",
    "name": "24/7 Restaurant - The Lalit New Delhi",
    "rating": 4.2,
    "food_type": "Thai",
    "price_for_two": 2382,
    "location": "Greater Kailash, New Delhi",
    "distance": "8.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "image": "fifteenth",
    "name": "24/7 Restaurant - The Lalit New Delhi",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 218,
    "location": "Connaught Place, New Delhi",
    "distance": "4.0",
    "offer": "30% OFF up to ₹150",
    "alchohol": true,
    "open_time": 21,
    "close_time": 9
  },
  {
    "image": "eigth",
    "name": "Dum-Pukht - ITC Maurya",
    "rating": 4.3,
    "food_type": "Pizza",
    "price_for_two": 2220,
    "location": "Rajouri Garden, New Delhi",
    "distance": "5.0",
    "alchohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "image": "twentyteeth",
    "name": "Indian Accent",
    "rating": 4.4,
    "food_type": "Fast Food",
    "price_for_two": 309,
    "location": "Sector 29, Gurugram",
    "distance": "5.0",
    "offer": "20% OFF on total bill",
    "alchohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "image": "twelveth",
    "name": "Moti Mahal",
    "rating": 4,
    "food_type": "Mughlai",
    "price_for_two": 511,
    "location": "Karol Bagh, New Delhi",
    "distance": "4.0",
    "alchohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "thirteenth",
    "name": "Burma Burma - Cyber Hub",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 231,
    "location": "Greater Kailash, New Delhi",
    "distance": "4.0",
    "offer": "Free Delivery",
    "alchohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "image": "tenth",
    "name": "The Darzi Bar & Kitchen",
    "rating": 4.1,
    "food_type": "Pizza",
    "price_for_two": 262,
    "location": "Noida Sector 18",
    "distance": "10.0",
    "offer": "Buy 2 Get 1 Free",
    "alchohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "eigth",
    "name": "Asper",
    "rating": 4,
    "food_type": "South Indian",
    "price_for_two": 379,
    "location": "Sector 29, Gurugram",
    "distance": "5.0",
    "alchohol": false,
    "open_time": 18,
    "close_time": 6
  },
  {
    "image": "eighteenth",
    "name": "My Bar Headquarters",
    "rating": 4.5,
    "food_type": "Desserts",
    "price_for_two": 922,
    "location": "Karol Bagh, New Delhi",
    "distance": "7.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "seventh",
    "name": "The Darzi Bar & Kitchen",
    "rating": 3.9,
    "food_type": "South Indian",
    "price_for_two": 2458,
    "location": "Pitampura, New Delhi",
    "distance": "2.0",
    "alchohol": true,
    "open_time": 1,
    "close_time": 13
  },
  {
    "image": "first",
    "name": "Sambar Ritual",
    "rating": 4.3,
    "food_type": "Punjabi",
    "price_for_two": 308,
    "location": "Noida Sector 18",
    "distance": "2.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": true,
    "open_time": 23,
    "close_time": 11
  },
  {
    "image": "nineth",
    "name": "Unico",
    "rating": 3.9,
    "food_type": "Chinese",
    "price_for_two": 309,
    "location": "Rajouri Garden, New Delhi",
    "distance": "6.0",
    "alchohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "image": "tenth",
    "name": "Dum-Pukht - ITC Maurya",
    "rating": 4.7,
    "food_type": "Mexican",
    "price_for_two": 1782,
    "location": "Aerocity, New Delhi",
    "distance": "5.0",
    "offer": "Flat 15% OFF",
    "alchohol": true,
    "open_time": 5,
    "close_time": 17
  },
  {
    "image": "eigth",
    "name": "Kikli",
    "rating": 3.9,
    "food_type": "Street Food",
    "price_for_two": 2307,
    "location": "Sector 29, Gurugram",
    "distance": "10.0",
    "alchohol": false,
    "open_time": 15,
    "close_time": 3
  },
  {
    "image": "eigth",
    "name": "Out Of The Box Courtyard",
    "rating": 4.1,
    "food_type": "Street Food",
    "price_for_two": 1296,
    "location": "Rajouri Garden, New Delhi",
    "distance": "3.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 2,
    "close_time": 14
  },
  {
    "image": "seventh",
    "name": "Kikli",
    "rating": 4.3,
    "food_type": "Biryani",
    "price_for_two": 265,
    "location": "Dwarka, New Delhi",
    "distance": "2.0",
    "alchohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "image": "fifth",
    "name": "Burma Burma - Cyber Hub",
    "rating": 4.3,
    "food_type": "Chinese",
    "price_for_two": 1255,
    "location": "Saket, New Delhi",
    "distance": "5.0",
    "alchohol": false,
    "open_time": 17,
    "close_time": 5
  },
  {
    "image": "third",
    "name": "Cafe Connaught ClubHouse",
    "rating": 3.9,
    "food_type": "Pizza",
    "price_for_two": 2462,
    "location": "Greater Kailash, New Delhi",
    "distance": "3.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "image": "twelveth",
    "name": "Kikli",
    "rating": 4.2,
    "food_type": "Mexican",
    "price_for_two": 1561,
    "location": "Aerocity, New Delhi",
    "distance": "7.0",
    "offer": "Buy 1 Get 1 Free",
    "alchohol": true,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "second",
    "name": "Burma Burma - Cyber Hub",
    "rating": 4.7,
    "food_type": "Mughlai",
    "price_for_two": 202,
    "location": "Saket, New Delhi",
    "distance": "3.0",
    "alchohol": false,
    "open_time": 6,
    "close_time": 18
  },
  {
    "image": "thirteenth",
    "name": "My Bar Headquarters",
    "rating": 4.3,
    "food_type": "Chinese",
    "price_for_two": 2280,
    "location": "Cyber Hub, Gurugram",
    "distance": "6.0",
    "offer": "Free Delivery",
    "alchohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "image": "fourteenth",
    "name": "The Immigrant Cafe",
    "rating": 4,
    "food_type": "South Indian",
    "price_for_two": 890,
    "location": "Karol Bagh, New Delhi",
    "distance": "8.0",
    "alchohol": true,
    "open_time": 18,
    "close_time": 6
  },
  {
    "image": "eigth",
    "name": "The Immigrant Cafe",
    "rating": 4.3,
    "food_type": "Desserts",
    "price_for_two": 2098,
    "location": "Hauz Khas, New Delhi",
    "distance": "10.0",
    "alchohol": true,
    "open_time": 13,
    "close_time": 1
  },
  {
    "image": "fourteenth",
    "name": "Cafe Connaught ClubHouse",
    "rating": 4.7,
    "food_type": "South Indian",
    "price_for_two": 233,
    "location": "Hauz Khas, New Delhi",
    "distance": "7.0",
    "offer": "40% OFF up to ₹120",
    "alchohol": false,
    "open_time": 1,
    "close_time": 13
  },
  {
    "image": "fourth",
    "name": "The Darzi Bar & Kitchen",
    "rating": 3.9,
    "food_type": "Pizza",
    "price_for_two": 205,
    "location": "Cyber Hub, Gurugram",
    "distance": "2.0",
    "offer": "Flat ₹150 OFF",
    "alchohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "eleventh",
    "name": "Asper",
    "rating": 4.3,
    "food_type": "Street Food",
    "price_for_two": 118,
    "location": "Noida Sector 18",
    "distance": "5.0",
    "offer": "Flat 15% OFF",
    "alchohol": false,
    "open_time": 11,
    "close_time": 23
  },
  {
    "image": "eigth",
    "name": "The Darzi Bar & Kitchen",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 1415,
    "location": "Karol Bagh, New Delhi",
    "distance": "3.0",
    "alchohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "image": "eighteenth",
    "name": "The Immigrant Cafe",
    "rating": 4.5,
    "food_type": "Street Food",
    "price_for_two": 1054,
    "location": "Karol Bagh, New Delhi",
    "distance": "10.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 6,
    "close_time": 18
  },
  {
    "image": "fourth",
    "name": "My Bar Headquarters",
    "rating": 4.5,
    "food_type": "Biryani",
    "price_for_two": 280,
    "location": "Pitampura, New Delhi",
    "distance": "2.0",
    "offer": "Buy 1 Get 1 Free",
    "alchohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "image": "twelveth",
    "name": "24/7 Restaurant - The Lalit New Delhi",
    "rating": 4.2,
    "food_type": "Biryani",
    "price_for_two": 1363,
    "location": "Noida Sector 18",
    "distance": "3.0",
    "offer": "Buy 1 Get 1 Free",
    "alchohol": true,
    "open_time": 22,
    "close_time": 10
  },
  {
    "image": "fifteenth",
    "name": "The Darzi Bar & Kitchen",
    "rating": 4.1,
    "food_type": "Mughlai",
    "price_for_two": 943,
    "location": "Indirapuram, Ghaziabad",
    "distance": "2.0",
    "alchohol": false,
    "open_time": 11,
    "close_time": 23
  },
  {
    "image": "fourth",
    "name": "Sambar Ritual",
    "rating": 4.3,
    "food_type": "Thai",
    "price_for_two": 1651,
    "location": "Connaught Place, New Delhi",
    "distance": "7.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 7,
    "close_time": 19
  },
  {
    "image": "nineteenth",
    "name": "Deja Brew",
    "rating": 3.8,
    "food_type": "Continental",
    "price_for_two": 250,
    "location": "Sector 29, Gurugram",
    "distance": "4.0",
    "offer": "20% OFF on total bill",
    "alchohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "image": "fifteenth",
    "name": "Deja Brew",
    "rating": 4.3,
    "food_type": "Mughlai",
    "price_for_two": 2267,
    "location": "Indirapuram, Ghaziabad",
    "distance": "3.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "image": "third",
    "name": "Yeti - The Himalayan Kitchen",
    "rating": 3.9,
    "food_type": "Street Food",
    "price_for_two": 611,
    "location": "Connaught Place, New Delhi",
    "distance": "7.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 9,
    "close_time": 21
  },
  {
    "image": "seventh",
    "name": "Connaught Royale",
    "rating": 4.7,
    "food_type": "Biryani",
    "price_for_two": 822,
    "location": "Pitampura, New Delhi",
    "distance": "8.0",
    "offer": "25% OFF up to ₹200",
    "alchohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "image": "seventh",
    "name": "Burma Burma - Cyber Hub",
    "rating": 4.3,
    "food_type": "Mughlai",
    "price_for_two": 633,
    "location": "Indirapuram, Ghaziabad",
    "distance": "9.0",
    "offer": "Free Delivery",
    "alchohol": false,
    "open_time": 3,
    "close_time": 15
  },
  {
    "image": "fifteenth",
    "name": "Dum-Pukht - ITC Maurya",
    "rating": 4.1,
    "food_type": "Pizza",
    "price_for_two": 1441,
    "location": "Connaught Place, New Delhi",
    "distance": "6.0",
    "offer": "Free Delivery",
    "alchohol": false,
    "open_time": 1,
    "close_time": 13
  },
  {
    "image": "seventh",
    "name": "Deja Brew",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 1342,
    "location": "Dwarka, New Delhi",
    "distance": "1.0",
    "alchohol": false,
    "open_time": 21,
    "close_time": 9
  },
  {
    "image": "eighteenth",
    "name": "Asper",
    "rating": 3.8,
    "food_type": "Street Food",
    "price_for_two": 1837,
    "location": "Karol Bagh, New Delhi",
    "distance": "10.0",
    "offer": "35% OFF up to ₹100",
    "alchohol": true,
    "open_time": 23,
    "close_time": 11
  },
  {
    "image": "seventeenth",
    "name": "Connaught Royale",
    "rating": 4.3,
    "food_type": "Mughlai",
    "price_for_two": 2142,
    "location": "Karol Bagh, New Delhi",
    "distance": "6.0",
    "alchohol": false,
    "open_time": 14,
    "close_time": 2
  },
  {
    "image": "fourth",
    "name": "Asper",
    "rating": 3.9,
    "food_type": "Continental",
    "price_for_two": 721,
    "location": "Lajpat Nagar, New Delhi",
    "distance": "10.0",
    "offer": "Flat 20% OFF",
    "alchohol": false,
    "open_time": 3,
    "close_time": 15
  },
  {
    "image": "nineth",
    "name": "Havemore",
    "rating": 4.1,
    "food_type": "Italian",
    "price_for_two": 2228,
    "location": "Greater Kailash, New Delhi",
    "distance": "10.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "eleventh",
    "name": "The Immigrant Cafe",
    "rating": 4.2,
    "food_type": "Biryani",
    "price_for_two": 243,
    "location": "Indirapuram, Ghaziabad",
    "distance": "5.0",
    "alchohol": true,
    "open_time": 12,
    "close_time": 0
  },
  {
    "image": "thirteenth",
    "name": "Deja Brew",
    "rating": 4,
    "food_type": "North Indian",
    "price_for_two": 987,
    "location": "Rajouri Garden, New Delhi",
    "distance": "2.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "image": "fourteenth",
    "name": "Asper",
    "rating": 3.8,
    "food_type": "South Indian",
    "price_for_two": 2192,
    "location": "Indirapuram, Ghaziabad",
    "distance": "4.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "fifth",
    "name": "Kikli",
    "rating": 4.6,
    "food_type": "Pizza",
    "price_for_two": 646,
    "location": "Noida Sector 18",
    "distance": "8.0",
    "offer": "25% OFF up to ₹200",
    "alchohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "third",
    "name": "My Bar Headquarters",
    "rating": 3.9,
    "food_type": "Street Food",
    "price_for_two": 1716,
    "location": "Greater Kailash, New Delhi",
    "distance": "2.0",
    "alchohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "image": "eleventh",
    "name": "Indian Accent",
    "rating": 4.2,
    "food_type": "North Indian",
    "price_for_two": 900,
    "location": "Saket, New Delhi",
    "distance": "2.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 7,
    "close_time": 19
  },
  {
    "image": "second",
    "name": "Yeti - The Himalayan Kitchen",
    "rating": 3.8,
    "food_type": "Mughlai",
    "price_for_two": 461,
    "location": "Rajouri Garden, New Delhi",
    "distance": "5.0",
    "alchohol": false,
    "open_time": 5,
    "close_time": 17
  },
  {
    "image": "seventeenth",
    "name": "Burma Burma - Cyber Hub",
    "rating": 3.8,
    "food_type": "Fast Food",
    "price_for_two": 1289,
    "location": "Hauz Khas, New Delhi",
    "distance": "4.0",
    "offer": "Flat ₹150 OFF",
    "alchohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "image": "eighteenth",
    "name": "Connaught Royale",
    "rating": 4.1,
    "food_type": "Fast Food",
    "price_for_two": 1237,
    "location": "Indirapuram, Ghaziabad",
    "distance": "6.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 23,
    "close_time": 11
  },
  {
    "image": "eigth",
    "name": "The Immigrant Cafe",
    "rating": 4.2,
    "food_type": "Punjabi",
    "price_for_two": 1093,
    "location": "Sector 29, Gurugram",
    "distance": "4.0",
    "alchohol": false,
    "open_time": 22,
    "close_time": 10
  },
  {
    "image": "eighteenth",
    "name": "Dum-Pukht - ITC Maurya",
    "rating": 3.8,
    "food_type": "North Indian",
    "price_for_two": 147,
    "location": "Greater Kailash, New Delhi",
    "distance": "4.0",
    "offer": "40% OFF up to ₹120",
    "alchohol": false,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "sixteenth",
    "name": "Deja Brew",
    "rating": 4.5,
    "food_type": "Street Food",
    "price_for_two": 1248,
    "location": "Sector 29, Gurugram",
    "distance": "4.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "image": "fourth",
    "name": "Out Of The Box Courtyard",
    "rating": 4.3,
    "food_type": "Fast Food",
    "price_for_two": 661,
    "location": "Connaught Place, New Delhi",
    "distance": "4.0",
    "alchohol": true,
    "open_time": 18,
    "close_time": 6
  },
  {
    "image": "twentyteeth",
    "name": "The Darzi Bar & Kitchen",
    "rating": 3.8,
    "food_type": "Chinese",
    "price_for_two": 2377,
    "location": "Sector 29, Gurugram",
    "distance": "9.0",
    "offer": "Flat ₹150 OFF",
    "alchohol": false,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "twelveth",
    "name": "Moti Mahal",
    "rating": 4.6,
    "food_type": "Fast Food",
    "price_for_two": 787,
    "location": "Cyber Hub, Gurugram",
    "distance": "8.0",
    "offer": "Flat 15% OFF",
    "alchohol": true,
    "open_time": 11,
    "close_time": 23
  },
  {
    "image": "tenth",
    "name": "Out Of The Box Courtyard",
    "rating": 4.2,
    "food_type": "Japanese",
    "price_for_two": 647,
    "location": "Karol Bagh, New Delhi",
    "distance": "1.0",
    "alchohol": false,
    "open_time": 15,
    "close_time": 3
  },
  {
    "image": "seventh",
    "name": "Dum-Pukht - ITC Maurya",
    "rating": 3.9,
    "food_type": "South Indian",
    "price_for_two": 986,
    "location": "Saket, New Delhi",
    "distance": "7.0",
    "offer": "35% OFF up to ₹100",
    "alchohol": true,
    "open_time": 14,
    "close_time": 2
  },
  {
    "image": "tenth",
    "name": "The Immigrant Cafe",
    "rating": 4.5,
    "food_type": "Continental",
    "price_for_two": 1492,
    "location": "Aerocity, New Delhi",
    "distance": "1.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": true,
    "open_time": 14,
    "close_time": 2
  },
  {
    "image": "nineth",
    "name": "Connaught Royale",
    "rating": 4.3,
    "food_type": "Chinese",
    "price_for_two": 2178,
    "location": "Saket, New Delhi",
    "distance": "7.0",
    "offer": "35% OFF up to ₹100",
    "alchohol": false,
    "open_time": 20,
    "close_time": 8
  },
  {
    "image": "twentyteeth",
    "name": "My Bar Headquarters",
    "rating": 4.3,
    "food_type": "Street Food",
    "price_for_two": 848,
    "location": "Dwarka, New Delhi",
    "distance": "10.0",
    "offer": "Free Delivery",
    "alchohol": false,
    "open_time": 4,
    "close_time": 16
  },
  {
    "image": "seventh",
    "name": "Honk - Pullman New Delhi Aerocity",
    "rating": 4.7,
    "food_type": "South Indian",
    "price_for_two": 216,
    "location": "Lajpat Nagar, New Delhi",
    "distance": "6.0",
    "alchohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "image": "seventh",
    "name": "Asper",
    "rating": 4.3,
    "food_type": "Fast Food",
    "price_for_two": 1822,
    "location": "Rajouri Garden, New Delhi",
    "distance": "8.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": true,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "seventeenth",
    "name": "Moti Mahal",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 864,
    "location": "Greater Kailash, New Delhi",
    "distance": "9.0",
    "offer": "Buy 2 Get 1 Free",
    "alchohol": true,
    "open_time": 4,
    "close_time": 16
  },
  {
    "image": "fifth",
    "name": "24/7 Restaurant - The Lalit New Delhi",
    "rating": 3.8,
    "food_type": "North Indian",
    "price_for_two": 1796,
    "location": "Cyber Hub, Gurugram",
    "distance": "5.0",
    "alchohol": true,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "thirteenth",
    "name": "Out Of The Box Courtyard",
    "rating": 4.1,
    "food_type": "Japanese",
    "price_for_two": 335,
    "location": "Cyber Hub, Gurugram",
    "distance": "6.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 4,
    "close_time": 16
  },
  {
    "image": "nineth",
    "name": "The Darzi Bar & Kitchen",
    "rating": 4.2,
    "food_type": "Mexican",
    "price_for_two": 1789,
    "location": "Noida Sector 18",
    "distance": "5.0",
    "offer": "30% OFF up to ₹150",
    "alchohol": true,
    "open_time": 20,
    "close_time": 8
  },
  {
    "image": "seventeenth",
    "name": "Kikli",
    "rating": 4.3,
    "food_type": "Thai",
    "price_for_two": 1672,
    "location": "Indirapuram, Ghaziabad",
    "distance": "10.0",
    "offer": "35% OFF up to ₹100",
    "alchohol": true,
    "open_time": 18,
    "close_time": 6
  },
  {
    "image": "nineteenth",
    "name": "Yeti - The Himalayan Kitchen",
    "rating": 4.1,
    "food_type": "Continental",
    "price_for_two": 1962,
    "location": "Sector 29, Gurugram",
    "distance": "5.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 13,
    "close_time": 1
  },
  {
    "image": "sixteenth",
    "name": "Kikli",
    "rating": 4.7,
    "food_type": "Chinese",
    "price_for_two": 693,
    "location": "Aerocity, New Delhi",
    "distance": "5.0",
    "offer": "20% OFF on total bill",
    "alchohol": true,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "eleventh",
    "name": "Indian Accent",
    "rating": 4,
    "food_type": "Pizza",
    "price_for_two": 2255,
    "location": "Cyber Hub, Gurugram",
    "distance": "7.0",
    "alchohol": false,
    "open_time": 12,
    "close_time": 0
  },
  {
    "image": "eleventh",
    "name": "Indian Accent",
    "rating": 3.8,
    "food_type": "Continental",
    "price_for_two": 941,
    "location": "Karol Bagh, New Delhi",
    "distance": "10.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "eighteenth",
    "name": "Burma Burma - Cyber Hub",
    "rating": 4.7,
    "food_type": "Street Food",
    "price_for_two": 967,
    "location": "Hauz Khas, New Delhi",
    "distance": "5.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 7,
    "close_time": 19
  },
  {
    "image": "eighteenth",
    "name": "Out Of The Box Courtyard",
    "rating": 4.1,
    "food_type": "Fast Food",
    "price_for_two": 481,
    "location": "Saket, New Delhi",
    "distance": "9.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 18,
    "close_time": 6
  },
  {
    "image": "seventeenth",
    "name": "Havemore",
    "rating": 4,
    "food_type": "Fast Food",
    "price_for_two": 940,
    "location": "Saket, New Delhi",
    "distance": "2.0",
    "offer": "30% OFF up to ₹150",
    "alchohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "image": "eighteenth",
    "name": "Honk - Pullman New Delhi Aerocity",
    "rating": 4,
    "food_type": "Chinese",
    "price_for_two": 1644,
    "location": "Dwarka, New Delhi",
    "distance": "8.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 16,
    "close_time": 4
  },
  {
    "image": "third",
    "name": "Moti Mahal",
    "rating": 4.4,
    "food_type": "Street Food",
    "price_for_two": 1031,
    "location": "Saket, New Delhi",
    "distance": "1.0",
    "offer": "50% OFF on first order",
    "alchohol": true,
    "open_time": 19,
    "close_time": 7
  },
  {
    "image": "thirteenth",
    "name": "The Immigrant Cafe",
    "rating": 4.2,
    "food_type": "Italian",
    "price_for_two": 2094,
    "location": "Lajpat Nagar, New Delhi",
    "distance": "2.0",
    "offer": "Flat ₹150 OFF",
    "alchohol": true,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "nineth",
    "name": "Deja Brew",
    "rating": 4.1,
    "food_type": "Desserts",
    "price_for_two": 1841,
    "location": "Dwarka, New Delhi",
    "distance": "10.0",
    "offer": "Buy 1 Get 1 Free",
    "alchohol": true,
    "open_time": 6,
    "close_time": 18
  },
  {
    "image": "sixth",
    "name": "Honk - Pullman New Delhi Aerocity",
    "rating": 4.6,
    "food_type": "Chinese",
    "price_for_two": 618,
    "location": "Greater Kailash, New Delhi",
    "distance": "3.0",
    "alchohol": false,
    "open_time": 6,
    "close_time": 18
  },
  {
    "image": "thirteenth",
    "name": "Havemore",
    "rating": 4.6,
    "food_type": "Biryani",
    "price_for_two": 166,
    "location": "Saket, New Delhi",
    "distance": "7.0",
    "offer": "Flat 20% OFF",
    "alchohol": true,
    "open_time": 7,
    "close_time": 19
  },
  {
    "image": "eleventh",
    "name": "Yeti - The Himalayan Kitchen",
    "rating": 3.8,
    "food_type": "Italian",
    "price_for_two": 977,
    "location": "Dwarka, New Delhi",
    "distance": "7.0",
    "offer": "Flat 20% OFF",
    "alchohol": true,
    "open_time": 20,
    "close_time": 8
  },
  {
    "image": "second",
    "name": "Indian Accent",
    "rating": 4.3,
    "food_type": "Desserts",
    "price_for_two": 2276,
    "location": "Sector 29, Gurugram",
    "distance": "3.0",
    "alchohol": false,
    "open_time": 21,
    "close_time": 9
  },
  {
    "image": "tenth",
    "name": "Connaught Royale",
    "rating": 4.2,
    "food_type": "Street Food",
    "price_for_two": 158,
    "location": "Indirapuram, Ghaziabad",
    "distance": "2.0",
    "offer": "50% OFF up to ₹100",
    "alchohol": false,
    "open_time": 2,
    "close_time": 14
  },
  {
    "image": "eleventh",
    "name": "Havemore",
    "rating": 4.2,
    "food_type": "Biryani",
    "price_for_two": 2380,
    "location": "Indirapuram, Ghaziabad",
    "distance": "8.0",
    "offer": "Buy 2 Get 1 Free",
    "alchohol": false,
    "open_time": 3,
    "close_time": 15
  },
  {
    "image": "thirteenth",
    "name": "Honk - Pullman New Delhi Aerocity",
    "rating": 4.2,
    "food_type": "Thai",
    "price_for_two": 2362,
    "location": "Pitampura, New Delhi",
    "distance": "5.0",
    "offer": "25% OFF up to ₹200",
    "alchohol": false,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "fourth",
    "name": "Sambar Ritual",
    "rating": 4.6,
    "food_type": "Desserts",
    "price_for_two": 255,
    "location": "Noida Sector 18",
    "distance": "4.0",
    "offer": "Flat 15% OFF",
    "alchohol": true,
    "open_time": 6,
    "close_time": 18
  },
  {
    "image": "nineth",
    "name": "My Bar Headquarters",
    "rating": 4.4,
    "food_type": "Italian",
    "price_for_two": 532,
    "location": "Sector 29, Gurugram",
    "distance": "7.0",
    "offer": "Free Delivery",
    "alchohol": true,
    "open_time": 2,
    "close_time": 14
  },
  {
    "image": "first",
    "name": "Deja Brew",
    "rating": 4.1,
    "food_type": "Mughlai",
    "price_for_two": 202,
    "location": "Indirapuram, Ghaziabad",
    "distance": "7.0",
    "offer": "50% OFF on first order",
    "alchohol": false,
    "open_time": 12,
    "close_time": 0
  },
  {
    "image": "fifteenth",
    "name": "Unico",
    "rating": 4.5,
    "food_type": "Biryani",
    "price_for_two": 2030,
    "location": "Greater Kailash, New Delhi",
    "distance": "7.0",
    "offer": "Flat ₹100 OFF",
    "alchohol": false,
    "open_time": 8,
    "close_time": 20
  },
  {
    "image": "twelveth",
    "name": "Forest Table",
    "rating": 4.2,
    "food_type": "Continental",
    "price_for_two": 1066,
    "location": "Pitampura, New Delhi",
    "distance": "5.0",
    "offer": "25% OFF up to ₹200",
    "alchohol": false,
    "open_time": 10,
    "close_time": 22
  },
  {
    "image": "sixteenth",
    "name": "Honk - Pullman New Delhi Aerocity",
    "rating": 4.1,
    "food_type": "Mexican",
    "price_for_two": 1096,
    "location": "Hauz Khas, New Delhi",
    "distance": "10.0",
    "offer": "Buy 2 Get 1 Free",
    "alchohol": false,
    "open_time": 0,
    "close_time": 12
  },
  {
    "image": "first",
    "name": "Yeti - The Himalayan Kitchen",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 1004,
    "location": "Cyber Hub, Gurugram",
    "distance": "1.0",
    "offer": "60% OFF up to ₹150",
    "alchohol": false,
    "open_time": 0,
    "close_time": 15
  },
  {
    "image": "nineteenth",
    "name": "Cafe Connaught ClubHouse",
    "rating": 3.9,
    "food_type": "South Indian",
    "price_for_two": 2450,
    "location": "Indirapuram, Ghaziabad",
    "distance": "4.0",
    "offer": "Buy 1 Get 1 Free",
    "alchohol": false,
    "open_time": 2,
    "close_time": 14
  }
]
const root=document.getElementById("root")

function getrestaurent(restaurents)
{
  restaurents.forEach(restaurent => {
  // card create then image,card_content
const card=  document.createElement('div')
card.classList.add('card')

const imgg=document.createElement('div')
imgg.classList.add('imgg')

  const image=document.createElement('img')
image.classList.add('img')
image.src=`image/${restaurent.image}.avif`
const offer1=document.createElement('p')
if(restaurent.offer)
{
  offer1.classList.add('offerr')
offer1.textContent=restaurent.offer
}
imgg.appendChild(image)
imgg.appendChild(offer1)


// header me two part hai
const card_content=document.createElement('div')
  card_content.classList.add('card-content')

const card_header=document.createElement('div')
card_header.classList.add('card-header')
const h3=document.createElement('h3')
h3.textContent=restaurent.name
const rate=document.createElement('span')
rate.textContent=restaurent.rating+"★"
rate.classList.add('rating')
card_header.appendChild(h3)
card_header.appendChild(rate)

// footer me bhi two paart hai
const card_footer=document.createElement('div')  // creation of div which contains food name and price
card_footer.classList.add('card-footer')
const food=document.createElement('span')
food.textContent=restaurent.food_type
const price=document.createElement('span')
price.textContent= " ₹ " +restaurent.price_for_two
card_footer.appendChild(food)
card_footer.appendChild(price)

// location me bhi two pat hai
const card_location=document.createElement('div')
card_location.classList.add('card-location')
const location=document.createElement('span')
location.textContent=restaurent.location
const distance=document.createElement('span')
distance.textContent=restaurent.distance +" KM"
card_location.appendChild(location)
card_location.appendChild(distance)

// card content vale div ke andr card header footer and location honge yhi main div hai
card_content.appendChild(card_header)
card_content.appendChild(card_footer)
card_content.appendChild(card_location)

// card vale div ke andr hi image and card content vala div hai


card.appendChild(imgg)
card.appendChild(card_content)

root.appendChild(card)
card.draggable='true'
 });
}
getrestaurent(restaurents)

// ALCOHOL SERVE
const alc=document.getElementById("alcohol")
const pointer1=()=>{
const result=  restaurents.filter((num)=> num.alchohol )// agr num=num.alcohol true hoga tb 
document.getElementById('root').innerHTML=" " // phle 100 sare html content ki khali kr do phir alc. serve vale ko print krao nhi to pera 100+alc. serve vala bhi print ho jayega
getrestaurent(result)// fir isko getrestaurent fumction se pass kr denge
}
alc.addEventListener('click',pointer1)




// Rating
const rates=document.getElementById('Rating')
rates.addEventListener('click',()=>{
 const result= restaurents.filter((num)=>num.rating>4.5)
  document.getElementById('root').innerHTML=" " 
  getrestaurent(result)
})

//Filter


  const deep= document.getElementsByClassName("deep")
const filter=document.getElementById("Filter")
const pointer2=()=>{

document.getElementById("popup").classList.toggle("hidden")
if(popup.classList.contains("hidden"))
<<<<<<< HEAD
  { document.body.style.overflow= "auto";
=======
  {
>>>>>>> 52dd186c0e3b3f30ed9c3070ee68b7559ca0c992
    root.style.opacity=1
       alc.addEventListener('click',pointer1)
        menu.addEventListener('click',pointer3)
        login.addEventListener('click',pointer4)
  } 
  else{
<<<<<<< HEAD
   document.body.style.overflow= "hidden";
=======
 
>>>>>>> 52dd186c0e3b3f30ed9c3070ee68b7559ca0c992
    root.style.opacity=.1
       alc.removeEventListener('click',pointer1)
        menu.removeEventListener('click',pointer3)
        login.removeEventListener('click',pointer4)
  } // classlist se ye hidden vala class remove kr do
  
 document.getElementById("popup").style.zIndex=9999
  // isse root thoda blurr ho jayega jb filter pr click krenege
}
filter.addEventListener('click',pointer2)

const pointer5=()=>{
<<<<<<< HEAD
  document.body.style.overflow= "auto";
=======
>>>>>>> 52dd186c0e3b3f30ed9c3070ee68b7559ca0c992
  const element=  document.querySelector('input[name="option"]:checked')
  
// attribute ke name pr select krna jb checked ho

if(!element)
{
   document.getElementById("root").style.opacity=0.1
document.getElementById("pank").classList.remove("moh")
return
}

if(element)
{
  const answer=element.value
  document.getElementById("root").style.opacity=1
    document.getElementById("popup").classList.add("hidden")
  if(answer=="rating"){
  restaurents.sort((a,b)=>b.rating-a.rating)  //descending me sort hota hai
}
else if(answer=="hightolow"){
  restaurents.sort((a,b)=>b.price_for_two-a.price_for_two)// ascending me hoga
}
else if(answer==="costlowtohigh"){
  restaurents.sort((a,b)=>a.price_for_two-b.price_for_two)
}
else if(answer==="distance")
{
  restaurents.sort((a,b)=>a.distance-b.distance)
}
document.getElementById("root").innerHTML=" "
getrestaurent(restaurents)
document.getElementById("popup").classList.add("hidden")
document.getElementById("pank").classList.add("moh")
}
 menu.addEventListener('click',pointer3)
          alc.addEventListener('click',pointer1)
         filter.addEventListener('click',pointer2)
         login.addEventListener('click',pointer4)
<<<<<<< HEAD
         
=======
>>>>>>> 52dd186c0e3b3f30ed9c3070ee68b7559ca0c992
}
document.getElementById("applyfilter").addEventListener('click',pointer5)



const pointer6=()=>{
<<<<<<< HEAD
  document.body.style.overflow= "auto";
=======
>>>>>>> 52dd186c0e3b3f30ed9c3070ee68b7559ca0c992
  document.getElementById("popup").classList.add("hidden")
 document.getElementById("root").style.opacity=1
  menu.addEventListener('click',pointer3)
          alc.addEventListener('click',pointer1)
         filter.addEventListener('click',pointer2)
         login.addEventListener('click',pointer4)
}
document.getElementById("closefilter").addEventListener('click',pointer6)

// Offer

const offer=document.getElementById("Offers")
offer.addEventListener('click',()=>{
  const result=restaurents.filter((num)=>num.offer)
document.getElementById("root").innerHTML=" "
getrestaurent(result)
})

// OPEN RESTAURENT
const time=document.getElementById("open")
time.addEventListener('click',()=>{
 const now = new Date();
let hours = Math.floor((now.getHours()) % 12) || 12;
 const result= restaurents.filter((num)=>num.open_time<=hours && hours<num.close_time)
document.getElementById("root").innerHTML=" "
getrestaurent(result)
})


  const menu=document.getElementById("menu-icon")
 const pointer3=()=>{
  document.getElementById("side").classList.toggle("sides")
    if (side.classList.contains("sides")) {
        root.style.opacity = 1;
        alc.addEventListener('click',pointer1)
         filter.addEventListener('click',pointer2)
         login.addEventListener('click',pointer4)
    } else {
        root.style.opacity = 0.1;
         alc.removeEventListener('click',pointer1)
         filter.removeEventListener('click',pointer2)
         login.removeEventListener('click',pointer4)
    }
   
}
menu.addEventListener('click',pointer3)
 

const login=document.getElementById("logg")
const pointer4=()=>{
  document.getElementById("validd").classList.toggle("valid")
  if(validd.classList.contains("valid"))
  {
    root.style.opacity=1
    alc.addEventListener('click',pointer1)
         filter.addEventListener('click',pointer2)
          menu.addEventListener('click',pointer3)
          alc.addEventListener('click',pointer1)
        
    
  }
  else{
    root.style.opacity=0.1
    alc.removeEventListener('click',pointer1)
         filter.removeEventListener('click',pointer2)
          menu.removeEventListener('click',pointer3)
  }
}
login.addEventListener('click',pointer4)
 



// NAME PASSWORD VALIDATION


const form1=document.getElementById("loginform")
const pointer7=(event)=>{
  event.preventDefault();
  const name=document.getElementById("name").value
  const password=document.getElementById("password").value
  const email=document.getElementById("email").value
  const error=document.getElementById("error")
  const paserror=document.getElementById("paserror")
  let valid=true
 
 let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

 if(!emailPattern.test(email))
{
  alert("Enter your correct email")
 valid=false;
}

  if(name==="")
  {
  error.textContent="Name is required"
   valid=false;
  }
 else if (!/^[A-Za-z ]+$/.test(name)) 
 {
   error.textContent="Only alphabet use";
   valid=false
 }
else{
  error.textContent="";
}

//password

    if (password.length <4) {
      paserror.innerText ="★ Password must contain at least 4 characters";
        valid = false;
    }
    else if (!/[A-Z]/.test(password)) {
      paserror.innerText =
        " ★ At least one uppercase letter required";
        valid = false;
    }
    else if (!/[a-z]/.test(password)) {
        paserror.innerText =
        "★ At least one lowercase letter required";
        valid = false;
    }
    else if (!/[0-9]/.test(password)) {
       paserror.innerText =
        "★ At least one number required";
        valid = false;
    }
    else if (!/[^A-Za-z0-9]/.test(password)) {
        paserror.innerText =
        "★ At least one special character required";
        valid = false;
    }
    else {
        paserror.innerText = "";
    }

    if(valid)
    {
      alert("Submission successfully !")
      document.getElementById("validation").style.display="none"
      document.getElementById("root").style.display="block"
       document.getElementById("root").style.display="flex"
      document.getElementById("root").style.opacity=1
     
    }
     login.addEventListener('click',pointer4)
 alc.addEventListener('click',pointer1)
         filter.addEventListener('click',pointer2)
          menu.addEventListener('click',pointer3)
         
}
form1.addEventListener('submit',pointer7)




