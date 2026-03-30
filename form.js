let formvalidate=()=>{
    let name= document.querySelector("#name").value
    let errname=document.querySelector("errname")
    if(name==""){
        errname.innerHTML="please enter your name"
    return false
    }
    else if(name=""){
        errnum.innerHTML="please enter your name"
        return false
    }
    let number= document.querySelector("#num").value
    let errnum=document.querySelector("errname")
    if(number==""){
        errname.innerHTML="please enter your num"
    return false
    }
    else if(number=""){
        errnum.innerHTML="please enter your number"
        return false
    }
    let email= document.querySelector("#email").value
    let errmail=document.querySelector("errname")
    if(name==""){
        errname.innerHTML="please enter your email"
    return false
    }
    else if(email=""){
        errnum.innerHTML="please enter your email"
        return false
    }
    let password= document.querySelector("#password").value
    let errpass=document.querySelector("errpass")
    if(name==""){
        errname.innerHTML="please enter your password"
    return false
    }
    else if(password=""){
        errnum.innerHTML="please enter your password"
        return false
    }
    else if(password=""){
        errnum.innerHTML="please enter your password"
        return false
    }
    let confirmpass= document.querySelector("confirmpass").value
    let errconfirmpass=document.querySelector("errcomfirmpass")
    if(course===""){
        errname.innerHTML="please enter your confirmed password"
    return false
    }
    else if(number===!""){
        errnum.innerHTML="password is not matched"
        return false
    }

}
