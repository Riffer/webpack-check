const path = require("node:path")
const webpack = require("webpack")

function build(mode) {
    return new Promise((resolve, reject) => {
        webpack({
            mode,
            target: "node",
            entry: path.join(__dirname, "input.cjs"),
            devtool: false,
            output: {
                path: path.join(__dirname, `dist-${mode}`),
                filename: "bundle.cjs",
                library: { type: "commonjs2" },
            },
        }, (error, stats) => {
            if (error) reject(error)
            else if (stats.hasErrors()) reject(new Error(stats.toString({ all: false, errors: true })))
            else resolve()
        })
    })
}

async function main() {
    const input = [{ label: "Arduino" }]
    console.log("Original:", require("./input.cjs").check(input))
    for (const mode of ["development", "production"]) {
        await build(mode)
        try {
            const result = require(`./dist-${mode}/bundle.cjs`).check(input)
            console.log(`${mode}:`, result)
            if (result !== true) process.exitCode = 1
        } catch (error) {
            console.log(`${mode}:`, String(error))
            process.exitCode = 1
        }
    }
}

main().catch(error => {
    console.error(error)
    process.exitCode = 1
})
