exports.check = function (categories) {
    var value
    return typeof ((value = categories[0]) === null || value === void 0 ? void 0 : value.label) === "string"
}
