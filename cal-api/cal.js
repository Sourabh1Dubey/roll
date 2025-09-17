const express = require('express');
const app = express();

function factorial(num){
    var f=1;
    for(let i=1;i<=num;i++){
        f = f*i;
    }
    return f;
}

function isPrime(num){
    for(let i=2;i<num;i++){
        if(num%i==0) return false;
    }
    return true;
}

app.get("/factorial/:num",(req,res) =>{
    const num = parseInt(req.params.num);
    res.status(200).json({number : num, factorial : factorial(num)});
});

app.get("/prime/:num",(req,res) =>{
    const num = parseInt(req.params.num);
    res.status(200).json({number : num, isPrime : isPrime(num)});
});

const PORT = 3000;
app.listen(PORT,() =>{
    console.log(`Server is running at address http://localhost:${PORT}`);
});