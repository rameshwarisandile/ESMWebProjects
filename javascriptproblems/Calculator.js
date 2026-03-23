function calculator(a,b,operation){
    if(operation === "add"){
        return a+b
    }
    else if(operation === "subtract"){
        return a-b
    }
    else if(operation === "multiply"){
        return a*b
    }
    else if(operation === "divide"){
        return a/b

    }
    else{
        return "Invalid operation please check"
    }
}
console.log(calculator(14,9, "add"))
console.log(calculator(10,5, "subtract"))
console.log(calculator(12,3, "multiply"))
console.log(calculator(19,5, "divide"))
