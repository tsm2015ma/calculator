const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

function calculateExpression(expr) {
    const ops = {
        '+': { p: 1, f: (a, b) => a + b },
        '-': { p: 1, f: (a, b) => a - b },
        '*': { p: 2, f: (a, b) => a * b },
        '/': { p: 2, f: (a, b) => a / b }
    };

    const output = [];
    const operators = [];

    expr.match(/\d+(\.\d+)?|[+\-*/]/g).forEach(token => {
        if (!isNaN(token)) {
            output.push(parseFloat(token));
        } else {
            while (
                operators.length &&
                ops[operators.at(-1)] &&
                ops[operators.at(-1)].p >= ops[token].p
            ) {
                const op = operators.pop();
                const b = output.pop();
                const a = output.pop();
                output.push(ops[op].f(a, b));
            }
            operators.push(token);
        }
    });

    while (operators.length) {
        const op = operators.pop();
        const b = output.pop();
        const a = output.pop();
        output.push(ops[op].f(a, b));
    }

    return output[0];
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (btn.dataset.action === "clear") {
            display.value = "";
        }
        else if (btn.dataset.action === "delete") {
            display.value = display.value.slice(0, -1);
        }
        else if (value === "=") {
            try {
                const expr = display.value
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-");

                display.value = calculateExpression(expr);
            } catch {
                display.value = "Error";
            }
        }
        else {
            display.value += value;
        }
    });
});
