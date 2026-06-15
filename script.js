function book(){

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    if(!name || !phone){
        alert("لطفاً اطلاعات را کامل وارد کنید");
        return;
    }

    let message =
`💈 رزرو نوبت جدید:
نام: ${name}
شماره: ${phone}`;

    let url = "https://t.me/USERNAME?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}