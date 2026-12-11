"use strict";

function getValues(res)
{
    const xValues = [];
    const yValues = [];
    let yFailed = 0;

    for(let i = -res/2; i < (res/2)+1; i++)
    {
        xValues.push(i);
    }
    for(let x of xValues)
    {
        let y = func(x);
        if(!Number.isNaN(y))
            yValues.push(y);
        else
            yFailed++;
    }

    //cover for failed
    const addX = []
    for(let i = (res/2)+1; i < (res/2)+1+yFailed; i++)
    {
        addX.push(i);
    }
    for(let x of addX)
    {
        let y = func(x);
        if(!Number.isNaN(y))
            yValues.push(y);
        else
            yFailed++;
    }
    xValues.push.apply(addX);

    return [xValues,yValues];
}
function update_graph(values)
{
    chart.data.labels = values[0];
    chart.data.datasets[0].data = values[1];

    chart.update();
}

//#region Math Functions
function Linear(x){
    return x;
}
function Parabola(x){
    return x**2;
}
function Cubic(x){
    return x**3;
}
function SquareRoot(x){
    return Math.sqrt(x);
}
//#endregion

let grapthRes = 100;
const resText = document.querySelector("#resText");
const resSlider = document.querySelector("#res");
resSlider.addEventListener("input", function() {
    grapthRes = Number(resSlider.value);
    resText.textContent = `Resolution: ${grapthRes}`;

    update_graph(getValues(grapthRes));
})

let func = Linear;
const funcDict = {
    "linear" : Linear,
    "parabola" : Parabola,
    "sqRoot" : SquareRoot,
    "cubic" : Cubic
}
const funcDDM = document.querySelector("#funcDDM");
funcDDM.addEventListener("change", function() {
    func = funcDict[funcDDM.value];
    update_graph(getValues(grapthRes));
});

const values = getValues(grapthRes);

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
const chart = new Chart(ctx,config);