"use strict";

function getValues()
{
    const minRange = -50
    const maxRange = 50

    const xValues = [];
    const yValues = [];

    let rawStep = (Math.abs(minRange) + maxRange) / grapthRes;
    let step = Math.round(rawStep * 100) / 100;
    for(let i = minRange; i < maxRange+step; i += step)
    {
        xValues.push(Math.round(i * 100) / 100);
    }
    for(let x of xValues)
    {
        let y = func(x);
        if(!Number.isNaN(y))
            yValues.push(y);
    }

    return [xValues,yValues];
}

function InitializeGraph()
{
    func = (x) => a*(x**2) + b*x + c;
    funcValText.textContent = `y = ${a}x² + ${b}x + ${c}`;

    let values = getValues();
    funcText.textContent = "y = ax² + bx + c";

    dInput.style.display = "none";
    dText.style.display = "none";

    const data = {
        labels: values[0],
        datasets: [{
            label: 'Grapth',
            data: values[1],
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1
        }]
    };
    const config = {
    type: 'line',
    data: data,
    };

    const ctx = document.querySelector("#graph");
    chart = new Chart(ctx,config);
}

function UpdateGraph(values)
{
    switch(orderDropdown.value){
        case "1": funcValText.textContent = `y = ${a}x + ${b}`; break;
        case "2": funcValText.textContent = `y = ${a}x² + ${b}x + ${c}`; break
        case "3": funcValText.textContent = `y = ${a}x³ + ${b}x² + ${c}x + ${d}`; break;
    }

    chart.data.labels = values[0];
    chart.data.datasets[0].data = values[1];

    chart.update();
}

let chart;

const aInput = document.querySelector("#aInput");
const bInput = document.querySelector("#bInput");
const cInput = document.querySelector("#cInput");
const cText = document.querySelector("#cText");
const dInput = document.querySelector("#dInput");
const dText = document.querySelector("#dText");

aInput.addEventListener('input', function () {
    a = Number(aInput.value);
    
    UpdateGraph(getValues());
})
bInput.addEventListener('input', function () {
    b = Number(bInput.value);

    UpdateGraph(getValues());
})
cInput.addEventListener('input', function () {
    c = Number(cInput.value);

    UpdateGraph(getValues());
})
dInput.addEventListener('input', function () {
    d = Number(dInput.value);

    UpdateGraph(getValues());
})

let a = Number(aInput.value);
let b = Number(bInput.value);
let c = Number(cInput.value);
let d = Number(dInput.value);

let func;

let grapthRes = 100;

const funcText = document.querySelector("#funcText");
const funcValText = document.querySelector("#funcValText");

const orderDropdown = document.querySelector("#orderDropdown")
orderDropdown.addEventListener('change', function () {
    if(orderDropdown.value === "1")
    {
        func = (x) => a*x + b;
        funcText.textContent = "y = ax + b";

        cInput.style.display = "none";
        cText.style.display = "none";

        dInput.style.display = "none";
        dText.style.display = "none";

        UpdateGraph(getValues(grapthRes));
    }
    if(orderDropdown.value === "2")
    {
        func = (x) => a*(x**2) + b*x + c;
        funcText.textContent = "y = ax² + bx + c";

        cInput.style.display = "block";
        cText.style.display = "block";

        dInput.style.display = "none";
        dText.style.display = "none";

        UpdateGraph(getValues(grapthRes));
    }
    else if(orderDropdown.value === "3")
    {
        func = (x) => a*(x**3) + b*(x**2) + c*x + d;
        funcText.textContent = "y = ax³ + bx² + cx + d";

        cInput.style.display = "block";
        cText.style.display = "block";

        dInput.style.display = "block";
        dText.style.display = "block";

        UpdateGraph(getValues(grapthRes));
    }
}) 

const resText = document.querySelector("#resText");
const resSlider = document.querySelector("#res");
resSlider.addEventListener("input", function() {
    grapthRes = Number(resSlider.value);
    resText.textContent = `Resolution: ${grapthRes}`;

    UpdateGraph(getValues(grapthRes));
})

InitializeGraph();