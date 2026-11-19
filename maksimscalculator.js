function calculator (a, b, operator){
    if (typeof a != "number" || typeof b != "number"){
        return("Invalid operator");
    }


 if (operator == "+"){
    return a+b;
}
else if (operator == "-"){
    return a-b;
}
else if (operator == "*"){
    return a*b;
}
else if (operator == "/"){
    if (b == 0){
        return("Can't be devided by zero")
    }
    else {
        return a/b;
    }
}
}


console.log(calculator(3, 5, "+"));
console.log(calculator(4, 7, "-"));
console.log(calculator(2, 3, "*"));
console.log(calculator(3, 0, "/"));
console.log(calculator(6, 2, "/"));




