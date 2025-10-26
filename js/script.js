// function info (name,age ){
//   console.log("My name is" + "" + name + "" + "" + "My age is"  +  age);
// }

// info(" Nayeem", 21)
// info(" Forhad", 21)

// const team = [ "KRX" , "RBT" , "ACID"]
// for (let i = 0; i < team.length; i++) {
//   console.log(team[i]) ;
  
// }

 const heading = document.querySelector ( "h1")
 const button = document.querySelector ("button")

 button.addEventListener ( "click", function (){
     heading.style.color = "red "  
     heading.style.background = "teal"  
      heading.style.fontSize = "100px"         

 });

 button.addEventListener( "click" , ()=> {
     heading.innerText = "Tronzer"
 } )

   let coloor = document.querySelector ("h1")
   let black = document.querySelector ( ".black")
  let red = document.querySelector( ".red")
  let  green = document.querySelector( ".green")

  red.addEventListener( "click", () => {
    document.body.style.background ="red"
    coloor.style.color = " White"
  });

  green.addEventListener( "click", () => {
    document.body.style.background ="green"
  });

  black.addEventListener( "click", () => {
    document.body.style.background ="black"
    coloor.style.color = " Blue"
  });

