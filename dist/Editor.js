"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireWildcard(require("react"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != _typeof(e) && "function" != typeof e) return { "default": e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n["default"] = e, t && t.set(e, n), n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var Editor = function Editor(_ref) {
  var _ref$value = _ref.value,
    value = _ref$value === void 0 ? '' : _ref$value,
    onChange = _ref.onChange;
  var editorRef = (0, _react.useRef)();
  var handleInput = function handleInput() {
    var html = editorRef.current.innerHTML;
    onChange && onChange(html);
  };
  var format = function format(command) {
    var value = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    document.execCommand(command, false, value);
    handleInput();
    placeCaretAtEnd(editorRef.current);
  };
  var insertLink = function insertLink() {
    var url = prompt('Enter a URL');
    if (url) format('createLink', url);
  };

  // Set initial HTML only once
  (0, _react.useEffect)(function () {
    if (editorRef.current && !editorRef.current.innerHTML && value) {
      editorRef.current.innerHTML = value;
      placeCaretAtEnd(editorRef.current);
    }
  }, [value]);
  return /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      width: '100%',
      maxWidth: '800px'
    }
  }, /*#__PURE__*/_react["default"].createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      border: '1px solid #ddd',
      padding: '10px',
      backgroundColor: '#f9f9f9'
    }
  }, /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('bold');
    },
    style: buttonStyle
  }, "B"), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('italic');
    },
    style: buttonStyle
  }, "I"), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('underline');
    },
    style: buttonStyle
  }, "U"), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: insertLink,
    style: buttonStyle
  }, "\uD83D\uDD17"), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('removeFormat');
    },
    style: _objectSpread(_objectSpread({}, buttonStyle), {}, {
      color: 'red'
    })
  }, "\u2716"), /*#__PURE__*/_react["default"].createElement("select", {
    onChange: function onChange(e) {
      return format('formatBlock', e.target.value);
    },
    style: selectStyle
  }, /*#__PURE__*/_react["default"].createElement("option", {
    value: ""
  }, "Text"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "h1"
  }, "H1"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "h2"
  }, "H2"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "h3"
  }, "H3"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "pre"
  }, "Code")), /*#__PURE__*/_react["default"].createElement("select", {
    onChange: function onChange(e) {
      return format('fontSize', e.target.value);
    },
    style: selectStyle
  }, /*#__PURE__*/_react["default"].createElement("option", {
    value: "3"
  }, "Normal"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "1"
  }, "XS"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "2"
  }, "SM"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "4"
  }, "LG"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "5"
  }, "XL"), /*#__PURE__*/_react["default"].createElement("option", {
    value: "6"
  }, "2XL")), /*#__PURE__*/_react["default"].createElement("input", {
    type: "color",
    onChange: function onChange(e) {
      return format('foreColor', e.target.value);
    },
    title: "Text Color",
    style: colorInputStyle
  }), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('justifyLeft');
    },
    style: buttonStyle
  }, "\u2B05"), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('justifyCenter');
    },
    style: buttonStyle
  }, "\u2B0D"), /*#__PURE__*/_react["default"].createElement("span", {
    onClick: function onClick() {
      return format('justifyRight');
    },
    style: buttonStyle
  }, "\u27A1")), /*#__PURE__*/_react["default"].createElement("div", {
    ref: editorRef,
    contentEditable: true,
    onInput: handleInput,
    style: {
      minHeight: '200px',
      border: '1px solid #ddd',
      borderTop: '0',
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '0 0 5px 5px',
      outline: 'none'
    }
  }));
};

// ✅ Utility to move caret to the end
function placeCaretAtEnd(el) {
  el.focus();
  var range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false); // Move caret to end
  var sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

// Styled spans instead of buttons
var buttonStyle = {
  padding: '5px 10px',
  border: '1px solid #ccc',
  backgroundColor: '#f1f1f1',
  borderRadius: '4px',
  cursor: 'pointer',
  userSelect: 'none',
  display: 'inline-block'
};
var selectStyle = {
  padding: '5px',
  border: '1px solid #ccc',
  borderRadius: '4px'
};
var colorInputStyle = {
  width: '30px',
  height: '30px',
  border: '1px solid #ccc'
};
var _default = exports["default"] = Editor;