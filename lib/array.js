"use strict";

require("core-js/modules/es.array.filter.js");
require("core-js/modules/es.array.map.js");
require("core-js/modules/es.array.sort.js");
require("core-js/modules/es.object.to-string.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.map = exports.filter = void 0;
exports.reduce = reduce;
exports.sort = void 0;
require("core-js/modules/es.array.concat.js");
require("core-js/modules/es.function.name.js");
require("core-js/modules/es.number.constructor.js");
require("core-js/modules/es.parse-int.js");
var INFINITY = Number.POSITIVE_INFINITY;
var POSITIVE = +1; // move right
var NEGATIVE = -1; // move left

var inVisible = function inVisible(_ref) {
  var display = _ref.display,
    visibility = _ref.visibility;
  return display === 'none' || visibility === 'hidden';
};
var isVisible = function isVisible(computedStyle) {
  return !inVisible(computedStyle);
};
var toNumber = function toNumber(value) {
  return parseInt(value, 10);
};
var _getVisibilityFromComputedStyle = function getVisibilityFromComputedStyle(element, parentElement) {
  return isVisible(getComputedStyle(element)) ? element !== parentElement ? _getVisibilityFromComputedStyle(element.parentElement, parentElement) : true : false;
};

/*
 *  Recursion can stop at the "pentonville" element, which is passed as
 *  "p", otherwise defaulting to the "document.documentElement" element
 *  (which is the <html /> element) if it is not passed
 */
var filter = exports.filter = function filter(e) {
  var p = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document.documentElement;
  return _getVisibilityFromComputedStyle(e, p);
};

/*
 *  Zero and NaN are falsy so default to Infinity (which may as well
 *  be zero or NaN because it here means "a number other than any
 *  possible positive tabindex")
 *
 *  The value of "order" is just the position of this element in the
 *  NodeList which results from the DOM query
 */
var map = exports.map = function map(delta, order) {
  return {
    delta: delta,
    order: order,
    index: toNumber(delta.getAttribute('tabindex')) || INFINITY
  };
};

/*
 *  'currentOrder' and 'siblingOrder' can never be equal (because each
 *  number represents an element's position in the DOM, and no two
 *  elements can occupy the same position) so it's only necessary
 *  to compare these numbers with "more than" or "less than": here,
 *  the comparison is with "less than" and, consequently, "else"
 *  necessarily implies "more than"
 */
var sort = exports.sort = function sort(_ref2, _ref3) {
  var currentOrder = _ref2.order,
    currentIndex = _ref2.index;
  var siblingOrder = _ref3.order,
    siblingIndex = _ref3.index;
  return currentOrder < siblingOrder ? currentIndex === INFINITY ? siblingIndex === INFINITY ? NEGATIVE : POSITIVE : siblingIndex === INFINITY ? NEGATIVE : currentIndex - siblingIndex : currentIndex === INFINITY ? POSITIVE : siblingIndex === INFINITY ? NEGATIVE : currentIndex - siblingIndex;
};
function reduce(array, _ref4, i, a) {
  var delta = _ref4.delta;
  if (i) {
    var type = delta.type;
    if (type === 'radio') {
      var n = i - 1;
      var alpha = a[n].delta; // const { [n]: { delta: alpha } } = a

      var TYPE = alpha.type;
      if (type === TYPE) {
        var name = delta.name;
        var NAME = alpha.name;
        if (name === NAME) {
          return array;
        }
      }
    }
  }
  return array.concat(delta);
}