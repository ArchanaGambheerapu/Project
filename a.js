    function validateform(){
        let gmail=document.getElementById("gmail").value;
        let gmailpattern= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!gmailpattern.test(gmail)){
            alert("please enter the correct email format");
            return false;
        }
    


        let mob_numb=document.getElementById("mob_numb").value;
        let mob_numbpattern=/^[0-9]{10}$/;
        if(!mob_numbpattern.test(mob_numb)){
            alert("please enter the 10 digits only");
            return false;
        }
          window.location.href = "login.html";
        return false;
    }

    

