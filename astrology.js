// based on month
const zodiacSigns = [
  "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
  "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
];
// based on date
const compliments = [
  "You have a naturally positive and energetic personality.",
  "You are caring, loyal, and easy to trust.",
  "Your curiosity makes you interesting and intelligent.",
  "You have a warm heart and make people feel comfortable.",
  "You have a confident personality that attracts attention.",
  "You are thoughtful and always notice the little things.",
  "You bring balance and peace wherever you go.",
  "You have a strong and mysterious personality.",
  "Your adventurous spirit makes life exciting.",
  "You are determined and capable of achieving your goals.",
  "Your creativity helps you see things differently.",
  "You have a kind heart and a beautiful imagination.",
  "You are naturally good at understanding people.",
  "Your positive energy can brighten someone’s day.",
  "You have a strong personality and great inner confidence.",
  "You are dependable and someone others can count on.",
  "Your communication skills make you naturally charming.",
  "You have a unique ability to stay calm in difficult situations.",
  "Your ambition can take you much further than you imagine.",
  "You are naturally supportive and protective of people you care about.",
  "Your intelligence and creativity make you stand out.",
  "You have a peaceful personality with strong inner strength.",
  "Your determination helps you overcome challenges.",
  "You are naturally inspiring and motivate people around you.",
  "Your honesty and loyalty make you a valuable friend.",
  "You have a creative mind full of wonderful ideas.",
  "Your kindness is one of your greatest strengths.",
  "You have the courage to follow your own path.",
  "Your personality combines confidence with a caring heart.",
  "You have great potential to turn your dreams into reality.",
  "You bring a special energy that makes you unforgettable."
];

//
const victimCompliments = [
  "You always do good for others, but rarely receive the same kindness in return.",
  "You care deeply about people who sometimes don't care about you the same way.",
  "You are always there for others, even when nobody is there for you.",
  "You forgive people easily, even when they don't deserve another chance.",
  "You give people your best, but often receive less than you give.",
  "You put others before yourself and sometimes forget your own happiness.",
  "You trust people with a pure heart, but they don't always value that trust.",
  "You help everyone solve their problems while quietly dealing with your own.",
  "You expect the best from people, even after they have disappointed you.",
  "You stay loyal to people who may not always deserve your loyalty.",
  "You make people feel important, yet sometimes feel invisible yourself.",
  "You understand everyone's feelings, but few people truly understand yours.",
  "You give second chances because your heart is kinder than your experiences.",
  "You hide your pain behind a smile so that others don't have to worry.",
  "You often give more love than you receive.",
  "You remember the little things about people, while they sometimes forget yours.",
  "You are willing to sacrifice your comfort to make someone else happy.",
  "You keep helping people even after they have taken your kindness for granted.",
  "You rarely ask for anything, but secretly wish someone would care for you the same way.",
  "Your biggest strength is your kindness, but sometimes people mistake it for weakness."
];

const recommendations = [
  "Feed a street dog today.",
  "Help someone without expecting anything back.",
  "Drink more water today.",
  "Call someone you haven't talked to in a while.",
  "Take a walk and enjoy some fresh air.",
  "Avoid unnecessary arguments today.",
  "Give someone a genuine compliment.",
  "Spend some time away from your phone.",
  "Try something new today.",
  "Keep your promises, even the small ones.",
  "Donate something you no longer need.",
  "Make someone laugh today.",
  "Spend time with your family.",
  "Listen to music that makes you happy.",
  "Clean your room and clear your mind.",
  "Be kind to animals whenever you can.",
  "Take a break when you feel overwhelmed.",
  "Don't overthink things you cannot control.",
  "Do one thing today that makes you proud.",
  "Spread positivity wherever you go."
];

const futurePredictions = [
  "You have the potential to become a crorepati through smart decisions and consistent effort.",
  "A major financial opportunity may appear in your future.",
  "Your hard work could lead you toward a luxurious and successful life.",
  "You may achieve financial independence earlier than you expect.",
  "A successful business idea could change your financial future.",
  "Your career has the potential to bring you wealth and recognition.",
  "You may experience a significant improvement in your financial situation.",
  "Your determination could turn your biggest dream into reality.",
  "You may become highly successful by taking calculated risks.",
  "A new opportunity may open the door to greater wealth.",
  "Your future shows potential for strong career growth and financial stability.",
  "You could build multiple sources of income in the coming years.",
  "Your creativity may become an important source of success and wealth.",
  "You may achieve a comfortable and luxurious lifestyle through persistence.",
  "A major achievement could bring both money and recognition into your life.",
  "Your patience and discipline may eventually lead to impressive financial success.",
  "You have the potential to turn a small opportunity into something very valuable.",
  "Your future may bring unexpected financial rewards.",
  "You could reach a point where money becomes less of a worry for you.",
  "Your biggest financial success may come when you trust your abilities and stay consistent."
];
const personality = [
  "You are emotionally strong, but you rarely show how deeply things affect you.",
  "You trust people slowly, but once you trust someone, you give your best.",
  "You have a calm personality, but your mind is always full of thoughts.",
  "You prefer a small circle of genuine people over a crowd of fake friends.",
  "You often notice small details that other people tend to ignore.",
  "You are independent by nature and dislike being controlled by others.",
  "You forgive easily, but forgetting how someone treated you is difficult.",
  "You have big dreams, even when you do not talk about them openly.",
  "You can make people laugh even when you are dealing with your own problems.",
  "You overthink conversations, especially when someone's behavior suddenly changes.",
  "You value loyalty more than expensive gifts or sweet words.",
  "You sometimes distance yourself from people when you feel emotionally exhausted.",
  "You are ambitious, but you prefer to achieve success quietly.",
  "You can sense changes in people's moods, even when they say nothing.",
  "You want to be understood without having to explain every little thing.",
  "You are naturally curious and enjoy discovering new ideas and experiences.",
  "You may look confident outside while questioning yourself on the inside.",
  "You dislike unnecessary drama and prefer honest, direct communication.",
  "You become deeply attached to people who make you feel safe and valued.",
  "You are patient with others but can be surprisingly hard on yourself.",
  "You learn from your mistakes, although some lessons take time to accept.",
  "You appreciate appreciation, even if you pretend that it does not matter.",
  "You prefer meaningful conversations over superficial small talk.",
  "You sometimes hide your sadness behind silence rather than explaining it.",
  "You are adaptable, but sudden changes can make you uncomfortable at first.",
  "You work best when you have the freedom to follow your own approach.",
  "You remember how people make you feel more than the exact words they say.",
  "You have a practical side that helps balance your emotional decisions.",
  "You need personal space to recharge after spending too much time with others.",
  "Your confidence grows when your efforts are recognized and your goals become clear."
];

const love = [
  "Love may enter your life when you stop forcing a connection and start choosing people who genuinely value you.",

  "If you are single right now, it does not mean you will remain alone. A meaningful relationship can begin when you least expect it.",

  "Someone may already have feelings for you but struggle to express them. Look at their consistent actions rather than guessing their thoughts.",

  "If you are waiting for someone to come back, ask yourself whether you miss the person or the memories you created together.",

  "Your love life may take longer to settle because you are learning the difference between attraction and genuine compatibility.",

  "You may experience a one-sided connection, but it can teach you what you truly need from a future partner.",

  "A new relationship may develop through your friends, studies, workplace, or an ordinary conversation that gradually becomes meaningful.",

  "If your heart has been broken before, you may find it difficult to trust again. The right relationship should make trust feel safer, not more confusing.",

  "You may meet someone who feels different from your usual type. Give yourself time to understand their character before making assumptions.",

  "If you are already in a relationship, an honest conversation about expectations may bring you closer than any romantic gesture.",

  "You may wonder whether your current partner is your life partner. Pay attention to respect, shared values, and how you handle disagreements together.",

  "If you have never experienced true love, do not assume that you are destined to be alone. Your relationship journey is not a race.",

  "Someone from your past may cross your mind again, but remembering them does not necessarily mean you should return to the relationship.",

  "Your chances of building lasting love improve when you stop accepting mixed signals as proof of affection.",

  "You may feel ready for commitment while the other person is uncertain. Be honest about your needs instead of waiting indefinitely.",

  "A relationship that begins as friendship may grow into something deeper when both people communicate their feelings openly.",

  "If family expectations make your love life complicated, patience and clear communication may help you understand your options.",

  "You may be afraid that your age or current circumstances are making you late for love. There is no single timeline for finding a compatible partner.",

  "The person who is right for you will not necessarily be perfect, but they should be willing to communicate, respect your boundaries, and make consistent efforts.",

  "Your love future is not fixed by a prediction. The people you choose, the boundaries you maintain, and the way you communicate all influence the relationships you build."
];
const career = [
  "You are ambitious by nature, but your biggest growth comes when you stay consistent with your goals.",
  "You perform best in an environment where your ideas and efforts are valued.",
  "You may take time to choose your career path because you want your work to have meaning.",
  "Your ability to learn from mistakes can become one of your greatest professional strengths.",
  "You prefer earning success through your own efforts rather than depending on others.",
  "You have the potential to become a good leader when you learn to trust your decisions.",
  "You may sometimes compare your progress with others, but your journey has its own pace.",
  "Your career growth can improve when you focus on developing practical skills alongside knowledge.",
  "You are likely to value job security, but personal growth also matters to you.",
  "You may discover your strongest talents through experiences outside your comfort zone.",
  "You work more confidently when your goals are clear and your progress is measurable.",
  "Networking and building genuine professional relationships can open new opportunities for you.",
  "You may have creative ideas but need confidence to present them openly.",
  "Your patience can become a major advantage when working toward long-term goals.",
  "You may feel uncertain during career changes, but careful planning can help you adapt.",
  "You are capable of handling responsibility when you balance confidence with discipline.",
  "You may be drawn toward independent work, especially when you have freedom to make decisions.",
  "Your biggest professional challenge may be staying focused when results take longer than expected.",
  "You can improve your career prospects by accepting constructive feedback instead of taking it personally.",
  "Your long-term success will depend more on consistent effort, useful skills, and smart decisions than on luck alone."
];
const color=['red','green','orange','black','blue','brown','chocolate','darksalmon','grey','maroon','orangered']
// const zodiacgrid=['0','1','2','3','4','5','6','7','8','9','10','11']
// console.log(zodiac)
//const don=document.querySelectorAll('.zcard')
const form=document.getElementById('astroform')
const printer=(event)=>{
    event.preventDefault()
//  console.log(`sbmitted`)
 
 
  
  const deep=document.getElementsByClassName('card')

 const name=document.getElementById('name').value;
 const surname=document.getElementById('surname').value;
 const date=Number(document.getElementById('date').value);
 const month=Number(document.getElementById('month').value);

 
 
 const year=Number(document.getElementById('year').value);
 console.log(name,surname,date,month,year)
 const don=document.getElementsByClassName('zcard')
 const result=document.getElementById('result2')
 const message0=`Hello ${name} ${surname}`
 const message1= `Your Zodiac sign is ${zodiacSigns[month-1]}`
 const message2=compliments[date-1]
 const message3=victimCompliments[Math.floor(Math.random())*20]
 const message4=futurePredictions[(name.length*surname.length*month)%30]
 const message5=recommendations[(date*month*year)%20]
// result.innerHTML=` ${message0} ${message1} ${message2} ${message3} Your future predection is : ${message4}.Recommendation is : ${message5}`
// set time out se hm result ko kuchh time bad print kra skte hai
result.style.display="none"
setTimeout(() => {
  result.innerHTML=` ${message0} ${message1} ${message2} ${message3} Your future predection is : ${message4}.Recommendation is : ${message5}`
    result.style.display = "block";
    const sign=document.getElementById("sign")
   sign.innerHTML=`${zodiacSigns[month-1]}`
  const person=document.getElementById("personality")
  const d=Math.floor((Math.random())*25)
  person.innerHTML= `${personality[d]}`+`${personality[d+1]}`
  const signdate=document.getElementById("signDate")
 signdate.innerHTML=`Date :`+ new Date().toLocaleDateString()
 const love1=document.getElementById("love")
 const de=Math.floor((Math.random())*15)
 love1.innerHTML=`${love[de]}`+`${love[de+1]}`
 const luckcol=document.getElementById("luckyColor")
 luckcol.innerHTML=`${color[Math.floor(Math.random()*10)]}`
 luckcol.style.color=color[Math.floor(Math.random()*10)]
 const lucknum=document.getElementById("luckyNumber")
 lucknum.innerHTML=Math.floor((Math.random())*100)
 const career=document.getElementById("career")
  const d1=Math.floor((Math.random())*20)
  career.innerHTML= `${personality[d1]}`+`${personality[d1+1]}`
}, 3500);
result.style.fontSize=`20px`
result.style.letterSpacing=`1.2px`
const z=`${color[Math.floor(Math.random()*11)]}`

result.style.backgroundColor=z
for(let i=0;i<6;i++)
    {
       deep[i].style.backgroundColor=z}
result.style.padding=`20px`
result.style.border='2px red solid'
result.style.borderRadius='10px'
result.style.marginTop=`10px`
form.removeEventListener('submit',printer)
   for(let i=0;i<12;i++)
   {
    if(zodiacSigns[month-1]===don[i].id)
    {
      don[i].style.backgroundColor=z
      form.removeEventListener('submit',printer)
    }
   }
   
}
form.addEventListener('submit',printer)   // yh main tha isko hmesha last me hi likhna hai