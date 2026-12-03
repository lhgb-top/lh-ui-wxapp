"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LH_DOC_LOCALES = void 0;
exports.lhDocText = lhDocText;
exports.lhDocIntro = lhDocIntro;
exports.lhDocRows = lhDocRows;
exports.lhDocLabels = lhDocLabels;
const constants_1 = require("@lh-ui/share/constants");
exports.LH_DOC_LOCALES = [
    constants_1.LH_LANGUAGE_CONST.zhCN,
    constants_1.LH_LANGUAGE_CONST.zhTW,
    constants_1.LH_LANGUAGE_CONST.enUS,
    constants_1.LH_LANGUAGE_CONST.jaJP,
    constants_1.LH_LANGUAGE_CONST.koKR,
    constants_1.LH_LANGUAGE_CONST.es,
    constants_1.LH_LANGUAGE_CONST.ar,
    constants_1.LH_LANGUAGE_CONST.frFR,
    constants_1.LH_LANGUAGE_CONST.ru,
];
const ZH_CN = constants_1.LH_LANGUAGE_CONST.zhCN;
function lhDocText(rec, locale) {
    var _a, _b, _c;
    if (!rec)
        return '';
    return (_c = (_b = (_a = rec[locale]) !== null && _a !== void 0 ? _a : rec[ZH_CN]) !== null && _b !== void 0 ? _b : Object.values(rec)[0]) !== null && _c !== void 0 ? _c : '';
}
function lhDocIntro(doc, locale) {
    return lhDocText(doc.introMd, locale);
}
function lhDocRows(doc, section, locale) {
    var _a;
    const rows = (_a = doc[section]) !== null && _a !== void 0 ? _a : [];
    return rows.map((r) => ({ name: r.name, meta: r.meta, desc: lhDocText(r.desc, locale) }));
}
function lhDocLabels(doc, locale) {
    var _a;
    const demo = (_a = doc.demo) !== null && _a !== void 0 ? _a : {};
    const out = {};
    for (const [key, rec] of Object.entries(demo)) {
        out[key] = lhDocText(rec, locale);
    }
    return out;
}
