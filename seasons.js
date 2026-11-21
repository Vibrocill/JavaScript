function getSeason (month, temperature){
    if (typeof month != "number" || typeof temperature != "number"){
        return ("Invalid data type");
    }
    else if (month > 12 || month < 1){
        return ("Invalid season");
    }

if (month == 12 || month == 1 || month == 2 && temperature <= 5){
    return ("It's winter");
}

else if (month == 3 || month == 4 || month == 5 && temperature < 20){
    return ("It's spring");
}

else if (month == 6 || month == 7 || month == 8 && temperature > 20){
    return ("It's summer");
}

else if (month == 9 || month == 10 || month == 11 && 5 <= temperature <= 20){
    return ("It's autumn");
}
}

console.log(getSeason(12, 3));
console.log(getSeason(3, 18));
console.log(getSeason(8, 21));
console.log(getSeason(9, 15));
console.log(getSeason(13, 6));
console.log(getSeason("a", 6));