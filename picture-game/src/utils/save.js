export const saveValue = (value) => {
    let curr = 1;
    if (localStorage.getItem("saveValue") != undefined)
        curr = parseInt(localStorage.getItem("saveValue"));

    if ((value + curr) < 99)
        value += curr;
    else
        value = 1;

    localStorage.setItem("saveValue", value);
}

export const getValue = () => {
    return localStorage.getItem("saveValue");
}

