
            var App = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // react-globals:react
  var require_react = __commonJS({
    "react-globals:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // <stdin>
  var stdin_exports = {};
  __export(stdin_exports, {
    default: () => App
  });
  var import_react3 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react.forwardRef)(
    (_a, ref) => {
      var _b = _a, {
        color = "currentColor",
        size = 24,
        strokeWidth = 2,
        absoluteStrokeWidth,
        className = "",
        children,
        iconNode
      } = _b, rest = __objRest(_b, [
        "color",
        "size",
        "strokeWidth",
        "absoluteStrokeWidth",
        "className",
        "children",
        "iconNode"
      ]);
      return (0, import_react.createElement)(
        "svg",
        __spreadValues(__spreadValues(__spreadProps(__spreadValues({
          ref
        }, defaultAttributes), {
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className)
        }), !children && !hasA11yProp(rest) && { "aria-hidden": "true" }), rest),
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)(
      (_a, ref) => {
        var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
        return (0, import_react2.createElement)(Icon, __spreadValues({
          ref,
          iconNode,
          className: mergeClasses(
            `lucide-${toKebabCase(toPascalCase(iconName))}`,
            `lucide-${iconName}`,
            className
          )
        }, props));
      }
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
  var __iconNode = [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ];
  var ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode);

  // node_modules/lucide-react/dist/esm/icons/award.js
  var __iconNode2 = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
  ];
  var Award = createLucideIcon("award", __iconNode2);

  // node_modules/lucide-react/dist/esm/icons/badge-check.js
  var __iconNode3 = [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var BadgeCheck = createLucideIcon("badge-check", __iconNode3);

  // node_modules/lucide-react/dist/esm/icons/calendar.js
  var __iconNode4 = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }]
  ];
  var Calendar = createLucideIcon("calendar", __iconNode4);

  // node_modules/lucide-react/dist/esm/icons/car.js
  var __iconNode5 = [
    [
      "path",
      {
        d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
        key: "5owen"
      }
    ],
    ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
    ["path", { d: "M9 17h6", key: "r8uit2" }],
    ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
  ];
  var Car = createLucideIcon("car", __iconNode5);

  // node_modules/lucide-react/dist/esm/icons/check.js
  var __iconNode6 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
  var Check = createLucideIcon("check", __iconNode6);

  // node_modules/lucide-react/dist/esm/icons/chevron-left.js
  var __iconNode7 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
  var ChevronLeft = createLucideIcon("chevron-left", __iconNode7);

  // node_modules/lucide-react/dist/esm/icons/chevron-right.js
  var __iconNode8 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
  var ChevronRight = createLucideIcon("chevron-right", __iconNode8);

  // node_modules/lucide-react/dist/esm/icons/chevron-up.js
  var __iconNode9 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
  var ChevronUp = createLucideIcon("chevron-up", __iconNode9);

  // node_modules/lucide-react/dist/esm/icons/circle-check.js
  var __iconNode10 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var CircleCheck = createLucideIcon("circle-check", __iconNode10);

  // node_modules/lucide-react/dist/esm/icons/compass.js
  var __iconNode11 = [
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ];
  var Compass = createLucideIcon("compass", __iconNode11);

  // node_modules/lucide-react/dist/esm/icons/credit-card.js
  var __iconNode12 = [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
  ];
  var CreditCard = createLucideIcon("credit-card", __iconNode12);

  // node_modules/lucide-react/dist/esm/icons/gift.js
  var __iconNode13 = [
    ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
    ["path", { d: "M12 8v13", key: "1c76mn" }],
    ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
    [
      "path",
      {
        d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
        key: "1ihvrl"
      }
    ]
  ];
  var Gift = createLucideIcon("gift", __iconNode13);

  // node_modules/lucide-react/dist/esm/icons/leaf.js
  var __iconNode14 = [
    [
      "path",
      {
        d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
        key: "nnexq3"
      }
    ],
    ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
  ];
  var Leaf = createLucideIcon("leaf", __iconNode14);

  // node_modules/lucide-react/dist/esm/icons/map-pin.js
  var __iconNode15 = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
  ];
  var MapPin = createLucideIcon("map-pin", __iconNode15);

  // node_modules/lucide-react/dist/esm/icons/menu.js
  var __iconNode16 = [
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 18h16", key: "19g7jn" }],
    ["path", { d: "M4 6h16", key: "1o0s65" }]
  ];
  var Menu = createLucideIcon("menu", __iconNode16);

  // node_modules/lucide-react/dist/esm/icons/minus.js
  var __iconNode17 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
  var Minus = createLucideIcon("minus", __iconNode17);

  // node_modules/lucide-react/dist/esm/icons/navigation.js
  var __iconNode18 = [
    ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
  ];
  var Navigation = createLucideIcon("navigation", __iconNode18);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  var __iconNode19 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ];
  var Plus = createLucideIcon("plus", __iconNode19);

  // node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
  var __iconNode20 = [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ];
  var RotateCcw = createLucideIcon("rotate-ccw", __iconNode20);

  // node_modules/lucide-react/dist/esm/icons/search.js
  var __iconNode21 = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ];
  var Search = createLucideIcon("search", __iconNode21);

  // node_modules/lucide-react/dist/esm/icons/send.js
  var __iconNode22 = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ];
  var Send = createLucideIcon("send", __iconNode22);

  // node_modules/lucide-react/dist/esm/icons/shield-alert.js
  var __iconNode23 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    ["path", { d: "M12 16h.01", key: "1drbdi" }]
  ];
  var ShieldAlert = createLucideIcon("shield-alert", __iconNode23);

  // node_modules/lucide-react/dist/esm/icons/shield-check.js
  var __iconNode24 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var ShieldCheck = createLucideIcon("shield-check", __iconNode24);

  // node_modules/lucide-react/dist/esm/icons/shopping-cart.js
  var __iconNode25 = [
    ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
    ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
    [
      "path",
      {
        d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
        key: "9zh506"
      }
    ]
  ];
  var ShoppingCart = createLucideIcon("shopping-cart", __iconNode25);

  // node_modules/lucide-react/dist/esm/icons/sparkles.js
  var __iconNode26 = [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx"
      }
    ],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }],
    ["path", { d: "M4 17v2", key: "vumght" }],
    ["path", { d: "M5 18H3", key: "zchphs" }]
  ];
  var Sparkles = createLucideIcon("sparkles", __iconNode26);

  // node_modules/lucide-react/dist/esm/icons/star.js
  var __iconNode27 = [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
      }
    ]
  ];
  var Star = createLucideIcon("star", __iconNode27);

  // node_modules/lucide-react/dist/esm/icons/tree-pine.js
  var __iconNode28 = [
    [
      "path",
      {
        d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",
        key: "cpyugq"
      }
    ],
    ["path", { d: "M12 22v-3", key: "kmzjlo" }]
  ];
  var TreePine = createLucideIcon("tree-pine", __iconNode28);

  // node_modules/lucide-react/dist/esm/icons/triangle-alert.js
  var __iconNode29 = [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ];
  var TriangleAlert = createLucideIcon("triangle-alert", __iconNode29);

  // node_modules/lucide-react/dist/esm/icons/users.js
  var __iconNode30 = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ];
  var Users = createLucideIcon("users", __iconNode30);

  // node_modules/lucide-react/dist/esm/icons/x.js
  var __iconNode31 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ];
  var X = createLucideIcon("x", __iconNode31);

  // <stdin>
  var HERO_SLIDES = [
    {
      url: "images/one-car-shared-seats.jpg",
      caption: "One car, more shared seats, cleaner city travel"
    },
    {
      url: "images/office-carpool.jpg",
      caption: "Share empty seats and make every commute count"
    },
    {
      url: "images/ev-charging-station.jpg",
      caption: "Electric and clean-energy vehicles first on every route"
    }
  ];
  var MARQUEE_IMAGES = [
    {
      url: "images/solar-wind-city.jpg",
      tag: "Clean energy",
      title: "A city powered by solar and wind"
    },
    {
      url: "images/ev-charging-station.jpg",
      tag: "Green EVs",
      title: "Integrated smart EV charging station"
    },
    {
      url: "images/office-carpool.jpg",
      tag: "Considerate carpooling",
      title: "Office workers & students"
    },
    {
      url: "images/two-commuters.jpg",
      tag: "Sustainable city",
      title: "Two commuters sharing one ride"
    },
    {
      url: "images/coastal-route-vung-tau.jpg",
      tag: "Coastal route",
      title: "HCMC → Vung Tau weekends"
    },
    {
      url: "images/road-to-da-lat.jpg",
      tag: "Highland route",
      title: "The green road to Da Lat"
    },
    {
      url: "images/wind-power.jpg",
      tag: "Wind power",
      title: "Heading toward net-zero emissions"
    },
    {
      url: "images/clean-car-interior.jpg",
      tag: "Comfort",
      title: "Clean interiors, 4-step vetting"
    }
  ];
  var GALLERY_CARDS = [
    {
      id: "GAL-1",
      category: "Popular routes",
      title: "HCMUTE / Thu Duc → District 1",
      subtitle: "Save 45% on your morning trip to work or class",
      priceFrom: 45e3,
      badge: "Save up to 45%",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      destination: "District 1 (Ben Thanh Market / Bitexco)",
      url: "images/office-carpool.jpg"
    },
    {
      id: "GAL-2",
      category: "Popular routes",
      title: "Thu Duc → Tan Son Nhat Airport",
      subtitle: "Door pickup, roomy trunk for cabin luggage",
      priceFrom: 65e3,
      badge: "Saves 3.2 kg CO₂",
      origin: "Thu Duc Crossroads",
      destination: "Tan Son Nhat Airport",
      url: "images/long-thanh-expressway.jpg"
    },
    {
      id: "GAL-3",
      category: "Popular routes",
      title: "HCMC → Vung Tau City",
      subtitle: "7-seater rides via the Long Thanh Expressway",
      priceFrom: 145e3,
      badge: "Save up to 50%",
      origin: "District 1 (Ben Thanh Market / Bitexco)",
      destination: "Vung Tau City (Back Beach)",
      url: "images/coastal-route-vung-tau.jpg"
    },
    {
      id: "GAL-4",
      category: "Green city",
      title: "Green City Ecosystem 2030",
      subtitle: "Fewer private cars on the road at rush hour",
      priceFrom: 35e3,
      badge: "Less traffic",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      destination: "District 7 (Phu My Hung)",
      url: "images/electric-car-fleet.jpg"
    },
    {
      id: "GAL-5",
      category: "Ride experience",
      title: "VinFast VF 5 / VF e34 electric fleet",
      subtitle: "Smooth, no fuel smell, eco-friendly",
      priceFrom: 48e3,
      badge: "100% electric",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      destination: "Bien Hoa City - Dong Nai",
      url: "images/ev-charging-station.jpg"
    },
    {
      id: "GAL-6",
      category: "Popular routes",
      title: "HCMC → Da Lat City",
      subtitle: "Comfortable Carnival family car with a Bao Loc rest stop",
      priceFrom: 32e4,
      badge: "Saves 38 kg CO₂",
      origin: "District 1 (Ben Thanh Market / Bitexco)",
      destination: "Da Lat City (Da Lat Market)",
      url: "images/road-to-da-lat.jpg"
    },
    {
      id: "GAL-7",
      category: "Green city",
      title: "Renewable energy & green transport",
      subtitle: "Every shared ride helps plant the Can Gio forest",
      priceFrom: 55e3,
      badge: "Net-Zero 2050",
      origin: "National University Village - Thu Duc",
      destination: "Thu Dau Mot City - Binh Duong",
      url: "images/wind-power.jpg"
    }
  ];
  var POPULAR_LOCATIONS = [
    "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
    "National University Village - Thu Duc",
    "District 1 (Ben Thanh Market / Bitexco)",
    "District 7 (Phu My Hung)",
    "Tan Son Nhat Airport",
    "Vung Tau City (Back Beach)",
    "Da Lat City (Da Lat Market)",
    "Thu Dau Mot City - Binh Duong",
    "Bien Hoa City - Dong Nai",
    "Thu Duc Crossroads"
  ];
  var INITIAL_TRIPS = [
    {
      id: "TR-101",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      via: "Hang Xanh Crossroads",
      destination: "District 1 (Ben Thanh Market / Bitexco)",
      date: "2026-12-23",
      time: "07:30",
      eta: "08:15",
      distanceKm: 16,
      serviceType: "Budget carpool",
      privatePrice: 165e3,
      poolPrice: 45e3,
      isPeakHour: true,
      seatsTotal: 3,
      seatsLeft: 2,
      co2SavedKg: 2.8,
      luggageLimit: "1 backpack / small bag",
      bookingMode: "Instant Book",
      driver: {
        name: "Nguyen Minh Quan",
        avatar: "MQ",
        rating: 4.9,
        tripsCount: 142,
        verified: true,
        gender: "Male",
        carModel: "VinFast VF 5 Plus (Electric)",
        plate: "51K-882.19"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: true }
    },
    {
      id: "TR-102",
      origin: "Thu Duc Crossroads",
      via: "Pham Van Dong - GigaMall",
      destination: "Tan Son Nhat Airport",
      date: "2026-12-23",
      time: "09:30",
      eta: "10:10",
      distanceKm: 18,
      serviceType: "Budget carpool",
      privatePrice: 21e4,
      poolPrice: 65e3,
      isPeakHour: false,
      seatsTotal: 3,
      seatsLeft: 3,
      co2SavedKg: 3.2,
      luggageLimit: "1 vali cabin + 1 balo",
      bookingMode: "Instant Book",
      driver: {
        name: "Tran Thu Ha",
        avatar: "TH",
        rating: 4.95,
        tripsCount: 96,
        verified: true,
        gender: "Female",
        carModel: "Toyota Vios 2024",
        plate: "51H-439.20"
      },
      prefs: { sameGender: true, noSmoking: true, smallLuggage: false }
    },
    {
      id: "TR-103",
      origin: "District 1 (Ben Thanh Market / Bitexco)",
      via: "Long Thanh - Dau Giay Expressway",
      destination: "Vung Tau City (Back Beach)",
      date: "2026-12-23",
      time: "14:00",
      eta: "16:15",
      distanceKm: 105,
      serviceType: "On-the-way ride",
      privatePrice: 95e4,
      poolPrice: 145e3,
      isPeakHour: false,
      seatsTotal: 6,
      seatsLeft: 4,
      co2SavedKg: 14.5,
      luggageLimit: "1 vali 20kg + 1 balo",
      bookingMode: "Instant Book",
      driver: {
        name: "Le Hoang Phuc",
        avatar: "HP",
        rating: 4.8,
        tripsCount: 215,
        verified: true,
        gender: "Male",
        carModel: "Mitsubishi Xpander 7-seater",
        plate: "72A-512.88"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: false }
    },
    {
      id: "TR-104",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      via: "Saigon Bridge - Dien Bien Phu",
      destination: "District 7 (Phu My Hung)",
      date: "2026-12-23",
      time: "17:30",
      eta: "18:30",
      distanceKm: 21,
      serviceType: "Budget carpool",
      privatePrice: 23e4,
      poolPrice: 58e3,
      isPeakHour: true,
      seatsTotal: 3,
      seatsLeft: 1,
      co2SavedKg: 3.6,
      luggageLimit: "1 backpack / laptop bag",
      bookingMode: "Driver approval",
      driver: {
        name: "Pham Duc Anh",
        avatar: "DA",
        rating: 4.7,
        tripsCount: 64,
        verified: true,
        gender: "Male",
        carModel: "Honda City RS",
        plate: "51K-119.04"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: true }
    },
    {
      id: "TR-105",
      origin: "National University Village - Thu Duc",
      via: "National Route 1K - Di An",
      destination: "Thu Dau Mot City - Binh Duong",
      date: "2026-12-23",
      time: "08:00",
      eta: "08:50",
      distanceKm: 24,
      serviceType: "Budget carpool",
      privatePrice: 24e4,
      poolPrice: 55e3,
      isPeakHour: true,
      seatsTotal: 3,
      seatsLeft: 2,
      co2SavedKg: 4.1,
      luggageLimit: "1 vali cabin + 1 balo",
      bookingMode: "Instant Book",
      driver: {
        name: "Vo Thanh Tung",
        avatar: "TT",
        rating: 4.85,
        tripsCount: 89,
        verified: true,
        gender: "Male",
        carModel: "Hyundai Accent 2023",
        plate: "61A-774.32"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: true }
    },
    {
      id: "TR-106",
      origin: "District 1 (Ben Thanh Market / Bitexco)",
      via: "Dau Giay - Bao Loc Expressway",
      destination: "Da Lat City (Da Lat Market)",
      date: "2026-12-24",
      time: "06:00",
      eta: "12:30",
      distanceKm: 305,
      serviceType: "On-the-way ride",
      privatePrice: 28e5,
      poolPrice: 32e4,
      isPeakHour: false,
      seatsTotal: 6,
      seatsLeft: 3,
      co2SavedKg: 38,
      luggageLimit: "1 vali 20kg + 1 balo",
      bookingMode: "Driver approval",
      driver: {
        name: "Dang Quoc Huy",
        avatar: "QH",
        rating: 4.92,
        tripsCount: 178,
        verified: true,
        gender: "Male",
        carModel: "Kia Carnival 7-seater",
        plate: "49A-336.99"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: false }
    },
    {
      id: "TR-107",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      via: "Hanoi Highway - Suoi Tien",
      destination: "Bien Hoa City - Dong Nai",
      date: "2026-12-23",
      time: "18:00",
      eta: "18:45",
      distanceKm: 19,
      serviceType: "Budget carpool",
      privatePrice: 19e4,
      poolPrice: 48e3,
      isPeakHour: true,
      seatsTotal: 3,
      seatsLeft: 2,
      co2SavedKg: 3.1,
      luggageLimit: "1 backpack / small bag",
      bookingMode: "Instant Book",
      driver: {
        name: "Bui Thi Mai Anh",
        avatar: "MA",
        rating: 4.9,
        tripsCount: 53,
        verified: true,
        gender: "Female",
        carModel: "VinFast VF e34 (Electric)",
        plate: "60A-908.11"
      },
      prefs: { sameGender: true, noSmoking: true, smallLuggage: true }
    },
    {
      id: "TR-108",
      origin: "District 7 (Phu My Hung)",
      via: "Khanh Hoi Bridge - District 1",
      destination: "Tan Son Nhat Airport",
      date: "2026-12-23",
      time: "11:00",
      eta: "11:45",
      distanceKm: 15,
      serviceType: "Budget carpool",
      privatePrice: 185e3,
      poolPrice: 6e4,
      isPeakHour: false,
      seatsTotal: 3,
      seatsLeft: 2,
      co2SavedKg: 2.5,
      luggageLimit: "1 vali cabin + 1 balo",
      bookingMode: "Instant Book",
      driver: {
        name: "Truong Gia Bao",
        avatar: "GB",
        rating: 4.6,
        tripsCount: 41,
        verified: true,
        gender: "Male",
        carModel: "Mazda 3 Sedan",
        plate: "51G-665.42"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: false }
    },
    {
      id: "TR-109",
      origin: "District 1 (Ben Thanh Market / Bitexco)",
      via: "Thu Thiem Tunnel - Mai Chi Tho",
      destination: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      date: "2026-12-23",
      time: "17:45",
      eta: "18:30",
      distanceKm: 16,
      serviceType: "Budget carpool",
      privatePrice: 17e4,
      poolPrice: 45e3,
      isPeakHour: true,
      seatsTotal: 3,
      seatsLeft: 3,
      co2SavedKg: 2.8,
      luggageLimit: "1 backpack / small bag",
      bookingMode: "Instant Book",
      driver: {
        name: "Nguyen Minh Quan",
        avatar: "MQ",
        rating: 4.9,
        tripsCount: 142,
        verified: true,
        gender: "Male",
        carModel: "VinFast VF 5 Plus (Electric)",
        plate: "51K-882.19"
      },
      prefs: { sameGender: false, noSmoking: true, smallLuggage: true }
    }
  ];
  var ECO_SHOP_ITEMS = [
    {
      id: "SH-01",
      name: "Eco-Pass Monthly Commuter Membership",
      category: "Membership",
      priceVnd: 299e3,
      points: 600,
      discountValue: 3e4,
      isTravelVoucher: true,
      badge: "Best seller",
      desc: "15% off all in-city shared rides for 30 days + 5 peak-hour surcharge waivers.",
      img: "images/bamboo-bottle.jpg"
    },
    {
      id: "SH-02",
      name: "ECO-DRIVE engraved bamboo thermos bottle",
      category: "Green Gifts",
      priceVnd: 185e3,
      points: 350,
      discountValue: 0,
      isTravelVoucher: false,
      badge: "Live green",
      desc: "500ml, 304 stainless steel core, keeps heat for 12 hours and replaces 150 single-use plastic bottles.",
      img: "images/voucher-intercity.jpg"
    },
    {
      id: "SH-03",
      name: "50,000 VND intercity route voucher",
      category: "Ride Vouchers",
      priceVnd: 35e3,
      points: 180,
      discountValue: 5e4,
      isTravelVoucher: true,
      badge: "Saver",
      desc: "Applies directly when you book Vung Tau, Da Lat, Binh Duong or Dong Nai routes.",
      img: "images/coastal-route-vung-tau.jpg"
    },
    {
      id: "SH-04",
      name: "Plant 1 tree in the Can Gio forest",
      category: "Tree Planting",
      priceVnd: 12e4,
      points: 250,
      discountValue: 0,
      isTravelVoucher: false,
      badge: "High impact",
      desc: "Absorbs ~22kg CO₂ a year. Includes an e-certificate in your name with the tree's coordinates.",
      img: "images/voucher-in-city.jpg"
    },
    {
      id: "SH-05",
      name: "30,000 VND in-city ride voucher",
      category: "Ride Vouchers",
      priceVnd: 2e4,
      points: 110,
      discountValue: 3e4,
      isTravelVoucher: true,
      badge: "Popular",
      desc: "Apply at checkout on any in-city shared ride in HCMC.",
      img: "images/office-carpool.jpg"
    },
    {
      id: "SH-06",
      name: "ECO-DRIVE recycled canvas tote bag",
      category: "Green Gifts",
      priceVnd: 115e3,
      points: 210,
      discountValue: 0,
      isTravelVoucher: false,
      badge: "Limited edition",
      desc: "Sturdy recycled cotton that fits a 15-inch laptop, ideal for work or class.",
      img: "images/ev-charging-card.jpg"
    },
    {
      id: "SH-07",
      name: "EV Partner 200K charging card",
      category: "Green Partners",
      priceVnd: 175e3,
      points: 320,
      discountValue: 0,
      isTravelVoucher: false,
      badge: "Driver perk",
      desc: "12.5% off EV charging at partner stations across HCMC.",
      img: "images/ev-charging-station.jpg"
    },
    {
      id: "SH-08",
      name: "30-day Green Journey insurance card",
      category: "Green Partners",
      priceVnd: 49e3,
      points: 140,
      discountValue: 0,
      isTravelVoucher: false,
      badge: "Peace of mind",
      desc: "Passenger accident cover up to 200 million VND on every ECO-DRIVE trip.",
      img: "images/eco-drive-photo-1.jpg"
    }
  ];
  var INITIAL_BOOKINGS = [
    {
      id: "BK-88412",
      tripId: "TR-101",
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      via: "Hang Xanh Crossroads",
      destination: "District 1 (Ben Thanh Market / Bitexco)",
      date: "2026-12-23",
      time: "07:30",
      eta: "08:15",
      driverName: "Nguyen Minh Quan",
      carModel: "VinFast VF 5 Plus (Electric)",
      plate: "51K-882.19",
      seats: 1,
      baseFare: 45e3,
      surgeFee: 9e3,
      discount: 0,
      totalPaid: 54e3,
      paymentMethod: "MoMo Wallet",
      status: "Upcoming",
      co2SavedKg: 2.8,
      distanceKm: 16,
      rated: false
    },
    {
      id: "BK-77209",
      tripId: "TR-103",
      origin: "District 1 (Ben Thanh Market / Bitexco)",
      via: "Long Thanh - Dau Giay Expressway",
      destination: "Vung Tau City (Back Beach)",
      date: "2026-12-18",
      time: "14:00",
      eta: "16:15",
      driverName: "Le Hoang Phuc",
      carModel: "Mitsubishi Xpander 7-seater",
      plate: "72A-512.88",
      seats: 2,
      baseFare: 29e4,
      surgeFee: 0,
      discount: 3e4,
      totalPaid: 26e4,
      paymentMethod: "VNPay QR",
      status: "Completed",
      co2SavedKg: 14.5,
      distanceKm: 105,
      rated: true
    }
  ];
  var INITIAL_REVERSE_REQUESTS = [
    {
      id: "REQ-01",
      passenger: "Le Minh Khoi",
      rating: 4.9,
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      destination: "Tan Son Nhat Airport",
      date: "2026-12-24",
      time: "06:30",
      seats: 2,
      suggestedMin: 11e4,
      suggestedMax: 15e4,
      bidSent: null
    },
    {
      id: "REQ-02",
      passenger: "Nguyen Ngoc Anh",
      rating: 5,
      origin: "District 7 (Phu My Hung)",
      destination: "Bien Hoa City - Dong Nai",
      date: "2026-12-24",
      time: "08:00",
      seats: 1,
      suggestedMin: 65e3,
      suggestedMax: 9e4,
      bidSent: null
    }
  ];
  var FAQ_DATA = [
    { cat: "Passenger", q: "How much cheaper is carpooling on ECO-DRIVE than riding alone?", a: "Passengers save 30%–50% on average compared with booking a private ride-hail car. The fare is fixed, shown before you book, and never jumps because of traffic." },
    { cat: "Payment & cancellation", q: "How do cancellations and refunds work?", a: "Cancel more than 2 hours before departure for a 100% refund. Late cancellations (under 30 minutes) or no-shows pay a 20,000 VND fee to cover the driver's waiting time." },
    { cat: "Payment & cancellation", q: "Why is there a peak-hour surcharge (x1.2)?", a: "Demand rises from 07:00–08:30 and 17:00–19:00. The transparent x1.2 rate encourages more drivers to offer trips so passengers can always get a ride on time." },
    { cat: "Safety & privacy", q: "How does ECO-DRIVE keep passengers safe?", a: "Every partner driver passes 4-layer verification (national ID eKYC, driving licence, vehicle inspection, passenger insurance). The app also offers same-gender matching, live GPS tracking, route sharing and a 24/7 SOS button." },
    { cat: "Passenger", q: "What does the ±15 minute pickup window mean?", a: "Because several passengers share one route, actual pickup time may vary by ±15 minutes. Your driver will message you in the in-app chat and call 5–10 minutes ahead." },
    { cat: "Driver", q: "What commission does the platform charge drivers?", a: "ECO-DRIVE charges a transparent 20% platform fee on total shared fares. Drivers keep 80%, paid straight to their settlement wallet, which helps cover fuel and boosts hourly income." },
    { cat: "Driver", q: "What documents do I need to drive with ECO-DRIVE?", a: "You need a chip-based national ID, a valid driving licence (B1/B2), a vehicle inspection certificate and valid compulsory third-party liability insurance." },
    { cat: "Eco-Shop", q: "Can I both pay in VND and redeem Eco-Points at the Eco-Shop?", a: "Yes. You can buy directly in VND through the cart, or redeem items for free with Eco-Points earned from shared rides." },
    { cat: "Eco-Shop", q: "Where can I use vouchers from the Eco-Shop?", a: "As soon as you redeem or buy one, the voucher code appears in the discount list at checkout when you book a new trip." },
    { cat: "Safety & privacy", q: "Are my personal details and GPS location protected?", a: "Trip data is encrypted and shared with your driver only during the trip. Only the people you send the live tracking link to can view it." }
  ];
  var INITIAL_TWO_WAY_REVIEWS = [
    {
      id: "TWR-01",
      route: "HCMUTE Thu Duc → District 1",
      date: "22/12/2026",
      passenger: {
        name: "Nguyen Thao Vy",
        avatar: "TV",
        roleLabel: "Office worker • 4.9★",
        rating: 5,
        tags: ["On-time pickup", "Smooth driving", "Clean EV"],
        comment: "Quan picked me up on time, and the VF 5 ride was super smooth with no fuel smell. Sharing cost just 45k instead of 165k alone. Well worth trying every morning!"
      },
      driver: {
        name: "Nguyen Minh Quan",
        avatar: "MQ",
        roleLabel: "Gold Driver • 4.9★",
        rating: 5,
        tags: ["Punctual", "Keeps things clean", "Friendly"],
        comment: "Vy was at the pickup point 3 minutes early, very polite and respectful of the ride rules. Happy to share the daily commute with you."
      }
    },
    {
      id: "TWR-02",
      route: "District 1 → Vung Tau City",
      date: "20/12/2026",
      passenger: {
        name: "Tran Minh Khoi",
        avatar: "MK",
        roleLabel: "HCMUTE student • 5.0★",
        rating: 5,
        tags: ["Safe driving", "Polite", "Fixed fare"],
        comment: "A very comfortable weekend trip to Vung Tau. Phuc drove calmly on the highway and the big trunk fit our suitcases. Nearly 50% cheaper than hiring a private car."
      },
      driver: {
        name: "Le Hoang Phuc",
        avatar: "HP",
        roleLabel: "Gold Driver • 4.8★",
        rating: 5,
        tags: ["Respects ride rules", "Friendly and considerate", "At the meeting point on time"],
        comment: "Khoi's group was very considerate, booked and paid quickly via VNPay, and chatted cheerfully the whole way."
      }
    },
    {
      id: "TWR-03",
      route: "Thu Duc Crossroads → Tan Son Nhat Airport",
      date: "19/12/2026",
      passenger: {
        name: "Le Hoang Yen",
        avatar: "HY",
        roleLabel: "Trusted Passenger • 4.95★",
        rating: 5,
        tags: ["Same-gender matching", "On-time pickup", "Airy car"],
        comment: "I used the same-gender filter, so I felt safe going to the airport early in the morning. Ha helped with my luggage and arrived 5 minutes ahead of the ETA."
      },
      driver: {
        name: "Tran Thu Ha",
        avatar: "TH",
        roleLabel: "Gold Driver • 4.95★",
        rating: 5,
        tags: ["Punctual", "Tidy luggage", "Courteous"],
        comment: "Yen packed within cabin limits and gave a clear pickup point in the in-app chat, so pickup was very quick."
      }
    }
  ];
  var GREEN_INITIATIVES = [
    {
      tag: "University community",
      title: "Green student route: HCMUTE – University Village",
      desc: "Connecting 4,200+ students and lecturers on the Thu Duc – central HCMC route with fixed fares from 35,000 VND.",
      metric: "1,250 trips/month",
      img: "images/charging-network.jpg"
    },
    {
      tag: "Green infrastructure",
      title: "Charging stations & EV partner network",
      desc: "VinFast VF 5 / VF e34 EVs get priority listing, and green partner drivers get 12.5% off charging.",
      metric: "38% of the fleet is electric",
      img: "images/ev-charging-station.jpg"
    },
    {
      tag: "Reforestation",
      title: "10,000 trees for the Can Gio protective forest",
      desc: "Every 250 Eco-Points redeemed at the Eco-Shop plants 1 GPS-tagged tree with an e-certificate.",
      metric: "1,940+ trees planted",
      img: "images/voucher-in-city.jpg"
    },
    {
      tag: "ESG business",
      title: "Smog-free office (Corporate Carpooling)",
      desc: "Working with high-tech parks and office towers to set up shared commutes and cut Scope 3 emissions.",
      metric: "14 partner companies",
      img: "images/eco-drive-photo-2.jpg"
    }
  ];
  var formatVND = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "VND" }).format(n || 0);
  var STORAGE_KEY = "eco_drive_commercial_en_v3";
  var EcoDriveBrandLogo = ({ showSlogan = false, size = "md" }) => /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5 select-none" }, /* @__PURE__ */ import_react3.default.createElement(
    "svg",
    {
      viewBox: "0 0 120 68",
      className: size === "lg" ? "w-14 h-9" : "w-11 h-7",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    },
    /* @__PURE__ */ import_react3.default.createElement("defs", null, /* @__PURE__ */ import_react3.default.createElement("linearGradient", { id: "ecoLeafGrad", x1: "8", y1: "8", x2: "62", y2: "56", gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "0%", stopColor: "#84CC16" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "55%", stopColor: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "100%", stopColor: "#173228" })), /* @__PURE__ */ import_react3.default.createElement("linearGradient", { id: "ecoRoadGrad", x1: "56", y1: "16", x2: "112", y2: "52", gradientUnits: "userSpaceOnUse" }, /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "0%", stopColor: "#65A30D" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "50%", stopColor: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "100%", stopColor: "#1D3557" }))),
    /* @__PURE__ */ import_react3.default.createElement(
      "path",
      {
        d: "M56 36 C70 14, 108 12, 108 35 C108 56, 72 56, 56 36 Z",
        stroke: "url(#ecoRoadGrad)",
        strokeWidth: "9",
        strokeLinecap: "round",
        fill: "none"
      }
    ),
    /* @__PURE__ */ import_react3.default.createElement(
      "path",
      {
        d: "M64 28 C78 16, 102 18, 102 35 C102 50, 78 50, 64 40",
        stroke: "#ECFDF5",
        strokeWidth: "1.4",
        strokeDasharray: "4 4",
        fill: "none",
        opacity: "0.8"
      }
    ),
    /* @__PURE__ */ import_react3.default.createElement(
      "path",
      {
        d: "M58 36 C44 58, 12 56, 14 33 C15 16, 38 14, 58 36 Z",
        stroke: "url(#ecoLeafGrad)",
        strokeWidth: "8",
        fill: "none"
      }
    ),
    /* @__PURE__ */ import_react3.default.createElement(
      "path",
      {
        d: "M12 10 C32 10, 48 20, 56 35 C34 38, 16 28, 12 10 Z",
        fill: "url(#ecoLeafGrad)"
      }
    ),
    /* @__PURE__ */ import_react3.default.createElement("path", { d: "M16 14 Q34 22 50 33", stroke: "#ECFDF5", strokeWidth: "1.8", strokeLinecap: "round" }),
    /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(66, 8) rotate(-12)" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M2 8 L5 3 L14 3 L18 8 Z", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "0", y: "7", width: "20", height: "5", rx: "2", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "5", cy: "12", r: "2", fill: "#173228", stroke: "#FFFFFF", strokeWidth: "1" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "15", cy: "12", r: "2", fill: "#173228", stroke: "#FFFFFF", strokeWidth: "1" })),
    /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(75, 34) rotate(4)" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M2 7 L6 2 L14 2 L17 7 Z", fill: "#1D3557" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "0", y: "6", width: "19", height: "5", rx: "2", fill: "#1D3557" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "5", cy: "11", r: "2", fill: "#529E4B", stroke: "#FFFFFF", strokeWidth: "1" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "14", cy: "11", r: "2", fill: "#529E4B", stroke: "#FFFFFF", strokeWidth: "1" }))
  ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "leading-none" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `font-extrabold tracking-tight flex items-center ${size === "lg" ? "text-2xl" : "text-lg"}` }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#529E4B]" }, "ECO"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#1D3557]" }, "-DRIVE")), showSlogan && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] font-semibold tracking-[0.14em] text-[#1D3557]/75 mt-1 uppercase" }, "RIDE TOGETHER \u2022 TRAVEL GREENER.")));
  var MockQRCode = ({ code }) => /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 100 100", className: "w-28 h-28 bg-white p-1.5 rounded-2xl border border-[#E4ECE6] shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("rect", { x: "6", y: "6", width: "24", height: "24", rx: "3", fill: "none", stroke: "#173228", strokeWidth: "4" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "13", y: "13", width: "10", height: "10", rx: "1", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "70", y: "6", width: "24", height: "24", rx: "3", fill: "none", stroke: "#173228", strokeWidth: "4" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "77", y: "13", width: "10", height: "10", rx: "1", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "6", y: "70", width: "24", height: "24", rx: "3", fill: "none", stroke: "#173228", strokeWidth: "4" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "13", y: "77", width: "10", height: "10", rx: "1", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "38", y: "10", width: "8", height: "8", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "52", y: "10", width: "10", height: "8", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "38", y: "24", width: "14", height: "8", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "10", y: "40", width: "12", height: "8", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "28", y: "40", width: "18", height: "10", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "52", y: "38", width: "12", height: "12", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "70", y: "40", width: "20", height: "8", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "12", y: "54", width: "18", height: "8", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "38", y: "56", width: "12", height: "12", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "56", y: "56", width: "14", height: "10", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "76", y: "56", width: "14", height: "14", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "38", y: "74", width: "16", height: "16", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "60", y: "74", width: "10", height: "16", fill: "#529E4B" }), /* @__PURE__ */ import_react3.default.createElement("rect", { x: "76", y: "76", width: "14", height: "14", fill: "#173228" }), /* @__PURE__ */ import_react3.default.createElement("title", null, code));
  var InteractiveRouteMap = ({ trip, liveProgress = null }) => {
    const activeTrip = trip || INITIAL_TRIPS[0];
    const progress = liveProgress !== null ? liveProgress : 45;
    const t = progress / 100;
    const carX = (1 - t) * (1 - t) * 55 + 2 * (1 - t) * t * 185 + t * t * 335;
    const carY = (1 - t) * (1 - t) * 185 + 2 * (1 - t) * t * 65 + t * t * 135;
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-5 py-3.5 bg-[#173228] text-white flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2 text-sm font-semibold" }, /* @__PURE__ */ import_react3.default.createElement(Navigation, { className: "w-4 h-4 text-[#86EFAC]" }), /* @__PURE__ */ import_react3.default.createElement("span", null, liveProgress !== null ? "Live GPS tracking" : "Shared route map")), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs bg-white/10 px-3 py-1 rounded-full text-emerald-100" }, activeTrip.distanceKm, " km \u2022 ETA ", activeTrip.eta)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 bg-[#F8FAF8]" }, /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 400 230", className: "w-full h-52 rounded-2xl bg-[#EEF6F0] border border-[#DCE8DF]" }, /* @__PURE__ */ import_react3.default.createElement("defs", null, /* @__PURE__ */ import_react3.default.createElement("pattern", { id: "ecoGrid", width: "24", height: "24", patternUnits: "userSpaceOnUse" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M 24 0 L 0 0 0 24", fill: "none", stroke: "#DCE8DF", strokeWidth: "1" }))), /* @__PURE__ */ import_react3.default.createElement("rect", { width: "400", height: "230", fill: "url(#ecoGrid)" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M 0 105 Q 110 135 210 95 T 400 115 L 400 140 Q 290 120 210 120 T 0 130 Z", fill: "#BAE6FD", opacity: "0.5" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M 55 185 Q 185 65 335 135", fill: "none", stroke: "#173228", strokeWidth: "5", strokeLinecap: "round" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M 55 185 Q 185 65 335 135", fill: "none", stroke: "#86EFAC", strokeWidth: "2", strokeDasharray: "6 6" }), /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(55, 185)" }, /* @__PURE__ */ import_react3.default.createElement("circle", { r: "10", fill: "#529E4B", opacity: "0.25" }), /* @__PURE__ */ import_react3.default.createElement("circle", { r: "6", fill: "#529E4B", stroke: "#FFFFFF", strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("text", { x: "-10", y: "21", fontSize: "10", fontWeight: "700", fill: "#173228" }, "Pickup")), /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(190, 112)" }, /* @__PURE__ */ import_react3.default.createElement("circle", { r: "5", fill: "#F59E0B", stroke: "#FFFFFF", strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("text", { x: "-28", y: "-12", fontSize: "9.5", fontWeight: "600", fill: "#B45309" }, "Shared pickup: ", activeTrip.via)), /* @__PURE__ */ import_react3.default.createElement("g", { transform: "translate(335, 135)" }, /* @__PURE__ */ import_react3.default.createElement("circle", { r: "10", fill: "#EF4444", opacity: "0.2" }), /* @__PURE__ */ import_react3.default.createElement("circle", { r: "6", fill: "#DC2626", stroke: "#FFFFFF", strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("text", { x: "-20", y: "21", fontSize: "10", fontWeight: "700", fill: "#991B1B" }, "Drop-off")), /* @__PURE__ */ import_react3.default.createElement("g", { transform: `translate(${carX}, ${carY})` }, /* @__PURE__ */ import_react3.default.createElement("circle", { r: "13", fill: "#173228", stroke: "#FFFFFF", strokeWidth: "2.5" }), /* @__PURE__ */ import_react3.default.createElement("text", { x: "-5", y: "4", fontSize: "11" }, "\u{1F697}"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-3.5 space-y-1.5 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-600" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-[#173228]" }, "Start (", activeTrip.time, " \xB115p):"), " ", activeTrip.origin), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-600" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-amber-700" }, "Via shared pickup:"), " ", activeTrip.via), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-600" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-red-700" }, "Destination (ETA ", activeTrip.eta, "):"), " ", activeTrip.destination))));
  };
  function App() {
    var _a;
    const saved = (0, import_react3.useMemo)(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }, []);
    const [page, setPage] = (0, import_react3.useState)(window.ECO_START_PAGE || (saved == null ? void 0 : saved.page) || "home");
    const [role, setRole] = (0, import_react3.useState)((saved == null ? void 0 : saved.role) || "passenger");
    const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react3.useState)(false);
    const [trips, setTrips] = (0, import_react3.useState)((saved == null ? void 0 : saved.trips) || INITIAL_TRIPS);
    const [bookings, setBookings] = (0, import_react3.useState)((saved == null ? void 0 : saved.bookings) || INITIAL_BOOKINGS);
    const [ecoPoints, setEcoPoints] = (0, import_react3.useState)((_a = saved == null ? void 0 : saved.ecoPoints) != null ? _a : 420);
    const [cart, setCart] = (0, import_react3.useState)((saved == null ? void 0 : saved.cart) || []);
    const [myRewards, setMyRewards] = (0, import_react3.useState)((saved == null ? void 0 : saved.myRewards) || [
      {
        uid: "RW-INIT-1",
        name: "30,000 VND in-city ride voucher",
        code: "ECODRIVE30K",
        discountValue: 3e4,
        isTravelVoucher: true,
        used: false,
        date: "20/12/2026"
      }
    ]);
    const [reverseRequests, setReverseRequests] = (0, import_react3.useState)((saved == null ? void 0 : saved.reverseRequests) || INITIAL_REVERSE_REQUESTS);
    const [pendingDrivers, setPendingDrivers] = (0, import_react3.useState)((saved == null ? void 0 : saved.pendingDrivers) || [
      { id: "DRV-901", name: "Huynh Tan Phat", car: "Toyota Veloz Cross 2024", plate: "51K-450.22", docs: "National ID, B2 licence, inspection, liability insurance", status: "Pending" },
      { id: "DRV-902", name: "Do Thi Kim Ngan", car: "VinFast VF 6 (Electric)", plate: "51L-102.89", docs: "National ID, B1 licence, inspection, liability insurance", status: "Pending" }
    ]);
    const [sosAlerts, setSosAlerts] = (0, import_react3.useState)((saved == null ? void 0 : saved.sosAlerts) || [
      { id: "SOS-01", user: "Tran Minh Tam", trip: "Thu Duc → District 1", time: "21/12/2026 18:20", status: "Resolved" }
    ]);
    const [adminRevenue, setAdminRevenue] = (0, import_react3.useState)((saved == null ? void 0 : saved.adminRevenue) || {
      commission: 512e4,
      surge: 124e4,
      cancellation: 26e4,
      ads: 18e5
    });
    const [twoWayReviews, setTwoWayReviews] = (0, import_react3.useState)((saved == null ? void 0 : saved.twoWayReviews) || INITIAL_TWO_WAY_REVIEWS);
    const [heroSlideIdx, setHeroSlideIdx] = (0, import_react3.useState)(0);
    const [galleryTab, setGalleryTab] = (0, import_react3.useState)("All");
    const galleryRef = (0, import_react3.useRef)(null);
    const [toast, setToast] = (0, import_react3.useState)(null);
    const [searchForm, setSearchForm] = (0, import_react3.useState)({ origin: "", destination: "", date: "2026-12-23", seats: 1 });
    const [filters, setFilters] = (0, import_react3.useState)({ verifiedOnly: false, instantOnly: false, sameGender: false, minRating: 0, partnerGender: "Both" });
    const [selectedMapTrip, setSelectedMapTrip] = (0, import_react3.useState)(INITIAL_TRIPS[0]);
    const [checkoutTrip, setCheckoutTrip] = (0, import_react3.useState)(null);
    const [checkoutSeats, setCheckoutSeats] = (0, import_react3.useState)(1);
    const [selectedVoucherUid, setSelectedVoucherUid] = (0, import_react3.useState)("");
    const [paymentMethod, setPaymentMethod] = (0, import_react3.useState)("MoMo Wallet");
    const [confirmedBooking, setConfirmedBooking] = (0, import_react3.useState)(null);
    const [myTripsFilter, setMyTripsFilter] = (0, import_react3.useState)("Upcoming");
    const [cancelModalBooking, setCancelModalBooking] = (0, import_react3.useState)(null);
    const [cancelLateSim, setCancelLateSim] = (0, import_react3.useState)(false);
    const [chatBooking, setChatBooking] = (0, import_react3.useState)(null);
    const [chatMessages, setChatMessages] = (0, import_react3.useState)([{ sender: "driver", text: "Hi, I've accepted the trip. Please wait at the main gate!" }]);
    const [chatInput, setChatInput] = (0, import_react3.useState)("");
    const [liveTrip, setLiveTrip] = (0, import_react3.useState)(null);
    const [liveProgress, setLiveProgress] = (0, import_react3.useState)(25);
    const [showSosModal, setShowSosModal] = (0, import_react3.useState)(false);
    const [reviewBooking, setReviewBooking] = (0, import_react3.useState)(null);
    const [reviewStars, setReviewStars] = (0, import_react3.useState)(5);
    const [cartOpen, setCartOpen] = (0, import_react3.useState)(false);
    const [shopCategory, setShopCategory] = (0, import_react3.useState)("All");
    const [shopSubTab, setShopSubTab] = (0, import_react3.useState)("products");
    const [howRole, setHowRole] = (0, import_react3.useState)("passenger");
    const [calcKm, setCalcKm] = (0, import_react3.useState)(20);
    const [calcDays, setCalcDays] = (0, import_react3.useState)(5);
    const [calcVehicle, setCalcVehicle] = (0, import_react3.useState)("ev");
    const [calcRiders, setCalcRiders] = (0, import_react3.useState)(3);
    const [reviewTab, setReviewTab] = (0, import_react3.useState)("pairs");
    const [showWriteReview, setShowWriteReview] = (0, import_react3.useState)(false);
    const [newReviewForm, setNewReviewForm] = (0, import_react3.useState)({
      authorRole: "passenger",
      name: "",
      partnerName: "Nguyen Minh Quan",
      route: "HCMUTE Thu Duc → District 1",
      rating: 5,
      tags: ["On-time pickup", "Smooth driving"],
      comment: ""
    });
    const [faqSearch, setFaqSearch] = (0, import_react3.useState)("");
    const [faqCat, setFaqCat] = (0, import_react3.useState)("All");
    const [openFaqIdx, setOpenFaqIdx] = (0, import_react3.useState)(0);
    const [contactForm, setContactForm] = (0, import_react3.useState)({ name: "", email: "", message: "" });
    const [driverEstTrips, setDriverEstTrips] = (0, import_react3.useState)(12);
    const [driverTab, setDriverTab] = (0, import_react3.useState)("publish");
    const [newTripForm, setNewTripForm] = (0, import_react3.useState)({
      origin: "HCMC University of Technology and Education (HCMUTE) - Thu Duc",
      via: "Hang Xanh Crossroads",
      destination: "District 1 (Ben Thanh Market / Bitexco)",
      date: "2026-12-23",
      time: "07:45",
      seatsTotal: 3,
      poolPrice: 48e3,
      bookingMode: "Instant Book"
    });
    const [bidInputs, setBidInputs] = (0, import_react3.useState)({});
    const [botOpen, setBotOpen] = (0, import_react3.useState)(false);
    const [botMessages, setBotMessages] = (0, import_react3.useState)([
      { sender: "bot", text: "Hello! I'm the ECO-DRIVE assistant. Do you need help with booking, fixed fares, peak hours, the Eco-Shop or becoming a driver?" }
    ]);
    const [botInput, setBotInput] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      const t = setInterval(() => setHeroSlideIdx((p) => (p + 1) % HERO_SLIDES.length), 4500);
      return () => clearInterval(t);
    }, []);
    (0, import_react3.useEffect)(() => {
      if (!liveTrip)
        return;
      const t = setInterval(() => setLiveProgress((p) => p >= 96 ? 96 : p + 3), 1400);
      return () => clearInterval(t);
    }, [liveTrip]);
    (0, import_react3.useEffect)(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ page, role, trips, bookings, ecoPoints, cart, myRewards, reverseRequests, pendingDrivers, sosAlerts, adminRevenue, twoWayReviews })
        );
      } catch (e) {
      }
    }, [page, role, trips, bookings, ecoPoints, cart, myRewards, reverseRequests, pendingDrivers, sosAlerts, adminRevenue, twoWayReviews]);
    const showToast = (msg, type = "success") => {
      setToast({ msg, type });
      setTimeout(() => setToast(null), 3200);
    };
    const navigate = (targetPage) => {
      setPage(targetPage);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const handleRoleSwitch = (newRole) => {
      setRole(newRole);
      if (newRole === "passenger")
        navigate("home");
      if (newRole === "driver")
        navigate("driver");
      if (newRole === "admin")
        navigate("admin");
      showToast(`Mode: ${newRole === "passenger" ? "Passenger" : newRole === "driver" ? "Partner driver" : "Administrator"}`);
    };
    const scrollGallery = (dir) => {
      if (!galleryRef.current)
        return;
      galleryRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
    };
    const filteredTrips = (0, import_react3.useMemo)(() => {
      return trips.filter((t) => {
        if (t.seatsLeft < searchForm.seats)
          return false;
        if (searchForm.origin && !t.origin.toLowerCase().includes(searchForm.origin.toLowerCase()))
          return false;
        if (searchForm.destination && !t.destination.toLowerCase().includes(searchForm.destination.toLowerCase()))
          return false;
        if (filters.verifiedOnly && !t.driver.verified)
          return false;
        if (filters.instantOnly && t.bookingMode !== "Instant Book")
          return false;
        if (filters.sameGender && !t.prefs.sameGender)
          return false;
        if (filters.partnerGender && filters.partnerGender !== "Both" && t.driver.gender !== filters.partnerGender)
          return false;
        if (t.driver.rating < filters.minRating)
          return false;
        return true;
      });
    }, [trips, searchForm, filters]);
    const availableVouchers = (0, import_react3.useMemo)(() => myRewards.filter((r) => r.isTravelVoucher && !r.used), [myRewards]);
    const handleConfirmBooking = () => {
      if (!checkoutTrip)
        return;
      const base = checkoutTrip.poolPrice * checkoutSeats;
      const surge = checkoutTrip.isPeakHour ? Math.round(base * 0.2) : 0;
      const vObj = availableVouchers.find((v) => v.uid === selectedVoucherUid);
      const disc = vObj ? vObj.discountValue : 0;
      const totalPaid = Math.max(0, base + surge - disc);
      const newBooking = {
        id: `BK-${Math.floor(1e4 + Math.random() * 9e4)}`,
        tripId: checkoutTrip.id,
        origin: checkoutTrip.origin,
        via: checkoutTrip.via,
        destination: checkoutTrip.destination,
        date: checkoutTrip.date,
        time: checkoutTrip.time,
        eta: checkoutTrip.eta,
        driverName: checkoutTrip.driver.name, partnerPreference: filters.riderGender || filters.partnerGender || "Both",
        carModel: checkoutTrip.driver.carModel,
        plate: checkoutTrip.driver.plate,
        seats: checkoutSeats,
        baseFare: base,
        surgeFee: surge,
        discount: disc,
        totalPaid,
        paymentMethod,
        status: "Upcoming",
        co2SavedKg: +(checkoutTrip.co2SavedKg * checkoutSeats).toFixed(1),
        distanceKm: checkoutTrip.distanceKm,
        rated: false
      };
      setTrips((prev) => prev.map((t) => t.id === checkoutTrip.id ? __spreadProps(__spreadValues({}, t), { seatsLeft: Math.max(0, t.seatsLeft - checkoutSeats) }) : t));
      setBookings((prev) => [newBooking, ...prev]);
      if (selectedVoucherUid) {
        setMyRewards((prev) => prev.map((r) => r.uid === selectedVoucherUid ? __spreadProps(__spreadValues({}, r), { used: true }) : r));
      }
      setAdminRevenue((prev) => __spreadProps(__spreadValues({}, prev), {
        commission: prev.commission + Math.round(base * 0.2),
        surge: prev.surge + surge
      }));
      setCheckoutTrip(null);
      setSelectedVoucherUid("");
      setConfirmedBooking(newBooking);
    };
    const addToCart = (item) => {
      setCart((prev) => {
        const exists = prev.find((c) => c.id === item.id);
        if (exists)
          return prev.map((c) => c.id === item.id ? __spreadProps(__spreadValues({}, c), { qty: c.qty + 1 }) : c);
        return [...prev, __spreadProps(__spreadValues({}, item), { qty: 1 })];
      });
      showToast(`Added "${item.name}" to your cart!`);
    };
    const updateCartQty = (id, delta) => {
      setCart(
        (prev) => prev.map((c) => c.id === id ? __spreadProps(__spreadValues({}, c), { qty: c.qty + delta }) : c).filter((c) => c.qty > 0)
      );
    };
    const handleCheckoutCart = () => {
      if (cart.length === 0)
        return;
      const newRecords = cart.map((c) => ({
        uid: `ORD-${Date.now()}-${c.id}`,
        name: `${c.name} (x${c.qty})`,
        code: `ECO${Math.floor(1e5 + Math.random() * 9e5)}`,
        discountValue: c.discountValue,
        isTravelVoucher: c.isTravelVoucher,
        used: false,
        date: "23/12/2026"
      }));
      setMyRewards((prev) => [...newRecords, ...prev]);
      setCart([]);
      setCartOpen(false);
      showToast("Eco-Shop payment successful! Your order and vouchers are saved in My Rewards.");
    };
    const handleRedeemPoints = (item) => {
      if (ecoPoints < item.points) {
        showToast(`You need ${item.points - ecoPoints} more Eco-Points to redeem this gift.`, "error");
        return;
      }
      setEcoPoints((p) => p - item.points);
      setMyRewards((prev) => [
        {
          uid: `PTS-${Date.now()}`,
          name: item.name,
          code: `PTS${Math.floor(1e5 + Math.random() * 9e5)}`,
          discountValue: item.discountValue,
          isTravelVoucher: item.isTravelVoucher,
          used: false,
          date: "23/12/2026"
        },
        ...prev
      ]);
      showToast(`Redeemed "${item.name}" (-${item.points} pts)!`);
    };
    const handlePublishTrip = (e) => {
      e.preventDefault();
      const hour = parseInt(newTripForm.time.split(":")[0], 10);
      const isPeak = hour >= 7 && hour <= 8 || hour >= 17 && hour <= 19;
      const created = {
        id: `TR-${Math.floor(200 + Math.random() * 799)}`,
        origin: newTripForm.origin,
        via: newTripForm.via,
        destination: newTripForm.destination,
        date: newTripForm.date,
        time: newTripForm.time,
        eta: `${String((hour + 1) % 24).padStart(2, "0")}:${newTripForm.time.split(":")[1]}`,
        distanceKm: 18,
        serviceType: "Budget carpool",
        privatePrice: Math.round(Number(newTripForm.poolPrice) * 2.5),
        poolPrice: Number(newTripForm.poolPrice),
        isPeakHour: isPeak,
        seatsTotal: Number(newTripForm.seatsTotal),
        seatsLeft: Number(newTripForm.seatsTotal),
        co2SavedKg: 3.1,
        luggageLimit: "1 backpack / small bag",
        bookingMode: newTripForm.bookingMode,
        driver: {
          name: "Nguyen Van An (You)",
          avatar: "VA",
          rating: 4.95,
          tripsCount: 48,
          verified: true,
          gender: "Male",
          carModel: "VinFast VF 5 Plus (Electric)",
          plate: "51K-999.88"
        },
        prefs: { sameGender: false, noSmoking: true, smallLuggage: true }
      };
      setTrips((prev) => [created, ...prev]);
      setSelectedMapTrip(created);
      showToast("Trip posted! It now shows on the Book a Ride page.");
    };
    const handleConfirmCancel = () => {
      if (!cancelModalBooking)
        return;
      const fee = cancelLateSim ? 2e4 : 0;
      setBookings((prev) => prev.map((b) => b.id === cancelModalBooking.id ? __spreadProps(__spreadValues({}, b), { status: "Cancelled" }) : b));
      setTrips(
        (prev) => prev.map(
          (t) => t.id === cancelModalBooking.tripId ? __spreadProps(__spreadValues({}, t), { seatsLeft: Math.min(t.seatsTotal, t.seatsLeft + cancelModalBooking.seats) }) : t
        )
      );
      if (fee > 0)
        setAdminRevenue((p) => __spreadProps(__spreadValues({}, p), { cancellation: p.cancellation + fee }));
      showToast(fee > 0 ? "Trip cancelled (20,000 VND late-cancellation fee applied)." : "Trip cancelled with a 100% refund!");
      setCancelModalBooking(null);
      setCancelLateSim(false);
    };
    const handleBotSend = (e) => {
      e.preventDefault();
      if (!botInput.trim())
        return;
      const q = botInput.trim();
      setBotMessages((p) => [...p, { sender: "user", text: q }]);
      setBotInput("");
      const l = q.toLowerCase();
      let ans = "Thanks for your message! You can ask about: \"price\", \"cancel\", \"peak hours\", \"safety\", \"eco-shop\" or \"driver\".";
      if (l.includes("price") || l.includes("cost"))
        ans = "ECO-DRIVE saves you 30%–50% with a fixed fare you know in advance. You can also apply Eco-Shop vouchers to save even more!";
      else if (l.includes("cancel"))
        ans = "Cancel more than 2 hours ahead for a 100% refund. Late cancellations (<30 minutes) pay a 20,000 VND fee.";
      else if (l.includes("peak"))
        ans = "A transparent x1.2 peak surcharge applies 07:00–08:30 and 17:00–19:00 so rides stay available.";
      else if (l.includes("safe") || l.includes("sos"))
        ans = "All drivers pass 4-step verification, with live GPS tracking, route sharing and a 24/7 emergency SOS button.";
      else if (l.includes("shop") || l.includes("point"))
        ans = "At the Eco-Shop you can buy the Eco-Pass, bamboo bottle and vouchers in VND, or redeem them free with Eco-Points.";
      else if (l.includes("driver"))
        ans = "Drivers keep 80% of the fare (20% platform commission). Open \"Drive with us\" to estimate your income and post a trip!";
      setTimeout(() => setBotMessages((p) => [...p, { sender: "bot", text: ans }]), 350);
    };
    const cartCount = cart.reduce((s, c) => s + c.qty, 0);
    const cartTotal = cart.reduce((s, c) => s + c.priceVnd * c.qty, 0);
    const totalCo2Platform = (0, import_react3.useMemo)(() => {
      const userCo2 = bookings.reduce((s, b) => s + (b.status !== "Cancelled" ? b.co2SavedKg : 0), 0);
      return +(42800 + userCo2).toFixed(1);
    }, [bookings]);
    const totalSharedTripsPlatform = (0, import_react3.useMemo)(() => 18420 + bookings.filter((b) => b.status !== "Cancelled").length, [bookings]);
    const calcStats = (0, import_react3.useMemo)(() => {
      const annualKm = calcKm * calcDays * 50;
      const soloEmissionPerKm = calcVehicle === "gas7" ? 0.24 : 0.19;
      const sharedEmissionPerKm = calcVehicle === "ev" ? 0.045 / calcRiders : soloEmissionPerKm / calcRiders;
      const soloAnnualCo2 = Math.round(annualKm * soloEmissionPerKm);
      const sharedAnnualCo2 = Math.round(annualKm * sharedEmissionPerKm);
      const evSharedAnnualCo2 = Math.round(annualKm * (0.045 / calcRiders));
      const savedAnnualCo2 = Math.max(0, soloAnnualCo2 - sharedAnnualCo2);
      const savedMonthlyVnd = Math.round(calcKm * calcDays * 4.2 * (calcRiders >= 3 ? 3800 : 2800));
      const savedAnnualVnd = savedMonthlyVnd * 12;
      const treesEquiv = Math.max(1, Math.round(savedAnnualCo2 / 22));
      return { soloAnnualCo2, sharedAnnualCo2, evSharedAnnualCo2, savedAnnualCo2, savedMonthlyVnd, savedAnnualVnd, treesEquiv };
    }, [calcKm, calcDays, calcVehicle, calcRiders]);
    const handleSubmitTwoWayReview = (e) => {
      e.preventDefault();
      if (!newReviewForm.name.trim() || !newReviewForm.comment.trim())
        return;
      const initials = newReviewForm.name.trim().split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      const isP = newReviewForm.authorRole === "passenger";
      const createdPair = {
        id: `TWR-${Date.now()}`,
        route: newReviewForm.route,
        date: "23/12/2026",
        passenger: isP ? {
          name: newReviewForm.name.trim(),
          avatar: initials || "KH",
          roleLabel: "Verified Passenger • 5.0★",
          rating: newReviewForm.rating,
          tags: newReviewForm.tags,
          comment: newReviewForm.comment.trim()
        } : {
          name: newReviewForm.partnerName,
          avatar: "HK",
          roleLabel: "Trusted Passenger • 4.9★",
          rating: 5,
          tags: ["On-time pickup", "Clean car"],
          comment: "The trip was right on time, and the driver drove safely and was very helpful."
        },
        driver: !isP ? {
          name: newReviewForm.name.trim(),
          avatar: initials || "TX",
          roleLabel: "Partner Driver • 5.0★",
          rating: newReviewForm.rating,
          tags: newReviewForm.tags,
          comment: newReviewForm.comment.trim()
        } : {
          name: newReviewForm.partnerName,
          avatar: "TX",
          roleLabel: "Gold Driver • 4.9★",
          rating: 5,
          tags: ["Punctual", "Friendly and considerate"],
          comment: "The passenger was on time, polite and kept the car clean. Happy to share the ride!"
        }
      };
      setTwoWayReviews((prev) => [createdPair, ...prev]);
      setShowWriteReview(false);
      setNewReviewForm(__spreadProps(__spreadValues({}, newReviewForm), { name: "", comment: "" }));
      showToast("Your two-way review is now on the ECO-DRIVE Trust Wall!");
    };
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "min-h-screen bg-[#F8FAF8] text-[#173228] flex flex-col", style: { fontFamily: "'Be Vietnam Pro', system-ui, -apple-system, sans-serif" } }, /* @__PURE__ */ import_react3.default.createElement("style", null, `
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');
        @keyframes ecoMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-eco-marquee {
          display: flex;
          width: max-content;
          animation: ecoMarquee 38s linear infinite;
        }
        .animate-eco-marquee:hover {
          animation-play-state: paused;
        }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `), /* @__PURE__ */ import_react3.default.createElement("header", { className: "sticky top-0 z-40 bg-[#F8FAF8]/90 backdrop-blur-md border-b border-[#E4ECE6]" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("home"), className: "shrink-0" }, /* @__PURE__ */ import_react3.default.createElement(EcoDriveBrandLogo, null)), /* @__PURE__ */ import_react3.default.createElement("nav", { className: "hidden xl:flex items-center gap-1 text-[13.5px] font-medium" }, [
      { id: "home", label: "Home" },
      { id: "how", label: "How It Works" },
      { id: "impact", label: "Green Impact" },
      { id: "shop", label: "Eco-Shop" },
      { id: "about", label: "About" },
      { id: "faq", label: "Help & FAQ" },
      { id: "driver", label: "Drive with us" }
    ].map((item) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: item.id,
        onClick: () => navigate(item.id),
        className: `whitespace-nowrap px-2.5 py-2 rounded-full transition ${page === item.id ? "text-[#529E4B] font-bold bg-[#EBF3EC]" : "text-[#173228]/80 hover:text-[#173228] hover:bg-white"}`
      },
      item.label
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "hidden md:flex items-center bg-white p-1 rounded-full border border-[#DCE8DF] text-[11px] font-semibold" }, [
      { id: "passenger", label: "Rider" },
      { id: "driver", label: "Driver" },
      { id: "admin", label: "Admin" }
    ].map((r) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: r.id,
        onClick: () => handleRoleSwitch(r.id),
        className: `px-2.5 py-1 rounded-full transition ${role === r.id ? "bg-[#173228] text-white" : "text-slate-500 hover:text-[#173228]"}`
      },
      r.label
    ))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("my-trips"),
        title: "My Trips",
        className: `p-2 rounded-full border transition ${page === "my-trips" ? "bg-[#EBF3EC] border-[#529E4B] text-[#173228]" : "bg-white border-[#DCE8DF] text-[#173228] hover:bg-[#EBF3EC]"}`
      },
      /* @__PURE__ */ import_react3.default.createElement(Calendar, { className: "w-4 h-4" })
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => setCartOpen(true),
        title: "Eco-Shop cart",
        className: "relative p-2 rounded-full bg-white border border-[#DCE8DF] text-[#173228] hover:bg-[#EBF3EC] transition"
      },
      /* @__PURE__ */ import_react3.default.createElement(ShoppingCart, { className: "w-4 h-4" }),
      cartCount > 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#529E4B] text-white text-[10px] font-bold flex items-center justify-center" }, cartCount)
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("book"),
        className: "hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#173228] hover:bg-[#234A3B] text-white text-xs font-bold shadow-sm transition"
      },
      /* @__PURE__ */ import_react3.default.createElement("span", null, "Book a Ride"),
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5" })
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => setMobileMenuOpen(!mobileMenuOpen),
        className: "xl:hidden p-2 rounded-full bg-white border border-[#DCE8DF]"
      },
      /* @__PURE__ */ import_react3.default.createElement(Menu, { className: "w-4 h-4" })
    ))), mobileMenuOpen && /* @__PURE__ */ import_react3.default.createElement("div", { className: "xl:hidden bg-white border-t border-[#E4ECE6] px-4 py-3 space-y-1.5" }, [
      { id: "home", label: "Home" },
      { id: "book", label: "Book a ride now" },
      { id: "my-trips", label: "My Trips" },
      { id: "how", label: "How It Works" },
      { id: "impact", label: "Green Impact" },
      { id: "shop", label: "Eco-Shop" },
      { id: "about", label: "About" },
      { id: "faq", label: "Help & FAQ" },
      { id: "driver", label: "Drive with us" },
      { id: "admin", label: "Management (Admin)" }
    ].map((item) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: item.id,
        onClick: () => navigate(item.id),
        className: `block w-full text-left px-3 py-2 rounded-xl text-sm font-semibold ${page === item.id ? "bg-[#EBF3EC] text-[#529E4B]" : "text-[#173228]"}`
      },
      item.label
    )))), toast && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed top-20 right-4 z-50" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `px-4 py-3 rounded-2xl shadow-xl text-xs font-bold text-white flex items-center gap-2 ${toast.type === "error" ? "bg-red-600" : "bg-[#173228]"}` }, toast.type === "error" ? /* @__PURE__ */ import_react3.default.createElement(TriangleAlert, { className: "w-4 h-4" }) : /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-4 h-4 text-[#86EFAC]" }), /* @__PURE__ */ import_react3.default.createElement("span", null, toast.msg))), /* @__PURE__ */ import_react3.default.createElement("main", { className: "flex-1" }, page === "home" && /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 lg:pt-14" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#529E4B] uppercase" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-6 h-[2px] bg-[#529E4B]" }), /* @__PURE__ */ import_react3.default.createElement("span", null, "Smarter journeys start together")), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight text-[#173228]" }, "Every empty seat creates", " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#529E4B]" }, "green value.")), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl" }, "A smart carpooling marketplace that helps you save ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "30%\u201350%"), " on daily travel costs with transparent fixed fares, 4-step driver verification and points you can redeem at the Eco-Shop."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-3 pt-1" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("book"),
        className: "px-6 py-3.5 rounded-full bg-[#173228] hover:bg-[#234A3B] text-white font-bold text-sm inline-flex items-center gap-2 shadow-md transition"
      },
      /* @__PURE__ */ import_react3.default.createElement("span", null, "Book a ride now"),
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-4 h-4" })
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("driver"),
        className: "px-6 py-3.5 rounded-full bg-[#EBF3EC] hover:bg-[#DCECE0] text-[#173228] font-bold text-sm transition"
      },
      "Drive with us"
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-3 gap-4 pt-4 border-t border-[#E4ECE6] max-w-md" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xl font-extrabold text-[#173228]" }, "18.400+"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, "Successful shared trips")), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xl font-extrabold text-[#529E4B]" }, "30\u201350%"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, "Money saved")), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xl font-extrabold text-[#1D3557]" }, "4.9\u2605"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, "Satisfaction rating")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative rounded-[28px] overflow-hidden shadow-2xl border border-[#E4ECE6] aspect-[4/3] bg-[#173228]" }, /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: HERO_SLIDES[heroSlideIdx].url,
        alt: HERO_SLIDES[heroSlideIdx].caption,
        className: "w-full h-full object-cover transition-all duration-700"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-[#173228]/50 via-transparent to-transparent" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute top-5 left-5 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl shadow-lg max-w-[230px]" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] font-bold tracking-widest text-[#529E4B] uppercase" }, "The idea"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs sm:text-sm font-bold text-[#173228] mt-0.5" }, "One route. Empty seats, shared.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute bottom-5 right-5 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl shadow-lg max-w-[240px]" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] font-bold tracking-widest text-[#1D3557] uppercase" }, "Our promise"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs sm:text-sm font-bold text-[#173228] mt-0.5" }, "Ride together. Travel greener.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute bottom-5 left-5 flex gap-1.5" }, HERO_SLIDES.map((_, i) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: i,
        onClick: () => setHeroSlideIdx(i),
        className: `h-2 rounded-full transition-all ${i === heroSlideIdx ? "w-7 bg-white" : "w-2 bg-white/50"}`
      }
    )))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-10 bg-white rounded-3xl p-4 sm:p-5 border border-[#DCE8DF] shadow-lg" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-4" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1" }, "From"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react3.default.createElement(MapPin, { className: "w-4 h-4 text-[#529E4B] absolute left-3.5 top-3" }), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        list: "eco-locations",
        value: searchForm.origin,
        onChange: (e) => setSearchForm(__spreadProps(__spreadValues({}, searchForm), { origin: e.target.value })),
        placeholder: "HCMUTE, Thu Duc, District 1...",
        className: "w-full pl-10 pr-3 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-sm focus:outline-none focus:ring-2 focus:ring-[#529E4B]"
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-4" }, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1" }, "To"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react3.default.createElement(Navigation, { className: "w-4 h-4 text-[#1D3557] absolute left-3.5 top-3" }), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        list: "eco-locations",
        value: searchForm.destination,
        onChange: (e) => setSearchForm(__spreadProps(__spreadValues({}, searchForm), { destination: e.target.value })),
        placeholder: "District 1, Tan Son Nhat, Vung Tau...",
        className: "w-full pl-10 pr-3 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-sm focus:outline-none focus:ring-2 focus:ring-[#529E4B]"
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-2 grid grid-cols-2 gap-2" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1" }, "Date"), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        type: "date",
        value: searchForm.date,
        onChange: (e) => setSearchForm(__spreadProps(__spreadValues({}, searchForm), { date: e.target.value })),
        className: "w-full px-2 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs"
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-500 uppercase mb-1" }, "Seats"), /* @__PURE__ */ import_react3.default.createElement(
      "select",
      {
        value: searchForm.seats,
        onChange: (e) => setSearchForm(__spreadProps(__spreadValues({}, searchForm), { seats: Number(e.target.value) })),
        className: "w-full px-2 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs font-bold"
      },
      /* @__PURE__ */ import_react3.default.createElement("option", { value: 1 }, "1 seat"),
      /* @__PURE__ */ import_react3.default.createElement("option", { value: 2 }, "2 seats"),
      /* @__PURE__ */ import_react3.default.createElement("option", { value: 3 }, "3 seats")
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-2" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("book"),
        className: "w-full py-2.5 px-4 rounded-2xl bg-[#173228] hover:bg-[#234A3B] text-white font-bold text-sm flex items-center justify-center gap-1.5 transition"
      },
      /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4" }),
      " Find rides"
    ))), /* @__PURE__ */ import_react3.default.createElement("datalist", { id: "eco-locations" }, POPULAR_LOCATIONS.map((l) => /* @__PURE__ */ import_react3.default.createElement("option", { key: l, value: l })))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-8 py-4 border-y border-[#E4ECE6] flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-600" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400" }, "A sustainable mobility ecosystem"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(Compass, { className: "w-3.5 h-3.5 text-[#529E4B]" }), " Shared mobility"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(Users, { className: "w-3.5 h-3.5 text-[#529E4B]" }), " Fill empty seats"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(ShieldCheck, { className: "w-3.5 h-3.5 text-[#529E4B]" }), " 4-step verification"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CreditCard, { className: "w-3.5 h-3.5 text-[#529E4B]" }), " Transparent fixed fares"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(Gift, { className: "w-3.5 h-3.5 text-[#529E4B]" }), " Earn Eco-Shop points")))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "py-6 overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 mb-4 flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Explore greener living with ECO-DRIVE"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-400 hidden sm:inline" }, "Hover over a photo to pause")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "animate-eco-marquee gap-4 px-4" }, [...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, i) => /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        key: i,
        className: "relative w-72 sm:w-80 h-48 rounded-2xl overflow-hidden shrink-0 border border-[#DCE8DF] shadow-sm group"
      },
      /* @__PURE__ */ import_react3.default.createElement(
        "img",
        {
          src: img.url,
          alt: img.title,
          className: "w-full h-full object-cover group-hover:scale-105 transition duration-500"
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-[#173228]/80 via-[#173228]/15 to-transparent" }),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute bottom-3 left-3 right-3 text-white" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#529E4B]/90" }, img.tag), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm font-bold mt-1 leading-snug" }, img.title))
    )))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-12" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Featured routes & experiences"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-[#173228] mt-1" }, "Quick picks for popular trips")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, ["All", "Popular routes", "Green city", "Ride experience"].map((tab) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: tab,
        onClick: () => setGalleryTab(tab),
        className: `px-3.5 py-1.5 rounded-full text-xs font-bold transition ${galleryTab === tab ? "bg-[#173228] text-white" : "bg-white border border-[#DCE8DF] text-slate-600 hover:bg-[#EBF3EC]"}`
      },
      tab
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-1.5 ml-2" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => scrollGallery(-1),
        className: "p-2 rounded-full bg-white border border-[#DCE8DF] hover:bg-[#173228] hover:text-white transition",
        "aria-label": "Scroll left"
      },
      /* @__PURE__ */ import_react3.default.createElement(ChevronLeft, { className: "w-4 h-4" })
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => scrollGallery(1),
        className: "p-2 rounded-full bg-white border border-[#DCE8DF] hover:bg-[#173228] hover:text-white transition",
        "aria-label": "Scroll right"
      },
      /* @__PURE__ */ import_react3.default.createElement(ChevronRight, { className: "w-4 h-4" })
    )))), /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        ref: galleryRef,
        className: "flex gap-5 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-3"
      },
      GALLERY_CARDS.filter((c) => galleryTab === "All" || c.category === galleryTab).map((card) => /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: card.id,
          className: "snap-start shrink-0 w-72 sm:w-80 bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative h-44 overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("img", { src: card.url, alt: card.title, className: "w-full h-full object-cover" }), /* @__PURE__ */ import_react3.default.createElement("span", { className: "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#173228] text-[11px] font-bold shadow-sm" }, card.badge)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] font-bold text-[#529E4B] uppercase" }, card.category), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-[#173228] mt-0.5" }, card.title), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, card.subtitle))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-4 pb-4 pt-2 border-t border-[#F1F5F2] flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] text-slate-400 block" }, "Shared fare from"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-extrabold text-[#173228] text-sm" }, formatVND(card.priceFrom))), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => {
              setSearchForm(__spreadProps(__spreadValues({}, searchForm), { origin: card.origin, destination: card.destination }));
              navigate("book");
            },
            className: "px-3.5 py-2 rounded-full bg-[#EBF3EC] hover:bg-[#173228] text-[#173228] hover:text-white text-xs font-bold inline-flex items-center gap-1 transition"
          },
          "Book this route ",
          /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5" })
        ))
      ))
    )), /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-12" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-xl mb-8" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— How it works"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-3xl sm:text-4xl font-extrabold text-[#173228] mt-2" }, "Three steps. One shared direction."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600 mt-2" }, "Simple carpool booking with clear fixed fares and safety checks, in under 60 seconds.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6" }, [
      { num: "01", icon: MapPin, title: "Enter your route & see a fixed fare", desc: "Choose pickup, destination and departure time. You'll instantly see a shared fare that saves 30%–50%, plus the estimated arrival time." },
      { num: "02", icon: Search, title: "Pick a verified shared ride", desc: "Filter for 4.8★+ drivers with verified ID and licence, prefer same-gender matching, and book instantly with no waiting." },
      { num: "03", icon: Navigation, title: "Ride safely & earn green points", desc: "Follow your route live with GPS, use the 24/7 SOS button and earn Eco-Points for gifts after every trip." }
    ].map((s) => /* @__PURE__ */ import_react3.default.createElement("div", { key: s.num, className: "bg-white rounded-3xl border border-[#E4ECE6] p-7 shadow-sm hover:border-[#529E4B] transition" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-4xl font-extrabold text-[#3B7D36] block" }, s.num), /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-2xl bg-[#EBF3EC] text-[#529E4B] flex items-center justify-center my-4" }, /* @__PURE__ */ import_react3.default.createElement(s.icon, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-lg text-[#173228]" }, s.title), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 leading-relaxed mt-2" }, s.desc))))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-10" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-center max-w-2xl mx-auto mb-8" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-3xl sm:text-4xl font-extrabold text-[#173228]" }, "A better journey for both sides."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600 mt-2" }, "Whether you need an affordable seat or want to share your empty ones, every match is transparent and worthwhile.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] p-8 shadow-sm flex flex-col justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-11 h-11 rounded-2xl bg-[#EBF3EC] text-[#529E4B] flex items-center justify-center mb-5" }, /* @__PURE__ */ import_react3.default.createElement(Users, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-xl font-extrabold text-[#173228]" }, "For passengers"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-500 mt-1" }, "Make your daily trip to work or class cheaper and more pleasant."), /* @__PURE__ */ import_react3.default.createElement("ul", { className: "mt-5 space-y-2.5 text-sm text-slate-700" }, /* @__PURE__ */ import_react3.default.createElement("li", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-4 h-4 text-[#529E4B]" }), " Save 30%–50% compared with riding alone"), /* @__PURE__ */ import_react3.default.createElement("li", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-4 h-4 text-[#529E4B]" }), " Know the fixed fare, pickup time and driver details upfront"), /* @__PURE__ */ import_react3.default.createElement("li", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-4 h-4 text-[#529E4B]" }), " Earn Eco-Points for vouchers and green gifts"))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("book"),
        className: "mt-7 w-fit px-6 py-3 rounded-full bg-[#173228] hover:bg-[#234A3B] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
      },
      "Book a ride now ",
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5" })
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#EEF4F0] rounded-3xl border border-[#DCE8DF] p-8 flex flex-col justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-11 h-11 rounded-2xl bg-white text-[#1D3557] flex items-center justify-center mb-5 shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement(Car, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-xl font-extrabold text-[#173228]" }, "For partner drivers"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600 mt-1" }, "Fill the empty seats on routes you already drive."), /* @__PURE__ */ import_react3.default.createElement("ul", { className: "mt-5 space-y-2.5 text-sm text-slate-700" }, /* @__PURE__ */ import_react3.default.createElement("li", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-4 h-4 text-[#529E4B]" }), " Keep 80% of shared fares with clear settlement"), /* @__PURE__ */ import_react3.default.createElement("li", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-4 h-4 text-[#529E4B]" }), " Choose your routes, times and passengers"), /* @__PURE__ */ import_react3.default.createElement("li", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-4 h-4 text-[#529E4B]" }), " Get EV charging and insurance partner perks"))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("driver"),
        className: "mt-7 w-fit px-6 py-3 rounded-full bg-white hover:bg-[#173228] text-[#173228] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition"
      },
      "Sign up to drive ",
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5" })
    )))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-10" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#173228] text-white rounded-[32px] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#86EFAC]" }, "— Real green impact"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-3xl sm:text-4xl font-extrabold leading-tight" }, "More people per trip. Fewer cars on the street."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-emerald-100/80 leading-relaxed" }, "When a community shares overlapping routes, we save money, ease traffic jams and cut dozens of tonnes of CO₂ every year."), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("impact"),
        className: "px-6 py-3 rounded-full bg-white text-[#173228] hover:bg-[#EBF3EC] text-xs font-bold inline-flex items-center gap-1.5 transition"
      },
      "Explore our Green Impact ",
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5" })
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" }, [
      { title: "Shared costs", val: "Save 30–50%", desc: "Fixed shared fares are far cheaper than riding alone." },
      { title: "Fuller seats", val: "86% filled", desc: "Making better use of vehicles already on the road." },
      { title: "Lower emissions", val: "42.8 t of CO₂", desc: "Equal to planting more than 1,900 city trees." },
      { title: "A considerate community", val: "12,500+ members", desc: "Building a connected, trusted travel culture." }
    ].map((c) => /* @__PURE__ */ import_react3.default.createElement("div", { key: c.title, className: "bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-[#86EFAC] font-bold" }, c.title), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xl font-extrabold mt-1" }, c.val), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-emerald-100/75 mt-1" }, c.desc)))))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-8" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-[32px] border border-[#DCE8DF] p-7 sm:p-9 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2 max-w-2xl" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-600" }, /* @__PURE__ */ import_react3.default.createElement(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-500" }), " 5★ Two-Way Review System"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-[#173228]" }, "Trust is built fairly by both passengers and drivers."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600" }, "Every completed trip has anonymous two-way reviews (4.92/5.0★ from 12,400+ verified ratings), keeping the community considerate and rewarding Gold Drivers and Trusted Passengers.")), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("about"),
        className: "px-6 py-3.5 rounded-full bg-[#173228] hover:bg-[#529E4B] text-white text-xs font-bold inline-flex items-center gap-2 shrink-0 transition"
      },
      "See the two-way review wall ",
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-4 h-4" })
    ))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-12" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Green commerce store"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-[#173228] mt-1" }, "Eco-Shop & Eco-Pass Membership")), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => navigate("shop"),
        className: "text-xs font-bold text-[#173228] hover:text-[#529E4B] inline-flex items-center gap-1"
      },
      "View the full Eco-Shop ",
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-4 h-4" })
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" }, ECO_SHOP_ITEMS.slice(0, 4).map((item) => /* @__PURE__ */ import_react3.default.createElement("div", { key: item.id, className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm flex flex-col justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative h-40 overflow-hidden bg-[#EEF4F0]" }, /* @__PURE__ */ import_react3.default.createElement("img", { src: item.img, alt: item.name, className: "w-full h-full object-cover" }), /* @__PURE__ */ import_react3.default.createElement("span", { className: "absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/95 text-[#173228]" }, item.badge)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-sm text-[#173228]" }, item.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1 line-clamp-2" }, item.desc))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-4 pb-4 pt-2 border-t border-[#F1F5F2] flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-extrabold text-sm text-[#173228]" }, formatVND(item.priceVnd)), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] font-semibold text-[#529E4B]" }, "or ", item.points, " pts")), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => addToCart(item),
        className: "px-3 py-2 rounded-full bg-[#173228] hover:bg-[#529E4B] text-white text-xs font-bold transition"
      },
      "+ Add to cart"
    ))))))), window.EcoPages && window.EcoPages({page:page,navigate:navigate,formatVND:formatVND,searchForm:searchForm,setSearchForm:setSearchForm,filters:filters,setFilters:setFilters,filteredTrips:filteredTrips,locations:POPULAR_LOCATIONS,selected:selectedMapTrip,setSelected:setSelectedMapTrip,Map:InteractiveRouteMap,setCheckoutSeats:setCheckoutSeats,setCheckoutTrip:setCheckoutTrip,bookings:bookings,tripTab:myTripsFilter,setTripTab:setMyTripsFilter,setProgress:setLiveProgress,setLive:setLiveTrip,setChat:setChatBooking,setCancel:setCancelModalBooking,review:function(b){setReviewStars(5);setReviewBooking(b);},items:ECO_SHOP_ITEMS,cat:shopCategory,setCat:setShopCategory,sub:shopSubTab,setSub:setShopSubTab,points:ecoPoints,rewards:myRewards,add:addToCart,redeem:handleRedeemPoints,cartCount:cartCount,setCartOpen:setCartOpen,howRole:howRole,setHowRole:setHowRole}), page === "impact" && /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-8" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Green impact & sustainability"), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-3xl sm:text-5xl font-extrabold text-[#173228] leading-tight" }, "Small changes in how we travel make a big difference for our cities."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm sm:text-base text-slate-600 leading-relaxed" }, "Every shared ride on ECO-DRIVE transparently measures the CO₂ saved and seats filled, and turns them directly into green reward points.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative rounded-[28px] overflow-hidden shadow-xl border border-[#DCE8DF] h-72 sm:h-80" }, /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "images/friends-sharing-ride.jpg",
        alt: "Friends sharing one vehicle",
        className: "w-full h-full object-cover"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-[#173228]/60 via-transparent to-transparent" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-3 py-1 rounded-full bg-[#529E4B]/90" }, "Net-Zero 2050 goal"), /* @__PURE__ */ import_react3.default.createElement("span", null, "Data updates automatically with each booking"))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4" }, [
      { icon: Leaf, label: "Total CO₂ saved", val: `${totalCo2Platform.toLocaleString("en-US")} kg`, sub: "Added automatically with each booking" },
      { icon: Car, label: "Shared trips", val: `${totalSharedTripsPlatform.toLocaleString("en-US")}+`, sub: "Across HCMC & nearby provinces" },
      { icon: Users, label: "Average seat occupancy", val: "3.4 / 4 seats", sub: "2.8x more than a private car" },
      { icon: TreePine, label: "Tree equivalent", val: `${Math.round(totalCo2Platform / 22).toLocaleString("en-US")} trees`, sub: "Absorbing ~22kg CO₂ per tree per year" }
    ].map((m) => /* @__PURE__ */ import_react3.default.createElement("div", { key: m.label, className: "bg-white rounded-3xl border border-[#E4ECE6] p-5 shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-9 h-9 rounded-2xl bg-[#EBF3EC] text-[#529E4B] flex items-center justify-center mb-3" }, /* @__PURE__ */ import_react3.default.createElement(m.icon, { className: "w-4 h-4" })), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-semibold text-slate-500" }, m.label), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-2xl font-extrabold text-[#173228] mt-1" }, m.val), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-[#529E4B] font-medium mt-1" }, m.sub))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-[32px] border border-[#DCE8DF] p-7 sm:p-9 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "\u2014 Interactive Eco-Calculator"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl font-extrabold text-[#173228] mt-1" }, "Savings & CO₂ calculator")), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs font-bold mb-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Daily travel distance (round trip)"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#529E4B]" }, calcKm, " km")), /* @__PURE__ */ import_react3.default.createElement("input", { type: "range", min: "5", max: "150", value: calcKm, onChange: (e) => setCalcKm(Number(e.target.value)), className: "w-full accent-[#529E4B]" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs font-bold mb-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Carpool days per week"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#529E4B]" }, calcDays, " days / week")), /* @__PURE__ */ import_react3.default.createElement("input", { type: "range", min: "1", max: "7", value: calcDays, onChange: (e) => setCalcDays(Number(e.target.value)), className: "w-full accent-[#529E4B]" })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1.5" }, "Shared vehicle type"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-3 gap-1.5" }, [
      { id: "gas4", label: "4-seater" },
      { id: "gas7", label: "7-seater" },
      { id: "ev", label: "Electric" }
    ].map((v) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: v.id,
        onClick: () => setCalcVehicle(v.id),
        className: `py-2 rounded-xl text-xs font-bold border ${calcVehicle === v.id ? "bg-[#173228] text-white border-[#173228]" : "bg-[#F8FAF8] border-[#DCE8DF] text-slate-600"}`
      },
      v.label
    )))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1.5" }, "People sharing"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-3 gap-1.5" }, [2, 3, 4].map((n) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: n,
        onClick: () => setCalcRiders(n),
        className: `py-2 rounded-xl text-xs font-bold border ${calcRiders === n ? "bg-[#529E4B] text-white border-[#529E4B]" : "bg-[#F8FAF8] border-[#DCE8DF] text-slate-600"}`
      },
      n,
      " people"
    )))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-6 space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-[#EBF3EC] text-center" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-slate-600 font-semibold" }, "Monthly savings"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-lg font-extrabold text-[#173228] mt-1" }, formatVND(calcStats.savedMonthlyVnd)), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] text-[#529E4B] font-bold mt-0.5" }, formatVND(calcStats.savedAnnualVnd), "/year")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-[#173228] text-white text-center" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-[#86EFAC] font-semibold" }, "CO₂ saved / year"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-lg font-extrabold mt-1" }, calcStats.savedAnnualCo2, " kg"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] text-emerald-200 mt-0.5" }, "A clear drop in emissions")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-center" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-slate-600 font-semibold" }, "Equal to planting"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-lg font-extrabold text-[#529E4B] mt-1" }, calcStats.treesEquiv, " trees"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] text-slate-500 mt-0.5" }, "Mature trees / year"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5 rounded-2xl bg-[#F8FAF8] border border-[#E4ECE6] space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#173228]" }, "Yearly CO₂ emissions compared (kg CO₂ per person)"), [
      { label: "Driving alone", val: calcStats.soloAnnualCo2, color: "bg-slate-400", pct: 100 },
      {
        label: `ECO-DRIVE carpool (${calcRiders} people)`,
        val: calcStats.sharedAnnualCo2,
        color: "bg-[#529E4B]",
        pct: Math.max(8, Math.round(calcStats.sharedAnnualCo2 / Math.max(1, calcStats.soloAnnualCo2) * 100))
      },
      {
        label: `EV carpool (${calcRiders} people)`,
        val: calcStats.evSharedAnnualCo2,
        color: "bg-[#173228]",
        pct: Math.max(5, Math.round(calcStats.evSharedAnnualCo2 / Math.max(1, calcStats.soloAnnualCo2) * 100))
      }
    ].map((bar) => /* @__PURE__ */ import_react3.default.createElement("div", { key: bar.label, className: "space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-[11px] font-semibold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-600" }, bar.label), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#173228] font-bold" }, bar.val, " kg")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-full h-2.5 bg-slate-200 rounded-full overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `h-full rounded-full transition-all duration-500 ${bar.color}`, style: { width: `${bar.pct}%` } }))))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— 4 ESG & city pillars"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-[#173228] mt-1" }, "How ECO-DRIVE builds greener transport")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5" }, [
      { title: "Less rush-hour congestion", desc: "One shared car replaces 3 solo cars on the Thu Duc – central HCMC corridor, freeing up road space.", img: "images/office-carpool.jpg" },
      { title: "Make the most of empty seats", desc: "Turning 60%+ of daily empty private-car seats into affordable, efficient transport.", img: "images/clean-car-interior.jpg" },
      { title: "Personal carbon transparency", desc: "Each trip card and e-receipt shows the CO₂ saved so everyone sees their contribution.", img: "images/solar-wind-city.jpg" },
      { title: "The Eco-Shop loop", desc: "Earn Eco-Points for every green km and redeem fare vouchers, bamboo bottles and tree planting.", img: "images/voucher-in-city.jpg" }
    ].map((p) => /* @__PURE__ */ import_react3.default.createElement("div", { key: p.title, className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("img", { src: p.img, alt: p.title, className: "w-full h-36 object-cover" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-sm text-[#173228]" }, p.title), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 mt-1.5 leading-relaxed" }, p.desc)))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Community initiatives"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-[#173228] mt-1" }, "Green projects underway")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5" }, GREEN_INITIATIVES.map((g) => /* @__PURE__ */ import_react3.default.createElement("div", { key: g.title, className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm flex flex-col sm:flex-row" }, /* @__PURE__ */ import_react3.default.createElement("img", { src: g.img, alt: g.title, className: "sm:w-44 h-44 sm:h-auto object-cover shrink-0" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5 flex flex-col justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EBF3EC] text-[#529E4B]" }, g.tag), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-[#173228] mt-2" }, g.title), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 mt-1.5 leading-relaxed" }, g.desc)), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-extrabold text-[#1D3557] mt-3 pt-2 border-t border-[#F1F5F2]" }, g.metric)))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#173228] text-white rounded-[32px] p-8 flex flex-col md:flex-row items-center justify-between gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2 max-w-2xl" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-widest text-[#86EFAC]" }, "— Our measurement commitment"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-2xl font-extrabold" }, "Start your first green trip today"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-emerald-100/80 leading-relaxed" }, "CO₂ figures are estimates based on the average emission factor of a city passenger car (0.19 kg CO₂/km) divided by the number of people sharing. All transactions and reward points are visible in your account.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-3 shrink-0" }, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("book"), className: "px-6 py-3 rounded-full bg-white text-[#173228] text-xs font-bold" }, "Book a green ride ↗"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("shop"), className: "px-6 py-3 rounded-full bg-[#529E4B] text-white text-xs font-bold" }, "Visit the Eco-Shop")))), page === "about" && /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-7 space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— The ECO-DRIVE story"), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-3xl sm:text-5xl font-extrabold text-[#173228] leading-tight" }, "We travel better when we connect."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm sm:text-base text-slate-600 leading-relaxed" }, "ECO-DRIVE began with students and office workers facing rising travel costs, rush-hour jams and city emissions. It connects overlapping journeys, turning every empty seat into real economic and environmental value.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-5" }, /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "images/solar-wind-city.jpg",
        alt: "About ECO-DRIVE",
        className: "w-full h-64 object-cover rounded-[28px] shadow-lg border border-[#E4ECE6]"
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] p-8 shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#529E4B]" }, "— Mission"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-2xl font-extrabold text-[#173228] mt-2" }, "Ride Together. Travel Greener."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600 mt-2 leading-relaxed" }, "Make carpooling simple, safe and 30%–50% cheaper for students, office workers and intercity travellers.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#EEF4F0] rounded-3xl border border-[#DCE8DF] p-8" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#1D3557]" }, "— Vision"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-2xl font-extrabold text-[#173228] mt-2" }, "A connected travel culture."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600 mt-2 leading-relaxed" }, "Build Vietnam's leading shared mobility ecosystem, where every citizen contributes to Net-Zero 2050."))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4" }, [
      { t: "Transparent fixed fares", d: "Know 100% of the cost and ETA upfront, with no surprise price hikes." },
      { t: "Proactive safety", d: "4-step verification, live GPS tracking and a 24/7 SOS hotline." },
      { t: "A kind community", d: "Fair two-way reviews recognise considerate users." },
      { t: "Sustainability", d: "Fill empty seats, prioritise EVs and help plant trees." }
    ].map((v) => /* @__PURE__ */ import_react3.default.createElement("div", { key: v.t, className: "bg-white rounded-2xl border border-[#E4ECE6] p-5" }, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-sm text-[#173228]" }, v.t), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1 leading-relaxed" }, v.d))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-[32px] border border-[#DCE8DF] p-7 sm:p-9 shadow-sm space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-2xl" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "\u2014 Connecting Journeys, Not Adding Vehicles"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-[#173228] mt-1" }, "Two-sided marketplace model")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5 rounded-2xl bg-[#F8FAF8] border border-[#E4ECE6]" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#529E4B] uppercase" }, "For passengers"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-base text-[#173228] mt-1" }, "Save 30%–50%"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 mt-1.5" }, "Fixed shared fares, a clear ETA, 4.8★+ drivers and points to redeem at the Eco-Shop.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5 rounded-2xl bg-[#F8FAF8] border border-[#E4ECE6]" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#1D3557] uppercase" }, "For partner drivers"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-base text-[#173228] mt-1" }, "Fill more seats"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 mt-1.5" }, "Cut empty driving, keep 80% of shared fares for steady hourly income and choose your own routes.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5 rounded-2xl bg-[#173228] text-white" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#86EFAC] uppercase" }, "For greener cities"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-base mt-1" }, "Less traffic & CO₂"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-emerald-100/80 mt-1.5" }, "Use existing vehicles instead of adding new ones, improving city air quality.")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-8" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-gradient-to-br from-[#173228] to-[#1E3A4C] text-white rounded-[32px] p-8 sm:p-10 shadow-xl space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col lg:flex-row lg:items-center justify-between gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-3 max-w-2xl" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#86EFAC] text-xs font-bold" }, /* @__PURE__ */ import_react3.default.createElement(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }), " Two-Way Trust & Rating Ecosystem"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl sm:text-4xl font-extrabold leading-tight" }, "Trust built from both sides — the 5★ Two-Way Review System"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-emerald-100/85 leading-relaxed" }, "After every trip, both the ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Passenger"), " and the ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Driver"), " rate each other anonymously on 4 clear criteria. Scores are published only once both have submitted, which keeps it fair and removes any hesitation.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-3 shrink-0" }, [
      { v: "4.92 / 5.0\u2605", l: "Overall satisfaction" },
      { v: "98.4%", l: "On-time pickup" },
      { v: "100%", l: "4-step verified drivers" },
      { v: "12.400+", l: "Two-way reviews" }
    ].map((s) => /* @__PURE__ */ import_react3.default.createElement("div", { key: s.l, className: "bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-lg font-extrabold text-[#86EFAC]" }, s.v), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-emerald-100/80 mt-0.5" }, s.l))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white/10 rounded-2xl p-5 border border-white/10" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#86EFAC] uppercase mb-2.5" }, "Passengers rate drivers"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-2 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-[#86EFAC]" }), " On-time pickup"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-[#86EFAC]" }), " Smooth, safe driving"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-[#86EFAC]" }), " Clean, airy car"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-[#86EFAC]" }), " Polite communication"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white/10 rounded-2xl p-5 border border-white/10" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-amber-300 uppercase mb-2.5" }, "Drivers rate passengers"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-2 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-amber-300" }), " At the pickup point on time"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-amber-300" }), " Respects ride rules"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-amber-300" }), " Keeps the car clean"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-amber-300" }), " Friendly and considerate"))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2 bg-white p-1.5 rounded-full border border-[#DCE8DF]" }, [
      { id: "pairs", label: "A featured pair of two-way reviews" },
      { id: "passenger", label: "Passenger → Driver" },
      { id: "driver", label: "Driver → Passenger" }
    ].map((t) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: t.id,
        onClick: () => setReviewTab(t.id),
        className: `px-4 py-2 rounded-full text-xs font-bold transition ${reviewTab === t.id ? "bg-[#173228] text-white" : "text-slate-600 hover:text-[#173228]"}`
      },
      t.label
    ))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => setShowWriteReview(!showWriteReview),
        className: "px-5 py-2.5 rounded-full bg-[#529E4B] hover:bg-[#173228] text-white text-xs font-bold inline-flex items-center gap-1.5 transition w-fit"
      },
      /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4" }),
      " Share your experience / Try a two-way review"
    )), showWriteReview && /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: handleSubmitTwoWayReview, className: "bg-white rounded-3xl border-2 border-[#529E4B] p-6 shadow-md space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-base text-[#173228]" }, "Post your experience to the Two-Way Review Wall"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", onClick: () => setShowWriteReview(false) }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Your role"), /* @__PURE__ */ import_react3.default.createElement(
      "select",
      {
        value: newReviewForm.authorRole,
        onChange: (e) => setNewReviewForm(__spreadProps(__spreadValues({}, newReviewForm), { authorRole: e.target.value })),
        className: "w-full px-3 py-2 rounded-xl border border-[#DCE8DF] text-xs font-bold"
      },
      /* @__PURE__ */ import_react3.default.createElement("option", { value: "passenger" }, "Passengers rate drivers"),
      /* @__PURE__ */ import_react3.default.createElement("option", { value: "driver" }, "Drivers rate passengers")
    )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Your name *"), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        required: true,
        value: newReviewForm.name,
        onChange: (e) => setNewReviewForm(__spreadProps(__spreadValues({}, newReviewForm), { name: e.target.value })),
        placeholder: "e.g. Pham Minh Anh",
        className: "w-full px-3 py-2 rounded-xl border border-[#DCE8DF] text-xs"
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Route"), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        value: newReviewForm.route,
        onChange: (e) => setNewReviewForm(__spreadProps(__spreadValues({}, newReviewForm), { route: e.target.value })),
        className: "w-full px-3 py-2 rounded-xl border border-[#DCE8DF] text-xs"
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-slate-600" }, "Star rating:"), [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", key: s, onClick: () => setNewReviewForm(__spreadProps(__spreadValues({}, newReviewForm), { rating: s })) }, /* @__PURE__ */ import_react3.default.createElement(Star, { className: `w-5 h-5 ${s <= newReviewForm.rating ? "text-amber-400 fill-amber-400" : "text-slate-300"}` })))), /* @__PURE__ */ import_react3.default.createElement(
      "textarea",
      {
        required: true,
        rows: 2,
        value: newReviewForm.comment,
        onChange: (e) => setNewReviewForm(__spreadProps(__spreadValues({}, newReviewForm), { comment: e.target.value })),
        placeholder: "Share your real experience: punctuality, attitude, safety...",
        className: "w-full px-3.5 py-2.5 rounded-2xl border border-[#DCE8DF] text-xs"
      }
    ), /* @__PURE__ */ import_react3.default.createElement("button", { type: "submit", className: "px-6 py-2.5 rounded-full bg-[#173228] text-white text-xs font-bold" }, "Post review")), reviewTab === "pairs" ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-4" }, twoWayReviews.map((pair) => /* @__PURE__ */ import_react3.default.createElement("div", { key: pair.id, className: "bg-white rounded-3xl border border-[#E4ECE6] p-5 shadow-sm grid grid-cols-1 lg:grid-cols-11 gap-4 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-5 p-4 rounded-2xl bg-[#F8FAF8] border border-[#E4ECE6] space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-8 h-8 rounded-full bg-[#529E4B] text-white text-xs font-bold flex items-center justify-center" }, pair.passenger.avatar), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-xs text-[#173228]" }, pair.passenger.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] text-slate-500" }, pair.passenger.roleLabel))), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-amber-500" }, "\u2605".repeat(pair.passenger.rating))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-1" }, pair.passenger.tags.map((tg) => /* @__PURE__ */ import_react3.default.createElement("span", { key: tg, className: "text-[10px] px-2 py-0.5 rounded-full bg-[#EBF3EC] text-[#173228] font-semibold" }, tg))), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 italic" }, '"', pair.passenger.comment, '"')), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-1 flex flex-col items-center justify-center text-center gap-1" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-9 h-9 rounded-full bg-[#173228] text-[#86EFAC] flex items-center justify-center shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement(RotateCcw, { className: "w-4 h-4" })), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] font-bold text-[#173228] leading-tight" }, pair.route), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] text-slate-400" }, pair.date)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-5 p-4 rounded-2xl bg-[#EEF4F0] border border-[#DCE8DF] space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-8 h-8 rounded-full bg-[#1D3557] text-white text-xs font-bold flex items-center justify-center" }, pair.driver.avatar), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-xs text-[#173228]" }, pair.driver.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] text-slate-500" }, pair.driver.roleLabel))), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-amber-500" }, "\u2605".repeat(pair.driver.rating))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-1" }, pair.driver.tags.map((tg) => /* @__PURE__ */ import_react3.default.createElement("span", { key: tg, className: "text-[10px] px-2 py-0.5 rounded-full bg-white text-[#1D3557] font-semibold" }, tg))), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 italic" }, '"', pair.driver.comment, '"'))))) : /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" }, twoWayReviews.map((pair) => {
      const r = reviewTab === "passenger" ? pair.passenger : pair.driver;
      return /* @__PURE__ */ import_react3.default.createElement("div", { key: pair.id, className: "bg-white rounded-3xl border border-[#E4ECE6] p-5 shadow-sm space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold text-[#529E4B]" }, pair.route), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-amber-500" }, "\u2605".repeat(r.rating))), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 italic" }, '"', r.comment, '"'), /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-2 border-t border-[#F1F5F2]" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-xs text-[#173228]" }, r.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[10px] text-slate-400" }, r.roleLabel, " \u2022 ", pair.date)));
    }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-amber-50/70 rounded-3xl border border-amber-200 p-6 flex items-start gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0" }, /* @__PURE__ */ import_react3.default.createElement(Award, { className: "w-6 h-6" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-extrabold text-base text-[#173228]" }, "Gold Driver perks (≥ 4.8★)"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-700 mt-1 leading-relaxed" }, "Top placement in search results, ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "platform commission cut from 20% to 17%"), " and a prominent verified badge."))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#EBF3EC] rounded-3xl border border-[#C6E2CA] p-6 flex items-start gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-11 h-11 rounded-2xl bg-[#529E4B] text-white flex items-center justify-center shrink-0" }, /* @__PURE__ */ import_react3.default.createElement(BadgeCheck, { className: "w-6 h-6" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-extrabold text-base text-[#173228]" }, "Trusted Passenger perks (≥ 4.8★)"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-700 mt-1 leading-relaxed" }, "Unlock ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Instant Book"), " with no approval wait, and earn ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "+20% Eco-Points"), " after every trip."))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Safety standards"), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl font-extrabold text-[#173228] mt-1" }, "A strict 4-step vetting process")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" }, [
      { n: "01", t: "eKYC & licence verification", d: "Checks the chip-based national ID and a valid driving licence." },
      { n: "02", t: "Inspection & insurance", d: "Checks vehicle inspection validity and passenger insurance." },
      { n: "03", t: "Green service standard", d: "Commitment to punctuality, no smoking and a clean car." },
      { n: "04", t: "GPS monitoring & 24/7 SOS", d: "Real-time route tracking and a rapid-response hotline." }
    ].map((s) => /* @__PURE__ */ import_react3.default.createElement("div", { key: s.n, className: "bg-white rounded-2xl border border-[#E4ECE6] p-5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-2xl font-extrabold text-[#3B7D36]" }, s.n), /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-sm text-[#173228] mt-2" }, s.t), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, s.d))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] p-7 space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-lg text-[#173228]" }, "Strategic partner ecosystem"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-400" }, "Maps • Digital payments • Insurance • Community")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-3 text-xs font-bold text-[#173228]" }, ["Google Maps / Mapbox API", "MoMo & ZaloPay wallets", "VNPay QR & Visa/MasterCard", "PVI travel insurance", "EV Partner charging stations", "HCMUTE & University Village community"].map((p) => /* @__PURE__ */ import_react3.default.createElement("span", { key: p, className: "px-4 py-2 rounded-full bg-[#F8FAF8] border border-[#DCE8DF]" }, p))))), page === "faq" && /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-7 space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— 24/7 Help Center"), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-3xl sm:text-5xl font-extrabold text-[#173228] leading-tight" }, "Clear answers for a worry-free journey."), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-600" }, "Find quick answers on fares, cancellations, safety and the Eco-Shop, or send a request straight to our support team.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-5" }, /* @__PURE__ */ import_react3.default.createElement(
      "img",
      {
        src: "images/clean-car-interior.jpg",
        alt: "ECO-DRIVE Support",
        className: "w-full h-56 object-cover rounded-3xl shadow-md border border-[#E4ECE6]"
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-4 space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#EEF4F0] rounded-3xl border border-[#DCE8DF] p-6 space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#529E4B]" }, "— Need help fast?"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-xl font-extrabold text-[#173228]" }, "Chat with the ECO-DRIVE assistant"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600" }, "Instant 24/7 answers about booking, cancellations and Eco-Shop offers."), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => setBotOpen(true),
        className: "px-5 py-2.5 rounded-full bg-[#173228] text-white text-xs font-bold inline-flex items-center gap-1.5"
      },
      "Open the assistant ",
      /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5" })
    )), /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          showToast("Support request sent! The ECO-DRIVE team will reply within 15 minutes.");
          setContactForm({ name: "", email: "", message: "" });
        },
        className: "bg-white rounded-3xl border border-[#E4ECE6] p-6 space-y-3 shadow-sm"
      },
      /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-[#173228]" }, "Send a support request"),
      /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          required: true,
          value: contactForm.name,
          onChange: (e) => setContactForm(__spreadProps(__spreadValues({}, contactForm), { name: e.target.value })),
          placeholder: "Full name *",
          className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs"
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          required: true,
          type: "email",
          value: contactForm.email,
          onChange: (e) => setContactForm(__spreadProps(__spreadValues({}, contactForm), { email: e.target.value })),
          placeholder: "Contact email *",
          className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs"
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement(
        "textarea",
        {
          required: true,
          rows: 3,
          value: contactForm.message,
          onChange: (e) => setContactForm(__spreadProps(__spreadValues({}, contactForm), { message: e.target.value })),
          placeholder: "How can we help? *",
          className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs"
        }
      ),
      /* @__PURE__ */ import_react3.default.createElement("button", { type: "submit", className: "w-full py-2.5 rounded-full bg-[#173228] text-white text-xs font-bold" }, "Send request")
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-8 space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute left-4 top-3.5" }), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        value: faqSearch,
        onChange: (e) => setFaqSearch(e.target.value),
        placeholder: "Search questions (e.g. cancel, peak hours, commission)...",
        className: "w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#DCE8DF] text-sm"
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, ["All", "Passenger", "Driver", "Payment & cancellation", "Safety & privacy", "Eco-Shop"].map((c) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: c,
        onClick: () => setFaqCat(c),
        className: `px-3.5 py-1.5 rounded-full text-xs font-bold border ${faqCat === c ? "bg-[#173228] text-white border-[#173228]" : "bg-white border-[#DCE8DF] text-slate-600"}`
      },
      c
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2.5" }, FAQ_DATA.filter(
      (f) => (faqCat === "All" || f.cat === faqCat) && (f.q.toLowerCase().includes(faqSearch.toLowerCase()) || f.a.toLowerCase().includes(faqSearch.toLowerCase()))
    ).map((item, idx) => /* @__PURE__ */ import_react3.default.createElement("div", { key: idx, className: "bg-white rounded-2xl border border-[#E4ECE6] overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => setOpenFaqIdx(openFaqIdx === idx ? -1 : idx),
        className: "w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm text-[#173228]"
      },
      /* @__PURE__ */ import_react3.default.createElement("span", null, item.q),
      openFaqIdx === idx ? /* @__PURE__ */ import_react3.default.createElement(ChevronUp, { className: "w-4 h-4 text-[#529E4B]" }) : /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4 text-slate-400" })
    ), openFaqIdx === idx && /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-5 pb-4 text-xs text-slate-600 leading-relaxed" }, item.a))))))), page === "driver" && /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "\u2014 Driver Hub"), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-3xl font-extrabold text-[#173228] mt-1" }, "Partner Driver Hub")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-1.5 bg-white p-1.5 rounded-full border border-[#DCE8DF]" }, [
      { id: "publish", label: "Post a new trip" },
      { id: "requests", label: "Reverse quotes" },
      { id: "wallet", label: "Wallet & settlement" }
    ].map((t) => /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: t.id,
        onClick: () => setDriverTab(t.id),
        className: `px-4 py-1.5 rounded-full text-xs font-bold ${driverTab === t.id ? "bg-[#173228] text-white" : "text-slate-600"}`
      },
      t.label
    )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#173228] text-white rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "md:col-span-6 space-y-2" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#86EFAC] uppercase" }, "Estimate your monthly driver income"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Shared trips per week (avg. 3 seats per trip):"), /* @__PURE__ */ import_react3.default.createElement("strong", null, driverEstTrips, " trips/week")), /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        type: "range",
        min: "4",
        max: "30",
        value: driverEstTrips,
        onChange: (e) => setDriverEstTrips(Number(e.target.value)),
        className: "w-full accent-[#86EFAC]"
      }
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "md:col-span-6 grid grid-cols-3 gap-3 text-center" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white/10 rounded-2xl p-3" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-emerald-200" }, "Total fares"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-extrabold text-sm mt-1" }, formatVND(driverEstTrips * 4 * 15e4))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white/10 rounded-2xl p-3" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-amber-300" }, "Platform fee (20%)"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-extrabold text-sm mt-1" }, "-", formatVND(driverEstTrips * 4 * 3e4))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-[#529E4B] rounded-2xl p-3" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-white" }, "You receive"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-extrabold text-sm mt-1" }, formatVND(driverEstTrips * 4 * 12e4))))), driverTab === "publish" && /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: handlePublishTrip, className: "bg-white rounded-3xl border border-[#E4ECE6] p-6 shadow-sm space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "font-bold text-lg text-[#173228]" }, "Post a new shared trip (shown to passengers instantly)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "From"), /* @__PURE__ */ import_react3.default.createElement("input", { list: "eco-locations", required: true, value: newTripForm.origin, onChange: (e) => setNewTripForm(__spreadProps(__spreadValues({}, newTripForm), { origin: e.target.value })), className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "To"), /* @__PURE__ */ import_react3.default.createElement("input", { list: "eco-locations", required: true, value: newTripForm.destination, onChange: (e) => setNewTripForm(__spreadProps(__spreadValues({}, newTripForm), { destination: e.target.value })), className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Pickup point along the way"), /* @__PURE__ */ import_react3.default.createElement("input", { value: newTripForm.via, onChange: (e) => setNewTripForm(__spreadProps(__spreadValues({}, newTripForm), { via: e.target.value })), className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Departure time"), /* @__PURE__ */ import_react3.default.createElement("input", { type: "time", value: newTripForm.time, onChange: (e) => setNewTripForm(__spreadProps(__spreadValues({}, newTripForm), { time: e.target.value })), className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Empty seats"), /* @__PURE__ */ import_react3.default.createElement("select", { value: newTripForm.seatsTotal, onChange: (e) => setNewTripForm(__spreadProps(__spreadValues({}, newTripForm), { seatsTotal: Number(e.target.value) })), className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs font-bold" }, /* @__PURE__ */ import_react3.default.createElement("option", { value: 1 }, "1 seat"), /* @__PURE__ */ import_react3.default.createElement("option", { value: 2 }, "2 seats"), /* @__PURE__ */ import_react3.default.createElement("option", { value: 3 }, "3 seats"), /* @__PURE__ */ import_react3.default.createElement("option", { value: 4 }, "4 seats"))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-600 mb-1" }, "Shared price per seat (VND)"), /* @__PURE__ */ import_react3.default.createElement("input", { type: "number", step: "1000", value: newTripForm.poolPrice, onChange: (e) => setNewTripForm(__spreadProps(__spreadValues({}, newTripForm), { poolPrice: Number(e.target.value) })), className: "w-full px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] border border-[#DCE8DF] text-xs font-bold text-[#529E4B]" }))), /* @__PURE__ */ import_react3.default.createElement("button", { type: "submit", className: "px-6 py-3 rounded-full bg-[#173228] hover:bg-[#529E4B] text-white text-xs font-bold transition" }, "Publish trip")), driverTab === "requests" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, reverseRequests.map((req) => /* @__PURE__ */ import_react3.default.createElement("div", { key: req.id, className: "bg-white rounded-3xl border border-[#E4ECE6] p-5 space-y-2 shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between font-bold text-sm" }, /* @__PURE__ */ import_react3.default.createElement("span", null, req.passenger), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-amber-500" }, req.rating, "\u2605")), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-semibold" }, req.origin, " \u2192 ", req.destination), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, req.date, " at ", req.time, " \u2022 ", req.seats, "seats • Fare: ", formatVND(req.suggestedMin), " \u2013 ", formatVND(req.suggestedMax)), req.bidSent ? /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-[#529E4B] bg-[#EBF3EC] p-2.5 rounded-xl" }, "✓ Quote sent ", formatVND(req.bidSent)) : /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-2 pt-1" }, /* @__PURE__ */ import_react3.default.createElement(
      "input",
      {
        type: "number",
        placeholder: `VD: ${req.suggestedMin}`,
        value: bidInputs[req.id] || "",
        onChange: (e) => setBidInputs(__spreadProps(__spreadValues({}, bidInputs), { [req.id]: e.target.value })),
        className: "flex-1 px-3 py-2 rounded-xl border border-[#DCE8DF] text-xs"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => {
          const v = Number(bidInputs[req.id]) || req.suggestedMin;
          setReverseRequests((p) => p.map((r) => r.id === req.id ? __spreadProps(__spreadValues({}, r), { bidSent: v }) : r));
          showToast(`Sent a quote of ${formatVND(v)} to ${req.passenger}!`);
        },
        className: "px-4 py-2 rounded-full bg-[#173228] text-white text-xs font-bold"
      },
      "Send quote"
    ))))), driverTab === "wallet" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] overflow-hidden shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 border-b border-[#F1F5F2] font-bold text-sm" }, "Driver settlement (20% commission)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-left text-xs" }, /* @__PURE__ */ import_react3.default.createElement("thead", { className: "bg-[#F8FAF8] text-slate-500 uppercase" }, /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("th", { className: "p-3.5" }, "Code"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "p-3.5" }, "Route"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "p-3.5" }, "Total fares"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "p-3.5" }, "Commission (20%)"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "p-3.5" }, "You receive"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-[#F1F5F2]" }, bookings.map((b) => {
      const comm = Math.round(b.totalPaid * 0.2);
      return /* @__PURE__ */ import_react3.default.createElement("tr", { key: b.id }, /* @__PURE__ */ import_react3.default.createElement("td", { className: "p-3.5 font-mono font-bold" }, b.id), /* @__PURE__ */ import_react3.default.createElement("td", { className: "p-3.5" }, b.origin.split("-")[0], " \u2192 ", b.destination.split("(")[0]), /* @__PURE__ */ import_react3.default.createElement("td", { className: "p-3.5 font-semibold" }, formatVND(b.totalPaid)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "p-3.5 text-amber-600 font-semibold" }, "-", formatVND(comm)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "p-3.5 text-[#529E4B] font-extrabold" }, formatVND(b.totalPaid - comm)));
    })))))), page === "admin" && /* @__PURE__ */ import_react3.default.createElement("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-[0.14em] text-[#529E4B]" }, "— Two-sided platform management"), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-3xl font-extrabold text-[#173228] mt-1" }, "Admin Dashboard & 4 Revenue Streams")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" }, [
      { l: "1. Transaction commission (20%)", v: adminRevenue.commission, c: "text-[#529E4B]" },
      { l: "2. Peak-hour surcharge", v: adminRevenue.surge, c: "text-amber-600" },
      { l: "3. Late-cancellation fees", v: adminRevenue.cancellation, c: "text-red-600" },
      { l: "4. Partner advertising", v: adminRevenue.ads, c: "text-[#1D3557]" }
    ].map((r) => /* @__PURE__ */ import_react3.default.createElement("div", { key: r.l, className: "bg-white rounded-3xl border border-[#E4ECE6] p-5 shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 font-semibold" }, r.l), /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-2xl font-extrabold mt-1 ${r.c}` }, formatVND(r.v))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] p-6 shadow-sm space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-[#173228]" }, "Review new driver applications"), pendingDrivers.map((d) => /* @__PURE__ */ import_react3.default.createElement("div", { key: d.id, className: "p-3.5 rounded-2xl bg-[#F8FAF8] border border-[#E4ECE6] flex items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-xs" }, d.name, " \u2022 ", d.car, " (", d.plate, ")"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-slate-500" }, d.docs)), d.status === "Pending" ? /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => {
          setPendingDrivers((p) => p.map((x) => x.id === d.id ? __spreadProps(__spreadValues({}, x), { status: "Approved" }) : x));
          showToast(`Approved driver ${d.name}!`);
        },
        className: "px-3.5 py-1.5 rounded-full bg-[#173228] text-white text-xs font-bold"
      },
      "Approve"
    ) : /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-[#529E4B]" }, "Approved")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-[#E4ECE6] p-6 shadow-sm space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-red-700 flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(ShieldAlert, { className: "w-4 h-4" }), " 24/7 SOS Monitoring Center"), sosAlerts.map((a) => /* @__PURE__ */ import_react3.default.createElement("div", { key: a.id, className: "p-3.5 rounded-2xl bg-red-50/50 border border-red-100 flex items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-xs text-red-800" }, a.id, " \u2022 ", a.user), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-slate-600" }, a.trip, " (", a.time, ")")), a.status === "Active emergency" ? /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => {
          setSosAlerts((p) => p.map((x) => x.id === a.id ? __spreadProps(__spreadValues({}, x), { status: "Resolved" }) : x));
          showToast(`Now handling ${a.id}!`);
        },
        className: "px-3.5 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold"
      },
      "Handle now"
    ) : /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-[#529E4B]" }, "Resolved"))))))), cartOpen && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-full max-w-md bg-white h-full p-6 flex flex-col justify-between shadow-2xl" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between pb-4 border-b border-[#E4ECE6]" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-lg text-[#173228]" }, "Eco-Shop cart (", cartCount, ")"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setCartOpen(false) }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-4 space-y-3 max-h-[65vh] overflow-y-auto" }, cart.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-500 text-center py-10" }, "Your cart is empty. Add a green product or an Eco-Pass!") : cart.map((c) => /* @__PURE__ */ import_react3.default.createElement("div", { key: c.id, className: "p-3 rounded-2xl bg-[#F8FAF8] border border-[#E4ECE6] flex items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xs" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-[#173228]" }, c.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[#529E4B] font-bold mt-0.5" }, formatVND(c.priceVnd))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => updateCartQty(c.id, -1), className: "p-1 rounded-full bg-white border" }, /* @__PURE__ */ import_react3.default.createElement(Minus, { className: "w-3 h-3" })), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold" }, c.qty), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => updateCartQty(c.id, 1), className: "p-1 rounded-full bg-white border" }, /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-3 h-3" }))))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-4 border-t border-[#E4ECE6] space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between font-extrabold text-base" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Total:"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[#529E4B]" }, formatVND(cartTotal))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        disabled: cart.length === 0,
        onClick: handleCheckoutCart,
        className: "w-full py-3 rounded-full bg-[#173228] disabled:opacity-40 text-white font-bold text-sm"
      },
      "Pay now"
    )))), checkoutTrip && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center pb-3 border-b border-[#E4ECE6]" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-lg" }, "Confirm booking & payment"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setCheckoutTrip(null) }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-[#F8FAF8] text-xs space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-sm" }, checkoutTrip.origin, " \u2192 ", checkoutTrip.destination), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-600" }, checkoutTrip.date, " at ", checkoutTrip.time, " • Driver ", checkoutTrip.driver.name)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold mb-1" }, "Seats"), /* @__PURE__ */ import_react3.default.createElement("select", { value: checkoutSeats, onChange: (e) => setCheckoutSeats(Number(e.target.value)), className: "w-full px-3 py-2 rounded-xl border text-xs font-bold" }, Array.from({ length: checkoutTrip.seatsLeft }, (_, i) => i + 1).map((n) => /* @__PURE__ */ import_react3.default.createElement("option", { key: n, value: n }, n, " seats")))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold mb-1" }, "Voucher Eco-Shop"), /* @__PURE__ */ import_react3.default.createElement("select", { value: selectedVoucherUid, onChange: (e) => setSelectedVoucherUid(e.target.value), className: "w-full px-3 py-2 rounded-xl border text-xs" }, /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "-- None --"), availableVouchers.map((v) => /* @__PURE__ */ import_react3.default.createElement("option", { key: v.uid, value: v.uid }, v.code, " (-", formatVND(v.discountValue), ")"))))), window.EcoRideWith({ value: filters.riderGender || filters.partnerGender, onChange: (v) => setFilters({ ...filters, riderGender: v }) }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-4 gap-2" }, ["MoMo Wallet", "ZaloPay", "VNPay QR", "Visa card"].map((pm) => /* @__PURE__ */ import_react3.default.createElement("button", { key: pm, onClick: () => setPaymentMethod(pm), className: `py-2 rounded-xl border text-[11px] font-bold ${paymentMethod === pm ? "bg-[#EBF3EC] border-[#529E4B]" : "border-[#DCE8DF]"}` }, pm))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3 rounded-2xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900" }, /* @__PURE__ */ import_react3.default.createElement("strong", null, "Cancellation policy:"), " Full refund if cancelled >2h ahead. Late cancellations (<30 min) pay a 20,000 VND fee."), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: handleConfirmBooking, className: "w-full py-3 rounded-full bg-[#173228] text-white font-bold text-sm" }, "Pay & get booking code"))), confirmedBooking && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-12 h-12 text-[#529E4B] mx-auto" }), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-lg" }, "Booking successful!"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-center" }, /* @__PURE__ */ import_react3.default.createElement(MockQRCode, { code: confirmedBooking.id })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-[#F8FAF8] text-left text-xs space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("p", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "Booking code:"), " ", confirmedBooking.id), /* @__PURE__ */ import_react3.default.createElement("p", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "Route:"), " ", confirmedBooking.origin, " \u2192 ", confirmedBooking.destination), /* @__PURE__ */ import_react3.default.createElement("p", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, "Total:"), " ", formatVND(confirmedBooking.totalPaid), " (", confirmedBooking.paymentMethod, ")")), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => {
      setConfirmedBooking(null);
      navigate("my-trips");
    }, className: "w-full py-2.5 rounded-full bg-[#173228] text-white font-bold text-xs" }, "View in My Trips"))), cancelModalBooking && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-base" }, "Cancel trip ", cancelModalBooking.id), /* @__PURE__ */ import_react3.default.createElement("label", { className: "flex items-center gap-2 text-xs p-3 rounded-2xl border cursor-pointer" }, /* @__PURE__ */ import_react3.default.createElement("input", { type: "radio", checked: !cancelLateSim, onChange: () => setCancelLateSim(false) }), /* @__PURE__ */ import_react3.default.createElement("span", null, "Cancel more than 2 hours ahead (100% refund, no fee)")), /* @__PURE__ */ import_react3.default.createElement("label", { className: "flex items-center gap-2 text-xs p-3 rounded-2xl border border-red-200 bg-red-50/40 cursor-pointer" }, /* @__PURE__ */ import_react3.default.createElement("input", { type: "radio", checked: cancelLateSim, onChange: () => setCancelLateSim(true) }), /* @__PURE__ */ import_react3.default.createElement("span", null, "Late cancellation under 30 minutes (20,000 VND fee)")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: handleConfirmCancel, className: "flex-1 py-2.5 rounded-full bg-red-600 text-white text-xs font-bold" }, "Confirm cancellation"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setCancelModalBooking(null), className: "px-4 py-2.5 rounded-full bg-slate-100 text-xs font-bold" }, "Close")))), chatBooking && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-5 py-3.5 bg-[#173228] text-white flex justify-between items-center" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-sm" }, "Chat with ", chatBooking.driverName), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setChatBooking(null) }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 h-56 overflow-y-auto space-y-2 bg-[#F8FAF8]" }, chatMessages.map((m, i) => /* @__PURE__ */ import_react3.default.createElement("div", { key: i, className: `flex ${m.sender === "user" ? "justify-end" : "justify-start"}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `px-3 py-2 rounded-2xl text-xs max-w-[80%] ${m.sender === "user" ? "bg-[#173228] text-white" : "bg-white border"}` }, m.text)))), /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          if (!chatInput.trim())
            return;
          setChatMessages((p) => [...p, { sender: "user", text: chatInput }]);
          setChatInput("");
          setTimeout(() => setChatMessages((p) => [...p, { sender: "driver", text: "Sure, I'll be at the pickup point in 5 minutes!" }]), 500);
        },
        className: "p-3 border-t flex gap-2"
      },
      /* @__PURE__ */ import_react3.default.createElement("input", { value: chatInput, onChange: (e) => setChatInput(e.target.value), placeholder: "Message to confirm the pickup point...", className: "flex-1 px-3 py-2 rounded-full border text-xs" }),
      /* @__PURE__ */ import_react3.default.createElement("button", { type: "submit", className: "p-2 rounded-full bg-[#173228] text-white" }, /* @__PURE__ */ import_react3.default.createElement(Send, { className: "w-4 h-4" }))
    ))), liveTrip && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-lg w-full p-5 space-y-4 shadow-2xl" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-base" }, "On the way • ", liveTrip.id), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setLiveTrip(null) }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" }))), /* @__PURE__ */ import_react3.default.createElement(InteractiveRouteMap, { trip: liveTrip, liveProgress }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => showToast("Route link copied to share with your family!"), className: "py-2.5 rounded-full bg-[#EBF3EC] text-[#173228] text-xs font-bold" }, "Share route"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setShowSosModal(true), className: "py-2.5 rounded-full bg-red-600 text-white text-xs font-extrabold" }, "EMERGENCY SOS")))), showSosModal && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-[60] bg-red-950/70 flex items-center justify-center p-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 border-2 border-red-500" }, /* @__PURE__ */ import_react3.default.createElement(ShieldAlert, { className: "w-12 h-12 text-red-600 mx-auto" }), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-lg text-red-700" }, "24/7 SOS Emergency Center"), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => {
          setSosAlerts((p) => [{ id: `SOS-${Math.floor(100 + Math.random() * 900)}`, user: "You", trip: (liveTrip == null ? void 0 : liveTrip.id) || "Trip", time: "Just now", status: "Active emergency" }, ...p]);
          setShowSosModal(false);
          showToast("SOS signal sent to the 24/7 hotline!", "error");
        },
        className: "w-full py-3 rounded-full bg-red-600 text-white font-bold text-xs"
      },
      "Send SOS signal now"
    ), /* @__PURE__ */ import_react3.default.createElement("a", { href: "tel:113", className: "block w-full py-2.5 rounded-full bg-[#173228] text-white font-bold text-xs" }, "Call 113"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setShowSosModal(false), className: "w-full py-2 rounded-full bg-slate-100 text-xs font-bold" }, "Close"))), reviewBooking && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-base" }, "Rate your trip (+50 pts)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-center gap-2" }, [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ import_react3.default.createElement("button", { key: s, onClick: () => setReviewStars(s) }, /* @__PURE__ */ import_react3.default.createElement(Star, { className: `w-7 h-7 ${s <= reviewStars ? "text-amber-400 fill-amber-400" : "text-slate-200"}` })))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => {
          setBookings((p) => p.map((b) => b.id === reviewBooking.id ? __spreadProps(__spreadValues({}, b), { status: "Completed", rated: true }) : b));
          setEcoPoints((p) => p + 50);
          setReviewBooking(null);
          showToast("Review submitted! +50 Eco-Points.");
        },
        className: "w-full py-2.5 rounded-full bg-[#173228] text-white font-bold text-xs"
      },
      "Submit review"
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed bottom-5 left-5 z-40" }, botOpen ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-80 bg-white rounded-3xl shadow-2xl border border-[#DCE8DF] overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-4 py-3 bg-[#173228] text-white flex justify-between items-center text-xs font-bold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(Sparkles, { className: "w-3.5 h-3.5 text-[#86EFAC]" }), " ECO-DRIVE 24/7 Assistant"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setBotOpen(false) }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 h-60 overflow-y-auto space-y-2 bg-[#F8FAF8]" }, botMessages.map((m, i) => /* @__PURE__ */ import_react3.default.createElement("div", { key: i, className: `flex ${m.sender === "user" ? "justify-end" : "justify-start"}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `px-3 py-2 rounded-2xl text-xs max-w-[85%] ${m.sender === "user" ? "bg-[#173228] text-white" : "bg-white border border-[#E4ECE6]"}` }, m.text)))), /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: handleBotSend, className: "p-2.5 border-t border-[#E4ECE6] flex gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement("input", { value: botInput, onChange: (e) => setBotInput(e.target.value), placeholder: "Ask about fares, cancellations, Eco-Shop...", className: "flex-1 px-3 py-1.5 rounded-full border text-xs" }), /* @__PURE__ */ import_react3.default.createElement("button", { type: "submit", className: "p-2 rounded-full bg-[#173228] text-white" }, /* @__PURE__ */ import_react3.default.createElement(Send, { className: "w-3.5 h-3.5" })))) : /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        onClick: () => setBotOpen(true),
        className: "px-5 py-3 rounded-full bg-[#173228] hover:bg-[#234A3B] text-white font-bold text-xs shadow-xl inline-flex items-center gap-2 transition"
      },
      /* @__PURE__ */ import_react3.default.createElement(Sparkles, { className: "w-3.5 h-3.5 text-[#86EFAC]" }),
      " Ask ECO-DRIVE"
    )), /* @__PURE__ */ import_react3.default.createElement("footer", { className: "bg-white border-t border-[#E4ECE6] mt-16 py-10 px-4 sm:px-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6" }, /* @__PURE__ */ import_react3.default.createElement(EcoDriveBrandLogo, { showSlogan: true, size: "lg" }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-4 text-xs font-semibold text-slate-600" }, /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("book"), className: "hover:text-[#529E4B]" }, "Book a Ride"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("shop"), className: "hover:text-[#529E4B]" }, "Eco-Shop"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("driver"), className: "hover:text-[#529E4B]" }, "Drive with us"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("impact"), className: "hover:text-[#529E4B]" }, "Green Impact"), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => navigate("faq"), className: "hover:text-[#529E4B]" }, "24/7 Support")), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-400" }, "© 2026 ECO-DRIVE • A green mobility e-commerce project.")), /* @__PURE__ */ import_react3.default.createElement("p", { className: "max-w-7xl mx-auto mt-6 pt-4 border-t border-[#E4ECE6] text-center text-xs font-semibold text-slate-600" }, "Student Demo Video created strictly for E-Commerce Course Educational Purposes")));
  }
  return __toCommonJS(stdin_exports);
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-up-right.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/award.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/badge-check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/calendar.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/car.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-left.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-right.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/chevron-up.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/compass.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/credit-card.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/gift.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/leaf.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/map-pin.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/menu.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/minus.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/navigation.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plus.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/rotate-ccw.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/send.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shield-alert.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shield-check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shopping-cart.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sparkles.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/star.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/tree-pine.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/triangle-alert.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/users.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

            document.addEventListener('DOMContentLoaded', function() {
                const root = ReactDOM.createRoot(document.getElementById('root'));

                // Include the compiled error boundary code
                var ErrorBoundaryModule = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // node_modules/react/cjs/react.development.js
  var require_react_development = __commonJS({
    "node_modules/react/cjs/react.development.js"(exports, module) {
      "use strict";
      (function() {
        function defineDeprecationWarning(methodName, info) {
          Object.defineProperty(Component.prototype, methodName, {
            get: function() {
              console.warn(
                "%s(...) is deprecated in plain JavaScript React classes. %s",
                info[0],
                info[1]
              );
            }
          });
        }
        function getIteratorFn(maybeIterable) {
          if (null === maybeIterable || "object" !== typeof maybeIterable)
            return null;
          maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
          return "function" === typeof maybeIterable ? maybeIterable : null;
        }
        function warnNoop(publicInstance, callerName) {
          publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
          var warningKey = publicInstance + "." + callerName;
          didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error(
            "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
            callerName,
            publicInstance
          ), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
        }
        function Component(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        function ComponentDummy() {
        }
        function PureComponent(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          try {
            testStringCoercion(value);
            var JSCompiler_inline_result = false;
          } catch (e) {
            JSCompiler_inline_result = true;
          }
          if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(
              JSCompiler_inline_result,
              "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
              JSCompiler_inline_result$jscomp$0
            );
            return testStringCoercion(value);
          }
        }
        function getComponentNameFromType(type) {
          if (null == type)
            return null;
          if ("function" === typeof type)
            return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
          if ("string" === typeof type)
            return type;
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
              return "Activity";
          }
          if ("object" === typeof type)
            switch ("number" === typeof type.tag && console.error(
              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
            ), type.$$typeof) {
              case REACT_PORTAL_TYPE:
                return "Portal";
              case REACT_CONTEXT_TYPE:
                return (type.displayName || "Context") + ".Provider";
              case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
              case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
              case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                  return getComponentNameFromType(type(innerType));
                } catch (x) {
                }
            }
          return null;
        }
        function getTaskName(type) {
          if (type === REACT_FRAGMENT_TYPE)
            return "<>";
          if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
            return "<...>";
          try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
          } catch (x) {
            return "<...>";
          }
        }
        function getOwner() {
          var dispatcher = ReactSharedInternals.A;
          return null === dispatcher ? null : dispatcher.getOwner();
        }
        function UnknownOwner() {
          return Error("react-stack-top-frame");
        }
        function hasValidKey(config) {
          if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning)
              return false;
          }
          return void 0 !== config.key;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
              "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
              displayName
            ));
          }
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function elementRefGetterWithDeprecationWarning() {
          var componentName = getComponentNameFromType(this.type);
          didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
            "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
          ));
          componentName = this.props.ref;
          return void 0 !== componentName ? componentName : null;
        }
        function ReactElement(type, key, self, source, owner, props, debugStack, debugTask) {
          self = props.ref;
          type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type,
            key,
            props,
            _owner: owner
          };
          null !== (void 0 !== self ? self : null) ? Object.defineProperty(type, "ref", {
            enumerable: false,
            get: elementRefGetterWithDeprecationWarning
          }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
          type._store = {};
          Object.defineProperty(type._store, "validated", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: 0
          });
          Object.defineProperty(type, "_debugInfo", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: null
          });
          Object.defineProperty(type, "_debugStack", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugStack
          });
          Object.defineProperty(type, "_debugTask", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugTask
          });
          Object.freeze && (Object.freeze(type.props), Object.freeze(type));
          return type;
        }
        function cloneAndReplaceKey(oldElement, newKey) {
          newKey = ReactElement(
            oldElement.type,
            newKey,
            void 0,
            void 0,
            oldElement._owner,
            oldElement.props,
            oldElement._debugStack,
            oldElement._debugTask
          );
          oldElement._store && (newKey._store.validated = oldElement._store.validated);
          return newKey;
        }
        function isValidElement(object) {
          return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        function escape(key) {
          var escaperLookup = { "=": "=0", ":": "=2" };
          return "$" + key.replace(/[=:]/g, function(match) {
            return escaperLookup[match];
          });
        }
        function getElementKey(element, index) {
          return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
        }
        function noop$1() {
        }
        function resolveThenable(thenable) {
          switch (thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
            default:
              switch ("string" === typeof thenable.status ? thenable.then(noop$1, noop$1) : (thenable.status = "pending", thenable.then(
                function(fulfilledValue) {
                  "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
                },
                function(error) {
                  "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
                }
              )), thenable.status) {
                case "fulfilled":
                  return thenable.value;
                case "rejected":
                  throw thenable.reason;
              }
          }
          throw thenable;
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
          var type = typeof children;
          if ("undefined" === type || "boolean" === type)
            children = null;
          var invokeCallback = false;
          if (null === children)
            invokeCallback = true;
          else
            switch (type) {
              case "bigint":
              case "string":
              case "number":
                invokeCallback = true;
                break;
              case "object":
                switch (children.$$typeof) {
                  case REACT_ELEMENT_TYPE:
                  case REACT_PORTAL_TYPE:
                    invokeCallback = true;
                    break;
                  case REACT_LAZY_TYPE:
                    return invokeCallback = children._init, mapIntoArray(
                      invokeCallback(children._payload),
                      array,
                      escapedPrefix,
                      nameSoFar,
                      callback
                    );
                }
            }
          if (invokeCallback) {
            invokeCallback = children;
            callback = callback(invokeCallback);
            var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
            isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
              return c;
            })) : null != callback && (isValidElement(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(
              callback,
              escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(
                userProvidedKeyEscapeRegex,
                "$&/"
              ) + "/") + childKey
            ), "" !== nameSoFar && null != invokeCallback && isValidElement(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
            return 1;
          }
          invokeCallback = 0;
          childKey = "" === nameSoFar ? "." : nameSoFar + ":";
          if (isArrayImpl(children))
            for (var i = 0; i < children.length; i++)
              nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
                nameSoFar,
                array,
                escapedPrefix,
                type,
                callback
              );
          else if (i = getIteratorFn(children), "function" === typeof i)
            for (i === children.entries && (didWarnAboutMaps || console.warn(
              "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
            ), didWarnAboutMaps = true), children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
              nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
                nameSoFar,
                array,
                escapedPrefix,
                type,
                callback
              );
          else if ("object" === type) {
            if ("function" === typeof children.then)
              return mapIntoArray(
                resolveThenable(children),
                array,
                escapedPrefix,
                nameSoFar,
                callback
              );
            array = String(children);
            throw Error(
              "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
            );
          }
          return invokeCallback;
        }
        function mapChildren(children, func, context) {
          if (null == children)
            return children;
          var result = [], count = 0;
          mapIntoArray(children, result, "", "", function(child) {
            return func.call(context, child, count++);
          });
          return result;
        }
        function lazyInitializer(payload) {
          if (-1 === payload._status) {
            var ctor = payload._result;
            ctor = ctor();
            ctor.then(
              function(moduleObject) {
                if (0 === payload._status || -1 === payload._status)
                  payload._status = 1, payload._result = moduleObject;
              },
              function(error) {
                if (0 === payload._status || -1 === payload._status)
                  payload._status = 2, payload._result = error;
              }
            );
            -1 === payload._status && (payload._status = 0, payload._result = ctor);
          }
          if (1 === payload._status)
            return ctor = payload._result, void 0 === ctor && console.error(
              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
              ctor
            ), "default" in ctor || console.error(
              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
              ctor
            ), ctor.default;
          throw payload._result;
        }
        function resolveDispatcher() {
          var dispatcher = ReactSharedInternals.H;
          null === dispatcher && console.error(
            "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
          );
          return dispatcher;
        }
        function noop() {
        }
        function enqueueTask(task) {
          if (null === enqueueTaskImpl)
            try {
              var requireString = ("require" + Math.random()).slice(0, 7);
              enqueueTaskImpl = (module && module[requireString]).call(
                module,
                "timers"
              ).setImmediate;
            } catch (_err) {
              enqueueTaskImpl = function(callback) {
                false === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = true, "undefined" === typeof MessageChannel && console.error(
                  "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
                ));
                var channel = new MessageChannel();
                channel.port1.onmessage = callback;
                channel.port2.postMessage(void 0);
              };
            }
          return enqueueTaskImpl(task);
        }
        function aggregateErrors(errors) {
          return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
        }
        function popActScope(prevActQueue, prevActScopeDepth) {
          prevActScopeDepth !== actScopeDepth - 1 && console.error(
            "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
          );
          actScopeDepth = prevActScopeDepth;
        }
        function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
          var queue = ReactSharedInternals.actQueue;
          if (null !== queue)
            if (0 !== queue.length)
              try {
                flushActQueue(queue);
                enqueueTask(function() {
                  return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                });
                return;
              } catch (error) {
                ReactSharedInternals.thrownErrors.push(error);
              }
            else
              ReactSharedInternals.actQueue = null;
          0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
        }
        function flushActQueue(queue) {
          if (!isFlushing) {
            isFlushing = true;
            var i = 0;
            try {
              for (; i < queue.length; i++) {
                var callback = queue[i];
                do {
                  ReactSharedInternals.didUsePromise = false;
                  var continuation = callback(false);
                  if (null !== continuation) {
                    if (ReactSharedInternals.didUsePromise) {
                      queue[i] = callback;
                      queue.splice(0, i);
                      return;
                    }
                    callback = continuation;
                  } else
                    break;
                } while (1);
              }
              queue.length = 0;
            } catch (error) {
              queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
            } finally {
              isFlushing = false;
            }
          }
        }
        "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
        var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        Symbol.for("react.provider");
        var REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
          isMounted: function() {
            return false;
          },
          enqueueForceUpdate: function(publicInstance) {
            warnNoop(publicInstance, "forceUpdate");
          },
          enqueueReplaceState: function(publicInstance) {
            warnNoop(publicInstance, "replaceState");
          },
          enqueueSetState: function(publicInstance) {
            warnNoop(publicInstance, "setState");
          }
        }, assign = Object.assign, emptyObject = {};
        Object.freeze(emptyObject);
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function(partialState, callback) {
          if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
            throw Error(
              "takes an object of state variables to update or a function which returns an object of state variables."
            );
          this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function(callback) {
          this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        var deprecatedAPIs = {
          isMounted: [
            "isMounted",
            "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
          ],
          replaceState: [
            "replaceState",
            "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
          ]
        }, fnName;
        for (fnName in deprecatedAPIs)
          deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
        ComponentDummy.prototype = Component.prototype;
        deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
        deprecatedAPIs.constructor = PureComponent;
        assign(deprecatedAPIs, Component.prototype);
        deprecatedAPIs.isPureReactComponent = true;
        var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = {
          H: null,
          A: null,
          T: null,
          S: null,
          V: null,
          actQueue: null,
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false,
          didUsePromise: false,
          thrownErrors: [],
          getCurrentStack: null,
          recentlyCreatedOwnerStacks: 0
        }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
          return null;
        };
        deprecatedAPIs = {
          "react-stack-bottom-frame": function(callStackForError) {
            return callStackForError();
          }
        };
        var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
        var didWarnAboutElementRef = {};
        var unknownOwnerDebugStack = deprecatedAPIs["react-stack-bottom-frame"].bind(deprecatedAPIs, UnknownOwner)();
        var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
        var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
          if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
            var event = new window.ErrorEvent("error", {
              bubbles: true,
              cancelable: true,
              message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
              error
            });
            if (!window.dispatchEvent(event))
              return;
          } else if ("object" === typeof process && "function" === typeof process.emit) {
            process.emit("uncaughtException", error);
            return;
          }
          console.error(error);
        }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
          queueMicrotask(function() {
            return queueMicrotask(callback);
          });
        } : enqueueTask;
        deprecatedAPIs = Object.freeze({
          __proto__: null,
          c: function(size) {
            return resolveDispatcher().useMemoCache(size);
          }
        });
        exports.Children = {
          map: mapChildren,
          forEach: function(children, forEachFunc, forEachContext) {
            mapChildren(
              children,
              function() {
                forEachFunc.apply(this, arguments);
              },
              forEachContext
            );
          },
          count: function(children) {
            var n = 0;
            mapChildren(children, function() {
              n++;
            });
            return n;
          },
          toArray: function(children) {
            return mapChildren(children, function(child) {
              return child;
            }) || [];
          },
          only: function(children) {
            if (!isValidElement(children))
              throw Error(
                "React.Children.only expected to receive a single React element child."
              );
            return children;
          }
        };
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
        exports.__COMPILER_RUNTIME = deprecatedAPIs;
        exports.act = function(callback) {
          var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
          actScopeDepth++;
          var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = false;
          try {
            var result = callback();
          } catch (error) {
            ReactSharedInternals.thrownErrors.push(error);
          }
          if (0 < ReactSharedInternals.thrownErrors.length)
            throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
          if (null !== result && "object" === typeof result && "function" === typeof result.then) {
            var thenable = result;
            queueSeveralMicrotasks(function() {
              didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
                "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
              ));
            });
            return {
              then: function(resolve, reject) {
                didAwaitActCall = true;
                thenable.then(
                  function(returnValue) {
                    popActScope(prevActQueue, prevActScopeDepth);
                    if (0 === prevActScopeDepth) {
                      try {
                        flushActQueue(queue), enqueueTask(function() {
                          return recursivelyFlushAsyncActWork(
                            returnValue,
                            resolve,
                            reject
                          );
                        });
                      } catch (error$0) {
                        ReactSharedInternals.thrownErrors.push(error$0);
                      }
                      if (0 < ReactSharedInternals.thrownErrors.length) {
                        var _thrownError = aggregateErrors(
                          ReactSharedInternals.thrownErrors
                        );
                        ReactSharedInternals.thrownErrors.length = 0;
                        reject(_thrownError);
                      }
                    } else
                      resolve(returnValue);
                  },
                  function(error) {
                    popActScope(prevActQueue, prevActScopeDepth);
                    0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(
                      ReactSharedInternals.thrownErrors
                    ), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
                  }
                );
              }
            };
          }
          var returnValue$jscomp$0 = result;
          popActScope(prevActQueue, prevActScopeDepth);
          0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
            didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
              "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
            ));
          }), ReactSharedInternals.actQueue = null);
          if (0 < ReactSharedInternals.thrownErrors.length)
            throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
          return {
            then: function(resolve, reject) {
              didAwaitActCall = true;
              0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
                return recursivelyFlushAsyncActWork(
                  returnValue$jscomp$0,
                  resolve,
                  reject
                );
              })) : resolve(returnValue$jscomp$0);
            }
          };
        };
        exports.cache = function(fn) {
          return function() {
            return fn.apply(null, arguments);
          };
        };
        exports.captureOwnerStack = function() {
          var getCurrentStack = ReactSharedInternals.getCurrentStack;
          return null === getCurrentStack ? null : getCurrentStack();
        };
        exports.cloneElement = function(element, config, children) {
          if (null === element || void 0 === element)
            throw Error(
              "The argument must be a React element, but you passed " + element + "."
            );
          var props = assign({}, element.props), key = element.key, owner = element._owner;
          if (null != config) {
            var JSCompiler_inline_result;
            a: {
              if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
                config,
                "ref"
              ).get) && JSCompiler_inline_result.isReactWarning) {
                JSCompiler_inline_result = false;
                break a;
              }
              JSCompiler_inline_result = void 0 !== config.ref;
            }
            JSCompiler_inline_result && (owner = getOwner());
            hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
            for (propName in config)
              !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
          }
          var propName = arguments.length - 2;
          if (1 === propName)
            props.children = children;
          else if (1 < propName) {
            JSCompiler_inline_result = Array(propName);
            for (var i = 0; i < propName; i++)
              JSCompiler_inline_result[i] = arguments[i + 2];
            props.children = JSCompiler_inline_result;
          }
          props = ReactElement(
            element.type,
            key,
            void 0,
            void 0,
            owner,
            props,
            element._debugStack,
            element._debugTask
          );
          for (key = 2; key < arguments.length; key++)
            owner = arguments[key], isValidElement(owner) && owner._store && (owner._store.validated = 1);
          return props;
        };
        exports.createContext = function(defaultValue) {
          defaultValue = {
            $$typeof: REACT_CONTEXT_TYPE,
            _currentValue: defaultValue,
            _currentValue2: defaultValue,
            _threadCount: 0,
            Provider: null,
            Consumer: null
          };
          defaultValue.Provider = defaultValue;
          defaultValue.Consumer = {
            $$typeof: REACT_CONSUMER_TYPE,
            _context: defaultValue
          };
          defaultValue._currentRenderer = null;
          defaultValue._currentRenderer2 = null;
          return defaultValue;
        };
        exports.createElement = function(type, config, children) {
          for (var i = 2; i < arguments.length; i++) {
            var node = arguments[i];
            isValidElement(node) && node._store && (node._store.validated = 1);
          }
          i = {};
          node = null;
          if (null != config)
            for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn(
              "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
            )), hasValidKey(config) && (checkKeyStringCoercion(config.key), node = "" + config.key), config)
              hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
          var childrenLength = arguments.length - 2;
          if (1 === childrenLength)
            i.children = children;
          else if (1 < childrenLength) {
            for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++)
              childArray[_i] = arguments[_i + 2];
            Object.freeze && Object.freeze(childArray);
            i.children = childArray;
          }
          if (type && type.defaultProps)
            for (propName in childrenLength = type.defaultProps, childrenLength)
              void 0 === i[propName] && (i[propName] = childrenLength[propName]);
          node && defineKeyPropWarningGetter(
            i,
            "function" === typeof type ? type.displayName || type.name || "Unknown" : type
          );
          var propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
          return ReactElement(
            type,
            node,
            void 0,
            void 0,
            getOwner(),
            i,
            propName ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
            propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
          );
        };
        exports.createRef = function() {
          var refObject = { current: null };
          Object.seal(refObject);
          return refObject;
        };
        exports.forwardRef = function(render) {
          null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error(
            "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
          ) : "function" !== typeof render ? console.error(
            "forwardRef requires a render function but was given %s.",
            null === render ? "null" : typeof render
          ) : 0 !== render.length && 2 !== render.length && console.error(
            "forwardRef render functions accept exactly two parameters: props and ref. %s",
            1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
          );
          null != render && null != render.defaultProps && console.error(
            "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
          );
          var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
          Object.defineProperty(elementType, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return ownName;
            },
            set: function(name) {
              ownName = name;
              render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
            }
          });
          return elementType;
        };
        exports.isValidElement = isValidElement;
        exports.lazy = function(ctor) {
          return {
            $$typeof: REACT_LAZY_TYPE,
            _payload: { _status: -1, _result: ctor },
            _init: lazyInitializer
          };
        };
        exports.memo = function(type, compare) {
          null == type && console.error(
            "memo: The first argument must be a component. Instead received: %s",
            null === type ? "null" : typeof type
          );
          compare = {
            $$typeof: REACT_MEMO_TYPE,
            type,
            compare: void 0 === compare ? null : compare
          };
          var ownName;
          Object.defineProperty(compare, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return ownName;
            },
            set: function(name) {
              ownName = name;
              type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
            }
          });
          return compare;
        };
        exports.startTransition = function(scope) {
          var prevTransition = ReactSharedInternals.T, currentTransition = {};
          ReactSharedInternals.T = currentTransition;
          currentTransition._updatedFibers = /* @__PURE__ */ new Set();
          try {
            var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
            null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
            "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
          } catch (error) {
            reportGlobalError(error);
          } finally {
            null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn(
              "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
            )), ReactSharedInternals.T = prevTransition;
          }
        };
        exports.unstable_useCacheRefresh = function() {
          return resolveDispatcher().useCacheRefresh();
        };
        exports.use = function(usable) {
          return resolveDispatcher().use(usable);
        };
        exports.useActionState = function(action, initialState, permalink) {
          return resolveDispatcher().useActionState(
            action,
            initialState,
            permalink
          );
        };
        exports.useCallback = function(callback, deps) {
          return resolveDispatcher().useCallback(callback, deps);
        };
        exports.useContext = function(Context) {
          var dispatcher = resolveDispatcher();
          Context.$$typeof === REACT_CONSUMER_TYPE && console.error(
            "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
          );
          return dispatcher.useContext(Context);
        };
        exports.useDebugValue = function(value, formatterFn) {
          return resolveDispatcher().useDebugValue(value, formatterFn);
        };
        exports.useDeferredValue = function(value, initialValue) {
          return resolveDispatcher().useDeferredValue(value, initialValue);
        };
        exports.useEffect = function(create, createDeps, update) {
          null == create && console.warn(
            "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          var dispatcher = resolveDispatcher();
          if ("function" === typeof update)
            throw Error(
              "useEffect CRUD overload is not enabled in this build of React."
            );
          return dispatcher.useEffect(create, createDeps);
        };
        exports.useId = function() {
          return resolveDispatcher().useId();
        };
        exports.useImperativeHandle = function(ref, create, deps) {
          return resolveDispatcher().useImperativeHandle(ref, create, deps);
        };
        exports.useInsertionEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useInsertionEffect(create, deps);
        };
        exports.useLayoutEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useLayoutEffect(create, deps);
        };
        exports.useMemo = function(create, deps) {
          return resolveDispatcher().useMemo(create, deps);
        };
        exports.useOptimistic = function(passthrough, reducer) {
          return resolveDispatcher().useOptimistic(passthrough, reducer);
        };
        exports.useReducer = function(reducer, initialArg, init) {
          return resolveDispatcher().useReducer(reducer, initialArg, init);
        };
        exports.useRef = function(initialValue) {
          return resolveDispatcher().useRef(initialValue);
        };
        exports.useState = function(initialState) {
          return resolveDispatcher().useState(initialState);
        };
        exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
          return resolveDispatcher().useSyncExternalStore(
            subscribe,
            getSnapshot,
            getServerSnapshot
          );
        };
        exports.useTransition = function() {
          return resolveDispatcher().useTransition();
        };
        exports.version = "19.1.0";
        "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
      })();
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (false) {
        module.exports = null;
      } else {
        module.exports = require_react_development();
      }
    }
  });

  // <stdin>
  var require_stdin = __commonJS({
    "<stdin>"(exports, module) {
      var React = require_react();
      function createErrorBoundary() {
        return class ErrorBoundary extends React.Component {
          constructor(props) {
            super(props);
            this.state = {
              hasError: false,
              error: null,
              errorInfo: null,
              isCopied: false,
              isMinimized: false,
              isFullWidth: true,
              copyButtonState: "default"
            };
            this.copyErrorToClipboard = this.copyErrorToClipboard.bind(this);
            this.toggleMinimize = this.toggleMinimize.bind(this);
            this.toggleFullWidth = this.toggleFullWidth.bind(this);
          }
          static getDerivedStateFromError(error) {
            return {
              hasError: true,
              error,
              errorInfo: null,
              isCopied: false,
              isMinimized: false,
              // Start expanded when error occurs
              isFullWidth: false,
              copyButtonState: "default"
            };
          }
          componentDidCatch(error, errorInfo) {
            this.setState({
              error,
              errorInfo
            });
            console.error("Error caught by ErrorBoundary:", error, errorInfo);
          }
          copyErrorToClipboard() {
            if (this.state.error) {
              const errorText = `Error: ${this.state.error.toString()}

Component Stack:
${this.state.errorInfo ? this.state.errorInfo.componentStack : "Not available"}`;
              const fallbackCopyTextToClipboard = (text) => {
                const textArea = document.createElement("textarea");
                textArea.value = text;
                textArea.style.top = "0";
                textArea.style.left = "0";
                textArea.style.position = "fixed";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                  const successful = document.execCommand("copy");
                  const msg = successful ? "Text copied to clipboard" : "Failed to copy text";
                  console.log(msg);
                  this.setState({
                    isCopied: successful,
                    copyButtonState: successful ? "copied" : "default"
                  });
                  if (successful) {
                    setTimeout(() => {
                      this.setState({
                        isCopied: false,
                        copyButtonState: "default"
                      });
                    }, 2e3);
                  }
                } catch (err) {
                  console.error("Fallback: Failed to copy text: ", err);
                } finally {
                  document.body.removeChild(textArea);
                }
              };
              if (!navigator.clipboard) {
                fallbackCopyTextToClipboard(errorText);
                return;
              }
              navigator.clipboard.writeText(errorText).then(() => {
                this.setState({
                  isCopied: true,
                  copyButtonState: "copied"
                });
                setTimeout(() => {
                  this.setState({
                    isCopied: false,
                    copyButtonState: "default"
                  });
                }, 2e3);
              }).catch((err) => {
                console.error("Failed to copy error details:", err);
                fallbackCopyTextToClipboard(errorText);
              });
            }
          }
          toggleMinimize() {
            this.setState((prevState) => ({
              isMinimized: !prevState.isMinimized,
              // If minimizing, ensure it's not full width
              isFullWidth: prevState.isMinimized ? prevState.isFullWidth : false
            }));
          }
          toggleFullWidth() {
            if (!this.state.isMinimized) {
              this.setState((prevState) => ({
                isFullWidth: !prevState.isFullWidth
              }));
            }
          }
          render() {
            if (this.state.hasError) {
              const { isMinimized, isFullWidth, isCopied, error, errorInfo } = this.state;
              const AlertTriangleIcon = (_a) => {
                var _b = _a, { className } = _b, otherProps = __objRest(_b, ["className"]);
                return /* @__PURE__ */ React.createElement(
                  "svg",
                  __spreadValues({
                    xmlns: "http://www.w3.org/2000/svg",
                    width: isMinimized ? "16" : "20",
                    height: isMinimized ? "16" : "20",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: className || "text-red-500 dark:text-red-400"
                  }, otherProps),
                  /* @__PURE__ */ React.createElement("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
                  /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
                  /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" })
                );
              };
              const CopyIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                /* @__PURE__ */ React.createElement("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
              );
              const MinimizeIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" })
              );
              const ExpandIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("polyline", { points: "15 3 21 3 21 9" }),
                /* @__PURE__ */ React.createElement("polyline", { points: "9 21 3 21 3 15" }),
                /* @__PURE__ */ React.createElement("line", { x1: "21", y1: "3", x2: "14", y2: "10" }),
                /* @__PURE__ */ React.createElement("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
              );
              const CompressIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("polyline", { points: "4 14 10 14 10 20" }),
                /* @__PURE__ */ React.createElement("polyline", { points: "20 10 14 10 14 4" }),
                /* @__PURE__ */ React.createElement("line", { x1: "14", y1: "10", x2: "21", y2: "3" }),
                /* @__PURE__ */ React.createElement("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
              );
              const RefreshIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("path", { d: "M23 4v6h-6" }),
                /* @__PURE__ */ React.createElement("path", { d: "M1 20v-6h6" }),
                /* @__PURE__ */ React.createElement("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })
              );
              const CheckIcon = () => /* @__PURE__ */ React.createElement(
                "svg",
                {
                  xmlns: "http://www.w3.org/2000/svg",
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                },
                /* @__PURE__ */ React.createElement("path", { d: "M20 6L9 17l-5-5" })
              );
              if (isMinimized) {
                return /* @__PURE__ */ React.createElement(React.Fragment, null, this.props.children, /* @__PURE__ */ React.createElement(
                  "div",
                  {
                    className: "fixed bottom-4 right-4 z-[9999]",
                    onClick: this.toggleMinimize
                  },
                  /* @__PURE__ */ React.createElement("div", { className: "group flex items-center justify-center w-10 h-10 rounded-full bg-red-500 shadow-lg cursor-pointer hover:bg-red-600 transition-colors dark:bg-red-700 dark:hover:bg-red-600" }, /* @__PURE__ */ React.createElement(AlertTriangleIcon, { className: "text-white dark:text-gray-100" }), /* @__PURE__ */ React.createElement("div", { className: "absolute right-12 bottom-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap dark:bg-gray-900 shadow-md" }, "Error - Click to expand"))
                ));
              }
              const baseContainerClasses = "fixed bottom-0 z-[9999] transition-all duration-300 ease-in-out mb-8";
              const innerBoxBaseClasses = "relative overflow-hidden rounded-lg border border-red-300 bg-white shadow-xl dark:border-red-700 dark:bg-gray-950";
              const positionAndWidthClass = isFullWidth ? "inset-x-0 w-full" : "right-4 w-[32rem] max-w-[90vw]";
              const paddingClass = isFullWidth ? "p-4" : "";
              return /* @__PURE__ */ React.createElement(React.Fragment, null, this.props.children, /* @__PURE__ */ React.createElement("div", { className: `${baseContainerClasses} ${positionAndWidthClass} ${paddingClass}` }, /* @__PURE__ */ React.createElement(
                "div",
                {
                  className: `${innerBoxBaseClasses} ${isFullWidth ? "mx-auto" : ""}`,
                  style: isFullWidth ? { maxWidth: "100%" } : {}
                },
                /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between bg-gradient-to-r from-red-100 to-red-200 px-3 py-2 dark:from-red-950/50 dark:to-red-900/50" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(AlertTriangleIcon, { className: "text-red-500 dark:text-red-400" }), /* @__PURE__ */ React.createElement("h3", { className: "text-sm font-semibold text-red-800 dark:text-red-300" }, "Sorry, something went wrong")), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-1" }, /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: () => window.location.reload(),
                    className: "rounded p-1 text-gray-600 hover:bg-red-200/50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-red-800/50 dark:hover:text-gray-200 transition-colors",
                    title: "Refresh page"
                  },
                  /* @__PURE__ */ React.createElement(RefreshIcon, null)
                ), /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: this.toggleFullWidth,
                    className: "rounded p-1 text-gray-600 hover:bg-red-200/50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-red-800/50 dark:hover:text-gray-200 transition-colors",
                    title: isFullWidth ? "Reduce width" : "Expand to full width"
                  },
                  isFullWidth ? /* @__PURE__ */ React.createElement(CompressIcon, null) : /* @__PURE__ */ React.createElement(ExpandIcon, null)
                ), /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: this.toggleMinimize,
                    className: "rounded p-1 text-gray-600 hover:bg-red-200/50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-red-800/50 dark:hover:text-gray-200 transition-colors",
                    title: "Minimize"
                  },
                  /* @__PURE__ */ React.createElement(MinimizeIcon, null)
                ))),
                /* @__PURE__ */ React.createElement("div", { className: "p-4" }, /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-700 dark:text-gray-300" }, "You can copy the error details and ask Gemini to fix the error.")), /* @__PURE__ */ React.createElement(
                  "div",
                  {
                    className: `overflow-auto rounded bg-gray-50 p-3 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 scrollbar-none ${isFullWidth ? "max-h-[40vh]" : "max-h-60"}`
                  },
                  /* @__PURE__ */ React.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ React.createElement("h4", { className: "text-xs uppercase font-semibold text-gray-500 dark:text-gray-400" }, "Error Message:"), /* @__PURE__ */ React.createElement("p", { className: "font-mono text-xs text-red-700 dark:text-red-400 break-words px-2 py-1.5 bg-red-50 dark:bg-red-900/30 rounded border border-red-100 dark:border-red-900/50" }, error ? error.toString() : "No error message available.")), errorInfo && /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ React.createElement("h4", { className: "text-xs uppercase font-semibold text-gray-500 dark:text-gray-400" }, "Component Stack:"), /* @__PURE__ */ React.createElement("pre", { className: "whitespace-pre-wrap font-mono text-xs text-gray-700 dark:text-gray-300 px-2 py-1.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700" }, errorInfo.componentStack)))
                ), /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React.createElement(
                  "button",
                  {
                    onClick: this.copyErrorToClipboard,
                    className: `flex items-center justify-center gap-2 px-4 py-2 text-white rounded-md transition-colors w-full ${this.state.copyButtonState === "copied" ? "bg-blue-600 hover:bg-blue-700" : "bg-indigo-600 hover:bg-indigo-700"}`
                  },
                  this.state.copyButtonState === "copied" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CheckIcon, null), "Copied to Clipboard!") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CopyIcon, null), "Copy Error Details")
                )))
              )));
            }
            return this.props.children;
          }
        };
      }
      module.exports = { createErrorBoundary };
    }
  });
  return require_stdin();
})();
/*! Bundled license information:

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/


                // Use the exported createErrorBoundary function
                const ErrorBoundary = ErrorBoundaryModule.createErrorBoundary();

                const AppComponent = React.createElement(
                    ErrorBoundary,
                    null,
                    React.createElement(App.default, null)
                );
                root.render(AppComponent);
            });
        