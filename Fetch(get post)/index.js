// async function getInfo() {
//     const data = await fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits')
//         .then(response => response.json())
//         .then(commits => commits);
//     console.log(data);

//     await data.forEach((element) => {
//         console.log(element.commit.author.email);

//     });

// }



async function getCar() {
    const response = await fetch('https://api.cars-base.ru/marks?pageSize=5&fields=id%2Cname%2Ccyrillic_name&sort_by=name&token=test');
    const result = await response.json();
  
    result.data.forEach((car) => {
      console.log(car.name);
    });
  }
  
  getCar();
  