const prettier = require('prettier')

async function format(file, content) {
    const prettierOptions = await prettier.resolveConfig(file)

    if (typeof content === 'object') {
        content = JSON.stringify(content, null, 4)
    }

    content = await prettier.format(content, {
        ...prettierOptions,
        filepath: file
    })

    return content
}

module.exports = format
