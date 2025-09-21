// const info="This is Rafin Noor. I am a CS student.";
// const age= 20;
// const value= true;

// console.log(name_arr.length);
// console.log(name_arr[0]);
// console.log(name_arr[1]);
// console.log(name_arr[2]);
// const aboutme= {
//     name: "Rafin",
//     age: 21,
//     gender: "Male",
//     department: "Computer Science And Engineering"
// };
// console.log(info)
// console.log(age)
// console.log(value)
// console.log(name_arr)
// console.log(aboutme.name);
// console.log(aboutme.age);
// console.log(aboutme.gender);
// console.log(aboutme.department);


function handlecontact(event){
    event.preventDefault();
    const show_name= event.target.name.value;
    const show_email= event.target.email.value;
    const show_message= event.target.message.value;
    // console.log(show_name);
    // console.log(show_email);
    // console.log(show_message);

    const showtext= document.getElementById("show_the_text");

    const name_form= document.createElement("p");
    name_form.innerText=`Your Name: ${show_name}`;
    // console.log(name_form);

    const email_form= document.createElement("p");
    email_form.innerText=`Your Email: ${show_email}`;
    // console.log(email_form);

    const message_form= document.createElement("p");
    message_form.innerText=`Your Email: ${show_message}`;
    // console.log(message_form);

    showtext.appendChild(name_form);
    showtext.appendChild(email_form);
    showtext.appendChild(message_form);

}



const image_arr = [
    {
      url: "./image/project/image_3.png"
    },

    {
        url: "./image/project/image_4.png"
    },

    {
        url: "./image/project/image_5.png"
    },

    {
        url: "./image/project/image_6.png"
    },

];

function handle_show_project(){
    const projects_container = document.getElementById("my_projects");
    // console.log("click",projects_container);
    for (const element of image_arr) {
        const projectimagediv = document.createElement("div");
        projectimagediv.classList.add("project");
        projectimagediv.innerHTML = `<img src="${element.url}" alt="" >`;
        console.log(projectimagediv);
        projects_container.appendChild(projectimagediv);
    }
}



// console.log(image_arr);
// console.log(image_arr.length);
// const first_url = image_arr[0];
// console.log(first_url.url);


// for (let index=0; index<image_arr.length; index++){
//     console.log(image_arr[index]);
//     const urls=image_arr[index];
//     console.log(urls.url);
// }

// for (const element of image_arr){
//     console.log(element.url);
// }


