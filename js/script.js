function CheckData() {
    const uname = document.getElementById("uname").value.trim();
    const org = document.getElementById("org").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    if (uname.length === 0) {
        alert("Пожалуйста, заполните имя!");
        return;
    }

    if (email.length === 0) {
        alert("Пожалуйста, заполните e-mail!");
        return;
    }

    const emailPattern = /^[\w\.\-]+@[\w\.\-]+\.[A-Za-z]{2,6}$/;
    if (!emailPattern.test(email)) {
        alert("Неверный формат e-mail!");
        return;
    }

    const phonePattern = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
    if (phone.length > 0 && !phonePattern.test(phone)) {
        alert("Неверный формат телефона!");
        return;
    }

    const ans = confirm("Вы уверены, что хотите отправить введенные данные?");
    if (ans) {
        document.getElementById("regForm").submit();
    }
}
