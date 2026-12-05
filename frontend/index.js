const users=[
    {
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },
    {
        "name":"Jane Doe",
        "image":"jane.png",
        "gender":"Female" 
    },
]
var curid=0;
function toggleUser(){
    if(curid==0) curid=1;
    else curid=0;
    const UserName=document.getElementById("user-name");
    UserName.innerText = users[curid].name;
    const UserImage=document.getElementById("user-img");
    UserImage.src=users[curid].image;
    const UserGender=document.getElementById("user-gender");
    UserGender.innerText=users[curid].gender;
}
function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userName=document.getElementById("user-name");
        userName.innerText=data.results[0].name.first + " " + data.results[0].name.last;
        const userImage=document.getElementById("user-img");
        userImage.src=data.results[0].picture.medium;
        const userGender=document.getElementById("user-gender");
        userGender.innerText=data.results[0].gender;
    })

}
