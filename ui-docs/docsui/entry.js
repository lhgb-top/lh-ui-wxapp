"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openLhDocs = openLhDocs;
const routes_1 = require("./routes");
function openLhDocs() {
    wx.navigateTo({ url: routes_1.LH_DEMO_ROUTES.index });
}
