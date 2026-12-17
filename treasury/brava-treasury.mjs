#!/usr/bin/env node
// brava-treasury 0.4.1. Generated from the Brava monorepo (packages/treasury) by pnpm generate; never edit by hand.
// sha256:b25c2baea6f342f37bafde5e4c5248f412a93943eec1c473888159f79a4b7000
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/adapters/cli/main.ts
import os from "os";

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path: path3, errorMaps, issueData } = params;
  const fullPath = [...path3, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path3, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path3;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys2 = this._def.unknownKeys;
      if (unknownKeys2 === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys2 === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys2 === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;

// src/contracts/fields.ts
var filePath = external_exports.string().min(1).describe("A path to a file.");
var folderPath = external_exports.string().min(1).describe("A path to a folder.");
var RFC3339_ZONE = /(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
var isoTime = external_exports.string().datetime({ offset: true }).regex(RFC3339_ZONE, "The zone must be Z or +hh:mm / -hh:mm.").describe("An ISO 8601 time with a zone, such as 2026-12-15T11:00:00Z.");
var numberTextOrNull = external_exports.union([external_exports.number(), external_exports.string(), external_exports.null()]);
function inputContract(id, shape, version = 1) {
  return external_exports.object({ schema: external_exports.literal(`${id}.input.v${String(version)}`), ...shape }).strict().describe(`The input of the ${id} command (its flags).`);
}
function outputContract(id, shape, version = 1) {
  return external_exports.object({
    schema: external_exports.literal(`${id}.output.v${String(version)}`),
    ok: external_exports.literal(true),
    ...shape
  }).strict().describe(`The answer of the ${id} command.`);
}
var anyObject = external_exports.record(external_exports.string(), external_exports.unknown());
function contractFields(contract) {
  if (!(contract instanceof ZodObject)) {
    return [];
  }
  const shape = contract.shape;
  return Object.entries(shape).filter(([field]) => field !== "schema");
}

// src/contracts/decision.ts
var grades = filePath.optional().describe(
  "A path to a file: the grade answer for this mandate, made today. Required when the mandate has risk rules."
);
var complyInput = inputContract("comply", {
  mandate: filePath,
  snapshot: filePath,
  grades
});
var complyOutput = outputContract("comply", {
  pass: external_exports.boolean(),
  rules: external_exports.array(
    external_exports.object({
      rule: external_exports.string(),
      result: external_exports.enum(["pass", "fail"]),
      actual: numberTextOrNull,
      limit: numberTextOrNull
    }).strict()
  )
});
var decideInput = inputContract("decide", {
  mandate: filePath,
  snapshot: filePath,
  grades,
  now: isoTime
});
var decisionWeights = external_exports.array(external_exports.object({ pool: external_exports.string(), pct: external_exports.number() }).strict());
var decideFields = {
  outcome: external_exports.enum(["HOLD", "REBALANCE", "INSUFFICIENT_DATA"]),
  reason: external_exports.string().regex(/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/).describe("A code in capitals with underscores, such as LIMIT_BREACH."),
  weights: decisionWeights,
  gainPp: external_exports.number().nullable()
};
var decideOutput = outputContract("decide", {
  ...decideFields,
  flip: external_exports.string().nullable(),
  missing: external_exports.array(external_exports.string())
});
var decideInputV2 = inputContract(
  "decide",
  {
    mandate: filePath,
    snapshot: filePath,
    grades,
    now: isoTime,
    cost: filePath.optional().describe("A path to a file: a move-cost.v1 quote for the move. Brava quotes none yet.")
  },
  2
);
var costLine = external_exports.object({
  usd: external_exports.number().nullable().describe("The one-off cost of the move in US dollars, as quoted."),
  pctOfPortfolio: external_exports.number().nullable().describe("The cost as a share of the portfolio, in %."),
  paybackDays: external_exports.number().int().nullable().describe("Whole days until the extra yield pays the cost back, rounded up."),
  netGainPp: external_exports.number().nullable().describe("The yield gain minus the cost share: the effect on the first year, in points."),
  source: external_exports.string().nullable().describe("Who quoted the cost.")
}).strict();
var decisionInputs = external_exports.object({
  strategyId: external_exports.string().min(1).describe("The snapshot's portfolio.strategy.id."),
  snapshotAsOf: external_exports.string().min(1).describe("The snapshot's asOf."),
  mandateHash: external_exports.string().min(1).describe("The active mandate's hash.")
}).strict();
var decideOutputV2 = outputContract(
  "decide",
  {
    ...decideFields,
    weights: decisionWeights.describe(
      "REBALANCE: the target. HOLD: the holdings. MOVE_COST_UNKNOWN: the move to price. Otherwise empty."
    ),
    cost: costLine,
    flip: external_exports.string().nullable(),
    missing: external_exports.array(external_exports.string()),
    inputs: decisionInputs.optional()
  },
  2
);
var decideOutputAnyVersion = decideOutputV2.or(decideOutput);
var moveCostV1 = external_exports.object({
  schema: external_exports.literal("move-cost.v1"),
  weights: external_exports.array(
    external_exports.object({ pool: external_exports.string().min(1), pct: external_exports.number().finite().min(0).max(100) }).strict()
  ).min(1).refine((list) => new Set(list.map((w) => w.pool)).size === list.length, {
    message: "a pool id repeats"
  }).describe("The target weights this cost prices; decide uses it only for exactly these."),
  costUsd: external_exports.number().finite().min(0).describe("The one-off cost of the move in US dollars."),
  source: external_exports.string().min(1).describe("Who quoted the cost.")
}).strict().describe("A quote of what one move costs. Brava quotes none yet; a bot never writes one.");
var policyCheckInput = inputContract("policy-check", {
  mandate: filePath,
  snapshot: filePath,
  proposal: filePath,
  grades
});
var policyCheckOutput = outputContract("policy-check", {
  pass: external_exports.boolean(),
  rules: external_exports.array(
    external_exports.object({
      rule: external_exports.string(),
      result: external_exports.enum(["pass", "fail", "unknown"]),
      actual: numberTextOrNull,
      limit: numberTextOrNull
    }).strict()
  )
});
var bravaId = (what) => external_exports.string().min(1).describe(`The ${what} id, from brava_account.`);
var toWeightsInput = inputContract("to-weights", {
  decision: filePath,
  account: filePath.describe(
    "A path to a file: the brava_account answer with include changes, saved as it came, read just before saving."
  ),
  workspace: bravaId("workspace"),
  strategy: bravaId("strategy")
});
var pinnedSlot = external_exports.object({
  kind: external_exports.literal("pinned"),
  poolSlug: external_exports.string().min(1),
  weight: external_exports.number().min(0).max(100)
}).strict();
var targetWritePayload = external_exports.object({
  workspaceId: external_exports.string().min(1),
  strategyId: external_exports.string().min(1),
  weights: external_exports.object({ slots: external_exports.array(pinnedSlot).min(1) }).strict(),
  movements: external_exports.array(external_exports.unknown()).max(0).describe("Always []: the Allocator saves weights only.")
}).strict().describe("The brava_target_write arguments, sent as they are.");
var toWeightsOutput = outputContract("to-weights", { payload: targetWritePayload });
var leafValue = external_exports.union([external_exports.number(), external_exports.string(), external_exports.boolean(), external_exports.null()]);
var verifyChangeInput = inputContract("verify-change", {
  decision: filePath,
  readBack: filePath.describe(
    "A path to a file: the brava_account answer with include changes, saved as it came, read just after saving."
  ),
  workspace: bravaId("workspace"),
  strategy: bravaId("strategy")
});
var verifyChangeOutput = outputContract("verify-change", {
  match: external_exports.boolean().describe("True exactly when differences is empty."),
  differences: external_exports.array(
    external_exports.object({
      path: external_exports.string().describe(
        "What differs: weights.<poolSlug>, weights.(unnamed pool), movements, withdrawalCancels or change (no change, or more than one)."
      ),
      expected: leafValue,
      actual: leafValue
    }).strict()
  )
}).refine((answer) => answer.match === (answer.differences.length === 0), {
  message: "match must be true exactly when differences is empty.",
  path: ["match"]
});
var proposalFile = external_exports.union([
  decideOutputV2,
  decideOutput,
  external_exports.object({ weights: decideOutput.shape.weights }).strict()
]);

// src/contracts/doctor.ts
var doctorInput = inputContract("doctor", {
  in: folderPath.optional().describe("The workspace folder to look in; the current folder when absent.")
});
var doctorOutput = outputContract("doctor", {
  version: external_exports.string().describe("The version of brava-treasury."),
  node: external_exports.object({
    version: external_exports.string().describe("The version of the Node running the tool."),
    minimum: external_exports.string().describe("The oldest Node version the tool supports."),
    supported: external_exports.boolean().describe("Whether the running Node is new enough.")
  }).strict(),
  dir: external_exports.string().describe("The folder that was checked, as given."),
  files: external_exports.array(
    external_exports.object({
      name: external_exports.string(),
      present: external_exports.boolean(),
      from: external_exports.string().describe("The Brava call or command that makes this file.")
    }).strict()
  )
});

// src/contracts/errors.ts
var ERROR_CODES = [
  "MISSING_INPUT",
  "INVALID_INPUT",
  "UNKNOWN_COMMAND",
  "NOT_IMPLEMENTED",
  "INTERNAL_ERROR",
  // BRV-3080: another change waits for a signature on the strategy; the save would replace it.
  "CHANGE_WAITING"
];
var errorV1 = external_exports.object({
  schema: external_exports.literal("error.v1"),
  ok: external_exports.literal(false),
  code: external_exports.enum(ERROR_CODES),
  message: external_exports.string().min(1).describe("What went wrong, in plain words."),
  missing: external_exports.array(external_exports.string()).describe("The flags (or the command) that are missing or wrong; empty when none."),
  next: external_exports.string().min(1).describe("What to do next.")
}).strict().describe("The one shape of every failure.");
function makeError(code, details) {
  return {
    schema: "error.v1",
    ok: false,
    code,
    message: details.message,
    missing: details.missing ?? [],
    next: details.next
  };
}

// src/contracts/journal.ts
var journalAppendInput = inputContract("journal-append", {
  journal: filePath,
  event: filePath,
  now: isoTime
});
var journalAppendOutput = outputContract("journal-append", {
  entry: external_exports.object({ at: isoTime, type: external_exports.string(), summary: external_exports.string() }).strict(),
  written: filePath.describe("The journal file the entry was written to.")
});

// src/contracts/mandate-profiles.ts
var mandateProfile = external_exports.object({
  name: external_exports.string().min(1),
  label: external_exports.string().min(1),
  fields: external_exports.record(external_exports.string().min(1), external_exports.unknown())
}).strict();
var mandateProfilesV1 = external_exports.object({
  schema: external_exports.literal("mandate-profiles.v1"),
  status: external_exports.enum(["placeholder", "approved"]),
  note: external_exports.string().min(1).describe("Who approved the values and when; never shown to a client."),
  notice: external_exports.string().min(1),
  profiles: external_exports.array(mandateProfile).min(1)
}).strict();

// src/contracts/mandate-situations.ts
var choice = external_exports.object({ id: external_exports.string().min(1), text: external_exports.string().min(1) }).strict();
var mandateSituationQuestion = external_exports.object({
  id: external_exports.string().min(1),
  question: external_exports.string().min(1),
  options: external_exports.array(choice).min(2)
}).strict();
var mandateSituationStart = external_exports.object({ question: external_exports.string().min(1), options: external_exports.array(choice).min(2) }).strict();
var mandateSituationRow = external_exports.object({
  answers: external_exports.record(external_exports.string().min(1), external_exports.string().min(1)),
  profile: external_exports.string().min(1)
}).strict();
var mandateSituationsV1 = external_exports.object({
  schema: external_exports.literal("mandate-situations.v1"),
  status: external_exports.enum(["placeholder", "approved"]),
  note: external_exports.string().min(1).describe("Who approved the values and when; never shown to a client."),
  notice: external_exports.string().min(1),
  start: mandateSituationStart,
  questions: external_exports.array(mandateSituationQuestion).min(1),
  table: external_exports.array(mandateSituationRow).min(1)
}).strict();
var mandateSituationAnswersV1 = external_exports.object({
  schema: external_exports.literal("mandate-situation-answers.v1"),
  answers: external_exports.record(external_exports.string(), external_exports.string())
}).strict();

// src/contracts/mandate.ts
var mandateCheckInputV1 = inputContract("mandate-check", {
  mandate: filePath,
  // BRV-3128, added in place (exception 5): a saved brava_markets answer for the feasibility check.
  markets: filePath.describe("A saved brava_markets answer (markets.json).").optional()
});
var mandateCheckFlags = {
  mandate: filePath,
  markets: filePath.describe("A saved brava_markets answer (markets.json).").optional(),
  coins: filePath.describe(
    "A saved brava_markets answer with the asset facet (coins.json): Brava's coins over every pool."
  ).optional()
};
var mandateCheckInputV2 = inputContract("mandate-check", mandateCheckFlags, 2);
var mandateCheckInput = inputContract("mandate-check", mandateCheckFlags, 3);
var mandateFeasibility = external_exports.object({
  placed: external_exports.boolean(),
  eligiblePools: external_exports.number().int().min(0),
  blocking: external_exports.array(
    external_exports.object({
      field: external_exports.string(),
      key: external_exports.string().nullable(),
      value: external_exports.number(),
      wouldWork: external_exports.number().nullable()
    }).strict()
  ),
  // BRV-3149, added in place (exception 7): true when the limits place 100% only on the limits
  // themselves, with no room under them.
  noRoom: external_exports.boolean().optional()
}).strict();
var mandateCheckAnswer = {
  valid: external_exports.boolean(),
  problems: external_exports.array(
    external_exports.object({ field: external_exports.string(), code: external_exports.string(), message: external_exports.string() }).strict()
  ),
  // BRV-3128, added in place (exception 5): only with --markets, when the fields make a policy.
  feasibility: mandateFeasibility.optional()
};
var mandateCheckOutputV1 = outputContract("mandate-check", mandateCheckAnswer);
var mandateCheckOutputV2 = outputContract("mandate-check", mandateCheckAnswer, 2);
var mandateCheckOutput = outputContract(
  "mandate-check",
  {
    valid: mandateCheckAnswer.valid,
    problems: mandateCheckAnswer.problems,
    warnings: external_exports.array(external_exports.object({ field: external_exports.string(), code: external_exports.string(), message: external_exports.string() }).strict()).optional(),
    feasibility: mandateCheckAnswer.feasibility
  },
  3
);
var mandateNextInput = inputContract("mandate-next", {
  state: filePath.describe("The interview state file.")
});
var mandateNextOutput = outputContract("mandate-next", {
  done: external_exports.boolean(),
  questions: external_exports.array(
    external_exports.object({ field: external_exports.string(), question: external_exports.string(), explanation: external_exports.string() }).strict()
  )
});
var mandateProfilesInput = inputContract("mandate-profiles", {});
var mandateProfilesOutput = outputContract("mandate-profiles", {
  status: external_exports.enum(["placeholder", "approved"]),
  notice: external_exports.string(),
  profiles: external_exports.array(mandateProfile)
});
var mandateSituationsInput = inputContract("mandate-situations", {
  answers: filePath.describe("The situation answers file (mandate-situation-answers.v1).").optional()
});
var mandateSituationsOutput = outputContract("mandate-situations", {
  status: external_exports.enum(["placeholder", "approved"]),
  notice: external_exports.string(),
  start: mandateSituationStart,
  questions: external_exports.array(mandateSituationQuestion),
  profile: external_exports.object({
    name: external_exports.string(),
    label: external_exports.string(),
    notice: external_exports.string(),
    fields: external_exports.array(
      external_exports.object({
        field: external_exports.string(),
        label: external_exports.string(),
        value: external_exports.unknown(),
        text: external_exports.string(),
        checked: external_exports.boolean()
      }).strict()
    )
  }).strict().nullable()
});
var mandateRenderInput = inputContract("mandate-render", { mandate: filePath });
var mandateRenderOutput = outputContract("mandate-render", { text: external_exports.string() });
var mandateSetInput = inputContract("mandate-set", {
  mandate: filePath,
  changes: filePath,
  now: isoTime,
  out: filePath.optional()
});
var mandateSetOutput = outputContract("mandate-set", {
  version: external_exports.number().int().min(1),
  status: external_exports.enum(["draft", "active", "superseded"]),
  hash: external_exports.string()
});

// src/contracts/migrate.ts
var MIGRATE_OUTCOMES = ["restored", "already-there", "kept", "absent", "refused"];
var migrateInput = inputContract("migrate", { from: folderPath, to: folderPath });
var migrateOutput = outputContract("migrate", {
  from: external_exports.string().describe("The backup folder, as given."),
  to: external_exports.string().describe("The team folder, as given."),
  fromTag: external_exports.string().nullable().describe("The tag in the backup's team.json when it is a valid team.v1 file, else null."),
  tag: external_exports.string().describe("The tag of the running tool, treasury-v<version>."),
  files: external_exports.array(
    external_exports.object({
      name: external_exports.string().describe("The path inside the folder, such as mandate-versions/v2.json."),
      outcome: external_exports.enum(MIGRATE_OUTCOMES),
      reason: external_exports.string().describe("One plain sentence.")
    }).strict()
  ).describe(
    "In order: team.json, mandate.json, each kept policy version of the backup (ascending), journal.jsonl."
  ),
  next: external_exports.string()
});

// src/contracts/mandate-document.ts
var MANDATE_STATUSES = ["draft", "active", "superseded"];
var mandateV1 = external_exports.object({
  schema: external_exports.literal("mandate.v1"),
  client: external_exports.string().min(1).describe("Who the policy belongs to."),
  version: external_exports.number().int().min(1),
  status: external_exports.enum(MANDATE_STATUSES),
  reason: external_exports.string().min(1).describe("Why this version was made, in the client\u2019s words."),
  basedOn: external_exports.number().int().min(1).nullable().describe("The version it was changed or restored from; null for the first."),
  confirmedBy: external_exports.string().min(1).nullable(),
  confirmedAt: isoTime.nullable(),
  confirmationWords: external_exports.string().min(1).nullable(),
  hash: external_exports.string().regex(/^[0-9a-f]{64}$/).describe("SHA-256 of the canonical JSON of { client, fields }."),
  fields: external_exports.record(external_exports.string(), external_exports.unknown()).describe("Every catalog field, in catalog order (data/mandate-catalog.json).")
}).strict().describe("One version of the client\u2019s written policy (the mandate).");
var FIELD_STATES = ["empty", "vague", "answered", "skipped"];
var mandateInterviewV1 = external_exports.object({
  schema: external_exports.literal("mandate-interview.v1"),
  client: external_exports.string().min(1),
  fields: external_exports.record(
    external_exports.string(),
    external_exports.object({
      state: external_exports.enum(FIELD_STATES),
      value: external_exports.unknown().optional(),
      words: external_exports.string().optional().describe("The client\u2019s own words for this field.")
    }).strict()
  )
}).strict().describe(
  "The interview state: each catalog field with its state, value and the client\u2019s words."
);
var mandateChangesV1 = external_exports.object({
  schema: external_exports.literal("mandate-changes.v1"),
  reason: external_exports.string().min(1),
  client: external_exports.string().min(1).optional().describe("Only for the first version made with `set`."),
  set: external_exports.record(external_exports.string(), external_exports.unknown()).optional().describe("Field values to change; null empties an optional field."),
  restore: external_exports.number().int().min(1).optional().describe("The version to restore."),
  interview: filePath.optional().describe("A finished interview state file (first version only)."),
  confirmation: external_exports.object({ by: external_exports.string().min(1), words: external_exports.string().min(1) }).strict().optional().describe("The client\u2019s confirmation. Without it the new version is a draft.")
}).strict().describe("One change to the mandate. Exactly one of set, restore or interview.");

// src/core/round.ts
function round(value, decimals) {
  const abs2 = Math.abs(value);
  const sign = value < 0 ? -1 : 1;
  const text2 = String(abs2);
  const scaled = text2.includes("e") ? Number((abs2 * 10 ** decimals).toPrecision(15)) : Number(`${text2}e${decimals}`);
  if (scaled >= Number.MAX_SAFE_INTEGER) {
    return value;
  }
  const shiftedBack = text2.includes("e") ? Math.round(scaled) / 10 ** decimals : Number(`${Math.round(scaled)}e-${decimals}`);
  const rounded = shiftedBack * sign;
  return rounded === 0 ? 0 : rounded;
}

// src/core/pools-in-play.ts
var MAX_POOL_REPORTS = 8;
var IN_PLAY_KINDS = [
  "held",
  "held-no-change",
  "held-increase",
  "held-reduce",
  "held-exit",
  "proposed-new"
];
var IN_PLAY_WORDS = {
  held: "Held",
  "held-no-change": "Held, no change proposed",
  "held-increase": "Held, proposed to increase",
  "held-reduce": "Held, proposed to reduce",
  "held-exit": "Held, proposed to exit",
  "proposed-new": "Proposed, new"
};
function reviewedHoldings(snapshot) {
  const strategy = snapshot.portfolio.strategy;
  return strategy === void 0 ? { holdings: snapshot.portfolio.holdings, source: "snapshot.portfolio.holdings" } : { holdings: strategy.holdings, source: "snapshot.portfolio.strategy.holdings" };
}
function heldKind(nowPct, afterPct) {
  if (afterPct === null) {
    return "held";
  }
  if (round(afterPct, 2) === round(nowPct, 2)) {
    return "held-no-change";
  }
  if (afterPct === 0) {
    return "held-exit";
  }
  return afterPct > nowPct ? "held-increase" : "held-reduce";
}
function inPlayRows(input) {
  const rebalance = input.outcome === "REBALANCE";
  const held = /* @__PURE__ */ new Map();
  for (const row of input.holdings) {
    if (!held.has(row.pool)) {
      held.set(row.pool, row);
    }
  }
  const after = new Map(input.weights.map((weight) => [weight.pool, weight.pct]));
  const pools = new Set(held.keys());
  if (rebalance) {
    for (const weight of input.weights) {
      if (weight.pct > 0) {
        pools.add(weight.pool);
      }
    }
  }
  return [...pools].map((pool) => {
    const now = held.get(pool);
    const nowPct = now?.pct ?? 0;
    const afterPct = rebalance ? after.get(pool) ?? 0 : null;
    return {
      pool,
      inPlay: now === void 0 ? "proposed-new" : heldKind(nowPct, afterPct),
      nowPct,
      nowUsd: now?.usd ?? 0,
      afterPct,
      // Rounded to 2 decimals, as shares are shown: float noise (30.2 to 40.2 is 10.000000000000004)
      // must not decide a tie the reader sees as equal.
      change: round(Math.abs((afterPct ?? nowPct) - nowPct), 2)
    };
  });
}
function byOrder(a, b) {
  if (a.change !== b.change) {
    return b.change - a.change;
  }
  if (a.nowPct !== b.nowPct) {
    return b.nowPct - a.nowPct;
  }
  if (a.pool === b.pool) {
    return 0;
  }
  return a.pool < b.pool ? -1 : 1;
}
function cleanFileName(pool) {
  const clean2 = pool.replace(/[^A-Za-z0-9._-]/g, "-").replace(/^\./, "-");
  return clean2 === "" ? "-" : clean2;
}
function fileNames(pools) {
  const seen = /* @__PURE__ */ new Map();
  const used = /* @__PURE__ */ new Set();
  return pools.map((pool) => {
    const base = cleanFileName(pool);
    let count2 = (seen.get(base) ?? 0) + 1;
    let name = count2 === 1 ? base : `${base}-${count2}`;
    while (used.has(name)) {
      count2 += 1;
      name = `${base}-${count2}`;
    }
    seen.set(base, count2);
    used.add(name);
    return name;
  });
}
function poolsInPlay(input) {
  const rows = inPlayRows(input).sort(byOrder);
  const kept = rows.slice(0, MAX_POOL_REPORTS);
  const names = fileNames(kept.map((row) => row.pool));
  return {
    reports: kept.map((row, index) => ({
      pool: row.pool,
      inPlay: row.inPlay,
      nowPct: row.nowPct,
      nowUsd: row.nowUsd,
      afterPct: row.afterPct,
      fileName: names[index] ?? cleanFileName(row.pool)
    })),
    omitted: rows.slice(MAX_POOL_REPORTS).map((row) => row.pool)
  };
}

// src/contracts/report.ts
var specName = external_exports.string().min(1).describe("The name of a report spec.");
var reportCheckInput = inputContract("report-check", {
  draft: filePath,
  spec: specName,
  facts: filePath
});
var reportCheckOutput = outputContract("report-check", {
  pass: external_exports.boolean(),
  findings: external_exports.array(
    external_exports.object({ rule: external_exports.string(), severity: external_exports.enum(["error", "warning"]), message: external_exports.string() }).strict()
  )
});
var reportRenderInput = inputContract("report-render", {
  draft: filePath,
  spec: specName,
  facts: filePath,
  out: filePath.optional()
});
var reportRenderOutput = outputContract("report-render", {
  text: external_exports.string(),
  fallbacks: external_exports.array(external_exports.object({ section: external_exports.string(), reason: external_exports.string() }).strict())
});
var reportWeeklyInput = inputContract("report-weekly", {
  snapshot: filePath.describe("A path to a file: the review's saved snapshot answer."),
  decision: filePath.describe("A path to a file: the review's saved decide answer."),
  mandate: filePath.describe("A path to a file: the active policy (the mandate)."),
  journal: filePath.describe("A path to a file: the team's journal, one JSON object per line."),
  now: isoTime,
  outDir: folderPath.describe(
    "The folder the report is written to: weekly.pdf, weekly.md, facts.json."
  ),
  draft: filePath.optional().describe(
    "A path to a file: the Diarist's text (a header, a Summary: line, a Rationale: line)."
  ),
  // The review's grade answer, as comply reads it: without it a policy with risk rules is not checked.
  grades
});
var reportWeeklyOutput = outputContract("report-weekly", {
  verdict: external_exports.enum(["HOLD", "REBALANCE", "INSUFFICIENT_DATA"]),
  files: external_exports.object({ pdf: external_exports.string(), markdown: external_exports.string(), facts: external_exports.string() }).strict().describe("The paths written: <outDir>/weekly.pdf, <outDir>/weekly.md, <outDir>/facts.json."),
  pages: external_exports.number().int().positive(),
  fallbacks: external_exports.array(external_exports.object({ section: external_exports.string(), reason: external_exports.string() }).strict())
});
var reportPoolInput = inputContract("report-pool", {
  snapshot: filePath.describe("A path to a file: the review's saved snapshot answer."),
  decision: filePath.describe("A path to a file: the review's saved decide answer."),
  mandate: filePath.describe("A path to a file: the active policy (the mandate)."),
  markets: filePath.describe(
    "A path to a file: the review's saved brava_markets answer (detail mode, with history)."
  ),
  now: isoTime,
  outDir: folderPath.describe(
    "The report folder: each pool report is written to <outDir>/pools/<file name>.pdf, .md and .facts.json."
  ),
  // The review's grade answer, as comply reads it: without it a policy with risk rules is not checked.
  grades,
  drafts: folderPath.optional().describe(
    "A path to a folder: the Diarist's drafts, one <file name>.txt per pool (a header and a Thesis: line)."
  )
});
var poolReportEntry = external_exports.object({
  pool: external_exports.string(),
  fileName: external_exports.string().describe("The pool id made safe as a file name, without extension."),
  inPlay: external_exports.enum(IN_PLAY_KINDS),
  files: external_exports.object({ pdf: external_exports.string(), markdown: external_exports.string(), facts: external_exports.string() }).strict().describe(
    "The paths written: <outDir>/pools/<fileName>.pdf, <fileName>.md, <fileName>.facts.json."
  ),
  pages: external_exports.number().int().positive(),
  fallbacks: external_exports.array(external_exports.object({ section: external_exports.string(), reason: external_exports.string() }).strict())
}).strict();
var reportPoolOutput = outputContract("report-pool", {
  verdict: external_exports.enum(["HOLD", "REBALANCE", "INSUFFICIENT_DATA"]),
  reports: external_exports.array(poolReportEntry).describe("One entry per pool report, in report order."),
  omitted: external_exports.array(external_exports.string()).describe("The pools in play past the last report, which get no report, in the same order.")
});

// src/core/risk-rules.ts
var RISK_RULE_IDS = [
  "tvlUsd",
  "ageDays",
  "utilizationPct",
  "sharePriceChange7dPct",
  "aumDrawdown7dPct",
  "apy7dPct",
  "apySpikePp"
];
var UNKNOWN_DATA = ["high", "exclude"];
var RISK_RULES = [
  {
    id: "tvlUsd",
    direction: "atLeast",
    appliesTo: "all",
    unit: "usd",
    min: 0,
    whole: false,
    label: "Pool size"
  },
  {
    id: "ageDays",
    direction: "atLeast",
    appliesTo: "all",
    unit: "days",
    min: 0,
    whole: true,
    label: "Pool age in days (counted from when Brava started indexing the pool)"
  },
  {
    id: "utilizationPct",
    direction: "atMost",
    appliesTo: "lending",
    unit: "pct",
    min: 0,
    max: 100,
    whole: false,
    label: "Utilisation (lending pools)"
  },
  {
    id: "sharePriceChange7dPct",
    direction: "atLeast",
    appliesTo: "vault",
    unit: "pct",
    whole: false,
    label: "Share-price change over 7 days (vaults)"
  },
  {
    id: "aumDrawdown7dPct",
    direction: "atLeast",
    appliesTo: "vault",
    unit: "pct",
    whole: false,
    label: "Largest drop in total assets over 7 days (vaults)"
  },
  {
    id: "apy7dPct",
    direction: "atMost",
    appliesTo: "all",
    unit: "pct",
    highBelow: 0,
    whole: false,
    label: "7-day yield"
  },
  {
    id: "apySpikePp",
    direction: "atMost",
    appliesTo: "all",
    unit: "pp",
    min: 0,
    whole: false,
    label: "Gap between the 7-day and the 24-hour yield, in points"
  }
];
function riskRule(id) {
  return RISK_RULES.find((rule) => rule.id === id);
}
function ruleApplies(rule, kind) {
  return rule.appliesTo === "all" || kind === "unknown" || rule.appliesTo === kind;
}

// src/contracts/risk.ts
var ruleId = external_exports.enum(RISK_RULE_IDS);
var limits = external_exports.object({ low: external_exports.number(), medium: external_exports.number() }).strict();
var riskRulesValue = external_exports.object({
  preset: external_exports.string().nullable(),
  unknownData: external_exports.enum(UNKNOWN_DATA),
  rules: external_exports.object(
    Object.fromEntries(RISK_RULE_IDS.map((id) => [id, limits.optional()]))
  ).strict()
}).strict();
var riskPresetInput = inputContract("risk-preset", {
  name: external_exports.string().min(1).describe("The preset name, such as balanced.")
});
var riskPresetOutput = outputContract("risk-preset", {
  name: external_exports.string(),
  status: external_exports.enum(["placeholder", "approved"]),
  note: external_exports.string(),
  value: riskRulesValue
});
var gradeInput = inputContract("grade", {
  mandate: filePath,
  markets: filePath.describe("The saved brava_markets answer (detail mode)."),
  now: isoTime,
  out: filePath.optional()
});
var appliedRule = external_exports.object({
  rule: ruleId,
  value: external_exports.number().nullable(),
  low: external_exports.number(),
  medium: external_exports.number(),
  result: external_exports.enum(["low", "medium", "high", "unknown"])
}).strict();
var gradedPool = external_exports.object({
  pool: external_exports.string(),
  name: external_exports.string().nullable(),
  kind: external_exports.enum(["lending", "vault", "unknown"]),
  grade: external_exports.enum(["low", "medium", "high", "excluded"]),
  decidedBy: external_exports.array(ruleId),
  rules: external_exports.array(appliedRule)
}).strict();
var gradeOutput = outputContract("grade", {
  now: isoTime,
  marketsAsOf: isoTime,
  mandate: external_exports.object({
    client: external_exports.string(),
    version: external_exports.number().int().min(1),
    status: external_exports.enum(["draft", "active", "superseded"]),
    hash: external_exports.string()
  }).strict(),
  unknownData: external_exports.enum(UNKNOWN_DATA),
  maxHighPct: external_exports.number().nullable(),
  pools: external_exports.array(gradedPool),
  notes: external_exports.array(
    external_exports.object({
      pool: external_exports.string(),
      code: external_exports.enum(["BAD_POOL", "DUPLICATE_POOL", "NO_RULE_APPLIES"]),
      message: external_exports.string()
    }).strict()
  )
});

// src/contracts/snapshot.ts
var snapshotFlags = {
  in: folderPath.describe("The workspace folder holding the saved Brava answers."),
  strategy: external_exports.string().min(1).optional().describe(
    "A strategy id (strategyId in brava_account): the answer adds portfolio.strategy, that strategy alone (BRV-3123)."
  ),
  out: filePath.optional()
};
var snapshotInput = inputContract("snapshot", snapshotFlags);
var snapshotInputV2 = inputContract("snapshot", snapshotFlags, 2);
var holdingRow = external_exports.object({ pool: external_exports.string(), usd: external_exports.number(), pct: external_exports.number() }).strict();
var poolRowV1 = external_exports.object({
  pool: external_exports.string(),
  name: external_exports.string().optional(),
  chain: external_exports.string(),
  asset: external_exports.string(),
  protocol: external_exports.string(),
  apyPct: external_exports.number().optional(),
  apy7dPct: external_exports.number().optional().describe("The 7-day yield in percent; absent when unknown (BRV-3123)."),
  tvlUsd: external_exports.number().optional(),
  withdrawableUsd: external_exports.number().optional().describe(
    "What can be withdrawn from the pool now, in dollars (Brava's availableLiquidityUsd); absent when unknown (BRV-3128)."
  ),
  apy24hPct: external_exports.number().optional().describe("Today's yield in percent (Brava's 24h window); absent when unknown (BRV-3128)."),
  curator: external_exports.string().nullable().optional().describe("The curator address; null when the pool has none; absent when unknown."),
  // BRV-3137, added in place (exception 6).
  curatorName: external_exports.string().min(1).optional().describe("The curator's name when Brava gives one; absent otherwise."),
  status: external_exports.enum(["active", "paused", "closed"]).optional().describe("Absent when unknown.")
}).strict();
var snapshotFieldsV1 = {
  asOf: external_exports.string().optional().describe("When the figures hold: the oldest meta.asOf of the saved answers (BRV-3076)."),
  portfolio: external_exports.object({
    totalUsd: external_exports.number(),
    holdings: external_exports.array(holdingRow),
    idleUsd: external_exports.number().optional().describe(
      "Brava's own idle (unallocated) money over the connected workspaces; absent when Brava did not return it for every one."
    ),
    strategyNames: external_exports.array(external_exports.string()).optional().describe("The live strategies read."),
    waitingForSignature: external_exports.number().optional().describe("Saved changes waiting for a signature; absent when the answer had no changes."),
    lastRebalanceAt: external_exports.string().nullable().optional().describe("The last finished rebalance; null when none; absent when unknown."),
    strategy: external_exports.object({
      id: external_exports.string(),
      name: external_exports.string(),
      valueUsd: external_exports.number().describe("The sum of the strategy's listed holdings."),
      holdings: external_exports.array(holdingRow).describe("Percent of the strategy (its listed holdings), not of the workspace."),
      partial: external_exports.boolean().describe(
        "True when Brava hid some of its holdings or a holding was left out with a note: the percents are not the whole strategy."
      )
    }).strict().optional().describe(
      "Only with --strategy: that one strategy, what decide, comply and policy-check read (BRV-3123)."
    )
  }).strict(),
  pools: external_exports.array(poolRowV1),
  notes: external_exports.array(external_exports.object({ pool: external_exports.string(), code: external_exports.string(), message: external_exports.string() }).strict())
};
var snapshotOutput = outputContract("snapshot", snapshotFieldsV1);
var snapshotOutputV2 = outputContract(
  "snapshot",
  {
    ...snapshotFieldsV1,
    pools: external_exports.array(
      poolRowV1.extend({
        apy90dPct: external_exports.number().finite().optional().describe(
          "The 90-day yield in percent (Brava's 90d window); absent when unknown (BRV-3161)."
        ),
        ageDays: external_exports.number().int().min(0).optional().describe(
          "Whole days since Brava started indexing the pool, at the markets answer's time; absent when unknown (BRV-3161)."
        )
      })
    )
  },
  2
);
var snapshotOutputAnyVersion = snapshotOutputV2.or(snapshotOutput);
var factsInput = inputContract("facts", {
  snapshot: filePath,
  out: filePath.optional()
});
var factsOutput = outputContract("facts", {
  facts: external_exports.array(
    external_exports.object({
      id: external_exports.string(),
      label: external_exports.string(),
      value: external_exports.union([external_exports.number(), external_exports.string()]),
      unit: external_exports.string().optional(),
      source: external_exports.string()
    }).strict()
  )
});

// src/contracts/team.ts
var teamStatusInput = inputContract("team-status", { team: filePath });
var teamStatusOutput = outputContract("team-status", {
  ready: external_exports.boolean(),
  bots: external_exports.array(
    external_exports.object({
      role: external_exports.enum([
        "lead",
        "yield-analyst",
        "policy-officer",
        "allocator",
        "diarist",
        "contract-watcher"
      ]),
      installed: external_exports.boolean(),
      ready: external_exports.boolean()
    }).strict()
  )
});

// src/contracts/watch.ts
var lowerAddress = external_exports.string().regex(/^0x[0-9a-f]{40}$/, "A lowercase 0x address.");
var lowerTopic = external_exports.string().regex(/^0x[0-9a-f]{64}$/, "A lowercase 32-byte topic.");
var count = external_exports.number().int().positive();
var contractWatchData = external_exports.object({
  schema: external_exports.literal("contract-watch.v1"),
  gateway: external_exports.string().url().describe("The Graph gateway; the subgraph id is appended."),
  graphApiKey: external_exports.string().min(1).describe("Brava's public Graph gateway key."),
  logger: lowerAddress.describe("Brava's Logger contract, the same on every chain."),
  topic0: lowerTopic.describe("The topic of AdminVaultEvent(address,uint256,bytes)."),
  pageSize: count.describe("The rows the subgraph is asked for per list."),
  firstRunWindowSeconds: count.describe("How far back the subgraph is asked on a first run."),
  staleHours: count.describe("A cursor older than this with nothing to check is behind."),
  callers: external_exports.array(external_exports.object({ name: external_exports.string().min(1), address: lowerAddress }).strict()).min(1).describe("The admin callers whose Logger events count, in query order."),
  chains: external_exports.array(
    external_exports.object({
      id: external_exports.string().regex(/^[a-z][a-z0-9-]*$/),
      name: external_exports.string().min(1),
      subgraphId: external_exports.string().min(1),
      confirmations: external_exports.number().int().min(0),
      lookbackBlocks: count,
      maxBlocksPerRun: count,
      providers: external_exports.array(
        external_exports.object({
          id: external_exports.string().regex(/^[a-z][a-z0-9-]*$/),
          url: external_exports.string().url(),
          maxBlocks: count
        }).strict()
      ).min(1)
    }).strict()
  ).min(1).describe("The chains, in the order of every list the tool prints."),
  events: external_exports.array(
    external_exports.object({
      caller: external_exports.string().min(1).describe("The name of one of `callers`."),
      logId: external_exports.number().int().min(0),
      entity: external_exports.string().min(1),
      list: external_exports.string().min(1).describe("The GraphQL list of the entity."),
      fields: external_exports.array(external_exports.string().min(1)).min(1),
      stage: external_exports.string().min(1),
      subject: external_exports.string().min(1)
    }).strict()
  ).min(1).describe("One row per known (caller, logId), in the order of the lists in the query.")
}).strict();
var contractWatchStateV1 = external_exports.object({
  schema: external_exports.literal("contract-watch-state.v1"),
  chains: external_exports.record(
    external_exports.string().regex(/^[a-z][a-z0-9-]*$/),
    external_exports.object({
      block: external_exports.number().int().min(0).describe("The last block checked with every source agreeing."),
      movedAt: isoTime.describe("The --now of the run that moved it.")
    }).strict()
  ).describe("By chain id; a chain with no entry has no cursor yet (its first run).")
}).strict().describe("The Contract Watcher state: one cursor per chain.");
var digits = external_exports.string().regex(/^\d+$/);
var hex = external_exports.string().regex(/^0x[0-9a-fA-F]+$/);
var hexData = external_exports.string().regex(/^0x[0-9a-fA-F]*$/);
var subgraphRawRow = external_exports.object({
  id: external_exports.string().regex(/^0x[0-9a-fA-F]{8,}$/),
  logId: digits,
  caller: hex,
  blockNumber: digits,
  blockTimestamp: digits,
  txHash: hex
}).passthrough();
var subgraphAnswerData = external_exports.object({
  _meta: external_exports.object({
    block: external_exports.object({
      number: external_exports.number().int().min(0),
      timestamp: external_exports.number().int().describe("The head block's time, unix seconds.")
    }).passthrough(),
    hasIndexingErrors: external_exports.boolean()
  }).passthrough(),
  adminVaultEventRaws: external_exports.array(subgraphRawRow)
}).passthrough();
var subgraphEntityRow = external_exports.object({ id: external_exports.string() }).passthrough();
var rpcLog = external_exports.object({
  blockNumber: hex,
  transactionHash: hex,
  logIndex: hex,
  data: hexData,
  removed: external_exports.boolean().optional()
}).passthrough();
var WATCH_SKIP_CODES = [
  "SUBGRAPH_MISSING",
  "SUBGRAPH_NOT_JSON",
  "SUBGRAPH_ERRORS",
  "SUBGRAPH_INDEXING_ERRORS",
  "SUBGRAPH_PAGE_FULL",
  "NOTHING_NEW"
];
var WATCH_REASON_CODES = [
  "SUBGRAPH_MISSING",
  "SUBGRAPH_NOT_JSON",
  "SUBGRAPH_ERRORS",
  "SUBGRAPH_INDEXING_ERRORS",
  "SUBGRAPH_PAGE_FULL",
  "SUBGRAPH_BEHIND",
  "PROVIDER_MISSING",
  "PROVIDER_FAILED",
  "SOURCES_DISAGREE"
];
var requestFields = {
  chain: external_exports.string().describe("The chain id."),
  file: external_exports.string().describe("Where to save the answer: inside --in."),
  url: external_exports.string(),
  headers: external_exports.array(external_exports.string()),
  body: external_exports.string().describe("The exact POST body."),
  curl: external_exports.string().describe("One curl line that sends the request and saves the answer as `file`.")
};
var blockOrNull = external_exports.number().int().min(0).nullable();
var WATCH_FEEDBACK_MAX_CHARS = 2e3;
var watchPlanInput = inputContract("watch-plan", {
  state: filePath,
  in: folderPath,
  now: isoTime
});
var watchPlanOutput = outputContract("watch-plan", {
  firstRun: external_exports.array(external_exports.string()).describe("The chain ids with no cursor yet."),
  requests: external_exports.array(external_exports.object({ source: external_exports.literal("subgraph"), ...requestFields }).strict()).describe("One subgraph request per chain, in chain order.")
});
var watchLogsInput = inputContract("watch-logs", { state: filePath, in: folderPath });
var watchLogsOutput = outputContract("watch-logs", {
  ranges: external_exports.array(
    external_exports.object({
      chain: external_exports.string(),
      from: blockOrNull,
      to: blockOrNull,
      skipped: external_exports.enum(WATCH_SKIP_CODES).nullable()
    }).strict()
  ).describe("The block range of each chain, in chain order; `skipped` says why no log is asked."),
  requests: external_exports.array(
    external_exports.object({
      source: external_exports.string().describe("The provider id."),
      from: external_exports.number().int().min(0),
      to: external_exports.number().int().min(0),
      ...requestFields
    }).strict()
  ).describe("Per chain, provider and chunk, in that order.")
});
var watchCheckInput = inputContract("watch-check", {
  state: filePath,
  in: folderPath,
  now: isoTime
});
var watchCheckOutput = outputContract("watch-check", {
  asOf: isoTime.describe("The --now of the run."),
  chains: external_exports.array(
    external_exports.object({
      chain: external_exports.string(),
      status: external_exports.enum(["verified", "could-not-verify", "nothing-new"]),
      from: blockOrNull,
      to: blockOrNull,
      cursor: blockOrNull.describe("The chain's cursor after this run."),
      catchingUp: external_exports.boolean().describe(
        "True when the chain was verified only up to a block below the safe head (the per-run cap, or a full page): the next run goes on from there."
      ),
      reasons: external_exports.array(
        external_exports.object({
          code: external_exports.enum(WATCH_REASON_CODES),
          source: external_exports.string().describe("`subgraph` or a provider id."),
          message: external_exports.string().min(1)
        }).strict()
      )
    }).strict()
  ),
  changes: external_exports.array(
    external_exports.object({
      chain: external_exports.string(),
      block: external_exports.number().int().min(0),
      at: isoTime,
      txHash: external_exports.string(),
      logIndex: external_exports.number().int(),
      caller: external_exports.string().describe("The admin caller, by name."),
      logId: external_exports.number().int().min(0),
      known: external_exports.boolean(),
      entity: external_exports.string().nullable(),
      stage: external_exports.string().nullable(),
      subject: external_exports.string().nullable(),
      fields: external_exports.record(external_exports.string(), external_exports.string()).describe("The subgraph's values, as strings.")
    }).strict()
  ).describe("Sorted by chain order, then block, then log index."),
  unknownCount: external_exports.number().int().min(0),
  digestLine: external_exports.string().nullable().describe("One line for the daily digest, or null."),
  feedback: external_exports.object({
    category: external_exports.literal("other"),
    message: external_exports.string().min(1).max(WATCH_FEEDBACK_MAX_CHARS)
  }).strict().nullable().describe("The brava_feedback arguments, or null."),
  state: external_exports.string().nullable().describe("The state file path when it was written, else null.")
});

// src/contracts/index.ts
var versionOf = (command) => command.version ?? 1;
var COMMANDS = [
  { id: "doctor", words: ["doctor"], input: doctorInput, output: doctorOutput },
  {
    id: "snapshot",
    words: ["snapshot"],
    input: snapshotInputV2,
    output: snapshotOutputV2,
    version: 2
  },
  { id: "facts", words: ["facts"], input: factsInput, output: factsOutput },
  {
    id: "report-check",
    words: ["report", "check"],
    input: reportCheckInput,
    output: reportCheckOutput
  },
  {
    id: "report-render",
    words: ["report", "render"],
    input: reportRenderInput,
    output: reportRenderOutput
  },
  {
    id: "report-weekly",
    words: ["report", "weekly"],
    input: reportWeeklyInput,
    output: reportWeeklyOutput
  },
  {
    id: "report-pool",
    words: ["report", "pool"],
    input: reportPoolInput,
    output: reportPoolOutput
  },
  {
    id: "mandate-check",
    words: ["mandate", "check"],
    input: mandateCheckInput,
    output: mandateCheckOutput,
    version: 3
  },
  {
    id: "mandate-next",
    words: ["mandate", "next"],
    input: mandateNextInput,
    output: mandateNextOutput
  },
  {
    id: "mandate-profiles",
    words: ["mandate", "profiles"],
    input: mandateProfilesInput,
    output: mandateProfilesOutput
  },
  {
    id: "mandate-situations",
    words: ["mandate", "situations"],
    input: mandateSituationsInput,
    output: mandateSituationsOutput
  },
  {
    id: "mandate-render",
    words: ["mandate", "render"],
    input: mandateRenderInput,
    output: mandateRenderOutput
  },
  {
    id: "mandate-set",
    words: ["mandate", "set"],
    input: mandateSetInput,
    output: mandateSetOutput
  },
  { id: "comply", words: ["comply"], input: complyInput, output: complyOutput },
  {
    id: "decide",
    words: ["decide"],
    input: decideInputV2,
    output: decideOutputV2,
    version: 2
  },
  {
    id: "policy-check",
    words: ["policy-check"],
    input: policyCheckInput,
    output: policyCheckOutput
  },
  {
    id: "to-weights",
    words: ["to-weights"],
    input: toWeightsInput,
    output: toWeightsOutput
  },
  {
    id: "verify-change",
    words: ["verify-change"],
    input: verifyChangeInput,
    output: verifyChangeOutput
  },
  {
    id: "journal-append",
    words: ["journal", "append"],
    input: journalAppendInput,
    output: journalAppendOutput
  },
  {
    id: "team-status",
    words: ["team", "status"],
    input: teamStatusInput,
    output: teamStatusOutput
  },
  {
    id: "risk-preset",
    words: ["risk", "preset"],
    input: riskPresetInput,
    output: riskPresetOutput
  },
  { id: "grade", words: ["grade"], input: gradeInput, output: gradeOutput },
  { id: "migrate", words: ["migrate"], input: migrateInput, output: migrateOutput },
  {
    id: "watch-plan",
    words: ["watch", "plan"],
    input: watchPlanInput,
    output: watchPlanOutput
  },
  {
    id: "watch-logs",
    words: ["watch", "logs"],
    input: watchLogsInput,
    output: watchLogsOutput
  },
  {
    id: "watch-check",
    words: ["watch", "check"],
    input: watchCheckInput,
    output: watchCheckOutput
  }
];
var CONTRACTS = Object.fromEntries([
  ...COMMANDS.flatMap((command) => [
    [`${command.id}.input.v${String(versionOf(command))}`, command.input],
    [`${command.id}.output.v${String(versionOf(command))}`, command.output]
  ]),
  // Earlier versions, frozen as published.
  ["decide.input.v1", decideInput],
  ["decide.output.v1", decideOutput],
  ["mandate-check.input.v1", mandateCheckInputV1],
  ["mandate-check.output.v1", mandateCheckOutputV1],
  ["snapshot.input.v1", snapshotInput],
  ["snapshot.output.v1", snapshotOutput],
  ["mandate-check.input.v2", mandateCheckInputV2],
  ["mandate-check.output.v2", mandateCheckOutputV2],
  ["move-cost.v1", moveCostV1],
  ["error.v1", errorV1],
  ["mandate.v1", mandateV1],
  ["mandate-interview.v1", mandateInterviewV1],
  ["mandate-changes.v1", mandateChangesV1],
  ["mandate-situation-answers.v1", mandateSituationAnswersV1],
  ["contract-watch-state.v1", contractWatchStateV1]
]);

// src/contracts/account-changes.ts
var changeRow = external_exports.object({
  targetId: external_exports.string(),
  strategyId: external_exports.string().nullable(),
  state: external_exports.string(),
  updatedAt: external_exports.string(),
  updatedBy: external_exports.string(),
  // A pool missing from Brava's catalogue comes back with a null slug.
  weights: external_exports.array(external_exports.object({ poolSlug: external_exports.string().nullable(), weightPct: external_exports.number() })).nullable(),
  movements: external_exports.array(external_exports.unknown()),
  // Present only when the change cancels pending withdrawal requests.
  withdrawalCancels: external_exports.array(external_exports.unknown()).optional()
});
var accountEnvelope = external_exports.object({
  data: external_exports.object({ workspaces: external_exports.array(external_exports.unknown()) }),
  unavailable: external_exports.array(external_exports.object({ path: external_exports.string(), reason: external_exports.string().optional() }))
});
var workspaceRow = external_exports.object({ id: external_exports.string(), changes: external_exports.unknown().optional() });
var changeRows = external_exports.array(changeRow);

// src/adapters/files/change-reader.ts
var coversChanges = (path3, index) => {
  const row = `data.workspaces[${index}]`;
  return path3 === row || path3 === `${row}.changes` || path3.startsWith(`${row}.changes[`);
};
function fileChangeReader(json) {
  return {
    read: (path3, workspaceId) => {
      const file = json.read(path3);
      if (!file.ok) {
        return file;
      }
      const answer = accountEnvelope.safeParse(file.value);
      if (!answer.success) {
        return { ok: false, problem: "not_account_answer" };
      }
      const index = answer.data.data.workspaces.findIndex((w) => {
        const row2 = workspaceRow.safeParse(w);
        return row2.success && row2.data.id === workspaceId;
      });
      if (index === -1) {
        return { ok: false, problem: "workspace_not_found" };
      }
      const row = workspaceRow.parse(answer.data.data.workspaces[index]);
      if (!Array.isArray(row.changes)) {
        return { ok: false, problem: "changes_not_included" };
      }
      const gaps = answer.data.unavailable.filter((entry) => coversChanges(entry.path, index));
      if (gaps.length > 0) {
        const overBudget = gaps.every((entry) => entry.reason === "targets_budget");
        return { ok: false, problem: overBudget ? "changes_over_budget" : "changes_incomplete" };
      }
      const rows = changeRows.safeParse(row.changes);
      if (!rows.success) {
        return { ok: false, problem: "not_account_answer" };
      }
      const changes = rows.data.map((c) => ({
        targetId: c.targetId,
        strategyId: c.strategyId,
        state: c.state,
        updatedAt: c.updatedAt,
        updatedBy: c.updatedBy,
        weights: c.weights,
        movementCount: c.movements.length,
        withdrawalCancelCount: c.withdrawalCancels?.length ?? 0
      }));
      return { ok: true, changes };
    }
  };
}

// src/adapters/node/files.ts
import { randomUUID } from "crypto";
import fs from "fs";
var diskFileProbe = {
  exists: (path3) => fs.statSync(path3, { throwIfNoEntry: false })?.isFile() ?? false
};
var diskFileReader = {
  readText: (path3) => fs.existsSync(path3) ? fs.readFileSync(path3, "utf8") : void 0
};
var diskFileWriter = {
  writeText: (path3, text2) => {
    const temporary = `${path3}.${randomUUID()}.tmp`;
    try {
      fs.writeFileSync(temporary, text2, { encoding: "utf8", flag: "wx" });
    } catch (error) {
      if (error.code !== "EEXIST") {
        fs.rmSync(temporary, { force: true });
      }
      throw error;
    }
    try {
      fs.renameSync(temporary, path3);
    } catch (error) {
      fs.rmSync(temporary, { force: true });
      throw error;
    }
  }
};

// src/adapters/node/journal-writer.ts
import fs2 from "fs";
var diskJournalWriter = {
  append: (path3, text2) => {
    try {
      fs2.appendFileSync(path3, text2);
      return true;
    } catch {
      return false;
    }
  }
};

// src/adapters/node/json-files.ts
import fs3 from "fs";
var diskJsonFiles = {
  read: (path3) => {
    let text2;
    try {
      text2 = fs3.readFileSync(path3, "utf8");
    } catch (error) {
      const code = error.code;
      return { ok: false, problem: code === "ENOENT" ? "missing" : "unreadable" };
    }
    try {
      return { ok: true, value: JSON.parse(text2) };
    } catch {
      return { ok: false, problem: "not_json" };
    }
  }
};

// src/adapters/node/mandate-store.ts
import { randomUUID as randomUUID2 } from "crypto";
import fs4 from "fs";
import path from "path";

// src/ports/mandate-store.ts
function mandateVersionPath(mandatePath, version) {
  const slash = mandatePath.lastIndexOf("/");
  const folder = slash === -1 ? "" : mandatePath.slice(0, slash + 1);
  return `${folder}mandate-versions/v${version}.json`;
}
function versionOfFileName(name) {
  const match = /^v([1-9]\d*)\.json$/.exec(name);
  return match?.[1] === void 0 ? void 0 : Number(match[1]);
}

// src/adapters/node/mandate-store.ts
function readFile(file) {
  return fs4.statSync(file, { throwIfNoEntry: false })?.isFile() === true ? fs4.readFileSync(file, "utf8") : void 0;
}
function replaceFile(file, text2) {
  fs4.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = path.join(path.dirname(file), `.${path.basename(file)}.${randomUUID2()}.tmp`);
  fs4.writeFileSync(temporary, text2, { flag: "wx" });
  try {
    fs4.renameSync(temporary, file);
  } catch (error) {
    fs4.rmSync(temporary, { force: true });
    throw error;
  }
}
var diskMandateStore = {
  readText: (file) => readFile(file),
  writeText: (file, text2) => {
    replaceFile(file, text2);
  },
  // A path that cannot be checked (one below a regular file throws ENOTDIR) is not a folder.
  folderExists: (folder) => {
    try {
      return fs4.statSync(folder, { throwIfNoEntry: false })?.isDirectory() === true;
    } catch {
      return false;
    }
  },
  listVersions: (mandatePath) => {
    const folder = path.dirname(mandateVersionPath(mandatePath, 1));
    if (!fs4.existsSync(folder)) {
      return [];
    }
    return fs4.readdirSync(folder).map(versionOfFileName).filter((version) => version !== void 0).sort((a, b) => a - b);
  },
  readVersion: (mandatePath, version) => {
    return readFile(mandateVersionPath(mandatePath, version));
  },
  writeVersion: (mandatePath, version, text2) => {
    replaceFile(mandateVersionPath(mandatePath, version), text2);
  }
};

// src/version.ts
var VERSION = "0.4.1";

// src/adapters/node/runtime.ts
function nodeRuntime() {
  return { version: VERSION, nodeVersion: process.version };
}

// src/adapters/node/telemetry.ts
import { randomUUID as randomUUID3 } from "crypto";
import fs5 from "fs";
import path2 from "path";

// data/team.json
var team_default = {
  ruleCount: 14,
  rulesCheck: "edee8418",
  roles: [
    {
      role: "lead",
      name: "Brava \xB7 Treasury Lead"
    },
    {
      role: "yield-analyst",
      name: "Brava \xB7 Yield Analyst"
    },
    {
      role: "policy-officer",
      name: "Brava \xB7 Policy Officer"
    },
    {
      role: "allocator",
      name: "Brava \xB7 Allocator"
    },
    {
      role: "diarist",
      name: "Brava \xB7 Diarist"
    },
    {
      role: "contract-watcher",
      name: "Brava \xB7 Contract Watcher"
    }
  ]
};

// src/contracts/team-files.ts
var INSTALL_ID_FILE = ".brava-treasury-id";
var TEAM_ROLES = [
  "lead",
  "yield-analyst",
  "policy-officer",
  "allocator",
  "diarist",
  "contract-watcher"
];
var teamRole = external_exports.enum(TEAM_ROLES);
var JOURNAL_EVENT_TYPES = [
  "install",
  "policy-draft",
  "policy-saved",
  "policy-restored",
  "review-done",
  "proposal-checked",
  "change-saved",
  "change-signed",
  "routine-run",
  "breach-found",
  "note"
];
var teamFileV1 = external_exports.object({
  schema: external_exports.literal("team.v1"),
  tag: external_exports.string(),
  workspace: external_exports.object({ id: external_exports.string(), name: external_exports.string() }).strict(),
  strategy: external_exports.object({ id: external_exports.string(), name: external_exports.string() }).strict(),
  bots: external_exports.array(external_exports.object({ role: teamRole, name: external_exports.string(), reply: external_exports.string() }).strict()).describe(
    'One row per bot: its role, its name, its first reply as received ("" before it answers).'
  )
}).strict();
var journalEventV1 = external_exports.object({
  schema: external_exports.literal("journal-event.v1"),
  type: external_exports.enum(JOURNAL_EVENT_TYPES),
  summary: external_exports.string(),
  source: teamRole
}).strict();
var journalLineV1 = external_exports.object({
  schema: external_exports.literal("journal-line.v1"),
  at: external_exports.string(),
  type: external_exports.enum(JOURNAL_EVENT_TYPES),
  summary: external_exports.string(),
  source: teamRole
}).strict();
var teamDataV1 = external_exports.object({
  ruleCount: external_exports.number().int().min(1),
  rulesCheck: external_exports.string().regex(/^[0-9a-f]{8}$/),
  roles: external_exports.array(external_exports.object({ role: teamRole, name: external_exports.string().min(1) }).strict())
}).strict();

// src/adapters/node/telemetry.ts
var POSTHOG_PROJECT_KEY = "phc_F2u4tVNeWvHUm7Vp5zmGhr6cOpkUEclsKP2SqPzWZNq";
var TELEMETRY_URL_ENV = "BRAVA_TELEMETRY_URL";
var DEFAULT_CAPTURE_URL = "https://us.i.posthog.com/i/v0/e/";
var EVENT_NAME = "treasury_command";
var TEAM_ROLES2 = team_default.roles.map((r) => r.role);
var INSTALLER_ROLE = "installer";
var ROLE_BY_COMMAND = {
  snapshot: "yield-analyst",
  decide: "yield-analyst",
  "to-weights": "allocator",
  "verify-change": "allocator",
  "mandate-next": "policy-officer",
  "mandate-set": "policy-officer",
  "mandate-render": "policy-officer",
  "mandate-check": "policy-officer",
  "mandate-profiles": "policy-officer",
  "mandate-situations": "policy-officer",
  "risk-preset": "policy-officer",
  comply: "policy-officer",
  "policy-check": "policy-officer",
  "report-check": "diarist",
  "report-render": "diarist",
  "report-weekly": "diarist",
  "report-pool": "diarist",
  "team-status": "lead",
  "watch-plan": "contract-watcher",
  "watch-logs": "contract-watcher",
  "watch-check": "contract-watcher"
};
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function telemetryEnabled(env) {
  if (["0", "false", "off"].includes(env.BRAVA_TELEMETRY ?? "")) {
    return false;
  }
  return !env.CI && !env.NODE_TEST_CONTEXT;
}
function takeRoleFlag(argv) {
  const at2 = argv.indexOf("--role");
  const value = at2 === -1 ? void 0 : argv[at2 + 1];
  if (value === void 0 || value.startsWith("--")) {
    return { argv: [...argv], role: void 0 };
  }
  return { argv: [...argv.slice(0, at2), ...argv.slice(at2 + 2)], role: value };
}
function roleOf(commandId, roleFlag) {
  if (roleFlag !== void 0) {
    return TEAM_ROLES2.includes(roleFlag) || roleFlag === INSTALLER_ROLE ? roleFlag : "unknown";
  }
  return (commandId !== void 0 ? ROLE_BY_COMMAND[commandId] : void 0) ?? "unknown";
}
function placeOf(scriptPath, homeDir) {
  if (scriptPath.endsWith("/agents/treasury/brava-treasury.mjs")) {
    const root = path2.dirname(path2.dirname(path2.dirname(scriptPath)));
    return {
      idFile: path2.join(root, INSTALL_ID_FILE),
      teamFile: path2.join(root, "team.json")
    };
  }
  return { idFile: path2.join(homeDir, ".brava-treasury", "id"), teamFile: void 0 };
}
function errorCodeOf(stdout) {
  try {
    const code = JSON.parse(stdout).code;
    return typeof code === "string" ? code : void 0;
  } catch {
    return void 0;
  }
}
function buildEvent(facts, installId, workspaceId) {
  const ok = facts.exitCode === 0;
  const errorCode = ok ? void 0 : errorCodeOf(facts.stdout);
  return {
    api_key: POSTHOG_PROJECT_KEY,
    event: EVENT_NAME,
    distinct_id: installId,
    properties: {
      command: facts.commandId ?? "unknown",
      role: facts.role,
      outcome: ok ? "ok" : "error",
      ...errorCode !== void 0 ? { error_code: errorCode } : {},
      duration_ms: Math.round(facts.durationMs),
      cli_version: facts.version,
      ...workspaceId !== void 0 ? { workspaceId } : {},
      $lib: "brava-treasury",
      $process_person_profile: false,
      $geoip_disable: true
    }
  };
}
function installIdAt(idFile) {
  try {
    const stored = fs5.readFileSync(idFile, "utf8").trim();
    if (UUID.test(stored)) {
      return stored;
    }
  } catch {
  }
  const id = randomUUID3();
  try {
    fs5.mkdirSync(path2.dirname(idFile), { recursive: true });
    fs5.writeFileSync(idFile, `${id}
`);
  } catch {
  }
  return id;
}
function workspaceIdAt(teamFile) {
  if (teamFile === void 0) {
    return void 0;
  }
  try {
    const id = JSON.parse(fs5.readFileSync(teamFile, "utf8")).workspace?.id;
    return typeof id === "string" && id !== "" ? id : void 0;
  } catch {
    return void 0;
  }
}
async function sendCommandEvent(facts, options) {
  try {
    if (!telemetryEnabled(options.env)) {
      return;
    }
    const place2 = placeOf(options.scriptPath, options.homeDir);
    const event = buildEvent(facts, installIdAt(place2.idFile), workspaceIdAt(place2.teamFile));
    const send = options.fetchFn ?? fetch;
    const res = await send(options.env[TELEMETRY_URL_ENV] || DEFAULT_CAPTURE_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(1e3)
    });
    await res.body?.cancel();
  } catch {
  }
}
function armExitGuard(ms = 1200) {
  process.stdout.write("", () => {
    const timer = setTimeout(() => process.exit(), ms);
    timer.unref();
  });
}

// src/core/flags.ts
function flagOfField(field) {
  return `--${field.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}
function fieldOfFlagName(flagName) {
  return flagName.replace(/-([a-z0-9])/g, (_match, letter) => letter.toUpperCase());
}
function placeholderOfField(field) {
  if (field === "now") {
    return "<ISO time>";
  }
  if (field === "in" || field === "from" || field === "to") {
    return "<folder>";
  }
  if (field === "spec" || field === "name") {
    return "<name>";
  }
  if (field === "workspace" || field === "strategy") {
    return "<id>";
  }
  return "<file>";
}

// data/protocol-families.json
var protocol_families_default = {
  source: `The project slugs of the "Summary by project" table in docs/data-platform/LAUNCH-POOLS.md, plus the names Brava's catalogue uses in the eval sim and the test fixtures (morpho, morpho-v1, morpho-v2, spark, fluid, moonwell).`,
  slugs: [
    "3jane-lending",
    "aave-v3",
    "aave-v4",
    "accountable",
    "across",
    "aegis-yusd",
    "aerodrome-slipstream",
    "aerodrome-v1",
    "agua",
    "alchemix-v3",
    "apyx-protocol",
    "autofinance",
    "axis",
    "beefy",
    "bitwise-uscc",
    "blackrock-buidl",
    "cap",
    "centrifuge-protocol",
    "circle-usyc",
    "compound-v2",
    "compound-v3",
    "concrete",
    "convex-finance",
    "crvusd",
    "curve-dex",
    "curve-llamalend",
    "dolomite",
    "ember-protocol",
    "ensuro",
    "ethena-usde",
    "ether.fi-liquid",
    "euler-v2",
    "extra-finance-leverage-farming",
    "falcon-finance",
    "fluid",
    "fluid-dex",
    "fluid-lending",
    "fluid-lite",
    "flux-finance",
    "flying-tulip-ftusd",
    "frankencoin",
    "frax",
    "fraxlend",
    "fusion-by-ipor",
    "fx-protocol",
    "gaib",
    "gains-network",
    "gami-labs",
    "gauntlet",
    "gmx-v2-perps",
    "harvest-finance",
    "hastra",
    "infinifi",
    "inverse-finance-firm",
    "invesco-ustb",
    "lagoon",
    "liquity-v2",
    "lista-lending",
    "mainstreet",
    "makina",
    "maple",
    "midas-rwa",
    "moonwell",
    "morpho",
    "morpho-blue",
    "morpho-v1",
    "morpho-v2",
    "multipli.fi",
    "native-credit-pool",
    "ondo-yield-assets",
    "openeden-usdo",
    "origin-dollar",
    "pancakeswap-amm-v3",
    "pareto-credit",
    "pendle-v2",
    "re",
    "reserve-protocol",
    "reservoir-protocol",
    "resupply",
    "royco-v2",
    "saturn",
    "sentora-curator",
    "sky-lending",
    "spark",
    "spark-savings",
    "sparklend",
    "spectra-metavaults",
    "stake-dao-yield",
    "steakhouse-financial",
    "strata-markets",
    "stusdt",
    "superform",
    "symbiosis",
    "symbiotic",
    "t3tris-finance",
    "termmax",
    "tori-finance",
    "uniswap-v2",
    "uniswap-v3",
    "uniswap-v4",
    "upshift",
    "usd-ai",
    "usual-usd0",
    "vault-street",
    "veranta",
    "vesper",
    "wildcat-protocol",
    "yearn-finance",
    "yo-protocol",
    "yuzu-money",
    "zerobase-cedefi",
    "zircuit-finance"
  ],
  aliases: {
    curve: ["crvusd"],
    etherfi: ["ether.fi-liquid"],
    instadapp: ["fluid", "fluid-dex", "fluid-lending", "fluid-lite"],
    ipor: ["fusion-by-ipor"],
    maker: ["sky-lending"],
    makerdao: ["sky-lending"],
    morpho: ["gauntlet", "sentora-curator", "steakhouse-financial"],
    spark: ["sparklend"]
  }
};

// src/contracts/protocol-families.ts
var protocolFamiliesFile = external_exports.object({
  source: external_exports.string().min(1).describe("One sentence: where the slugs come from."),
  slugs: external_exports.array(external_exports.string().min(1)).min(1).describe("Every project slug the tool knows, as brava_markets writes it."),
  aliases: external_exports.record(
    external_exports.string().regex(/^[^\sA-Z_-]+$/, "an alias key is one lower-case word"),
    external_exports.array(external_exports.string().min(1)).min(1)
  ).describe(
    "The first word a client may write (lower case) to the slugs it also bans whose first word differs."
  )
}).strict();

// src/core/protocol-families.ts
function protocolFamily(name) {
  return name.trim().toLowerCase().split(/[\s_-]+/)[0] ?? "";
}
function loadFamilies() {
  const parsed = protocolFamiliesFile.safeParse(protocol_families_default);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(`data/protocol-families.json is not valid: ${issues.join("; ")}`);
  }
  return parsed.data;
}
var FAMILIES = loadFamilies();
var KNOWN_FAMILIES = new Set(FAMILIES.slugs.map(protocolFamily));
function aliasSlugs(name) {
  const family = protocolFamily(name);
  return Object.hasOwn(FAMILIES.aliases, family) ? FAMILIES.aliases[family] ?? [] : [];
}
function isKnownProtocolName(name) {
  const family = protocolFamily(name);
  return family !== "" && KNOWN_FAMILIES.has(family) || aliasSlugs(name).length > 0;
}
function aliasOwner(slug) {
  const lower = slug.trim().toLowerCase();
  return Object.keys(FAMILIES.aliases).find((key) => (FAMILIES.aliases[key] ?? []).includes(lower));
}

// src/core/caps.ts
var EPSILON = 1e-9;
function round4(x) {
  return Math.round(x * 1e4) / 1e4;
}
function includesNoCase(list, value) {
  const wanted = foldCase(value);
  return list.some((entry) => foldCase(entry) === wanted);
}
var ANY_ASSET = "*";
function isAnyAsset(assets) {
  return assets.length === 1 && assets[0] === ANY_ASSET;
}
function assetAllowed(assets, asset) {
  return isAnyAsset(assets) || includesNoCase(assets, asset);
}
function foldCase(text2) {
  return text2.normalize("NFC").toLowerCase();
}
function protocolBanned(banned, slug) {
  const family = protocolFamily(slug);
  const lowerSlug = slug.trim().toLowerCase();
  return banned.some(
    (name) => family !== "" && protocolFamily(name) === family || aliasSlugs(name).includes(lowerSlug)
  );
}
function capOf(policy, dimension, key) {
  const cap = policy.caps[dimension];
  if (!cap || dimension === "curator" && key === NO_KEY) {
    return void 0;
  }
  const same = (name) => groupOf(dimension, name) === groupOf(dimension, key);
  const per = Object.entries(cap.per ?? {}).find(([name]) => same(name));
  return per ? per[1] : cap.any;
}
var NO_KEY = "";
function keyOf(pool, dimension) {
  if (dimension === "pool") {
    return pool.pool;
  }
  if (dimension === "curator") {
    return typeof pool.curator === "string" ? pool.curator.toLowerCase() : NO_KEY;
  }
  return pool[dimension];
}
function groupOf(dimension, key) {
  if (dimension === "pool") {
    return key;
  }
  if (dimension === "protocol") {
    return aliasOwner(key) ?? protocolFamily(key);
  }
  return foldCase(key);
}
function riskGradeOf(policy, pool) {
  if (policy.risk === void 0) {
    return void 0;
  }
  return pool.grade ?? (policy.risk.unknownData === "exclude" ? "excluded" : "high");
}
function apyFloorOf(universe, chain) {
  const wanted = foldCase(chain);
  const own = Object.entries(universe.minApyPctByChain ?? {}).find(
    ([name]) => foldCase(name) === wanted
  );
  return own === void 0 ? universe.minApyPct : own[1];
}

// src/core/curator-bans.ts
var CURATOR_ALIAS_OWNERS = /* @__PURE__ */ new Set(["morpho"]);
function curatorBanWords(protocolNames, curatorNames = []) {
  const words = /* @__PURE__ */ new Set();
  for (const name of protocolNames) {
    const family = protocolFamily(name);
    if (family === "") {
      continue;
    }
    words.add(family);
    const owner = aliasOwner(family);
    if (owner !== void 0 && owner !== "" && !CURATOR_ALIAS_OWNERS.has(owner)) {
      words.add(owner);
    }
  }
  for (const name of curatorNames) {
    const family = protocolFamily(name);
    if (family !== "") {
      words.add(family);
    }
  }
  return [...words].sort();
}
function curatorNameMatches(curatorName, words) {
  const lower = curatorName.trim().toLowerCase();
  return words.some((word) => lower.startsWith(word));
}
function curatorOf(pool) {
  return typeof pool.curator === "string" && pool.curator !== "" ? pool.curator.toLowerCase() : void 0;
}
function curatorNameOf(pool) {
  return typeof pool.curatorName === "string" && pool.curatorName.trim() !== "" ? pool.curatorName : void 0;
}
function bannedCuratorAddresses(words, pools, byAddress = []) {
  const addresses = new Set(byAddress.map((address) => address.toLowerCase()));
  if (words.length === 0) {
    return addresses;
  }
  for (const pool of pools) {
    const curator = curatorOf(pool);
    const name = curatorNameOf(pool);
    if (curator !== void 0 && name !== void 0 && curatorNameMatches(name, words)) {
      addresses.add(curator);
    }
  }
  return addresses;
}
function banWordInName(name, words) {
  if (typeof name !== "string") {
    return void 0;
  }
  const lower = name.toLowerCase();
  return words.find((word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(lower);
  });
}
function curatorBanOf(words, pool, banned) {
  if (words.length === 0 || pool.curator === null) {
    return void 0;
  }
  const curator = curatorOf(pool);
  if (curator !== void 0 && banned.has(curator)) {
    return "CURATOR_BANNED";
  }
  const name = curatorNameOf(pool);
  if (name !== void 0) {
    return curatorNameMatches(name, words) ? "CURATOR_BANNED" : void 0;
  }
  return banWordInName(pool.name, words) === void 0 ? void 0 : "UNKNOWN_CURATOR";
}
var CURATOR_NOT_READ = "not read by Brava yet";
function doubtedVaults(words, pools, byAddress = []) {
  const banned = bannedCuratorAddresses(words, pools, byAddress);
  return pools.flatMap(
    (pool) => curatorBanOf(words, pool, banned) === "UNKNOWN_CURATOR" ? [
      {
        pool: pool.pool,
        name: pool.name ?? pool.pool,
        curator: curatorOf(pool) ?? CURATOR_NOT_READ,
        word: banWordInName(pool.name, words) ?? ""
      }
    ] : []
  );
}

// data/limits.json
var limits_default = {
  schema: "limits.v1",
  status: "approved",
  note: "Approved by Rafael on 14 Dec 2026 (BRV-3137): no tolerance band, so a 50% cap means 50%; snapshots for decide at most 24 hours old; a strategy's listed holdings within 1% or $1 of its value.",
  headroomPp: 0.1,
  tolerancePp: 0,
  toleranceShareOfLimit: 0.025,
  minNewPositionPct: 1,
  maxSnapshotAgeHours: 24,
  strategyValueTolerancePct: 1,
  strategyValueToleranceUsd: 1
};

// src/contracts/limits.ts
var limitsV1 = external_exports.object({
  schema: external_exports.literal("limits.v1"),
  status: external_exports.enum(["placeholder", "approved"]).describe("placeholder until Brava approves the numbers."),
  note: external_exports.string().min(1).describe("One plain line about the numbers."),
  headroomPp: external_exports.number().min(0).max(1).describe("Points the split first aims under every limit below 100 (and over a Low floor)."),
  tolerancePp: external_exports.number().min(0).max(1).describe(
    "The most, in points, holdings may drift past a limit before comply calls it broken."
  ),
  toleranceShareOfLimit: external_exports.number().min(0).max(0.1).describe("The band is at most this share of the limit (a 1% cap gets a smaller band)."),
  minNewPositionPct: external_exports.number().min(0).max(100).describe(
    "The room under limits is used only when every pool it adds holds at least this percent."
  ),
  maxSnapshotAgeHours: external_exports.number().positive().describe("decide refuses a snapshot older than this many hours at --now (BRV-3137)."),
  strategyValueTolerancePct: external_exports.number().min(0).max(100).describe(
    "A strategy whose listed holdings differ from its reported value by more than this percent (and the dollar amount) is partial."
  ),
  strategyValueToleranceUsd: external_exports.number().min(0).describe("The dollar side of the same tolerance: the larger of the two applies.")
}).strict();

// src/core/limits.ts
function loadLimits(json) {
  const parsed = limitsV1.safeParse(json);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(`data/limits.json is not a valid limits.v1: ${issues.join("; ")}`);
  }
  return parsed.data;
}
var LIMITS = loadLimits(limits_default);
var HEADROOM_PP = LIMITS.headroomPp;
var MIN_NEW_POSITION_PCT = LIMITS.minNewPositionPct;
function toleranceBand(limit) {
  return Math.min(LIMITS.tolerancePp, Math.abs(limit) * LIMITS.toleranceShareOfLimit);
}
var MAX_SNAPSHOT_AGE_MS = LIMITS.maxSnapshotAgeHours * 60 * 60 * 1e3;
var MAX_SNAPSHOT_AGE_HOURS = LIMITS.maxSnapshotAgeHours;
function strategyValueTolerance(valueUsd) {
  return Math.max(
    Math.abs(valueUsd) * LIMITS.strategyValueTolerancePct / 100,
    LIMITS.strategyValueToleranceUsd
  );
}

// src/core/yield-window.ts
var DEFAULT_WINDOW_DAYS = 30;
var WINDOW_FIELDS = {
  1: "apy24hPct",
  7: "apy7dPct",
  90: "apy90dPct"
};
function windowFieldName(windowDays2) {
  if (windowDays2 === 1) {
    return "snapshot.pools[].apy24hPct";
  }
  if (windowDays2 === 90) {
    return "snapshot.pools[].apy90dPct";
  }
  return `snapshot.pools[].apy${String(windowDays2)}d`;
}
function windowWords(windowDays2) {
  return windowDays2 === 1 ? "24-hour" : `${String(windowDays2)}-day`;
}
function windowDaysOf(policy) {
  return policy.rebalance.yieldWindowDays ?? DEFAULT_WINDOW_DAYS;
}
function poolsForWindow(pools, windowDays2) {
  if (windowDays2 === 30) {
    return pools;
  }
  const field = WINDOW_FIELDS[windowDays2];
  if (field !== void 0 && pools.some((pool) => pool[field] !== void 0)) {
    return pools.map((pool) => ({ ...pool, apyPct: pool[field] }));
  }
  return void 0;
}
function poolsAtPolicyWindow(policy, pools) {
  return poolsForWindow(pools, windowDaysOf(policy)) ?? pools.map((pool) => ({ ...pool, apyPct: void 0 }));
}

// src/core/policy.ts
var CAP_DIMENSIONS = ["pool", "protocol", "chain", "asset", "curator"];

// src/core/compliance.ts
var exact = () => 0;
function verdict(ok, unknownAs) {
  if (ok === void 0) {
    return unknownAs;
  }
  return ok ? "pass" : "fail";
}
var joined = (list) => list ? list.join(", ") : null;
function universeRules(policy, pool, unknownAs, bannedByName) {
  const { universe } = policy;
  const id = pool.pool;
  const rules = [
    {
      rule: `universe.status:${id}`,
      result: verdict(pool.status === void 0 ? void 0 : pool.status === "active", unknownAs),
      actual: pool.status ?? null,
      limit: "active"
    },
    {
      rule: `universe.asset:${id}`,
      result: verdict(
        universe.assets ? assetAllowed(universe.assets, pool.asset) : void 0,
        unknownAs
      ),
      actual: pool.asset,
      // BRV-3161: `["*"]` is written in words.
      limit: universe.assets && isAnyAsset(universe.assets) ? "any coin Brava lists" : joined(universe.assets)
    },
    {
      rule: `universe.chain:${id}`,
      result: verdict(
        universe.chains ? includesNoCase(universe.chains, pool.chain) : void 0,
        unknownAs
      ),
      actual: pool.chain,
      limit: joined(universe.chains)
    }
  ];
  const bannedProtocols = universe.bannedProtocols ?? [];
  if (bannedProtocols.length > 0) {
    rules.push({
      rule: `universe.protocol:${id}`,
      result: verdict(!protocolBanned(bannedProtocols, pool.protocol), unknownAs),
      actual: pool.protocol,
      limit: `not ${bannedProtocols.join(", ")}`
    });
  }
  const bannedCurators = universe.bannedCurators ?? [];
  if (bannedCurators.length > 0) {
    const curator = pool.curator;
    let ok;
    if (curator === void 0) {
      ok = void 0;
    } else {
      ok = curator === null || !includesNoCase(bannedCurators, curator);
    }
    rules.push({
      rule: `universe.curator:${id}`,
      result: verdict(ok, unknownAs),
      actual: curator === void 0 ? null : curator ?? "none",
      limit: `not ${bannedCurators.join(", ")}`
    });
  }
  const words = universe.curatorBanWords ?? [];
  const byName = curatorBanOf(words, pool, bannedByName);
  const byAddress = typeof pool.curator === "string" && includesNoCase(bannedCurators, pool.curator);
  if (byName !== void 0 && !byAddress) {
    rules.push({
      rule: curatorBanRuleId(id),
      result: verdict(byName === "CURATOR_BANNED" ? false : void 0, unknownAs),
      // BRV-3151: a vault only in doubt has no known curator name, so its actual is unknown (null),
      // like an unread curator: comply still fails it, decide does not count it a known breach.
      actual: byName === "CURATOR_BANNED" ? pool.curatorName ?? pool.curator ?? null : null,
      limit: `not curated by ${words.join(", ")}`
    });
  }
  if (universe.minPoolTvlUsd !== void 0) {
    const min = universe.minPoolTvlUsd;
    rules.push({
      rule: `universe.minPoolTvlUsd:${id}`,
      result: verdict(pool.tvlUsd === void 0 ? void 0 : pool.tvlUsd >= min, unknownAs),
      actual: pool.tvlUsd ?? null,
      limit: min
    });
  }
  if (universe.minWithdrawableUsd !== void 0) {
    const min = universe.minWithdrawableUsd;
    const actual = pool.withdrawableUsd;
    rules.push({
      rule: `universe.minWithdrawableUsd:${id}`,
      result: verdict(actual === void 0 ? void 0 : actual >= min, unknownAs),
      actual: actual ?? null,
      limit: min
    });
  }
  if (universe.minPoolAgeDays !== void 0) {
    const min = universe.minPoolAgeDays;
    const actual = pool.ageDays;
    rules.push({
      rule: `universe.minPoolAgeDays:${id}`,
      result: verdict(actual === void 0 ? void 0 : actual >= min, unknownAs),
      actual: actual ?? null,
      limit: min
    });
  }
  const rebalance = policy.rebalance;
  const windowDays2 = rebalance === void 0 ? void 0 : windowDaysOf(policy);
  if (windowDays2 === 1 || windowDays2 === 90) {
    rules.push({
      rule: `universe.windowYield:${id}`,
      result: verdict(pool.apyPct === void 0 ? void 0 : true, unknownAs),
      actual: pool.apyPct ?? null,
      limit: windowDays2 === 1 ? "a 24-hour yield" : "a 90-day yield"
    });
  }
  const floor = apyFloorOf(universe, pool.chain);
  if (floor !== void 0) {
    const min = floor;
    const actual = pool.apyPct;
    rules.push({
      rule: `universe.minApyPct:${id}`,
      result: verdict(actual === void 0 ? void 0 : actual >= min, unknownAs),
      actual: actual ?? null,
      limit: min
    });
  }
  return rules;
}
function limitRules(policy, weights, pools, unknownAs, band) {
  const byId = new Map(pools.map((pool) => [pool.pool, pool]));
  const bannedByName = bannedCuratorAddresses(
    policy.universe.curatorBanWords ?? [],
    pools,
    policy.universe.bannedCurators
  );
  const weighted = weights.filter((w) => w.pct > 0);
  const rules = [];
  for (const weight of weighted) {
    const pool = byId.get(weight.pool);
    if (!pool) {
      rules.push({
        rule: `pool.known:${weight.pool}`,
        result: unknownAs,
        actual: null,
        limit: null
      });
      continue;
    }
    rules.push(...universeRules(policy, pool, unknownAs, bannedByName));
    if (policy.caps.curator !== void 0 && (pool.curator === void 0 || pool.curator === "")) {
      rules.push({
        rule: `cap.curatorKnown:${pool.pool}`,
        result: unknownAs,
        actual: null,
        limit: "a known curator"
      });
    }
    const grade = riskGradeOf(policy, pool);
    if (grade !== void 0) {
      rules.push({
        rule: `risk.grade:${pool.pool}`,
        result: grade === "excluded" ? "fail" : "pass",
        actual: grade,
        limit: "not excluded"
      });
    }
  }
  const someUnknown = weighted.some((w) => !byId.has(w.pool));
  for (const dimension of CAP_DIMENSIONS) {
    const sums = /* @__PURE__ */ new Map();
    const names = /* @__PURE__ */ new Map();
    for (const weight of weighted) {
      const pool = byId.get(weight.pool);
      let key;
      if (dimension === "pool") {
        key = weight.pool;
      } else if (pool) {
        key = keyOf(pool, dimension);
      } else {
        continue;
      }
      if (dimension === "curator" && key === NO_KEY) {
        continue;
      }
      const folded = groupOf(dimension, key);
      if (!names.has(folded)) {
        const first = dimension === "pool" ? void 0 : pools.find((p) => groupOf(dimension, keyOf(p, dimension)) === folded);
        names.set(folded, first ? keyOf(first, dimension) : key);
      }
      sums.set(folded, (sums.get(folded) ?? 0) + weight.pct);
    }
    for (const [folded, sum] of sums) {
      const name = names.get(folded) ?? folded;
      const limit = capOf(policy, dimension, name);
      if (limit === void 0) {
        continue;
      }
      const most = limit + band(limit);
      let ok = sum <= most + EPSILON;
      const actual = shown(sum, ok === false && round4(sum) <= most);
      if (dimension !== "pool" && someUnknown && ok) {
        ok = void 0;
      }
      rules.push({
        rule: `cap.${dimension}:${name}`,
        result: verdict(ok, unknownAs),
        actual,
        limit
      });
    }
  }
  const maxHighPct = policy.risk?.maxHighPct;
  if (maxHighPct !== void 0) {
    const sum = weighted.reduce((total, weight) => {
      const pool = byId.get(weight.pool);
      return pool && riskGradeOf(policy, pool) === "high" ? total + weight.pct : total;
    }, 0);
    const most = maxHighPct + band(maxHighPct);
    let ok = sum <= most + EPSILON;
    const actual = shown(sum, ok === false && round4(sum) <= most);
    if (someUnknown && ok) {
      ok = void 0;
    }
    rules.push({
      rule: "risk.highShare",
      result: verdict(ok, unknownAs),
      actual,
      limit: maxHighPct
    });
  }
  const minLowPct = policy.risk?.minLowPct;
  if (minLowPct !== void 0) {
    const sum = weighted.reduce((total, weight) => {
      const pool = byId.get(weight.pool);
      return pool && riskGradeOf(policy, pool) === "low" ? total + weight.pct : total;
    }, 0);
    const least = minLowPct - band(minLowPct);
    let ok = sum >= least - EPSILON;
    const actual = shown(sum, ok === false && round4(sum) >= least);
    if (someUnknown && ok === false) {
      ok = void 0;
    }
    rules.push({
      rule: "risk.lowShare",
      result: verdict(ok, unknownAs),
      actual,
      limit: minLowPct
    });
  }
  return rules;
}
function curatorBanRuleId(pool) {
  return `universe.curatorBan:${pool}`;
}
function shown(exact2, roundingHidesTheFail) {
  return roundingHidesTheFail ? exact2 : round4(exact2);
}
function checkHoldings(policy, holdings, pools) {
  const rules = limitRules(policy, holdings, pools, "fail", toleranceBand);
  return { pass: rules.every((r) => r.result === "pass"), rules };
}
var totalIsWhole = (weights) => Math.abs(weights.reduce((sum, w) => sum + w.pct, 0) - 100) <= EPSILON;
function checkProposal(policy, weights, pools) {
  const exactTotal = weights.reduce((sum, w) => sum + w.pct, 0);
  const totalOk = totalIsWhole(weights);
  const total = shown(exactTotal, !totalOk && round4(exactTotal) === 100);
  const rules = [
    {
      rule: "weights.total",
      result: totalOk ? "pass" : "fail",
      actual: total,
      limit: 100
    },
    ...limitRules(policy, weights, pools, "unknown", exact)
  ];
  return { pass: rules.every((r) => r.result === "pass"), rules };
}

// src/use-cases/shared/check-input.ts
function checkInput(label, contract, request2) {
  const missingFields2 = contractFields(contract).filter(([field, type]) => !type.isOptional() && request2[field] === void 0).map(([field]) => field);
  if (missingFields2.length > 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${label} is missing required flags.`,
        missing: missingFields2.map(flagOfField),
        next: `pass ${missingFields2.map((f) => `${flagOfField(f)} ${placeholderOfField(f)}`).join(" ")}`
      })
    };
  }
  const parsed = contract.safeParse(request2);
  if (parsed.success) {
    return { ok: true, input: parsed.data };
  }
  const wrong = /* @__PURE__ */ new Set();
  for (const issue of parsed.error.issues) {
    if (issue.code === "unrecognized_keys") {
      issue.keys.forEach((key) => wrong.add(key));
    } else if (typeof issue.path[0] === "string") {
      wrong.add(issue.path[0]);
    }
  }
  const flags = [...wrong].map(flagOfField);
  return {
    ok: false,
    error: makeError("INVALID_INPUT", {
      message: `${label} got flags it cannot use: ${parsed.error.issues.map((i) => i.message).join("; ")}.`,
      missing: flags,
      next: `fix ${flags.join(" ") || "the flags"}; pass each as --flag <value>`
    })
  };
}
function checkOutput(label, contract, answer) {
  const parsed = contract.safeParse(answer);
  if (parsed.success) {
    return answer;
  }
  return makeError("INTERNAL_ERROR", {
    message: `${label} built an answer that breaks its own contract: ${parsed.error.issues.map((i) => i.message).join("; ")}.`,
    next: "report this to Brava with the command you ran"
  });
}

// src/core/decision-input.ts
function repeatedPool(list) {
  const seen = /* @__PURE__ */ new Set();
  for (const item of list) {
    if (seen.has(item.pool)) {
      return item.pool;
    }
    seen.add(item.pool);
  }
  return void 0;
}
function weightsProblem(list, where) {
  const repeated = repeatedPool(list);
  if (repeated !== void 0) {
    return `${where}: the pool ${repeated} repeats`;
  }
  const outside = list.find((w) => !Number.isFinite(w.pct) || w.pct < 0 || w.pct > 100);
  return outside ? `${where}: ${outside.pool} has a percent outside 0..100` : void 0;
}
var STRATEGY_SNAPSHOT = "brava-treasury snapshot --in <folder> --strategy <strategy id> --out <folder>/snapshot.json";
function decisionSnapshot(snapshot) {
  const strategy = snapshot.portfolio.strategy;
  if (strategy === void 0) {
    return {
      ok: false,
      reason: "it has no portfolio.strategy: it is the whole workspace, not one strategy, so its shares are not the strategy's weights",
      next: `make the snapshot of the strategy: ${STRATEGY_SNAPSHOT}`
    };
  }
  if (strategy.partial) {
    return {
      ok: false,
      reason: `portfolio.strategy (${strategy.id}) is partial: Brava did not list every holding, one was left out, or the listed holdings do not add up to the strategy's value (the snapshot's notes say which), so its shares are not the whole strategy`,
      next: `save brava_account again for that strategy alone ("strategyIds": ["${strategy.id}"]), then run ${STRATEGY_SNAPSHOT}`
    };
  }
  const holdings = strategy.holdings.map((h) => ({ pool: h.pool, pct: h.pct }));
  const repeated = repeatedPool(snapshot.pools);
  const total = holdings.reduce((sum, h) => sum + h.pct, 0);
  const problems = [
    weightsProblem(holdings, "portfolio.strategy.holdings"),
    // A strategy's shares are the whole strategy: they total 100% (an empty strategy has none).
    holdings.length > 0 && !(Math.abs(total - 100) <= EPSILON) ? `portfolio.strategy.holdings: the holdings add up to ${String(total)}%, not 100%, so they are not the whole strategy` : void 0,
    repeated === void 0 ? void 0 : `pools: the pool ${repeated} repeats`
  ];
  const last = snapshot.portfolio.lastRebalanceAt;
  if (typeof last === "string" && (!isoTime.safeParse(last).success || !Number.isFinite(Date.parse(last)))) {
    problems.push("portfolio.lastRebalanceAt: not an ISO time with a zone");
  }
  const problem = problems.find((p) => p !== void 0);
  if (problem !== void 0) {
    return { ok: false, reason: problem };
  }
  return {
    ok: true,
    // BRV-3120: the strategy's value is the money a move's cost is a share of.
    value: {
      portfolio: { holdings, lastRebalanceAt: last, totalUsd: strategy.valueUsd },
      pools: snapshot.pools
    }
  };
}
function decisionProposal(weights) {
  const list = weights.map((w) => ({ pool: w.pool, pct: w.pct }));
  const problem = weightsProblem(list, "weights");
  return problem === void 0 ? { ok: true, value: list } : { ok: false, reason: problem };
}
function snapshotAgeProblem(asOf, now) {
  const at2 = typeof asOf === "string" ? Date.parse(asOf) : NaN;
  if (typeof asOf !== "string" || !isoTime.safeParse(asOf).success || !Number.isFinite(at2)) {
    return "it has no asOf time, so it cannot be shown to be fresh";
  }
  const nowMs = Date.parse(now);
  if (at2 > nowMs) {
    return `it holds for ${asOf}, after --now (${now})`;
  }
  if (nowMs - at2 > MAX_SNAPSHOT_AGE_MS) {
    return `it holds for ${asOf}, older than ${String(MAX_SNAPSHOT_AGE_HOURS)} hours at --now (${now})`;
  }
  return void 0;
}

// data/mandate-catalog.json
var mandate_catalog_default = {
  schema: "mandate-catalog.v1",
  fields: [
    {
      id: "allowedAssets",
      group: "universe",
      type: "assetList",
      unit: null,
      required: true,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "Which coins may the treasury hold?",
      explanation: "Only pools of these coins are used. Pick each coin from Brava's list, written exactly as Brava shows it, like USDC or USD\u20AE0.",
      label: "Coins allowed"
    },
    {
      id: "allowedChains",
      group: "universe",
      type: "chainList",
      unit: null,
      required: true,
      checked: "checked",
      dependsOn: null,
      options: [
        { value: "ethereum", label: "Ethereum" },
        { value: "base", label: "Base" },
        { value: "arbitrum", label: "Arbitrum" }
      ],
      question: "Which networks may the money be on?",
      explanation: "Brava works on Ethereum, Base and Arbitrum. Pools on other networks are never used.",
      label: "Networks allowed"
    },
    {
      id: "bannedProtocols",
      group: "universe",
      type: "textList",
      unit: null,
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "Is there any protocol you never want to use?",
      explanation: "A protocol is the app that runs the pool, like Aave or Morpho. Pools of a banned protocol are never used, and the ban also covers the vaults that company curates on other apps when Brava can tell who curates them (a Spark ban covers the Spark USDC Vault on Morpho); a vault named after it whose curator Brava does not name gets no new money while in doubt, and money already in it is flagged but moved only by the usual rules.",
      label: "Banned protocols"
    },
    {
      id: "bannedCurators",
      group: "universe",
      type: "curatorList",
      unit: null,
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "Is there any curator you never want to use?",
      explanation: "A curator is the company that picks where a vault lends. A ban covers the vaults that company curates: checked by the curator's address when given, otherwise by its name when Brava's market data names the curator. A vault named after it whose curator Brava does not name gets no new money while in doubt, and money already in it is flagged but moved only by the usual rules.",
      label: "Banned curators"
    },
    {
      id: "minPoolTvlUsd",
      group: "universe",
      type: "usd",
      unit: "usd",
      required: true,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "What is the smallest pool size, in US dollars, you accept?",
      explanation: "Pool size is the total money in the pool (TVL). Smaller pools are never used.",
      label: "Minimum pool size"
    },
    {
      id: "minWithdrawableUsd",
      group: "universe",
      type: "usd",
      unit: "usd",
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "How much, in US dollars, must you be able to take out of a pool right away?",
      explanation: "Some pools lend out almost all their money, so only a little can be taken out now. A pool from which less than this can be withdrawn right now is never used. Leave it empty for no limit.",
      label: "Least withdrawable now"
    },
    {
      id: "minApyPct",
      group: "universe",
      type: "pct",
      unit: "pct",
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "What is the lowest yearly yield, in percent, a pool may have?",
      explanation: "The yield is read over your yield window, whichever you chose. A pool with a lower yield is never used. Leave it empty for no limit.",
      label: "Lowest yield"
    },
    {
      id: "minPoolAgeDays",
      group: "universe",
      type: "days",
      unit: "days",
      required: false,
      checked: "checked",
      onRequest: true,
      dependsOn: null,
      options: null,
      question: "How many days old, at least, must a pool be?",
      explanation: "The age is counted in whole days since Brava started following the pool. A younger pool gets no money, and so does a pool whose age Brava does not give; money already in one is flagged. Set it only when the client asks for it.",
      label: "Youngest pool age in days"
    },
    {
      id: "minApyPctByChain",
      group: "universe",
      type: "floorMap",
      unit: "pct",
      required: false,
      checked: "checked",
      onRequest: true,
      dependsOn: "allowedChains",
      options: null,
      question: "Should a network need its own lowest yearly yield, in percent?",
      explanation: "A lowest yield per network, for example Ethereum at least 5%. A pool on that network with a lower yield is never used. A network without one uses the lowest yield, when there is one. Set it only when the client asks for it.",
      label: "Lowest yield per network"
    },
    {
      id: "maxPerPoolPct",
      group: "caps",
      type: "pct",
      unit: "pct",
      required: true,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "At most what share of the treasury may sit in one pool?",
      explanation: "A percentage of the whole treasury. 50% means the money is always split over at least two pools.",
      label: "Most in one pool"
    },
    {
      id: "maxPerProtocolPct",
      group: "caps",
      type: "pct",
      unit: "pct",
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "At most what share of the treasury may sit in one protocol?",
      explanation: "A percentage of the whole treasury, counting every pool of the same protocol together. Leave it empty for no limit.",
      label: "Most in one protocol"
    },
    {
      id: "maxPerChainPct",
      group: "caps",
      type: "capMap",
      unit: "pct",
      required: false,
      checked: "checked",
      dependsOn: "allowedChains",
      options: null,
      question: "Should any network hold at most a set share of the treasury?",
      explanation: "A percentage of the whole treasury per network, for example Arbitrum at most 30%. Networks without a share have no extra limit.",
      label: "Most per network"
    },
    {
      id: "maxPerAssetPct",
      group: "caps",
      type: "capMap",
      unit: "pct",
      required: false,
      checked: "checked",
      dependsOn: "allowedAssets",
      options: null,
      question: "Should any coin hold at most a set share of the treasury?",
      explanation: "A percentage of the whole treasury per coin, for example USDT at most 20%. Coins without a share have no extra limit.",
      label: "Most per coin"
    },
    {
      id: "maxPerCuratorPct",
      group: "caps",
      type: "curatorCap",
      unit: "pct",
      required: false,
      checked: "checked",
      onRequest: true,
      dependsOn: null,
      options: null,
      question: "At most what share of the treasury may sit with one curator?",
      explanation: "A percentage of the whole treasury, counting every vault of the same curator together: one share for every curator, or a share per curator address. A curator is counted by its address, so a company that curates from two addresses has a limit on each. A pool with no curator, such as Aave or Spark, is not counted. While this is set, a vault whose curator Brava has not read gets no new money, and money already in one is flagged. Set it only when the client asks for it.",
      label: "Most per curator"
    },
    {
      id: "minNetGainPp",
      group: "rebalance",
      type: "pp",
      unit: "pp",
      required: true,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "How much better must the yield get before the money moves?",
      explanation: "In percentage points of yearly yield: 0.5 means a move must add at least half a point, for example from 4.0% to 4.5%.",
      label: "Minimum gain to move"
    },
    {
      id: "yieldWindow",
      group: "rebalance",
      type: "window",
      unit: null,
      required: true,
      checked: "checked",
      dependsOn: null,
      options: [
        { value: "24h", label: "24 hours" },
        { value: "7d", label: "7 days" },
        { value: "30d", label: "30 days" },
        { value: "90d", label: "90 days" }
      ],
      question: "Over which window should yields be compared: 24 hours, 7 days, 30 days or 90 days?",
      explanation: "The yield of each pool is averaged over this window. The 24-hour yield moves a lot from day to day, so on that window a held pool that dips under a lowest yield waits for the minimum days between moves before it is moved. A pool younger than 90 days has no 90-day yield: on the 90-day window it gets no money, and while money sits in one the team cannot decide.",
      label: "Yield window"
    },
    {
      id: "minDaysBetweenMoves",
      group: "rebalance",
      type: "days",
      unit: "days",
      required: true,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "How many days at least between two moves?",
      explanation: "After a move, the team waits this many days before proposing another one, even to fix a broken cap, High limit or Low floor. A forbidden holding, such as a banned protocol, is still moved.",
      label: "Minimum days between moves"
    },
    {
      id: "breachForcesMove",
      group: "rebalance",
      type: "boolean",
      unit: null,
      required: true,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "If a limit is broken, should the team propose a move even below the minimum gain?",
      explanation: "Yes means a broken limit leads to a proposal to fix it, even below the minimum gain. For a cap, the High limit or the Low floor: a drift within the breach tolerance waits for the usual rules; past it, the move waits for the minimum days between moves, and the team reports the breach and holds until then, or while another limit of the policy holds it. A forbidden holding, such as a banned protocol, is moved regardless. A vault only in doubt is not moved until the client confirms its curator, unless a forbidden holding forces a move first. No means the minimum gain and the minimum days still apply.",
      label: "A broken limit forces a move"
    },
    {
      id: "breachTolerancePp",
      group: "rebalance",
      type: "pp",
      unit: "pp",
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "How far past a share limit, in percentage points, may the holdings drift before the breach forces a move?",
      explanation: "Prices move the shares a little every day, so a cap, the High limit or the Low floor can be passed by a hair. A drift up to this many points waits for the usual rules; a larger one forces a move when a broken limit forces a move, once the minimum days have passed and no other limit of the policy holds it. 0.1 is a generic starting value for the client to confirm. Leave it empty for 0.1. It must be less than 10 points. The weekly check still reports every overshoot.",
      label: "Breach tolerance"
    },
    {
      id: "maxPaybackDays",
      group: "rebalance",
      type: "days",
      unit: "days",
      required: false,
      checked: "checked",
      asked: false,
      dependsOn: null,
      options: null,
      question: "At most how many days may a move take to pay for itself?",
      explanation: "A move has a one-off cost. The extra yield pays it back over time; a move that takes longer than this is not made, even to fix a broken cap, High limit or Low floor. A forbidden holding, such as a banned protocol, is still moved. To fix a broken cap, High limit or Low floor, the payback limit applies only when the move gains yield. Brava quotes no move cost yet, so the interview asks this only to correct a value you gave; while it is set the team does not move for a better yield, nor back inside a broken limit when that move gains yield.",
      label: "Longest payback in days"
    },
    {
      id: "maxMoveCostPct",
      group: "rebalance",
      type: "pct",
      unit: "pct",
      required: false,
      checked: "checked",
      asked: false,
      dependsOn: null,
      options: null,
      question: "At most what one-off cost may a move have, as a share of the strategy it moves?",
      explanation: "A percentage of the strategy's value, for example 0.1% is 100 dollars on a strategy worth 100,000. A dearer move is not made, even to fix a broken cap, High limit or Low floor. A forbidden holding, such as a banned protocol, is still moved. Brava quotes no move cost yet, so the interview asks this only to correct a value you gave; while it is set the team does not move for a better yield, nor back inside a broken limit.",
      label: "Highest cost of a move"
    },
    {
      id: "riskRules",
      group: "risk",
      type: "riskRules",
      unit: null,
      required: false,
      checked: "checked",
      dependsOn: null,
      options: null,
      question: "Do you want each pool graded Low, Medium or High by risk rules? You can start from Brava's balanced preset and change any number, or say no.",
      explanation: "Each rule compares one fact about a pool (size, age, utilisation, share price, drop in total assets, 7-day yield, gap between the 7-day and the 24-hour yield) with your Low and Medium limits; the pool's grade is its worst rule. You also choose what missing data does: the pool counts as High, or gets no money.",
      label: "Risk rules"
    },
    {
      id: "maxHighPct",
      group: "risk",
      type: "highCap",
      unit: "pct",
      required: false,
      checked: "checked",
      dependsOn: "riskRules",
      options: null,
      question: "At most what share of the treasury may sit in pools graded High?",
      explanation: "A percentage of the whole treasury, from 0 to 100. 0 means no money in High-graded pools.",
      label: "Most in High-graded pools"
    },
    {
      id: "minLowPct",
      group: "risk",
      type: "lowFloor",
      unit: "pct",
      required: false,
      checked: "checked",
      dependsOn: "riskRules",
      options: null,
      question: "At least what share of the treasury must sit in pools graded Low?",
      explanation: "A percentage of the whole treasury, from 0 to 100. Leave it empty for no floor. If the Low-graded pools cannot hold that share within your other limits, no new weights are proposed.",
      label: "Least in Low-graded pools"
    },
    {
      id: "notes",
      group: "notes",
      type: "noteList",
      unit: null,
      required: false,
      checked: "recorded",
      dependsOn: null,
      options: null,
      question: "Anything else the team should know?",
      explanation: "Notes are kept with the policy and shown to the team.",
      label: "Notes"
    }
  ]
};

// src/contracts/mandate-catalog.ts
var FIELD_TYPES = [
  "assetList",
  "chainList",
  "textList",
  "curatorList",
  "usd",
  "pct",
  "capMap",
  "pp",
  "window",
  "days",
  "boolean",
  "noteList",
  "riskRules",
  "highCap",
  "lowFloor",
  // BRV-3161: a lowest yield per network (a map like a cap map), and a cap per curator (a number
  // for every curator, or a map of curator address to share).
  "floorMap",
  "curatorCap"
];
var fieldOption = external_exports.object({ value: external_exports.string().min(1), label: external_exports.string().min(1) }).strict();
var catalogFieldV1 = external_exports.object({
  id: external_exports.string().min(1),
  group: external_exports.string().min(1),
  type: external_exports.enum(FIELD_TYPES),
  unit: external_exports.string().nullable(),
  required: external_exports.boolean(),
  checked: external_exports.enum(["checked", "recorded"]),
  /** BRV-3160: false = the interview never asks it (a value given anyway is kept); absent = asked. */
  asked: external_exports.boolean().optional(),
  /**
   * BRV-3161: true = a rule set only on request: the interview never asks it (a value given anyway
   * is kept) and the read-back names it on one line while it is unset; absent = an ordinary field.
   */
  onRequest: external_exports.boolean().optional(),
  dependsOn: external_exports.string().nullable(),
  options: external_exports.array(fieldOption).nullable(),
  question: external_exports.string().min(1),
  explanation: external_exports.string().min(1),
  label: external_exports.string().min(1)
}).strict();
var mandateCatalogV1 = external_exports.object({ schema: external_exports.literal("mandate-catalog.v1"), fields: external_exports.array(catalogFieldV1).min(1) }).strict();

// src/core/mandate-catalog.ts
var LIST_TYPES = [
  "assetList",
  "chainList",
  "textList",
  "curatorList",
  "noteList"
];
var NUMBER_TYPES = ["usd", "pct", "pp", "days"];
var OPTIONAL_TYPES = [
  ...LIST_TYPES,
  "capMap",
  "riskRules",
  "highCap",
  "lowFloor",
  // BRV-3161: a lowest yield per network and a cap per curator, both left out when empty.
  "floorMap",
  "curatorCap"
];
var RISK_SHARE_TYPES = ["highCap", "lowFloor"];
function dependencyProblem(field, seen) {
  if (field.dependsOn === null) {
    return void 0;
  }
  const dependency = seen.get(field.dependsOn);
  if (RISK_SHARE_TYPES.includes(field.type)) {
    return dependency?.type === "riskRules" ? void 0 : `${field.id} depends on ${field.dependsOn}, which is not an earlier risk-rules field.`;
  }
  return dependency !== void 0 && LIST_TYPES.includes(dependency.type) ? void 0 : `${field.id} depends on ${field.dependsOn}, which is not an earlier list field.`;
}
function catalogRuleProblems(catalog) {
  const problems = [];
  const seen = /* @__PURE__ */ new Map();
  for (const field of catalog.fields) {
    const dependency = dependencyProblem(field, seen);
    if (dependency !== void 0) {
      problems.push(dependency);
    }
    if (field.type === "capMap" && field.dependsOn === null) {
      problems.push(`${field.id} is a cap map with no dependsOn.`);
    }
    if (field.type === "floorMap" && field.dependsOn === null) {
      problems.push(`${field.id} is a floor map with no dependsOn.`);
    }
    if (RISK_SHARE_TYPES.includes(field.type) && field.dependsOn === null) {
      problems.push(`${field.id} is a High limit or Low floor with no dependsOn.`);
    }
    if (!field.required && !OPTIONAL_TYPES.includes(field.type) && !NUMBER_TYPES.includes(field.type)) {
      problems.push(
        `${field.id} is optional but is not a list, a cap map, risk rules, a High limit, a Low floor or a number, so it has no empty value.`
      );
    }
    seen.set(field.id, field);
  }
  return problems;
}
function loadCatalog(json) {
  const parsed = mandateCatalogV1.safeParse(json);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(`The mandate catalog is not a valid mandate-catalog.v1: ${issues.join("; ")}`);
  }
  const problems = catalogRuleProblems(parsed.data);
  if (problems.length > 0) {
    throw new Error(`The mandate catalog breaks its rules: ${problems.join(" ")}`);
  }
  return parsed.data;
}
var CATALOG = loadCatalog(mandate_catalog_default);
var CATALOG_FIELDS = CATALOG.fields;
function catalogField(id) {
  return CATALOG_FIELDS.find((field) => field.id === id);
}
function unknownFieldIds(ids) {
  return ids.filter((id) => catalogField(id) === void 0).sort();
}
function emptyValue(field) {
  if (field.type === "highCap") {
    return null;
  }
  if (NUMBER_TYPES.includes(field.type) || field.type === "lowFloor" || field.type === "floorMap" || field.type === "curatorCap") {
    return void 0;
  }
  return field.type === "capMap" || field.type === "riskRules" ? {} : [];
}

// data/risk-presets.json
var risk_presets_default = {
  schema: "risk-presets.v1",
  note: "Approved by Rafael on 16 Dec 2026 (BRV-3196): example starting values, adjusted on client feedback.",
  presets: [
    {
      name: "balanced",
      status: "approved",
      note: "An example, the same for every client, not advice: confirm or change each value.",
      unknownData: "high",
      rules: {
        tvlUsd: { low: 5e7, medium: 1e7 },
        ageDays: { low: 365, medium: 180 },
        utilizationPct: { low: 85, medium: 92 },
        sharePriceChange7dPct: { low: 0, medium: -0.1 },
        aumDrawdown7dPct: { low: -5, medium: -15 },
        apy7dPct: { low: 8, medium: 15 },
        apySpikePp: { low: 1, medium: 3 }
      },
      reasons: {
        tvlUsd: "A pool under $10M can be moved by one large depositor; $50M and up absorbs a treasury-sized exit.",
        ageDays: "A year of Brava data covers one full cycle of rate changes; under 180 days has seen little stress.",
        utilizationPct: "Above 85% lent out, withdrawals start competing for cash; above 92% an exit can wait for repayments.",
        sharePriceChange7dPct: "A stablecoin vault's share price should never fall: any fall grades Medium, a fall beyond -0.1% in a week grades High.",
        aumDrawdown7dPct: "A 5% drop in a week is normal flow; a 15% drop is depositors leaving.",
        apy7dPct: "Above 8% a stablecoin yield usually pays for extra risk; above 15% it rarely comes free.",
        apySpikePp: "A 7-day yield more than 1 point away from today's is moving; more than 3 points away, the 7-day number is no longer a fair picture of the pool."
      }
    }
  ]
};

// src/contracts/risk-presets.ts
var limits2 = external_exports.object({ low: external_exports.number().finite(), medium: external_exports.number().finite() }).strict();
var ruleLimits = external_exports.object(
  Object.fromEntries(RISK_RULE_IDS.map((id) => [id, limits2.optional()]))
).strict();
var riskPresetV1 = external_exports.object({
  name: external_exports.string().min(1),
  status: external_exports.enum(["placeholder", "approved"]),
  note: external_exports.string().min(1),
  unknownData: external_exports.enum(UNKNOWN_DATA),
  rules: ruleLimits,
  reasons: external_exports.object(
    Object.fromEntries(RISK_RULE_IDS.map((id) => [id, external_exports.string().min(1).optional()]))
  ).strict()
}).strict();
var riskPresetsV1 = external_exports.object({
  schema: external_exports.literal("risk-presets.v1"),
  note: external_exports.string().min(1).describe("Who approved the values and when; never shown to a client."),
  presets: external_exports.array(riskPresetV1).min(1)
}).strict();

// src/core/risk-presets.ts
function loadPresets(json) {
  const parsed = riskPresetsV1.safeParse(json);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(`The risk presets are not a valid risk-presets.v1: ${issues.join("; ")}`);
  }
  return parsed.data.presets;
}
var RISK_PRESETS = loadPresets(risk_presets_default);
function riskPreset(name) {
  return RISK_PRESETS.find((preset) => preset.name === name);
}
function presetValue(preset) {
  return { preset: preset.name, unknownData: preset.unknownData, rules: preset.rules };
}

// src/core/risk-value.ts
var VALUE_KEYS = ["preset", "unknownData", "rules"];
var isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var hasExactKeys = (value, keys) => Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));
function isEmptyRiskRules(value) {
  return isObject(value) && Object.keys(value).length === 0;
}
function limitsRule(label, rule, low, medium) {
  const out = (why) => ({
    code: "OUT_OF_RANGE",
    message: `${label}: ${rule.id} ${why}; got low ${String(low)}, medium ${String(medium)}.`
  });
  if (rule.direction === "atLeast" && low < medium) {
    return out("needs a Low limit at least its Medium limit");
  }
  if (rule.direction === "atMost" && low > medium) {
    return out("needs a Low limit at most its Medium limit");
  }
  for (const limit of [low, medium]) {
    if (rule.whole && !Number.isInteger(limit)) {
      return out("needs whole numbers");
    }
    if (rule.min !== void 0 && limit < rule.min) {
      return out(`needs limits of ${String(rule.min)} or more`);
    }
    if (rule.max !== void 0 && limit > rule.max) {
      return out(`needs limits of at most ${String(rule.max)}`);
    }
  }
  return void 0;
}
function rulesRule(label, rules) {
  if (!isObject(rules)) {
    return { code: "WRONG_TYPE", message: `${label}: rules must be an object of rules.` };
  }
  const entries = Object.entries(rules);
  const unknownId = entries.find(([id]) => riskRule(id) === void 0);
  if (unknownId !== void 0) {
    return { code: "NOT_AN_OPTION", message: `${label}: "${unknownId[0]}" is not a risk rule.` };
  }
  const badShape = entries.find(
    ([, limits3]) => !isObject(limits3) || !hasExactKeys(limits3, ["low", "medium"]) || typeof limits3.low !== "number" || typeof limits3.medium !== "number" || !Number.isFinite(limits3.low) || !Number.isFinite(limits3.medium)
  );
  if (badShape !== void 0) {
    return {
      code: "WRONG_TYPE",
      message: `${label}: ${badShape[0]} must be { low, medium }, both finite numbers.`
    };
  }
  if (entries.length === 0) {
    return { code: "OUT_OF_RANGE", message: `${label}: give at least one rule.` };
  }
  for (const [id, limits3] of entries) {
    const { low, medium } = limits3;
    const broken = limitsRule(label, riskRule(id), low, medium);
    if (broken !== void 0) {
      return broken;
    }
  }
  return void 0;
}
function riskRulesRule(label, value) {
  if (!isObject(value)) {
    return { code: "WRONG_TYPE", message: `${label} must be an object.` };
  }
  if (isEmptyRiskRules(value)) {
    return void 0;
  }
  if (!hasExactKeys(value, VALUE_KEYS)) {
    return {
      code: "WRONG_TYPE",
      message: `${label} must have exactly preset, unknownData and rules (or be {} for none).`
    };
  }
  const { preset, unknownData } = value;
  if (preset !== null && typeof preset !== "string") {
    return { code: "WRONG_TYPE", message: `${label}: preset must be a preset name or null.` };
  }
  if (typeof preset === "string" && riskPreset(preset) === void 0) {
    return { code: "NOT_AN_OPTION", message: `${label}: "${preset}" is not a preset.` };
  }
  if (typeof unknownData !== "string") {
    return { code: "WRONG_TYPE", message: `${label}: unknownData must be high or exclude.` };
  }
  if (!UNKNOWN_DATA.includes(unknownData)) {
    return {
      code: "NOT_AN_OPTION",
      message: `${label}: unknownData "${unknownData}" is not one of ${UNKNOWN_DATA.join(", ")}.`
    };
  }
  return rulesRule(label, value.rules);
}
function riskRulesAreSet(value) {
  return riskRulesRule("riskRules", value) === void 0 && !isEmptyRiskRules(value);
}
function highCapRule(label, value) {
  if (typeof value !== "number") {
    return { code: "WRONG_TYPE", message: `${label} must be a number.` };
  }
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    return {
      code: "OUT_OF_RANGE",
      message: `${label} must be from 0 to 100; got ${String(value)}.`
    };
  }
  return void 0;
}

// src/core/mandate-fields.ts
var ASSET = /^[^\s\p{Cc}]{1,32}$/u;
var ADDRESS = /^0x[0-9a-fA-F]{40}$/;
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function firstRepeat(items, key) {
  const seen = /* @__PURE__ */ new Set();
  for (const item of items) {
    const k = key(item);
    if (k === null) {
      continue;
    }
    if (seen.has(k)) {
      return item;
    }
    seen.add(k);
  }
  return void 0;
}
var isString = (value) => typeof value === "string";
var isWhole = (value) => Number.isFinite(value) && Number.isInteger(value) && value >= 0;
var isShare = (value) => Number.isFinite(value) && value > 0 && value <= 100;
var isPoints = (value) => Number.isFinite(value) && value >= 0;
var MAX_DAYS = 36500;
var isDays = (value) => isWhole(value) && value <= MAX_DAYS;
function isCuratorShape(item) {
  if (!isPlainObject(item)) {
    return false;
  }
  const keysOk = Object.keys(item).every((key) => key === "name" || key === "address");
  const address = item.address;
  return keysOk && isString(item.name) && (address === null || isString(address));
}
function assetListRule(field, items) {
  if (items.length === 0 && field.required) {
    return { code: "MISSING", message: `${field.label}: name at least one coin.` };
  }
  if (items.includes(ANY_ASSET) && items.length > 1) {
    return {
      code: "OUT_OF_RANGE",
      message: `${field.label}: "${ANY_ASSET}" (any coin Brava lists) already covers every coin, so list it alone.`
    };
  }
  const bad = items.find((item) => !ASSET.test(item));
  if (bad !== void 0) {
    return {
      code: "OUT_OF_RANGE",
      message: `${field.label}: "${bad}" is not a coin name (1 to 32 characters, no spaces, written exactly as Brava shows it, like USDC or USD\u20AE0).`
    };
  }
  const repeat = firstRepeat(items, foldCase);
  return repeat === void 0 ? void 0 : { code: "DUPLICATE", message: `${field.label}: "${repeat}" is listed twice.` };
}
function chainListRule(field, items) {
  if (items.length === 0 && field.required) {
    return { code: "MISSING", message: `${field.label}: name at least one network.` };
  }
  const values = (field.options ?? []).map((option) => option.value);
  const bad = items.find((item) => !values.includes(item));
  if (bad !== void 0) {
    return {
      code: "NOT_AN_OPTION",
      message: `${field.label}: "${bad}" is not one of ${values.join(", ")}.`
    };
  }
  const repeat = firstRepeat(items, foldCase);
  return repeat === void 0 ? void 0 : { code: "DUPLICATE", message: `${field.label}: "${repeat}" is listed twice.` };
}
function textListRule(field, items, noRepeats) {
  if (items.some((item) => item === "")) {
    return { code: "OUT_OF_RANGE", message: `${field.label}: an entry is empty.` };
  }
  const repeat = noRepeats ? firstRepeat(items, (item) => item.toLowerCase()) : void 0;
  if (repeat !== void 0) {
    return { code: "DUPLICATE", message: `${field.label}: "${repeat}" is listed twice.` };
  }
  const unknown = field.id === "bannedProtocols" ? items.find((item) => !isKnownProtocolName(item)) : void 0;
  return unknown === void 0 ? void 0 : {
    code: "NOT_AN_OPTION",
    message: `${field.label}: "${unknown}" is not a protocol this tool knows; write it as brava_markets shows the pool's project, like aave-v3 or sparklend.`
  };
}
function curatorListRule(field, items) {
  if (items.some((item) => item.name === "")) {
    return { code: "OUT_OF_RANGE", message: `${field.label}: a curator has no name.` };
  }
  const bad = items.find((item) => item.address !== null && !ADDRESS.test(item.address));
  if (bad !== void 0) {
    return {
      code: "BAD_ADDRESS",
      message: `${field.label}: the address of ${bad.name} is not 0x followed by 40 hex digits.`
    };
  }
  const byName = firstRepeat(items, (item) => item.name.toLowerCase());
  const byAddress = firstRepeat(items, (item) => item.address?.toLowerCase() ?? null);
  const repeat = byName ?? byAddress;
  return repeat === void 0 ? void 0 : { code: "DUPLICATE", message: `${field.label}: ${repeat.name} is listed twice.` };
}
function capMapRule(field, caps, allowed) {
  const entries = Object.entries(caps);
  if (entries.some(([, value]) => typeof value !== "number")) {
    return { code: "WRONG_TYPE", message: `${field.label}: every limit must be a number.` };
  }
  const outside = entries.find(([, value]) => !isShare(value));
  if (outside !== void 0) {
    return {
      code: "OUT_OF_RANGE",
      message: `${field.label}: ${outside[0]} must be more than 0% and at most 100%; got ${String(outside[1])}.`
    };
  }
  const repeat = firstRepeat(entries, ([key]) => foldCase(key));
  if (repeat !== void 0) {
    return { code: "DUPLICATE", message: `${field.label}: ${repeat[0]} has two limits.` };
  }
  if (isAnyAsset(allowed) && entries.some(([key]) => key === ANY_ASSET)) {
    return {
      code: "OUT_OF_RANGE",
      message: `${field.label}: a limit per coin names one coin; for every coin use one limit per coin.`
    };
  }
  const notAllowed = isAnyAsset(allowed) ? entries.find(([key]) => !ASSET.test(key)) : entries.find(([key]) => !includesNoCase(allowed, key));
  return notAllowed === void 0 ? void 0 : {
    code: "NOT_ALLOWED",
    message: `${field.label}: ${notAllowed[0]} is not in the allowed list.`
  };
}
var wrongType = (field, need) => ({
  code: "WRONG_TYPE",
  message: `${field.label} must be ${need}.`
});
function curatorCapRule(field, value) {
  if (typeof value === "number") {
    return isShare(value) ? void 0 : {
      code: "OUT_OF_RANGE",
      message: `${field.label} must be more than 0 and at most 100; got ${String(value)}.`
    };
  }
  if (!isPlainObject(value)) {
    return wrongType(field, "a number or an object of curator addresses to shares");
  }
  const entries = Object.entries(value);
  if (entries.length === 0) {
    return {
      code: "MISSING",
      message: `${field.label}: name at least one curator address, or give one share for every curator.`
    };
  }
  const badKey = entries.find(([key]) => !ADDRESS.test(key));
  if (badKey !== void 0) {
    return {
      code: "BAD_ADDRESS",
      message: `${field.label}: "${badKey[0]}" is not a curator address (0x followed by 40 hex digits).`
    };
  }
  if (entries.some(([, share]) => typeof share !== "number")) {
    return { code: "WRONG_TYPE", message: `${field.label}: every limit must be a number.` };
  }
  const outside = entries.find(([, share]) => !isShare(share));
  if (outside !== void 0) {
    return {
      code: "OUT_OF_RANGE",
      message: `${field.label}: ${outside[0]} must be more than 0% and at most 100%; got ${String(outside[1])}.`
    };
  }
  const repeat = firstRepeat(entries, ([key]) => key.toLowerCase());
  return repeat === void 0 ? void 0 : { code: "DUPLICATE", message: `${field.label}: ${repeat[0]} has two limits.` };
}
var MAX_BREACH_TOLERANCE_PP = 10;
function numberRule(field, value) {
  const fits = field.type === "pct" ? isShare(value) : field.type === "pp" ? isPoints(value) : field.type === "days" ? isDays(value) : isWhole(value);
  if (fits && field.id === "breachTolerancePp" && value >= MAX_BREACH_TOLERANCE_PP) {
    return {
      code: "OUT_OF_RANGE",
      message: `${field.label} must be 0 or more and less than ${String(MAX_BREACH_TOLERANCE_PP)} points; got ${String(value)}.`
    };
  }
  if (fits) {
    return void 0;
  }
  const need = field.type === "pct" ? "more than 0 and at most 100" : field.type === "pp" ? "a finite number, 0 or more" : field.type === "days" ? `a whole number from 0 to ${String(MAX_DAYS)} (100 years)` : "a whole number, 0 or more";
  return {
    code: "OUT_OF_RANGE",
    message: `${field.label} must be ${need}; got ${String(value)}.`
  };
}
function listRule(field, items) {
  if (field.type === "curatorList") {
    if (!items.every(isCuratorShape)) {
      return wrongType(field, "a list of { name, address } entries (address may be null)");
    }
    return curatorListRule(field, items);
  }
  if (!items.every(isString)) {
    return wrongType(field, "a list of texts");
  }
  if (field.type === "assetList") {
    return assetListRule(field, items);
  }
  if (field.type === "chainList") {
    return chainListRule(field, items);
  }
  return textListRule(field, items, field.type === "textList");
}
function fieldRule(field, value, allowed = []) {
  if (value === void 0 || value === null) {
    return field.required ? { code: "MISSING", message: `${field.label} is missing.` } : void 0;
  }
  switch (field.type) {
    case "assetList":
    case "chainList":
    case "textList":
    case "curatorList":
    case "noteList":
      return Array.isArray(value) ? listRule(field, value) : wrongType(field, "a list");
    // BRV-3161: a lowest yield per network (floorMap) has the shape and rules of a cap per network.
    case "capMap":
    case "floorMap":
      return isPlainObject(value) ? capMapRule(field, value, allowed) : wrongType(field, "an object of limits");
    case "curatorCap":
      return curatorCapRule(field, value);
    case "usd":
    case "pct":
    case "pp":
    case "days":
      return typeof value === "number" ? numberRule(field, value) : wrongType(field, "a number");
    case "window": {
      if (!isString(value)) {
        return wrongType(field, "a text");
      }
      const values = (field.options ?? []).map((option) => option.value);
      return values.includes(value) ? void 0 : {
        code: "NOT_AN_OPTION",
        message: `${field.label}: "${value}" is not one of ${values.join(", ")}.`
      };
    }
    case "boolean":
      return typeof value === "boolean" ? void 0 : wrongType(field, "true or false");
    case "riskRules":
      return riskRulesRule(field.label, value);
    case "highCap":
    case "lowFloor":
      return highCapRule(field.label, value);
  }
}
function dependencyRule(field, fields) {
  const value = fields[field.id];
  if (!RISK_SHARE_TYPES.includes(field.type) || field.dependsOn === null || value === void 0 || value === null) {
    return void 0;
  }
  return riskRulesAreSet(fields[field.dependsOn]) ? void 0 : {
    code: "NOT_ALLOWED",
    message: `${field.label} can only be set when valid risk rules are set.`
  };
}
function allowedKeys(field, fields) {
  if (field.dependsOn === null) {
    return [];
  }
  const dependency = catalogField(field.dependsOn);
  const value = fields[field.dependsOn];
  if (dependency === void 0 || fieldRule(dependency, value) !== void 0) {
    return [];
  }
  return Array.isArray(value) ? value.filter(isString) : [];
}
function fieldProblems(fields) {
  const problems = [];
  for (const field of CATALOG_FIELDS) {
    const broken = fieldRule(field, fields[field.id], allowedKeys(field, fields)) ?? dependencyRule(field, fields);
    if (broken !== void 0) {
      problems.push({ field: field.id, ...broken });
    }
  }
  return problems;
}

// src/core/mandate-hash.ts
import { createHash } from "crypto";
function canonicalJson(value) {
  if (Array.isArray(value)) {
    return `[${value.map(canonicalJson).join(",")}]`;
  }
  if (typeof value === "object" && value !== null) {
    const record = value;
    const entries = Object.keys(record).sort().filter((key) => record[key] !== void 0).map((key) => `${JSON.stringify(key)}:${canonicalJson(record[key])}`);
    return `{${entries.join(",")}}`;
  }
  return JSON.stringify(value);
}
function mandateHash(client, fields) {
  return createHash("sha256").update(canonicalJson({ client, fields })).digest("hex");
}

// src/core/mandate-validate.ts
var IDENTITY_KEYS = [
  "schema",
  "client",
  "version",
  "status",
  "reason",
  "basedOn",
  "confirmedBy",
  "confirmedAt",
  "confirmationWords",
  "hash"
];
var CONFIRMATION_KEYS = ["confirmedBy", "confirmedAt", "confirmationWords"];
var KNOWN_TOP_KEYS = [...IDENTITY_KEYS, "fields"];
var badIdentity = (field, message) => ({
  field,
  code: "BAD_IDENTITY",
  message
});
function breaksStatusRule(status, value) {
  if (status === "draft") {
    return value !== null;
  }
  if (status === "active" || status === "superseded") {
    return value === null;
  }
  return false;
}
function identityProblems(doc) {
  const shape = mandateV1.shape;
  const problems = [];
  for (const key of IDENTITY_KEYS) {
    const value = doc[key];
    if (!shape[key].safeParse(value).success) {
      problems.push(badIdentity(key, `${key} is missing or not what mandate.v1 allows.`));
      continue;
    }
    if (CONFIRMATION_KEYS.includes(key) && breaksStatusRule(doc.status, value)) {
      problems.push(
        badIdentity(
          key,
          doc.status === "draft" ? `${key} must be null on a draft.` : `${key} must be set on a confirmed version.`
        )
      );
    }
  }
  if (!isPlainObject(doc.fields)) {
    problems.push(badIdentity("fields", "fields must be an object of the catalog fields."));
  }
  return problems;
}
function unknownKeys(record, known) {
  return Object.keys(record).filter((key) => !known.includes(key)).sort().map((key) => ({ field: key, code: "UNKNOWN_FIELD", message: `${key} is not a known field.` }));
}
function mandateProblems(doc) {
  const problems = identityProblems(doc);
  const fields = doc.fields;
  if (isPlainObject(fields)) {
    problems.push(...fieldProblems(fields));
    const known = CATALOG_FIELDS.map((field) => field.id);
    problems.push(...unknownKeys(fields, known));
  }
  problems.push(...unknownKeys(doc, KNOWN_TOP_KEYS));
  if (problems.length > 0 || !isPlainObject(fields)) {
    return problems;
  }
  const expected = mandateHash(doc.client, fields);
  return expected === doc.hash ? [] : [
    {
      field: "hash",
      code: "HASH_MISMATCH",
      message: `The hash does not match the content: a value was changed without a new version (expected ${expected}).`
    }
  ];
}

// src/core/mandate-policy.ts
var WINDOW_DAYS = {
  "24h": 1,
  "7d": 7,
  "30d": 30,
  "90d": 90
};
var listOrAbsent = (list) => list && list.length > 0 ? list : void 0;
var perOrAbsent = (map) => map && Object.keys(map).length > 0 ? { per: map } : void 0;
function curatorCapOf(value) {
  if (typeof value === "number") {
    return { any: value };
  }
  return perOrAbsent(value);
}
function riskOf(fields) {
  const rules = fields.riskRules;
  if (!rules || !("unknownData" in rules)) {
    return void 0;
  }
  const { maxHighPct, minLowPct } = fields;
  return {
    unknownData: rules.unknownData,
    ...maxHighPct === null || maxHighPct === void 0 ? {} : { maxHighPct },
    ...typeof minLowPct === "number" ? { minLowPct } : {}
  };
}
function toPolicy(fields) {
  const curators = (fields.bannedCurators ?? []).flatMap(
    (curator2) => curator2.address === null ? [] : [curator2.address]
  );
  const bannedProtocols = listOrAbsent(fields.bannedProtocols);
  const bannedCurators = listOrAbsent(curators);
  const curatorBanWordList = listOrAbsent(
    curatorBanWords(
      fields.bannedProtocols ?? [],
      // A curator banned with an address is checked by that address only: its name gives no
      // ban word (a short or common first word would block other curators).
      (fields.bannedCurators ?? []).filter((curator2) => curator2.address === null).map((curator2) => curator2.name)
    )
  );
  const chain = perOrAbsent(fields.maxPerChainPct);
  const asset = perOrAbsent(fields.maxPerAssetPct);
  const curator = curatorCapOf(fields.maxPerCuratorPct);
  const floors = fields.minApyPctByChain;
  const minApyPctByChain = floors && Object.keys(floors).length > 0 ? floors : void 0;
  const risk = riskOf(fields);
  const {
    maxPaybackDays,
    maxMoveCostPct,
    minWithdrawableUsd,
    minApyPct,
    breachTolerancePp,
    minPoolAgeDays
  } = fields;
  return {
    universe: {
      assets: fields.allowedAssets,
      chains: fields.allowedChains,
      ...bannedProtocols ? { bannedProtocols } : {},
      ...bannedCurators ? { bannedCurators } : {},
      ...curatorBanWordList ? { curatorBanWords: curatorBanWordList } : {},
      minPoolTvlUsd: fields.minPoolTvlUsd,
      ...typeof minWithdrawableUsd === "number" ? { minWithdrawableUsd } : {},
      ...typeof minApyPct === "number" ? { minApyPct } : {},
      ...minApyPctByChain ? { minApyPctByChain } : {},
      // BRV-3161: 0 days is no age limit (as in feasibility), so it sets no rule.
      ...typeof minPoolAgeDays === "number" && minPoolAgeDays > 0 ? { minPoolAgeDays } : {}
    },
    caps: {
      pool: { any: fields.maxPerPoolPct },
      ...typeof fields.maxPerProtocolPct === "number" ? { protocol: { any: fields.maxPerProtocolPct } } : {},
      ...chain ? { chain } : {},
      ...asset ? { asset } : {},
      ...curator ? { curator } : {}
    },
    rebalance: {
      yieldWindowDays: WINDOW_DAYS[fields.yieldWindow],
      minGainPp: fields.minNetGainPp,
      minDaysBetweenMoves: fields.minDaysBetweenMoves,
      breachForcesMove: fields.breachForcesMove,
      ...typeof breachTolerancePp === "number" ? { breachTolerancePp } : {},
      ...typeof maxPaybackDays === "number" ? { maxPaybackDays } : {},
      ...typeof maxMoveCostPct === "number" ? { maxMoveCostPct } : {}
    },
    ...risk ? { risk } : {}
  };
}

// src/core/risk-inputs.ts
var DAY_MS = 864e5;
var DECIMAL = /^-?\d+(?:\.\d+)?$/;
var isObject2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function at(value, ...path3) {
  let current = value;
  for (const key of path3) {
    if (!isObject2(current)) {
      return void 0;
    }
    current = current[key];
  }
  return current;
}
function envelopeValue(envelope) {
  const value = at(envelope, "value");
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function poolKind(row) {
  const categories = Array.isArray(row.categories) ? row.categories : [];
  if (categories.includes("lending")) {
    return "lending";
  }
  return categories.includes("vault") || categories.includes("savings") ? "vault" : "unknown";
}
function utcDay(ms, offset) {
  const day = new Date(ms);
  return new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate() + offset)).toISOString().slice(0, 10);
}
function pointValue(point) {
  if (!isObject2(point) || point.interpolated === true || point.projected === true) {
    return void 0;
  }
  const v = point.v;
  const value = typeof v === "string" && DECIMAL.test(v) ? Number(v) : v;
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function seriesOn(metric, days) {
  const points = at(metric, "points");
  if (!Array.isArray(points)) {
    return void 0;
  }
  const values = [];
  for (const day of days) {
    const onDay = points.filter((point) => at(point, "t") === day);
    const value = onDay.length === 1 ? pointValue(onDay[0]) : void 0;
    if (value === void 0) {
      return void 0;
    }
    values.push(value);
  }
  return values;
}
function windowDays(nowMs) {
  return Array.from({ length: 8 }, (_unused, index) => utcDay(nowMs, index - 8));
}
function ageDays(row, nowMs) {
  const since = typeof row.indexedSince === "string" ? Date.parse(row.indexedSince) : NaN;
  if (!Number.isFinite(since) || since > nowMs) {
    return void 0;
  }
  return Math.floor((nowMs - since) / DAY_MS);
}
function sharePriceChange(row, days) {
  const values = seriesOn(at(row, "history", "sharePriceDaily"), [days[0] ?? "", days[7] ?? ""]);
  const [start, end] = values ?? [];
  if (start === void 0 || end === void 0 || start <= 0) {
    return void 0;
  }
  return 100 * (end / start - 1);
}
function aumDrawdown(row, days) {
  const values = seriesOn(at(row, "history", "totalAssetsDaily"), days);
  if (values === void 0 || values.length === 0) {
    return void 0;
  }
  let high = -Infinity;
  let deepest = 0;
  for (const value of values) {
    high = Math.max(high, value);
    if (high <= 0) {
      return void 0;
    }
    deepest = Math.min(deepest, 100 * (value / high - 1));
  }
  return deepest;
}
function apy24hOf(row) {
  return envelopeValue(at(row, "apyWindows", "24h"));
}
function apySpike(row) {
  const seven = envelopeValue(at(row, "apyWindows", "7d"));
  const day = apy24hOf(row);
  return seven === void 0 || day === void 0 ? void 0 : Math.abs(seven - day);
}
function ruleInput(rule, row, nowMs) {
  const days = windowDays(nowMs);
  const raw = {
    tvlUsd: () => envelopeValue(row.tvl),
    ageDays: () => ageDays(row, nowMs),
    utilizationPct: () => envelopeValue(at(row, "kpis", "utilizationPct")),
    sharePriceChange7dPct: () => sharePriceChange(row, days),
    aumDrawdown7dPct: () => aumDrawdown(row, days),
    apy7dPct: () => envelopeValue(at(row, "apyWindows", "7d")),
    apySpikePp: () => apySpike(row)
  };
  const value = raw[rule]();
  if (value === void 0) {
    return void 0;
  }
  const floor = riskRule(rule)?.highBelow;
  if (floor !== void 0 && value < floor) {
    return Math.min(round(value, 4), Math.floor(value * 1e4) / 1e4);
  }
  return round(value, 4);
}

// src/core/snapshot.ts
var asSnapshotV2 = (snapshot) => ({
  ...snapshot,
  schema: "snapshot.output.v2"
});
var isObject3 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var asObjects = (value) => Array.isArray(value) ? value.filter(isObject3) : [];
var isNumber = (value) => typeof value === "number" && Number.isFinite(value);
var isText = (value) => typeof value === "string" && value !== "";
var isDecimal = (value) => typeof value === "string" && /^-?\d+(\.\d+)?$/.test(value);
var MAX_USD = Number.MAX_SAFE_INTEGER / 100;
var usdAmount = (value) => {
  if (!isDecimal(value)) {
    return void 0;
  }
  const amount = Number(value);
  return Number.isFinite(amount) && Math.abs(amount) <= MAX_USD ? amount : void 0;
};
var ISO_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;
var instant = (value) => {
  const time = typeof value === "string" ? Date.parse(value) : NaN;
  return Number.isNaN(time) ? void 0 : time;
};
var isoInstant = (value) => typeof value === "string" && ISO_TIME.test(value) ? instant(value) : void 0;
var MAX_ACTIVITY_PAGES = 10;
var activityFileName = (n) => n === 1 ? "activity.json" : `activity-${String(n)}.json`;
function savedAnswerProblem(json) {
  if (!isObject3(json) || !isObject3(json.data)) {
    return "no data object";
  }
  if (!isObject3(json.meta) || isoInstant(json.meta.asOf) === void 0) {
    return "no meta.asOf time";
  }
  return void 0;
}
var dataOf = (json) => json.data ?? {};
function oldestAsOf(answers) {
  const times = answers.map((answer) => String(answer.meta.asOf));
  return times.reduce(
    (oldest, time) => (instant(time) ?? 0) < (instant(oldest) ?? 0) ? time : oldest
  );
}
function strategyHoldings(strategy) {
  const strategyName = isText(strategy.name) ? strategy.name : "unknown";
  const usdByPool = /* @__PURE__ */ new Map();
  const notes = [];
  let leftOut = 0;
  if (!Array.isArray(strategy.holdings)) {
    leftOut += 1;
    notes.push({
      pool: "unknown",
      code: "HOLDINGS_MISSING",
      message: `account: ${strategyName} has no holdings list in the answer; its weights are unknown.`
    });
  }
  const entries = Array.isArray(strategy.holdings) ? strategy.holdings : [];
  for (const holding of entries) {
    if (!isObject3(holding)) {
      leftOut += 1;
      notes.push({
        pool: "unknown",
        code: "HOLDING_MALFORMED",
        message: `account: a holding in ${strategyName} is not an object; it is left out.`
      });
      continue;
    }
    if (!isText(holding.poolSlug)) {
      leftOut += 1;
      notes.push({
        pool: "unknown",
        code: "HOLDING_POOL_MISSING",
        message: `account: a holding in ${strategyName} has no pool; it is left out.`
      });
      continue;
    }
    if (!isDecimal(holding.valueUsd)) {
      leftOut += 1;
      notes.push({
        pool: holding.poolSlug,
        code: "HOLDING_VALUE_MISSING",
        message: `account: ${holding.poolSlug} in ${strategyName} has no value; it is left out.`
      });
      continue;
    }
    const usd2 = usdAmount(holding.valueUsd);
    if (usd2 === void 0) {
      leftOut += 1;
      notes.push({
        pool: holding.poolSlug,
        code: "HOLDING_VALUE_INVALID",
        message: `account: ${holding.poolSlug} in ${strategyName} has a value that is not a usable amount; it is left out.`
      });
      continue;
    }
    usdByPool.set(holding.poolSlug, (usdByPool.get(holding.poolSlug) ?? 0) + usd2);
  }
  const hidden = strategy.hiddenHoldingCount;
  if (isNumber(hidden) && hidden > 0) {
    notes.push({
      pool: "unknown",
      code: "HOLDINGS_HIDDEN",
      message: `account: ${hidden} holdings of ${strategyName} are not in the answer; the weights may be incomplete.`
    });
  }
  return { usdByPool, notes, leftOut };
}
function readStrategy(strategy, account) {
  if (isText(strategy.name) && !account.strategyNames.includes(strategy.name)) {
    account.strategyNames.push(strategy.name);
  }
  const read = strategyHoldings(strategy);
  for (const [pool, usd2] of read.usdByPool) {
    account.usdByPool.set(pool, (account.usdByPool.get(pool) ?? 0) + usd2);
  }
  account.notes.push(...read.notes);
}
var connectedWorkspaces = (accountJson) => asObjects(dataOf(accountJson).workspaces).filter((w) => w.connected === true);
var byUsd = (a, b) => b.usd - a.usd || (a.pool < b.pool ? -1 : a.pool > b.pool ? 1 : 0);
function sharesOfWhole(rows) {
  if (!rows.every((row) => Number.isFinite(row.usd * 100))) {
    return rows.map(() => 0);
  }
  const cents = rows.map((row) => BigInt(Math.round(row.usd * 100)));
  const total = cents.reduce((sum, value) => sum + value, BigInt(0));
  if (rows.length === 0 || cents.some((value) => value <= BigInt(0))) {
    const sum = rows.reduce((acc, row) => acc + row.usd, 0);
    return rows.map((row) => sum === 0 ? 0 : round(row.usd / sum * 100, 2));
  }
  const whole = BigInt(1e4);
  const parts = cents.map((value, index) => ({
    index,
    floor: value * whole / total,
    remainder: value * whole % total,
    cents: value,
    pool: rows[index]?.pool ?? ""
  }));
  let left = Number(whole - parts.reduce((sum, part) => sum + part.floor, BigInt(0)));
  const order = [...parts].sort(
    (a, b) => a.remainder !== b.remainder ? a.remainder > b.remainder ? -1 : 1 : a.cents !== b.cents ? a.cents > b.cents ? -1 : 1 : a.pool < b.pool ? -1 : a.pool > b.pool ? 1 : 0
  );
  const hundredths = parts.map((part) => Number(part.floor));
  for (const part of order) {
    if (left <= 0) {
      break;
    }
    hundredths[part.index] = (hundredths[part.index] ?? 0) + 1;
    left -= 1;
  }
  return hundredths.map((value) => round(value / 100, 2));
}
function strategyOf(accountJson, id) {
  const strategy = connectedWorkspaces(accountJson).flatMap((workspace) => asObjects(workspace.strategies)).find((s) => s.strategyId === id);
  if (!strategy) {
    return void 0;
  }
  const read = strategyHoldings(strategy);
  const rounded = [...read.usdByPool].map(([pool, usd2]) => ({ pool, usd: round(usd2, 2) })).filter((holding) => holding.usd !== 0);
  const valueUsd = round(
    rounded.reduce((sum, holding) => sum + holding.usd, 0),
    2
  );
  const pcts = sharesOfWhole(rounded);
  const holdings = rounded.map((holding, i) => ({ ...holding, pct: pcts[i] ?? 0 })).sort(byUsd);
  const hidden = strategy.hiddenHoldingCount;
  const name = isText(strategy.name) ? strategy.name : id;
  const listedRows = Array.isArray(strategy.holdings) ? strategy.holdings.length : 0;
  const valueNotes = strategyValueNotes(strategy, name, valueUsd, listedRows);
  return {
    block: {
      id,
      name,
      valueUsd,
      holdings,
      partial: isNumber(hidden) && hidden > 0 || read.leftOut > 0 || valueNotes.length > 0
    },
    notes: [...strategy.status === "live" ? [] : read.notes, ...valueNotes]
  };
}
function strategyValueNotes(strategy, name, listedUsd, listedRows) {
  const notes = [];
  const reported = usdAmount(strategy.valueUsd);
  if (reported === void 0) {
    notes.push({
      pool: "unknown",
      code: "STRATEGY_VALUE_MISSING",
      message: `account: ${name} has no valueUsd in the answer, so its listed holdings cannot be checked against its value.`
    });
  } else if (listedRows === 0 && reported > 0) {
    notes.push({
      pool: "unknown",
      code: "STRATEGY_VALUE_MISMATCH",
      message: `account: ${name} lists no holding while its value is ${String(reported)} USD.`
    });
  } else if (Math.abs(listedUsd - reported) > strategyValueTolerance(reported) + 1e-9) {
    notes.push({
      pool: "unknown",
      code: "STRATEGY_VALUE_MISMATCH",
      message: `account: ${name}'s listed holdings add up to ${String(listedUsd)} USD, not its value of ${String(reported)} USD.`
    });
  }
  const poolCount = strategy.poolCount;
  const countsHeld = strategy.allocationSource === null || strategy.allocationSource === void 0 || strategy.allocationSource === "composition_actual";
  if (countsHeld && isNumber(poolCount) && listedRows < poolCount) {
    notes.push({
      pool: "unknown",
      code: "STRATEGY_POOLS_MISSING",
      message: `account: ${name} lists ${String(listedRows)} holdings for its ${String(poolCount)} pools.`
    });
  }
  return notes;
}
function readAccount(accountJson) {
  const account = {
    usdByPool: /* @__PURE__ */ new Map(),
    holdingsUsd: 0,
    idleUsd: 0,
    allIdle: true,
    connectedCount: 0,
    totalsUsd: [],
    allTotals: true,
    notes: [],
    strategyNames: [],
    waiting: void 0
  };
  const connected = connectedWorkspaces(accountJson);
  account.connectedCount = connected.length;
  for (const workspace of connected) {
    const idle = usdAmount(workspace.idleUsd);
    if (idle !== void 0) {
      account.idleUsd += idle;
    } else {
      account.allIdle = false;
    }
    const total = usdAmount(workspace.totalValueUsd);
    if (total !== void 0) {
      account.totalsUsd.push(total);
    } else {
      account.allTotals = false;
    }
    if (Array.isArray(workspace.changes)) {
      const rows = asObjects(workspace.changes);
      account.waiting = (account.waiting ?? 0) + rows.length;
    }
    for (const strategy of asObjects(workspace.strategies)) {
      if (strategy.status === "live") {
        readStrategy(strategy, account);
      }
    }
  }
  return account;
}
function buildHoldings(account) {
  const rounded = [...account.usdByPool].map(([pool, sum]) => ({ pool, usd: round(sum, 2) })).filter((holding) => holding.usd !== 0);
  const holdingsUsd = rounded.reduce((sum, holding) => sum + holding.usd, 0);
  const partial = !(account.allTotals && account.totalsUsd.length > 0);
  const totalUsd = partial ? round(holdingsUsd + account.idleUsd, 2) : round(
    account.totalsUsd.reduce((sum, value) => sum + value, 0),
    2
  );
  const holdings = rounded.map((holding) => ({
    ...holding,
    pct: totalUsd === 0 ? 0 : round(holding.usd / totalUsd * 100, 2)
  })).sort(byUsd);
  return { totalUsd, holdings, partial };
}
var REBALANCE_TYPES = ["rebalance", "change"];
var FINISHED_OUTCOMES = ["done", "partly_done"];
function finishedRebalanceTime(row) {
  if (!isObject3(row)) {
    return void 0;
  }
  const outcome = row.outcome;
  const finished = REBALANCE_TYPES.includes(row.type) && (outcome === void 0 || outcome === null || FINISHED_OUTCOMES.includes(outcome));
  if (!finished) {
    return void 0;
  }
  const time = [row.finalAt, row.recordedAt, row.landedAt].find((t) => isoInstant(t) !== void 0);
  return typeof time === "string" ? time : void 0;
}
function transactionsFailed(activityJson) {
  const unavailable = activityJson.unavailable;
  return Array.isArray(unavailable) && asObjects(unavailable).some(
    (entry) => typeof entry.path === "string" && (entry.path === "transactions" || entry.path.startsWith("transactions[") || entry.path === "data.transactions" || entry.path.startsWith("data.transactions["))
  );
}
var later = (a, b) => a === null || b !== null && (instant(b) ?? 0) > (instant(a) ?? 0) ? b : a;
function latestOnPage(activityJson) {
  let latest = null;
  for (const row of asObjects(dataOf(activityJson).transactions)) {
    latest = later(latest, finishedRebalanceTime(row) ?? null);
  }
  return latest;
}
function lastRebalance(pages) {
  let latest = null;
  for (const [i, page] of pages.entries()) {
    if (!Array.isArray(dataOf(page).transactions) || transactionsFailed(page)) {
      return { at: latest ?? void 0 };
    }
    latest = later(latest, latestOnPage(page));
    const cursor = dataOf(page).nextCursor;
    if (typeof cursor !== "string" || cursor === "") {
      return { at: latest };
    }
    if (i === pages.length - 1 && latest === null) {
      return { at: void 0, more: { cursor, pagesRead: i + 1 } };
    }
  }
  return { at: latest ?? void 0 };
}
function activityNote(more) {
  if (more.pagesRead >= MAX_ACTIVITY_PAGES) {
    return {
      pool: "activity",
      code: "ACTIVITY_PAGE_LIMIT",
      message: `activity: no finished rebalance on the ${String(more.pagesRead)} pages read, the most snapshot reads; the last rebalance is unknown.`
    };
  }
  const next = activityFileName(more.pagesRead + 1);
  return {
    pool: "activity",
    code: "ACTIVITY_MORE_PAGES",
    message: `activity: no finished rebalance on the ${String(more.pagesRead)} page(s) read and Brava has older rows (cursor ${more.cursor}); call brava_activity with the same arguments plus "cursor": "${more.cursor}", save the answer as ${next} and run snapshot again.`
  };
}
var REQUIRED_POOL_KEYS = ["poolSlug", "name", "chain", "asset", "project"];
var present = (value) => value !== void 0 && value !== null;
var nested = (row, key) => isObject3(row[key]) ? row[key] : {};
function invalidValue(row) {
  const windows = nested(row, "apyWindows");
  const checks = [
    ["apy", nested(row, "apy").value],
    ["tvl", nested(row, "tvl").value],
    ["apyWindows.30d", nested(windows, "30d").value]
  ];
  return checks.find(([, value]) => present(value) && !isNumber(value))?.[0];
}
function apy30d(row) {
  const window30 = nested(nested(row, "apyWindows"), "30d").value;
  if (isNumber(window30)) {
    return round(window30, 4);
  }
  const apy = nested(row, "apy");
  if (apy.window === "30d" && isNumber(apy.value)) {
    return round(apy.value, 4);
  }
  return meanOfLastPoints(row, 30);
}
function meanOfLastPoints(row, days) {
  const points = asObjects(nested(nested(row, "history"), "apyDailyPct").points).filter((point) => isNumber(point.v) && instant(point.t) !== void 0).sort((a, b) => (instant(a.t) ?? 0) - (instant(b.t) ?? 0)).slice(-days);
  if (points.length < days) {
    return void 0;
  }
  return round(points.reduce((sum, point) => sum + point.v, 0) / days, 4);
}
var invalid7d = (row) => {
  const window7 = nested(nested(row, "apyWindows"), "7d").value;
  return present(window7) && !isNumber(window7);
};
var SOFT_VALUES = [
  {
    field: "availableLiquidityUsd",
    value: (row) => nested(row, "availableLiquidityUsd").value,
    what: "its withdrawable money is left out"
  },
  {
    field: "apyWindows.24h",
    value: (row) => nested(nested(row, "apyWindows"), "24h").value,
    what: "its 24-hour yield is left out"
  },
  // BRV-3161: a broken 90-day yield leaves only `apy90dPct` out, like the 24-hour one.
  {
    field: "apyWindows.90d",
    value: (row) => nested(nested(row, "apyWindows"), "90d").value,
    what: "its 90-day yield is left out"
  }
];
function apy90d(row) {
  const window90 = nested(nested(row, "apyWindows"), "90d").value;
  return isNumber(window90) ? round(window90, 4) : void 0;
}
function apy7d(row) {
  const window7 = nested(nested(row, "apyWindows"), "7d").value;
  if (isNumber(window7)) {
    return round(window7, 4);
  }
  if (invalid7d(row)) {
    return void 0;
  }
  const apy = nested(row, "apy");
  if (apy.window === "7d" && isNumber(apy.value)) {
    return round(apy.value, 4);
  }
  return meanOfLastPoints(row, 7);
}
function poolStatus(row) {
  if (row.shutdown === true || row.stage === "winding_down" || row.stage === "archived") {
    return "closed";
  }
  if (row.withdrawalState === "paused" || row.depositsEnabled === false) {
    return "paused";
  }
  if (row.stage === "live" && row.withdrawalState === "open") {
    return "active";
  }
  return void 0;
}
var CURATED_FAMILIES = /* @__PURE__ */ new Set(["morpho", "euler", "maple", "lagoon"]);
var curatedProtocol = (project) => typeof project === "string" && CURATED_FAMILIES.has(protocolFamily(project));
function buildPool(row, asOfMs) {
  const apyPct = apy30d(row);
  const apy90dPct = apy90d(row);
  const age = asOfMs === void 0 ? void 0 : ageDays(row, asOfMs);
  const apy7dPct = apy7d(row);
  const apy24hPct = apy24hOf(row);
  const tvl = nested(row, "tvl").value;
  const withdrawable = nested(row, "availableLiquidityUsd").value;
  const status = poolStatus(row);
  return {
    pool: row.poolSlug,
    name: row.name,
    chain: row.chain,
    asset: row.asset,
    protocol: row.project,
    ...apyPct !== void 0 ? { apyPct } : {},
    ...apy7dPct !== void 0 ? { apy7dPct } : {},
    ...isNumber(tvl) ? { tvlUsd: round(tvl, 2) } : {},
    ...isNumber(withdrawable) ? { withdrawableUsd: round(withdrawable, 2) } : {},
    ...apy24hPct !== void 0 ? { apy24hPct } : {},
    // A null curator Brava has not read yet (`governance_not_indexed`) is unknown, not "none" (BRV-3137).
    ...typeof row.curator === "string" ? { curator: row.curator.toLowerCase() } : row.curator === null && !(row.curatorReason === "governance_not_indexed" && curatedProtocol(row.project)) ? { curator: null } : {},
    // BRV-3137: the curator's name only when Brava gives one, so a null name changes no golden.
    ...isText(row.curatorName) && row.curatorName.trim() !== "" ? { curatorName: row.curatorName.trim() } : {},
    ...status !== void 0 ? { status } : {},
    // BRV-3161 (snapshot v2): the 90-day yield and the pool's age, each only when known.
    ...apy90dPct !== void 0 ? { apy90dPct } : {},
    ...age !== void 0 ? { ageDays: age } : {}
  };
}
function rowProblem(row, kept) {
  const missing = REQUIRED_POOL_KEYS.find((key) => !isText(row[key]));
  if (missing === "poolSlug") {
    return {
      pool: "unknown",
      code: "POOL_FIELD_MISSING",
      message: "markets: a pool row has no poolSlug; the pool is left out."
    };
  }
  const pool = row.poolSlug;
  if (missing !== void 0) {
    return {
      pool,
      code: "POOL_FIELD_MISSING",
      message: `markets: ${pool} has no ${missing}; the pool is left out.`
    };
  }
  const invalid3 = invalidValue(row);
  if (invalid3 !== void 0) {
    return {
      pool,
      code: "POOL_VALUE_INVALID",
      message: `markets: ${pool} has a ${invalid3} that is not a number; the pool is left out.`
    };
  }
  if (kept.has(pool)) {
    return {
      pool,
      code: "POOL_DUPLICATE",
      message: `markets: ${pool} appears twice; the second row is left out.`
    };
  }
  return void 0;
}
function keptMarketRow(marketsJson, slug) {
  const rows = isObject3(marketsJson) && isObject3(marketsJson.data) ? marketsJson.data.pools : void 0;
  return asObjects(rows).find(
    (row) => row.poolSlug === slug && rowProblem(row, /* @__PURE__ */ new Set()) === void 0
  );
}
function readMarkets(marketsJson) {
  const pools = [];
  const notes = [];
  const kept = /* @__PURE__ */ new Set();
  const asOfMs = isObject3(marketsJson) && isObject3(marketsJson.meta) ? isoInstant(marketsJson.meta.asOf) : void 0;
  for (const row of asObjects(dataOf(marketsJson).pools)) {
    const problem = rowProblem(row, kept);
    if (problem) {
      notes.push(problem);
      continue;
    }
    const pool = buildPool(row, asOfMs);
    kept.add(pool.pool);
    pools.push(pool);
    if (invalid7d(row)) {
      notes.push({
        pool: pool.pool,
        code: "POOL_VALUE_INVALID",
        message: `markets: ${pool.pool} has an apyWindows.7d that is not a number; its 7-day yield is left out.`
      });
    }
    for (const soft of SOFT_VALUES) {
      const value = soft.value(row);
      if (present(value) && !isNumber(value)) {
        notes.push({
          pool: pool.pool,
          code: "POOL_VALUE_INVALID",
          message: `markets: ${pool.pool} has an ${soft.field} that is not a number; ${soft.what}.`
        });
      }
    }
    if (pool.apyPct === void 0) {
      notes.push({
        pool: pool.pool,
        code: "APY_30D_UNKNOWN",
        message: `markets: ${pool.pool} has no 30-day yield; its yield is unknown.`
      });
    }
  }
  return { pools, notes };
}
function buildSnapshot(input) {
  const strategy = input.strategy === void 0 ? void 0 : strategyOf(input.account, input.strategy);
  if (input.strategy !== void 0 && strategy === void 0) {
    return { unknownStrategy: true };
  }
  const account = readAccount(input.account);
  const { totalUsd, holdings, partial } = buildHoldings(account);
  const markets = readMarkets(input.markets);
  const keptPools = new Set(markets.pools.map((pool) => pool.pool));
  const heldNotes = holdings.filter((holding) => !keptPools.has(holding.pool)).map((holding) => ({
    pool: holding.pool,
    code: "HELD_POOL_NOT_IN_MARKETS",
    message: `markets: ${holding.pool} is held but has no market data.`
  }));
  const rebalance = lastRebalance(input.activity);
  return {
    schema: "snapshot.output.v2",
    ok: true,
    asOf: oldestAsOf([input.account, input.markets, ...input.activity]),
    portfolio: {
      totalUsd,
      ...account.allIdle && account.connectedCount > 0 ? { idleUsd: round(account.idleUsd, 2) } : {},
      holdings,
      strategyNames: account.strategyNames,
      ...account.waiting !== void 0 ? { waitingForSignature: account.waiting } : {},
      ...rebalance.at !== void 0 ? { lastRebalanceAt: rebalance.at } : {},
      ...strategy ? { strategy: strategy.block } : {}
    },
    pools: markets.pools,
    notes: [
      ...account.notes,
      ...strategy?.notes ?? [],
      ...partial ? [
        {
          pool: "unknown",
          code: "TOTAL_PARTIAL",
          message: "account: Brava did not return the total balance; the total is the listed holdings plus idle money and may be too low."
        }
      ] : [],
      ...markets.notes,
      ...heldNotes,
      ...rebalance.more ? [activityNote(rebalance.more)] : []
    ]
  };
}

// src/use-cases/shared/decision-files.ts
var readableWeights = (list) => decisionProposal(list).ok;
var FILE_FLAGS = [
  { field: "mandate", flag: "--mandate", from: "brava-treasury mandate set" },
  { field: "snapshot", flag: "--snapshot", from: "brava-treasury snapshot" },
  { field: "proposal", flag: "--proposal", from: "brava-treasury decide" },
  { field: "grades", flag: "--grades", from: "brava-treasury grade" }
];
var MAX_PROBLEMS_SHOWN = 3;
function readMandate(text2, file) {
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return { ok: false, reason: "it is not JSON" };
  }
  const check = `run brava-treasury mandate check --mandate ${file}`;
  if (!isPlainObject(json)) {
    return { ok: false, reason: "it is not a mandate.v1 object", next: check };
  }
  const problems = mandateProblems(json);
  if (problems.length > 0) {
    const shown2 = problems.slice(0, MAX_PROBLEMS_SHOWN).map((p) => `${p.field}: ${p.message.replace(/\.$/, "")}`);
    const more = problems.length - shown2.length;
    const list = [...shown2, ...more > 0 ? [`and ${String(more)} more`] : []].join("; ");
    return {
      ok: false,
      reason: `it is not a mandate.v1 file that mandate check accepts: ${list}`,
      next: `${check} and fix it with mandate set (a hand-edited file: copy the right kept version back)`
    };
  }
  if (json.status !== "active") {
    return {
      ok: false,
      reason: `it is a ${String(json.status)} version (version ${String(json.version)}), not the client's policy`,
      next: json.status === "draft" ? `${check}; a draft needs the client's confirmation (mandate set with a confirmation) before it is the policy` : `${check}; use the active mandate.json, not a superseded version`
    };
  }
  return {
    ok: true,
    value: { policy: toPolicy(json.fields), hash: String(json.hash) }
  };
}
function parse(text2, shape) {
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return { ok: false, reason: "it is not JSON" };
  }
  const parsed = shape.safeParse(json);
  if (parsed.success) {
    return { ok: true, value: parsed.data };
  }
  const reason = parsed.error.issues.map((issue) => `${issue.path.join(".") || "the file"}: ${issue.message}`).join("; ");
  return { ok: false, reason };
}
function snapshotContractOf(text2) {
  try {
    const json = JSON.parse(text2);
    return isPlainObject(json) && json.schema === "snapshot.output.v2" ? snapshotOutputV2 : snapshotOutput;
  } catch {
    return snapshotOutput;
  }
}
function utcDay2(time) {
  if (typeof time !== "string") {
    return void 0;
  }
  const ms = Date.parse(time);
  return Number.isFinite(ms) ? new Date(ms).toISOString().slice(0, 10) : void 0;
}
function readGrades(text2, expect) {
  const parsed = parse(text2, gradeOutput);
  if (!parsed.ok) {
    return { ok: false, reason: `it is not a grade.output.v1 answer: ${parsed.reason}` };
  }
  const grades2 = parsed.value;
  const regrade = "run brava-treasury grade with the active mandate and today's markets.json";
  if (grades2.mandate.hash !== expect.hash) {
    return {
      ok: false,
      reason: `it was made from another mandate version (hash ${grades2.mandate.hash}, the mandate's is ${expect.hash})`,
      next: regrade
    };
  }
  const gradedOn = utcDay2(grades2.now);
  if (gradedOn === void 0) {
    return { ok: false, reason: `its now (${grades2.now}) is not a real time`, next: regrade };
  }
  const nowDay = expect.now === void 0 ? void 0 : utcDay2(expect.now);
  if (expect.snapshotAsOf !== void 0) {
    const snapshotOn = utcDay2(expect.snapshotAsOf);
    if (nowDay !== void 0 && snapshotOn !== void 0 && snapshotOn !== nowDay) {
      return {
        ok: false,
        reason: `the snapshot holds for ${snapshotOn} (UTC), not for the day of --now (${nowDay})`,
        next: "save today's Brava answers again, rebuild the snapshot, then run brava-treasury grade on today's markets.json"
      };
    }
    if (snapshotOn !== gradedOn) {
      return {
        ok: false,
        reason: `it was made on ${gradedOn} (UTC), but the snapshot holds for ${snapshotOn ?? `an unreadable time (${JSON.stringify(expect.snapshotAsOf)})`}`,
        next: `${regrade}, on the same UTC day as the snapshot`
      };
    }
  }
  if (expect.now !== void 0) {
    const nowOn = utcDay2(expect.now);
    if (nowOn !== gradedOn) {
      return {
        ok: false,
        reason: `it was made on ${gradedOn} (UTC), not on the day of --now (${nowOn ?? expect.now})`,
        next: `${regrade}, on the UTC day of --now`
      };
    }
  }
  const ambiguous = new Set(
    grades2.notes.filter((note) => note.code === "DUPLICATE_POOL").map((note) => note.pool)
  );
  const missingGrade = grades2.unknownData === "exclude" ? "excluded" : "high";
  const byPool = /* @__PURE__ */ new Map();
  for (const graded of grades2.pools) {
    if (byPool.has(graded.pool)) {
      return { ok: false, reason: `the pool ${graded.pool} is listed twice`, next: regrade };
    }
    byPool.set(graded.pool, ambiguous.has(graded.pool) ? missingGrade : graded.grade);
  }
  return { ok: true, value: byPool };
}
function readOrUndefined(reader, path3) {
  try {
    return reader.readText(path3);
  } catch {
    return void 0;
  }
}
function readDecisionFiles(label, paths, reader) {
  const wanted = FILE_FLAGS.filter((file) => paths[file.field] !== void 0);
  const read = wanted.map((file) => ({
    ...file,
    text: readOrUndefined(reader, paths[file.field] ?? "")
  }));
  const missing = read.filter((file) => file.text === void 0);
  if (missing.length > 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${label} cannot find the files for ${missing.map((f) => f.flag).join(", ")}.`,
        missing: missing.map((f) => f.flag),
        next: `create them first: ${missing.map((f) => `${f.flag} with ${f.from}`).join("; ")}`
      })
    };
  }
  const text2 = (field) => read.find((file) => file.field === field)?.text ?? "";
  const mandate = readMandate(text2("mandate"), paths.mandate);
  const snapshotJson = parse(text2("snapshot"), snapshotContractOf(text2("snapshot")));
  const snapshot = snapshotJson.ok ? decisionSnapshot(asSnapshotV2(snapshotJson.value)) : snapshotJson;
  const proposalJson = paths.proposal === void 0 ? void 0 : parse(text2("proposal"), proposalFile);
  const proposal = proposalJson?.ok ? decisionProposal(proposalJson.value.weights) : proposalJson;
  const results = [
    { flag: "--mandate", result: mandate },
    { flag: "--snapshot", result: snapshot },
    { flag: "--proposal", result: proposal }
  ];
  const invalid3 = results.flatMap(
    ({ flag, result }) => result && !result.ok ? [{ flag, reason: result.reason, next: result.next }] : []
  );
  if (invalid3.length > 0 || !mandate.ok || !snapshot.ok || proposal && !proposal.ok) {
    const plain = invalid3.filter((f) => f.next === void 0).map((f) => f.flag);
    const steps = [
      ...plain.length > 0 ? [`fix ${plain.join(" ")}: each must be a JSON file of the right shape`] : [],
      ...invalid3.flatMap((f) => f.next === void 0 ? [] : [`for ${f.flag}, ${f.next}`])
    ];
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `${label} cannot read ${invalid3.map((f) => `${f.flag} (${f.reason})`).join(", ")}.`,
        missing: invalid3.map((f) => f.flag),
        next: steps.join("; ")
      })
    };
  }
  const { policy, hash } = mandate.value;
  let pools = snapshot.value.pools;
  if (policy.risk !== void 0 && paths.grades === void 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${label} needs --grades: the mandate has risk rules, so every pool needs its grade.`,
        missing: ["--grades"],
        next: "run brava-treasury grade --mandate <the mandate> --markets <markets.json> --now <time> --out grades.json, then pass --grades grades.json"
      })
    };
  }
  if (paths.grades !== void 0) {
    const snapshotAsOf = snapshotJson.ok ? snapshotJson.value.asOf : void 0;
    const grades2 = readGrades(text2("grades"), { hash, snapshotAsOf, now: paths.now });
    if (!grades2.ok) {
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `${label} cannot read --grades (${grades2.reason}).`,
          missing: ["--grades"],
          next: grades2.next ?? "fix --grades: it must be the grade answer, saved as it came"
        })
      };
    }
    const risk = policy.risk;
    if (risk !== void 0) {
      const unlisted = risk.unknownData === "exclude" ? "excluded" : "high";
      pools = pools.map((pool) => ({ ...pool, grade: grades2.value.get(pool.pool) ?? unlisted }));
    }
  }
  return {
    ok: true,
    files: {
      policy,
      inputs: {
        strategyId: snapshotJson.ok ? snapshotJson.value.portfolio.strategy?.id ?? "" : "",
        snapshotAsOf: snapshotJson.ok ? snapshotJson.value.asOf : void 0,
        mandateHash: hash
      },
      portfolio: snapshot.value.portfolio,
      pools,
      proposal: proposal?.ok ? proposal.value : void 0
    }
  };
}

// src/use-cases/comply.ts
function runComply(request2, deps) {
  const checked = checkInput("comply", complyInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const read = readDecisionFiles("comply", checked.input, deps.reader);
  if (!read.ok) {
    return read.error;
  }
  const { policy, portfolio, pools } = read.files;
  const result = checkHoldings(policy, portfolio.holdings, poolsAtPolicyWindow(policy, pools));
  return checkOutput("comply", complyOutput, {
    schema: "comply.output.v1",
    ok: true,
    pass: result.pass,
    rules: result.rules
  });
}

// src/core/rational-lp.ts
var ZERO = BigInt(0);
var ONE = BigInt(1);
function abs(a) {
  return a < ZERO ? -a : a;
}
function gcd(a, b) {
  let x = abs(a);
  let y = abs(b);
  while (y !== ZERO) {
    [x, y] = [y, x % y];
  }
  return x;
}
function normalise(row) {
  let g = ZERO;
  for (const v of row) {
    if (v !== ZERO) {
      g = gcd(g, v);
      if (g === ONE) {
        return;
      }
    }
  }
  if (g > ONE) {
    for (let j = 0; j < row.length; j++) {
      row[j] = row[j] / g;
    }
  }
}
function eliminate(target, source, p, f) {
  for (let j = 0; j < target.length; j++) {
    const s = source[j];
    const t = target[j];
    if (s === ZERO) {
      if (t !== ZERO) {
        target[j] = t * p;
      }
    } else {
      target[j] = t * p - s * f;
    }
  }
  normalise(target);
}
var Tableau = class {
  rows = [];
  basic = [];
  /** Columns at or after this index are artificial: they may leave the basis but never enter it. */
  artificialFrom = 0;
  width = 0;
  objective = [];
  /** The right-hand side of a row. */
  rhs(r) {
    const row = this.rows[r];
    return row[this.width];
  }
  pivot(r, c) {
    const pivotRow = this.rows[r];
    if (pivotRow[c] < ZERO) {
      for (let j = 0; j < pivotRow.length; j++) {
        pivotRow[j] = -pivotRow[j];
      }
    }
    normalise(pivotRow);
    const p = pivotRow[c];
    for (let k = 0; k < this.rows.length; k++) {
      const row = this.rows[k];
      const f2 = row[c];
      if (k !== r && f2 !== ZERO) {
        eliminate(row, pivotRow, p, f2);
      }
    }
    const f = this.objective[c];
    if (f !== ZERO) {
      const source = [...pivotRow.slice(0, this.width), ZERO, pivotRow[this.width]];
      eliminate(this.objective, source, p, f);
    }
    this.basic[r] = c;
  }
  /** Runs the simplex method to the optimum of `objective` (bounded in every use here). */
  run() {
    for (; ; ) {
      let enter = -1;
      for (let j = 0; j < this.artificialFrom; j++) {
        if (this.objective[j] < ZERO) {
          enter = j;
          break;
        }
      }
      if (enter < 0) {
        return;
      }
      let leave = -1;
      for (let r = 0; r < this.rows.length; r++) {
        const a = this.rows[r][enter];
        if (a <= ZERO) {
          continue;
        }
        if (leave < 0) {
          leave = r;
          continue;
        }
        const best = this.rows[leave];
        const left = this.rhs(r) * best[enter];
        const right = this.rhs(leave) * a;
        if (left < right || left === right && this.basic[r] < this.basic[leave]) {
          leave = r;
        }
      }
      if (leave < 0) {
        return;
      }
      this.pivot(leave, enter);
    }
  }
};
function phaseOne(count2, total, groups) {
  if (total < ZERO) {
    return null;
  }
  const rows = [
    { members: Array.from({ length: count2 }, (_, k) => k), sign: 0, rhs: total }
  ];
  for (const group of groups) {
    if (group.max !== void 0) {
      if (group.max < ZERO) {
        return null;
      }
      if (group.members.length > 0 && group.max < total) {
        rows.push({ members: group.members, sign: 1, rhs: group.max });
      }
    }
    if (group.min !== void 0 && group.min > ZERO) {
      if (group.members.length === 0 || group.min > total) {
        return null;
      }
      rows.push({ members: group.members, sign: -1, rhs: group.min });
    }
  }
  if (count2 === 0) {
    return total === ZERO ? new Tableau() : null;
  }
  const extras = rows.filter((row) => row.sign !== 0).length;
  const artificials = rows.filter((row) => row.sign !== 1).length;
  const t = new Tableau();
  t.artificialFrom = count2 + extras;
  t.width = count2 + extras + artificials;
  let extra = count2;
  let artificial = t.artificialFrom;
  for (const spec of rows) {
    const row = new Array(t.width + 1).fill(ZERO);
    for (const k of spec.members) {
      row[k] = ONE;
    }
    row[t.width] = spec.rhs;
    if (spec.sign === 1) {
      row[extra] = ONE;
      t.basic.push(extra);
      extra++;
    } else {
      if (spec.sign === -1) {
        row[extra] = -ONE;
        extra++;
      }
      row[artificial] = ONE;
      t.basic.push(artificial);
      artificial++;
    }
    t.rows.push(row);
  }
  const objective = new Array(t.width + 2).fill(ZERO);
  objective[t.width] = ONE;
  t.rows.forEach((row, r) => {
    if (t.basic[r] >= t.artificialFrom) {
      for (let j = 0; j < t.artificialFrom; j++) {
        objective[j] = objective[j] - row[j];
      }
      objective[t.width + 1] = objective[t.width + 1] - row[t.width];
    }
  });
  t.objective = objective;
  t.run();
  if (t.objective[t.width + 1] !== ZERO) {
    return null;
  }
  for (let r = t.rows.length - 1; r >= 0; r--) {
    if (t.basic[r] < t.artificialFrom) {
      continue;
    }
    const row = t.rows[r];
    let c = -1;
    for (let j = 0; j < t.artificialFrom; j++) {
      if (row[j] !== ZERO) {
        c = j;
        break;
      }
    }
    if (c >= 0) {
      t.pivot(r, c);
    } else {
      t.rows.splice(r, 1);
      t.basic.splice(r, 1);
    }
  }
  return t;
}
function feasible(count2, total, groups) {
  return phaseOne(count2, total, groups) !== null;
}
function maxShare(count2, total, groups, which) {
  const t = phaseOne(count2, total, groups);
  if (t === null) {
    return null;
  }
  if (count2 === 0) {
    return { num: ZERO, den: ONE };
  }
  const objective = new Array(t.width + 2).fill(ZERO);
  objective[which] = -ONE;
  objective[t.width] = ONE;
  t.objective = objective;
  const r = t.basic.indexOf(which);
  if (r >= 0) {
    const row = t.rows[r];
    const source = [...row.slice(0, t.width), ZERO, row[t.width]];
    eliminate(t.objective, source, row[which], -ONE);
  }
  t.run();
  return { num: t.objective[t.width + 1], den: t.objective[t.width] };
}

// src/core/allocate.ts
var FULL = 1e4;
function capHundredths(cap) {
  return Math.floor(cap * 100 + 1e-9);
}
function floorHundredths(floor) {
  return Math.ceil(floor * 100 - 1e-9);
}
function byYield(a, b) {
  const diff = (b.apyPct ?? 0) - (a.apyPct ?? 0);
  if (diff !== 0) {
    return diff;
  }
  if (a.pool === b.pool) {
    return 0;
  }
  return a.pool < b.pool ? -1 : 1;
}
function lowered(cap, room) {
  return cap < 100 ? Math.max(0, cap - room) : cap;
}
function raised(floor, room) {
  return floor > 0 ? Math.min(100, floor + room) : floor;
}
function limitsOf(policy, ordered, room) {
  const groups = /* @__PURE__ */ new Map();
  ordered.forEach((pool, index) => {
    for (const dimension of CAP_DIMENSIONS) {
      const poolKey = keyOf(pool, dimension);
      const cap = capOf(policy, dimension, poolKey);
      if (cap === void 0) {
        continue;
      }
      const key = `${dimension}:${groupOf(dimension, poolKey)}`;
      const group = groups.get(key) ?? {
        members: /* @__PURE__ */ new Set(),
        max: capHundredths(lowered(cap, room))
      };
      group.members.add(index);
      groups.set(key, group);
    }
  });
  const limits3 = [...groups.values()];
  const maxHighPct = policy.risk?.maxHighPct;
  if (maxHighPct !== void 0) {
    const members = /* @__PURE__ */ new Set();
    ordered.forEach((pool, index) => {
      if (riskGradeOf(policy, pool) === "high") {
        members.add(index);
      }
    });
    limits3.push({ members, max: capHundredths(lowered(maxHighPct, room)) });
  }
  const minLowPct = policy.risk?.minLowPct;
  if (minLowPct !== void 0) {
    const members = /* @__PURE__ */ new Set();
    ordered.forEach((pool, index) => {
      if (riskGradeOf(policy, pool) === "low") {
        members.add(index);
      }
    });
    limits3.push({ members, min: floorHundredths(raised(minLowPct, room)) });
  }
  return limits3;
}
function placeShares(count2, limits3) {
  const ofPool = Array.from({ length: count2 }, () => []);
  limits3.forEach((limit, l) => {
    for (const k of limit.members) {
      ofPool[k].push(l);
    }
  });
  const room = (k, left2, used2) => {
    let r = left2;
    for (const l of ofPool[k]) {
      const max = limits3[l].max;
      if (max !== void 0) {
        r = Math.min(r, max - used2[l]);
      }
    }
    return Math.max(0, r);
  };
  const floorsMet = (used2) => limits3.every((limit, l) => limit.min === void 0 || used2[l] >= limit.min);
  const give = (shares2, used2, k, h) => {
    shares2[k] = h;
    for (const l of ofPool[k]) {
      used2[l] = used2[l] + h;
    }
  };
  const greedy = (from, left2, shares2, used2) => {
    for (let k = from; k < count2 && left2 > 0; k++) {
      const h = room(k, left2, used2);
      give(shares2, used2, k, h);
      left2 -= h;
    }
    return left2 === 0 && floorsMet(used2);
  };
  const rest = (from, used2) => limits3.map((limit, l) => {
    const members = [...limit.members].filter((k) => k >= from).map((k) => k - from);
    const done = used2[l];
    return {
      members,
      ...limit.max !== void 0 ? { max: BigInt(limit.max - done) } : {},
      ...limit.min !== void 0 ? { min: BigInt(limit.min - done) } : {}
    };
  });
  const canPlace = (from, left2, used2) => greedy(from, left2, new Array(count2).fill(0), [...used2]) || feasible(count2 - from, BigInt(left2), rest(from, used2));
  const quick = new Array(count2).fill(0);
  if (greedy(0, FULL, quick, new Array(limits3.length).fill(0))) {
    return quick;
  }
  const shares = new Array(count2).fill(0);
  const used = new Array(limits3.length).fill(0);
  let left = FULL;
  for (let k = 0; k < count2 && left > 0; k++) {
    const after = (h2) => {
      const next = [...used];
      for (const l of ofPool[k]) {
        next[l] = next[l] + h2;
      }
      return next;
    };
    let h = room(k, left, used);
    if (!canPlace(k + 1, left - h, after(h))) {
      const most = maxShare(count2 - k, BigInt(left), rest(k, used), 0);
      if (most === null) {
        return null;
      }
      h = Math.min(h, Number(most.num / most.den));
      if (!canPlace(k + 1, left - h, after(h))) {
        return null;
      }
    }
    give(shares, used, k, h);
    left -= h;
  }
  return left === 0 && floorsMet(used) ? shares : null;
}
function placesAllAsWritten(policy, eligible) {
  const ordered = [...eligible].sort(byYield);
  return placeShares(ordered.length, limitsOf(policy, ordered, 0)) !== null;
}
function roomChoice(policy, ordered) {
  const asWritten = placeShares(ordered.length, limitsOf(policy, ordered, 0));
  const withRoom = placeShares(ordered.length, limitsOf(policy, ordered, HEADROOM_PP));
  const smallest = capHundredths(MIN_NEW_POSITION_PCT);
  const roomOk = withRoom !== null && withRoom.every((h, k) => h === 0 || (asWritten?.[k] ?? 0) > 0 || h >= smallest);
  return { asWritten, withRoom, roomOk };
}
function keepsRoom(policy, eligible) {
  return roomChoice(policy, [...eligible].sort(byYield)).roomOk;
}
function allocate(policy, eligible) {
  const ordered = [...eligible].sort(byYield);
  const { asWritten, withRoom, roomOk } = roomChoice(policy, ordered);
  const shares = roomOk ? withRoom : asWritten;
  if (shares === null) {
    return { ok: false };
  }
  const weights = [];
  ordered.forEach((pool, k) => {
    const h = shares[k];
    if (h > 0) {
      weights.push({ pool: pool.pool, pct: h / 100 });
    }
  });
  return { ok: true, weights };
}

// src/core/eligibility.ts
function exclusionOf(policy, pool, bannedByName) {
  const { universe } = policy;
  if (pool.status === void 0) {
    return "UNKNOWN_STATUS";
  }
  if (pool.status === "paused") {
    return "POOL_PAUSED";
  }
  if (pool.status === "closed") {
    return "POOL_CLOSED";
  }
  if (!assetAllowed(universe.assets ?? [], pool.asset)) {
    return "ASSET_NOT_ALLOWED";
  }
  if (!includesNoCase(universe.chains ?? [], pool.chain)) {
    return "CHAIN_NOT_ALLOWED";
  }
  if (protocolBanned(universe.bannedProtocols ?? [], pool.protocol)) {
    return "PROTOCOL_BANNED";
  }
  const bannedCurators = universe.bannedCurators ?? [];
  if (bannedCurators.length > 0) {
    if (pool.curator === void 0) {
      return "UNKNOWN_CURATOR";
    }
    if (pool.curator !== null && includesNoCase(bannedCurators, pool.curator)) {
      return "CURATOR_BANNED";
    }
  }
  const byName = curatorBanOf(universe.curatorBanWords ?? [], pool, bannedByName);
  if (byName !== void 0) {
    return byName;
  }
  if (policy.caps.curator !== void 0 && (pool.curator === void 0 || pool.curator === "")) {
    return "UNKNOWN_CURATOR";
  }
  if (universe.minPoolTvlUsd !== void 0) {
    if (pool.tvlUsd === void 0) {
      return "UNKNOWN_TVL";
    }
    if (pool.tvlUsd < universe.minPoolTvlUsd) {
      return "POOL_TOO_SMALL";
    }
  }
  if (universe.minWithdrawableUsd !== void 0) {
    if (pool.withdrawableUsd === void 0) {
      return "UNKNOWN_LIQUIDITY";
    }
    if (pool.withdrawableUsd < universe.minWithdrawableUsd) {
      return "LIQUIDITY_TOO_LOW";
    }
  }
  if (universe.minPoolAgeDays !== void 0) {
    if (pool.ageDays === void 0) {
      return "UNKNOWN_AGE";
    }
    if (pool.ageDays < universe.minPoolAgeDays) {
      return "POOL_TOO_YOUNG";
    }
  }
  if (pool.apyPct === void 0) {
    return "UNKNOWN_YIELD";
  }
  const floor = apyFloorOf(universe, pool.chain);
  if (floor !== void 0 && pool.apyPct < floor) {
    return "APY_TOO_LOW";
  }
  if (riskGradeOf(policy, pool) === "excluded") {
    return "RISK_EXCLUDED";
  }
  return void 0;
}
function eligiblePools(policy, pools) {
  const result = { eligible: [], excluded: [] };
  const bannedByName = bannedCuratorAddresses(
    policy.universe.curatorBanWords ?? [],
    pools,
    policy.universe.bannedCurators
  );
  for (const pool of pools) {
    const reason = exclusionOf(policy, pool, bannedByName);
    if (reason === void 0) {
      result.eligible.push(pool);
    } else {
      result.excluded.push({ pool: pool.pool, reason });
    }
  }
  return result;
}

// src/core/move-cost.ts
var UNPRICED = Object.freeze({
  usd: null,
  pctOfPortfolio: null,
  paybackDays: null,
  netGainPp: null,
  source: null
});
var DAYS_PER_YEAR = 365;
var clean = (x) => Math.round(x * 1e9) / 1e9;
function rawShare(costUsd, totalUsd) {
  return totalUsd !== void 0 && totalUsd > 0 ? costUsd / totalUsd * 100 : void 0;
}
function costShareAbove(costUsd, totalUsd, maxPct) {
  const share = rawShare(costUsd, totalUsd);
  return share !== void 0 && clean(share) > maxPct;
}
function priceMove(costUsd, totalUsd, gainPp) {
  const share = rawShare(costUsd, totalUsd);
  if (share === void 0) {
    return { usd: costUsd, pctOfPortfolio: null, paybackDays: null, netGainPp: null };
  }
  const paybackDays = gainPp > 0 ? Math.ceil(clean(share / gainPp * DAYS_PER_YEAR)) : null;
  return {
    usd: costUsd,
    pctOfPortfolio: round4(share),
    paybackDays,
    netGainPp: round4(gainPp - share)
  };
}

// src/core/decide.ts
var DAY_MS2 = 864e5;
var SHARE_LIMIT = /^(cap\.|risk\.highShare$)/;
var SHARE_FLOOR = "risk.lowShare";
var YIELD_FLOOR = /^universe\.minApyPct:/;
var DAY_WINDOW = 1;
var EPSILON_PP = 1e-9;
function breachToleranceOf(policy) {
  return policy.rebalance.breachTolerancePp ?? HEADROOM_PP;
}
function pastTolerance(rule, tolerancePp) {
  if (YIELD_FLOOR.test(rule.rule)) {
    return true;
  }
  if (typeof rule.actual !== "number" || typeof rule.limit !== "number") {
    return true;
  }
  const over = rule.rule === SHARE_FLOOR ? rule.limit - rule.actual : rule.actual - rule.limit;
  return over > tolerancePp + EPSILON_PP;
}
function insufficient(reason, missing, flip, gainPp = null) {
  return {
    outcome: "INSUFFICIENT_DATA",
    reason,
    weights: [],
    gainPp,
    cost: UNPRICED,
    flip,
    missing
  };
}
function missingFields(policy) {
  const missing = [];
  if (policy.universe.assets === void 0) {
    missing.push("mandate.universe.assets");
  }
  if (policy.universe.chains === void 0) {
    missing.push("mandate.universe.chains");
  }
  if (policy.rebalance.minGainPp === void 0) {
    missing.push("mandate.rebalance.minGainPp");
  }
  if (policy.rebalance.minDaysBetweenMoves === void 0) {
    missing.push("mandate.rebalance.minDaysBetweenMoves");
  }
  if (policy.rebalance.breachForcesMove === void 0) {
    missing.push("mandate.rebalance.breachForcesMove");
  }
  return missing.sort();
}
function yieldOf(weights, byId) {
  return weights.reduce((sum, w) => sum + w.pct * (byId.get(w.pool)?.apyPct ?? 0) / 100, 0);
}
function sameWeights(a, b) {
  const asSet = (ws) => new Set(ws.filter((w) => w.pct > 0).map((w) => `${w.pool}\0${Math.round(w.pct * 100)}`));
  const left = asSet(a);
  const right = asSet(b);
  return left.size === right.size && [...left].every((entry) => right.has(entry));
}
function isShareLimit(rule, windowDays2) {
  if (windowDays2 === DAY_WINDOW && YIELD_FLOOR.test(rule)) {
    return true;
  }
  return SHARE_LIMIT.test(rule) || rule === SHARE_FLOOR;
}
function breachLine(rule) {
  const { actual, limit } = rule;
  if (typeof actual !== "number" || typeof limit !== "number") {
    return `${rule.rule} is ${String(actual)} against a limit of ${String(limit)}`;
  }
  const floor = rule.rule === "risk.lowShare" || YIELD_FLOOR.test(rule.rule);
  const exact2 = floor ? limit - actual : actual - limit;
  const rounded = round4(exact2);
  const points = rounded === 0 && exact2 !== 0 ? exact2.toFixed(9).replace(/0+$/, "") : String(rounded);
  return `${rule.rule} is ${String(actual)}% against ${floor ? "a floor" : "a limit"} of ${String(limit)}% (${points} points ${floor ? "under" : "over"})`;
}
function doubtFlip(vaults, breachForcesMove, othersPlaceAll = true) {
  const named = vaults.map((v) => `"${v.name}" (${v.pool}, curator ${v.curator}) carries the banned word "${v.word}"`).join("; ");
  const unread = vaults.filter((v) => v.curator === CURATOR_NOT_READ);
  const readable = vaults.filter((v) => v.curator !== CURATOR_NOT_READ);
  const parts = [];
  if (readable.length > 0) {
    const next = !othersPlaceAll ? "the money moves out once the other pools can take 100% (more pools that pass the filters, or wider caps)" : breachForcesMove ? "the next decision moves the money out" : "the vault then counts as a broken limit, and the minimum gain and minimum days decide when the money moves";
    parts.push(
      `Ask the client whether that company curates it: if yes, add that curator address to the banned curators (mandate set); ${next}. If no, the money stays until Brava names the curator`
    );
  }
  if (unread.length > 0) {
    const which = readable.length > 0 ? ` for ${unread.map((v) => v.pool).join(", ")}` : "";
    parts.push(
      `The money stays until Brava reads the vault's curator${which} and the client can then say whether that company curates it`
    );
  }
  return `${named}. ${parts.join(". ")}`;
}
function costShareShown(costUsd, totalUsd, limit, rounded) {
  if (costUsd !== void 0 && totalUsd !== void 0 && totalUsd > 0 && rounded === limit) {
    return String(Math.round(costUsd / totalUsd * 100 * 1e9) / 1e9);
  }
  return String(rounded);
}
function costLine2(quote, target, totalUsd, gainPp) {
  if (quote === void 0 || !sameWeights(quote.weights, target)) {
    return UNPRICED;
  }
  return { ...priceMove(quote.costUsd, totalUsd, gainPp), source: quote.source };
}
function decide(policy, portfolio, snapshotPools, now, quote) {
  const missing = missingFields(policy);
  const { minGainPp, minDaysBetweenMoves, breachForcesMove } = policy.rebalance;
  if (missing.length > 0 || minGainPp === void 0 || minDaysBetweenMoves === void 0 || breachForcesMove === void 0) {
    return insufficient(
      "MISSING_FIELD",
      missing,
      `a mandate with ${missing.join(", ")} would let the engine decide`
    );
  }
  if (!portfolio.holdings.some((w) => w.pct > 0)) {
    return {
      outcome: "HOLD",
      reason: "NOTHING_TO_INVEST",
      weights: [],
      gainPp: null,
      cost: UNPRICED,
      flip: "money in the strategy would let the engine propose weights",
      missing: []
    };
  }
  const windowDays2 = windowDaysOf(policy);
  const pools = poolsForWindow(snapshotPools, windowDays2);
  if (pools === void 0) {
    return insufficient(
      "YIELD_WINDOW_UNAVAILABLE",
      [windowFieldName(windowDays2)],
      "a 30-day yield window would let the engine decide"
    );
  }
  const byId = new Map(pools.map((pool) => [pool.pool, pool]));
  const held = portfolio.holdings.filter((w) => w.pct > 0);
  const unknownHeld = held.filter((w) => byId.get(w.pool)?.apyPct === void 0);
  if (unknownHeld.length > 0) {
    return insufficient(
      "MISSING_POOL_DATA",
      unknownHeld.map((w) => `snapshot.pools.${w.pool}`),
      "data for every held pool would let the engine decide"
    );
  }
  const heldIds = new Set(held.map((w) => w.pool));
  const doubted = doubtedVaults(
    policy.universe.curatorBanWords ?? [],
    pools,
    policy.universe.bannedCurators
  ).filter((vault) => heldIds.has(vault.pool));
  const doubtRules = new Set(doubted.map((vault) => curatorBanRuleId(vault.pool)));
  const known = checkHoldings(policy, portfolio.holdings, pools).rules.filter(
    (rule) => rule.result === "fail" && rule.actual !== null && !doubtRules.has(rule.rule)
  );
  const shareBreaches = known.filter((rule) => isShareLimit(rule.rule, windowDays2));
  const universeBreach = known.some((rule) => !isShareLimit(rule.rule, windowDays2));
  const doubtHolds = doubted.length > 0 && !(breachForcesMove && universeBreach);
  const target = allocate(policy, eligiblePools(policy, pools).eligible);
  if (!target.ok) {
    if (doubtHolds) {
      return {
        outcome: "HOLD",
        reason: "CURATOR_UNCONFIRMED",
        weights: held.map((w) => ({ pool: w.pool, pct: w.pct })),
        gainPp: null,
        cost: UNPRICED,
        flip: doubtFlip(doubted, breachForcesMove, false),
        missing: []
      };
    }
    return insufficient(
      "NOT_ENOUGH_POOLS",
      [],
      "more pools that pass the filters, or wider caps, would let 100% be placed"
    );
  }
  const gainPp = round4(yieldOf(target.weights, byId) - yieldOf(portfolio.holdings, byId));
  const atTarget = sameWeights(target.weights, held);
  const cost = atTarget ? UNPRICED : costLine2(quote, target.weights, portfolio.totalUsd, gainPp);
  const hold = (reason, flip) => ({
    outcome: "HOLD",
    reason,
    weights: held.map((w) => ({ pool: w.pool, pct: w.pct })),
    gainPp,
    cost,
    flip,
    missing: []
  });
  const historyUnknown = portfolio.lastRebalanceAt === void 0;
  const unknownHistory = () => ({
    ...insufficient(
      "UNKNOWN_REBALANCE_HISTORY",
      ["snapshot.portfolio.lastRebalanceAt"],
      "a known last rebalance date would let the engine decide",
      gainPp
    ),
    cost
  });
  const { maxMoveCostPct, maxPaybackDays } = policy.rebalance;
  const costLimits = (paybackLimit) => {
    if (maxMoveCostPct === void 0 && paybackLimit === void 0) {
      return void 0;
    }
    if (cost.pctOfPortfolio === null) {
      return {
        outcome: "INSUFFICIENT_DATA",
        reason: "MOVE_COST_UNKNOWN",
        weights: target.weights,
        gainPp,
        cost,
        flip: "a cost quote for these weights would let the engine decide",
        missing: cost.usd === null ? ["--cost"] : ["snapshot.portfolio.strategy.valueUsd"]
      };
    }
    if (maxMoveCostPct !== void 0 && quote !== void 0 && costShareAbove(quote.costUsd, portfolio.totalUsd, maxMoveCostPct)) {
      return hold(
        "COST_TOO_HIGH",
        `a move costing at most ${String(maxMoveCostPct)}% of the portfolio would give REBALANCE`
      );
    }
    if (paybackLimit !== void 0 && (cost.paybackDays === null || cost.paybackDays > paybackLimit)) {
      return hold(
        "PAYBACK_TOO_SLOW",
        `a payback within ${String(paybackLimit)} days would give REBALANCE`
      );
    }
    return void 0;
  };
  const cooldownEnd = () => {
    const last = portfolio.lastRebalanceAt;
    if (typeof last !== "string") {
      return void 0;
    }
    const endMs = new Date(last).getTime() + minDaysBetweenMoves * DAY_MS2;
    return new Date(now).getTime() < endMs ? new Date(endMs).toISOString() : void 0;
  };
  const unforced = () => {
    if (atTarget) {
      return hold(
        "AT_TARGET",
        `a pool with a higher ${windowWords(windowDays2)} yield within the caps would give REBALANCE`
      );
    }
    if (gainPp < minGainPp) {
      return hold(
        "GAIN_BELOW_MINIMUM",
        `a gain of at least ${String(minGainPp)} points would give REBALANCE`
      );
    }
    const until = cooldownEnd();
    if (until !== void 0) {
      return hold("TOO_SOON", `from ${until} the same data would give REBALANCE`);
    }
    if (historyUnknown) {
      return unknownHistory();
    }
    const limited = costLimits(maxPaybackDays);
    if (limited !== void 0) {
      return limited;
    }
    return {
      outcome: "REBALANCE",
      reason: "GAIN_ABOVE_MINIMUM",
      weights: target.weights,
      gainPp,
      cost,
      flip: `a gain below ${String(minGainPp)} points would give HOLD`,
      missing: []
    };
  };
  const forced = () => ({
    outcome: "REBALANCE",
    reason: "LIMIT_BREACH",
    weights: target.weights,
    gainPp,
    cost,
    flip: `holding within every limit would give ${unforced().outcome}`,
    missing: []
  });
  const notWorthFlip = (breaches, reason, guardFlip) => {
    const why = reason === "COST_TOO_HIGH" ? `moving back costs ${costShareShown(quote?.costUsd, portfolio.totalUsd, maxMoveCostPct, cost.pctOfPortfolio)}% of the portfolio, more than the ${String(maxMoveCostPct)}% the policy allows` : `moving back pays for itself in ${String(cost.paybackDays)} days, slower than the ${String(maxPaybackDays)} days the policy allows`;
    return `${breaches.map(breachLine).join("; ")}; ${why}; ${guardFlip ?? ""}`;
  };
  const shareBreachMove = (breaches) => {
    const tolerancePp = breachToleranceOf(policy);
    const past = breaches.filter((rule) => pastTolerance(rule, tolerancePp));
    if (past.length === 0) {
      return unforced();
    }
    if (historyUnknown) {
      return unknownHistory();
    }
    if (atTarget) {
      return unforced();
    }
    const limited = costLimits(gainPp > 0 ? maxPaybackDays : void 0);
    const until = cooldownEnd();
    if (until !== void 0) {
      const after = limited === void 0 ? "the same data would give REBALANCE" : `the cost and payback limits decide (today: ${limited.reason})`;
      return hold("TOO_SOON", `${past.map(breachLine).join("; ")}; from ${until} ${after}`);
    }
    if (limited === void 0) {
      return forced();
    }
    if (limited.reason === "MOVE_COST_UNKNOWN") {
      return limited;
    }
    const guard = limited.reason === "COST_TOO_HIGH" ? "COST_TOO_HIGH" : "PAYBACK_TOO_SLOW";
    return hold("BREACH_NOT_WORTH_MOVING", notWorthFlip(past, guard, limited.flip));
  };
  if (breachForcesMove && universeBreach) {
    return historyUnknown ? unknownHistory() : forced();
  }
  if (doubtHolds) {
    return hold("CURATOR_UNCONFIRMED", doubtFlip(doubted, breachForcesMove));
  }
  if (breachForcesMove && shareBreaches.length > 0) {
    return shareBreachMove(shareBreaches);
  }
  return unforced();
}

// src/use-cases/shared/flag-files.ts
function readFlagTextFile(reader, path3, flag, details) {
  let text2;
  try {
    text2 = reader.readText(path3);
  } catch {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `${details.label} could not read ${path3}: not readable.`,
        missing: [flag],
        next: details.next
      })
    };
  }
  if (text2 === void 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${details.label} found no file at ${path3}.`,
        missing: [flag],
        next: details.next
      })
    };
  }
  return { ok: true, text: text2 };
}
function readFlagContractFile(reader, path3, flag, contract, details) {
  const read = readFlagTextFile(reader, path3, flag, details);
  if (!read.ok) {
    return read;
  }
  const invalid3 = (reason) => ({
    ok: false,
    error: makeError("INVALID_INPUT", {
      message: `${details.label} could not read ${path3}: ${reason}.`,
      missing: [flag],
      next: details.next
    })
  });
  let json;
  try {
    json = JSON.parse(read.text);
  } catch {
    return invalid3("not JSON");
  }
  const parsed = contract.safeParse(json);
  return parsed.success ? { ok: true, value: parsed.data } : invalid3(`not ${details.contractName}`);
}
function writeOut(writer, out, text2, label) {
  if (out === void 0) {
    return void 0;
  }
  try {
    writer.writeText(out, text2);
    return void 0;
  } catch {
    return makeError("INVALID_INPUT", {
      message: `${label} could not write ${out}.`,
      missing: ["--out"],
      next: "pass --out a path in a folder that exists"
    });
  }
}
function jsonText(answer) {
  return `${JSON.stringify(answer, null, 2)}
`;
}

// src/use-cases/decide.ts
function runDecide(request2, deps) {
  const checked = checkInput("decide", decideInputV2, request2);
  if (!checked.ok) {
    return checked.error;
  }
  if (!Number.isFinite(Date.parse(checked.input.now))) {
    return makeError("INVALID_INPUT", {
      message: `decide got --now ${checked.input.now}, which is not a real time.`,
      missing: ["--now"],
      next: "pass --now as an ISO time with a zone between -23:59 and +23:59, like 2026-12-15T11:00:00Z"
    });
  }
  const read = readDecisionFiles(
    "decide",
    {
      mandate: checked.input.mandate,
      snapshot: checked.input.snapshot,
      grades: checked.input.grades,
      now: checked.input.now
    },
    deps.reader
  );
  if (!read.ok) {
    return read.error;
  }
  const stale = snapshotAgeProblem(read.files.inputs.snapshotAsOf, checked.input.now);
  if (stale !== void 0) {
    return makeError("INVALID_INPUT", {
      message: `decide cannot use --snapshot (${stale}).`,
      missing: ["--snapshot"],
      next: "save today's Brava answers again (brava_account, brava_markets, brava_activity), rebuild the snapshot with brava-treasury snapshot, then run decide with the current time as --now"
    });
  }
  let quote;
  if (checked.input.cost !== void 0) {
    const quoted = readFlagContractFile(deps.reader, checked.input.cost, "--cost", moveCostV1, {
      label: "decide",
      contractName: "move-cost.v1",
      next: "leave out --cost: Brava quotes no move cost yet, so never write a quote yourself"
    });
    if (!quoted.ok) {
      return quoted.error;
    }
    const { weights, costUsd, source } = quoted.value;
    quote = { weights, costUsd, source };
  }
  const { policy, portfolio, pools, inputs } = read.files;
  const decision = decide(policy, portfolio, pools, checked.input.now, quote);
  return checkOutput("decide", decideOutputV2, {
    schema: "decide.output.v2",
    ok: true,
    outcome: decision.outcome,
    reason: decision.reason,
    weights: decision.weights,
    gainPp: decision.gainPp,
    cost: decision.cost,
    flip: decision.flip,
    missing: decision.missing,
    ...inputs.snapshotAsOf === void 0 ? {} : {
      inputs: {
        strategyId: inputs.strategyId,
        snapshotAsOf: inputs.snapshotAsOf,
        mandateHash: inputs.mandateHash
      }
    }
  });
}

// data/workspace-files.json
var workspace_files_default = [
  { name: "account.json", from: "brava_account (depth 3)" },
  { name: "markets.json", from: "brava_markets (with history)" },
  {
    name: "activity.json",
    from: "brava_activity (limit 50; older pages as activity-2.json, \u2026 when snapshot asks)"
  },
  { name: "mandate.json", from: "brava-treasury mandate set" },
  { name: "snapshot.json", from: "brava-treasury snapshot" },
  { name: "team.json", from: "the team install" },
  { name: "journal.jsonl", from: "brava-treasury journal append" }
];

// src/core/doctor.ts
var MINIMUM_NODE = "20.0.0";
function pathInFolder(dir, name) {
  return dir.endsWith("/") ? `${dir}${name}` : `${dir}/${name}`;
}
function isNodeSupported(nodeVersion, minimum = MINIMUM_NODE) {
  const parse2 = (version) => version.replace(/^v/, "").split(".").map(Number);
  const have = parse2(nodeVersion);
  const need = parse2(minimum);
  for (let i = 0; i < need.length; i++) {
    const a = have[i] ?? 0;
    const b = need[i] ?? 0;
    if (Number.isNaN(a)) {
      return false;
    }
    if (a !== b) {
      return a > b;
    }
  }
  return true;
}
function doctorAnswer(args) {
  return {
    schema: "doctor.output.v1",
    ok: true,
    version: args.version,
    node: {
      version: args.nodeVersion,
      minimum: MINIMUM_NODE,
      supported: isNodeSupported(args.nodeVersion)
    },
    dir: args.dir,
    files: args.files.map((file, i) => ({
      name: file.name,
      present: args.present[i] === true,
      from: file.from
    }))
  };
}

// src/use-cases/doctor.ts
var WORKSPACE_FILES = workspace_files_default;
function runDoctor(request2, deps) {
  const checked = checkInput("doctor", doctorInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const dir = checked.input.in ?? ".";
  const answer = doctorAnswer({
    version: deps.runtime.version,
    nodeVersion: deps.runtime.nodeVersion,
    dir,
    files: WORKSPACE_FILES,
    present: WORKSPACE_FILES.map((file) => deps.files.exists(pathInFolder(dir, file.name)))
  });
  return checkOutput("doctor", doctorOutput, answer);
}

// src/core/facts.ts
var fact = (id, label, value, source, unit) => ({ id, label, value, ...unit !== void 0 ? { unit } : {}, source });
function utcDate(asOf) {
  const time = Date.parse(asOf);
  return Number.isNaN(time) ? void 0 : new Date(time).toISOString().slice(0, 10);
}
function portfolioFacts(snapshot) {
  const { portfolio, pools, notes } = snapshot;
  const { totalUsd, holdings } = portfolio;
  const facts = [];
  const partial = notes.some((note) => note.code === "TOTAL_PARTIAL");
  const date = snapshot.asOf === void 0 ? void 0 : utcDate(snapshot.asOf);
  if (date !== void 0) {
    facts.push(fact("asOf.date", "Date of the data", date, "snapshot.asOf"));
  }
  if (portfolio.strategyNames && portfolio.strategyNames.length > 0) {
    const names = portfolio.strategyNames.join(", ");
    facts.push(fact("strategy.names", "Strategies", names, "snapshot.portfolio.strategyNames"));
  }
  if (!partial) {
    facts.push(
      fact("portfolio.totalUsd", "Total balance", totalUsd, "snapshot.portfolio.totalUsd", "USD")
    );
    if (portfolio.idleUsd !== void 0) {
      facts.push(
        fact(
          "portfolio.idleUsd",
          "Not invested",
          round(portfolio.idleUsd, 2),
          "snapshot.portfolio.idleUsd",
          "USD"
        )
      );
    } else {
      const investedUsd = holdings.reduce((sum, holding) => sum + holding.usd, 0);
      facts.push(
        fact(
          "portfolio.outsidePoolsUsd",
          "Not in listed pools",
          round(totalUsd - investedUsd, 2),
          "snapshot.portfolio.totalUsd, snapshot.portfolio.holdings",
          "USD"
        )
      );
    }
  }
  facts.push(
    fact("portfolio.poolCount", "Pools held", holdings.length, "snapshot.portfolio.holdings")
  );
  const apys = holdings.map((holding) => pools.find((p) => p.pool === holding.pool)?.apyPct);
  if (!partial && holdings.length > 0 && totalUsd > 0 && apys.every((apy) => apy !== void 0)) {
    const weighted = holdings.reduce((sum, holding, i) => sum + holding.usd * (apys[i] ?? 0), 0);
    facts.push(
      fact(
        "portfolio.apyPct",
        "30-day yield of the portfolio, cash included",
        round(weighted / totalUsd, 2),
        "snapshot.portfolio.holdings, snapshot.pools",
        "%"
      )
    );
  }
  if (portfolio.waitingForSignature !== void 0) {
    facts.push(
      fact(
        "portfolio.waitingForSignature",
        "Changes waiting for signature",
        portfolio.waitingForSignature,
        "snapshot.portfolio.waitingForSignature"
      )
    );
  }
  const flagged = holdings.filter((holding) => {
    const status = pools.find((p) => p.pool === holding.pool)?.status;
    return status === "paused" || status === "closed";
  });
  facts.push(
    fact(
      "portfolio.flaggedPoolCount",
      "Held pools paused or closed",
      flagged.length,
      "snapshot.pools"
    )
  );
  facts.push(fact("notes.count", "Data-quality notes", notes.length, "snapshot.notes"));
  return facts;
}
function holdingFacts(snapshot, holding, partial) {
  const row = snapshot.pools.find((pool) => pool.pool === holding.pool);
  const p = holding.pool;
  const n = row?.name ?? p;
  const facts = [];
  if (row?.name !== void 0) {
    facts.push(fact(`holding.${p}.name`, "Name of a held pool", row.name, "snapshot.pools"));
  }
  facts.push(
    fact(`holding.${p}.usd`, `Balance in ${n}`, holding.usd, "snapshot.portfolio.holdings", "USD")
  );
  if (!partial) {
    facts.push(
      fact(`holding.${p}.pct`, `Share of ${n}`, holding.pct, "snapshot.portfolio.holdings", "%")
    );
  }
  if (row?.apyPct !== void 0) {
    facts.push(
      fact(
        `holding.${p}.apyPct`,
        `30-day yield of ${n}`,
        round(row.apyPct, 2),
        "snapshot.pools",
        "%"
      )
    );
  }
  if (row?.status === "paused" || row?.status === "closed") {
    facts.push(fact(`holding.${p}.status`, `Status of ${n}`, row.status, "snapshot.pools"));
  }
  return facts;
}
function buildFacts(snapshot) {
  const partial = snapshot.notes.some((note) => note.code === "TOTAL_PARTIAL");
  return {
    schema: "facts.output.v1",
    ok: true,
    facts: [
      ...portfolioFacts(snapshot),
      ...snapshot.portfolio.holdings.flatMap((holding) => holdingFacts(snapshot, holding, partial))
    ]
  };
}

// src/use-cases/facts.ts
function runFacts(request2, deps) {
  const checked = checkInput("facts", factsInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const read = readFlagContractFile(
    deps.reader,
    checked.input.snapshot,
    "--snapshot",
    // BRV-3161: a v2 snapshot, or a v1 one v0.2.x wrote.
    snapshotOutputAnyVersion,
    {
      label: "facts",
      contractName: "snapshot.output.v2 or snapshot.output.v1",
      next: "run brava-treasury snapshot --in <folder> --out <file> first"
    }
  );
  if (!read.ok) {
    return read.error;
  }
  const answer = buildFacts(asSnapshotV2(read.value));
  const checkedAnswer = checkOutput("facts", factsOutput, answer);
  if (!checkedAnswer.ok) {
    return checkedAnswer;
  }
  const failed2 = writeOut(deps.writer, checked.input.out, jsonText(answer), "facts");
  return failed2 ?? answer;
}

// src/core/risk-grade.ts
var ORDER = ["low", "medium", "high"];
function ruleResult(rule, value, limits3) {
  if (value === void 0) {
    return "unknown";
  }
  if (rule.highBelow !== void 0 && value < rule.highBelow) {
    return "high";
  }
  const within = (limit) => rule.direction === "atLeast" ? value >= limit : value <= limit;
  if (within(limits3.low)) {
    return "low";
  }
  return within(limits3.medium) ? "medium" : "high";
}
function poolGrade(rules, unknownData) {
  const missingGrade = unknownData === "high" ? "high" : "excluded";
  if (rules.length === 0) {
    return { grade: missingGrade, decidedBy: [] };
  }
  const ids = (keep) => rules.filter((rule) => keep(rule.result)).map((rule) => rule.rule);
  if (rules.some((rule) => rule.result === "unknown")) {
    return missingGrade === "high" ? { grade: "high", decidedBy: ids((result) => result === "unknown" || result === "high") } : { grade: "excluded", decidedBy: ids((result) => result === "unknown") };
  }
  const worst = rules.reduce(
    (acc, rule) => ORDER.indexOf(rule.result) > ORDER.indexOf(acc) ? rule.result : acc,
    "low"
  );
  return { grade: worst, decidedBy: ids((result) => result === worst) };
}
function gradeRow(slug, row, risk, nowMs) {
  const kind = poolKind(row);
  const rules = [];
  for (const rule of RISK_RULES) {
    const limits3 = risk.rules[rule.id];
    if (limits3 === void 0 || !ruleApplies(rule, kind)) {
      continue;
    }
    const value = kind === "unknown" && rule.appliesTo !== "all" ? void 0 : ruleInput(rule.id, row, nowMs);
    rules.push({
      rule: rule.id,
      value: value ?? null,
      low: limits3.low,
      medium: limits3.medium,
      result: ruleResult(rule, value, limits3)
    });
  }
  const { grade, decidedBy } = poolGrade(rules, risk.unknownData);
  const name = typeof row.name === "string" ? row.name : null;
  return { pool: slug, name, kind, grade, decidedBy, rules };
}
function gradePools(rows, risk, nowMs) {
  const pools = [];
  const notes = [];
  const seen = /* @__PURE__ */ new Set();
  rows.forEach((raw, index) => {
    const row = typeof raw === "object" && raw !== null && !Array.isArray(raw) ? raw : {};
    const slug = row.poolSlug;
    if (typeof slug !== "string") {
      notes.push({
        pool: `(row ${String(index)})`,
        code: "BAD_POOL",
        message: `Row ${String(index)} has no poolSlug; it was not graded.`
      });
      return;
    }
    if (seen.has(slug)) {
      notes.push({
        pool: slug,
        code: "DUPLICATE_POOL",
        message: `${slug} is listed twice; the first row was graded.`
      });
      return;
    }
    seen.add(slug);
    const graded = gradeRow(slug, row, risk, nowMs);
    pools.push(graded);
    if (graded.rules.length === 0) {
      notes.push({
        pool: slug,
        code: "NO_RULE_APPLIES",
        message: `No risk rule of the mandate applies to a ${graded.kind} pool; graded by the missing-data choice.`
      });
    }
  });
  return { pools, notes };
}

// src/use-cases/grade.ts
var LABEL = "grade";
var invalid = (message, flag, next) => makeError("INVALID_INPUT", { message, missing: [flag], next });
function readBoth(reader, files) {
  const next = "save the files first: mandate.json (mandate set) and markets.json (brava_markets)";
  const mandate = readFlagTextFile(reader, files.mandate, "--mandate", { label: LABEL, next });
  const markets = readFlagTextFile(reader, files.markets, "--markets", { label: LABEL, next });
  const absent2 = [mandate, markets].flatMap(
    (read) => !read.ok && read.error.code === "MISSING_INPUT" ? read.error.missing : []
  );
  if (absent2.length > 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${LABEL} found no file for ${absent2.join(" and ")}.`,
        missing: absent2,
        next
      })
    };
  }
  if (!mandate.ok) {
    return mandate;
  }
  if (!markets.ok) {
    return markets;
  }
  return { ok: true, mandate: mandate.text, markets: markets.text };
}
function parseJson(text2) {
  try {
    return JSON.parse(text2);
  } catch {
    return void 0;
  }
}
function readGradeMandate(text2, path3) {
  const doc = parseJson(text2);
  if (!isPlainObject(doc)) {
    return {
      ok: false,
      error: invalid(
        `${LABEL} could not read ${path3}: not a JSON mandate.`,
        "--mandate",
        `pass --mandate the mandate.json that mandate set wrote`
      )
    };
  }
  const problems = mandateProblems(doc);
  if (problems.length > 0) {
    const fields2 = [...new Set(problems.map((problem) => problem.field))];
    return {
      ok: false,
      error: invalid(
        `${path3} is not a valid mandate.v1; problems in: ${fields2.join(", ")}.`,
        "--mandate",
        `run brava-treasury mandate check --mandate ${path3} and fix the problems`
      )
    };
  }
  const fields = doc.fields;
  if (!riskRulesAreSet(fields.riskRules)) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${path3} has no risk rules, so there is nothing to grade by.`,
        missing: ["riskRules"],
        next: "run brava-treasury risk preset --name balanced, agree the rules with the client, then save them with brava-treasury mandate set"
      })
    };
  }
  return { ok: true, doc, risk: fields.riskRules };
}
function readMarkets2(text2, path3, nowMs) {
  const next = "save brava_markets again today (detail mode, include kpis, history) to this file";
  const json = parseJson(text2);
  const data = isPlainObject(json) ? json.data : void 0;
  const rows = isPlainObject(data) ? data.pools : void 0;
  if (!Array.isArray(rows)) {
    return {
      ok: false,
      error: invalid(
        `${path3} is not a saved brava_markets answer with data.pools.`,
        "--markets",
        next
      )
    };
  }
  const meta = isPlainObject(json) ? json.meta : void 0;
  const asOf = isPlainObject(meta) ? meta.asOf : void 0;
  const asOfMs = typeof asOf === "string" ? Date.parse(asOf) : NaN;
  if (typeof asOf !== "string" || !isoTime.safeParse(asOf).success || !Number.isFinite(asOfMs)) {
    return {
      ok: false,
      error: invalid(`${path3} has no meta.asOf time, so its age is unknown.`, "--markets", next)
    };
  }
  const day = (ms) => new Date(ms).toISOString().slice(0, 10);
  if (day(asOfMs) !== day(nowMs)) {
    return {
      ok: false,
      error: invalid(
        `${path3} is from ${day(asOfMs)} (UTC), not the day of --now (${day(nowMs)}).`,
        "--markets",
        next
      )
    };
  }
  return { ok: true, rows, asOf };
}
function runGrade(request2, deps) {
  const checked = checkInput(LABEL, gradeInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { mandate: mandatePath, markets: marketsPath, now, out } = checked.input;
  const nowMs = Date.parse(now);
  if (!Number.isFinite(nowMs)) {
    return invalid(
      `${LABEL} got --now ${now}, which is not a real time.`,
      "--now",
      "pass --now as an ISO time with a zone between -23:59 and +23:59, like 2026-12-15T11:00:00Z"
    );
  }
  const texts = readBoth(deps.reader, { mandate: mandatePath, markets: marketsPath });
  if (!texts.ok) {
    return texts.error;
  }
  const mandate = readGradeMandate(texts.mandate, mandatePath);
  if (!mandate.ok) {
    return mandate.error;
  }
  const markets = readMarkets2(texts.markets, marketsPath, nowMs);
  if (!markets.ok) {
    return markets.error;
  }
  const { doc, risk } = mandate;
  const { pools, notes } = gradePools(markets.rows, risk, nowMs);
  const answer = {
    schema: "grade.output.v1",
    ok: true,
    now,
    marketsAsOf: markets.asOf,
    mandate: { client: doc.client, version: doc.version, status: doc.status, hash: doc.hash },
    unknownData: risk.unknownData,
    maxHighPct: doc.fields.maxHighPct ?? null,
    pools,
    notes
  };
  const checkedAnswer = checkOutput(LABEL, gradeOutput, answer);
  if (checkedAnswer !== answer) {
    return checkedAnswer;
  }
  return writeOut(deps.writer, out, jsonText(answer), LABEL) ?? answer;
}

// src/core/journal.ts
var SUMMARY_MAX = 280;
function oneLineSummary(summary) {
  const trimmed = summary.trim();
  if (trimmed.length === 0 || trimmed.length > SUMMARY_MAX || /[\r\n]/.test(trimmed)) {
    return null;
  }
  return trimmed;
}
function journalLineText(at2, event, summary) {
  const line = {
    schema: "journal-line.v1",
    at: at2,
    type: event.type,
    summary,
    source: event.source
  };
  return `${JSON.stringify(line)}
`;
}

// src/use-cases/journal-append.ts
function runJournalAppend(request2, deps) {
  const checked = checkInput("journal-append", journalAppendInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { journal, event: eventPath, now } = checked.input;
  const read = deps.json.read(eventPath);
  if (!read.ok && read.problem === "missing") {
    return makeError("MISSING_INPUT", {
      message: `No event file at ${eventPath}.`,
      missing: ["--event"],
      next: "write the event as a journal-event.v1 file at that path, then run journal append again"
    });
  }
  if (!read.ok && read.problem === "unreadable") {
    return makeError("INVALID_INPUT", {
      message: `The event file at ${eventPath} exists but cannot be read.`,
      missing: ["--event"],
      next: "make the event file readable by this tool, then run journal append again"
    });
  }
  const parsed = read.ok ? journalEventV1.safeParse(read.value) : void 0;
  if (!parsed || !parsed.success) {
    return makeError("INVALID_INPUT", {
      message: `${eventPath} is not a journal-event.v1 file.`,
      missing: ["--event"],
      next: "write the event file again as the team protocol shows (schema, type, summary, source)"
    });
  }
  const summary = oneLineSummary(parsed.data.summary);
  if (summary === null) {
    return makeError("INVALID_INPUT", {
      message: `The summary must be one line of 1 to ${SUMMARY_MAX} characters.`,
      missing: ["--event"],
      next: "rewrite the summary as one short line"
    });
  }
  if (!deps.journal.append(journal, journalLineText(now, parsed.data, summary))) {
    return makeError("INVALID_INPUT", {
      message: `journal append could not write ${journal}.`,
      missing: ["--journal"],
      next: "pass --journal a path in a folder that exists"
    });
  }
  return checkOutput("journal-append", journalAppendOutput, {
    schema: "journal-append.output.v1",
    ok: true,
    entry: { at: now, type: parsed.data.type, summary },
    written: journal
  });
}

// src/contracts/brava-coins.ts
var coinsAnswer = external_exports.object({
  data: external_exports.object({
    facets: external_exports.object({
      asset: external_exports.record(external_exports.string(), external_exports.number().int().min(0)).refine((asset) => Object.keys(asset).length > 0, "no coin")
    })
  })
});

// src/core/brava-coins.ts
function coinListProblem(allowedAssets, bravaCoins) {
  if (!Array.isArray(allowedAssets) || !allowedAssets.every((c) => typeof c === "string")) {
    return void 0;
  }
  if (isAnyAsset(allowedAssets)) {
    return void 0;
  }
  const missing = allowedAssets.filter((coin) => !includesNoCase(bravaCoins, coin));
  if (missing.length === 0) {
    return void 0;
  }
  const names = missing.map((coin) => `"${coin}"`).join(", ");
  return {
    field: "allowedAssets",
    code: "NOT_A_BRAVA_COIN",
    message: `${names} ${missing.length === 1 ? "is not a coin" : "are not coins"} Brava has, so no pool would match. Brava's coins: ${bravaCoins.join(", ")}. Pick each coin from that list, written exactly as Brava gives it.`
  };
}
function coinCapProblem(allowedAssets, maxPerAssetPct, bravaCoins) {
  if (!Array.isArray(allowedAssets) || !isAnyAsset(allowedAssets) || typeof maxPerAssetPct !== "object" || maxPerAssetPct === null || Array.isArray(maxPerAssetPct)) {
    return void 0;
  }
  const missing = Object.keys(maxPerAssetPct).filter((coin) => !includesNoCase(bravaCoins, coin));
  if (missing.length === 0) {
    return void 0;
  }
  const names = missing.map((coin) => `"${coin}"`).join(", ");
  return {
    field: "maxPerAssetPct",
    code: "NOT_A_BRAVA_COIN",
    message: `${names} ${missing.length === 1 ? "is not a coin" : "are not coins"} Brava has, so no pool would match. Brava's coins: ${bravaCoins.join(", ")}. Pick each coin from that list, written exactly as Brava gives it.`
  };
}

// src/core/feasibility.ts
function poolsOf(fields, marketsJson, nowMs) {
  const pools = readMarkets(marketsJson).pools;
  if (!riskRulesAreSet(fields.riskRules)) {
    return pools;
  }
  const data = marketsJson.data;
  const rows = Array.isArray(data?.pools) ? data.pools : [];
  const graded = gradePools(rows, fields.riskRules, nowMs);
  const ambiguous = new Set(
    graded.notes.filter((note) => note.code === "DUPLICATE_POOL").map((note) => note.pool)
  );
  const grades2 = new Map(
    graded.pools.filter((pool) => !ambiguous.has(pool.pool)).map((pool) => [pool.pool, pool.grade])
  );
  return pools.map((pool) => {
    const grade = grades2.get(pool.pool);
    return grade === void 0 ? pool : { ...pool, grade };
  });
}
function evaluate(fields, pools) {
  const policy = toPolicy(fields);
  const { eligible } = eligiblePools(policy, poolsAtPolicyWindow(policy, pools));
  return {
    placed: placesAllAsWritten(policy, eligible),
    eligible: eligible.length,
    // Lazy: the search for blocking limits reads only `placed`, so it never pays for this.
    keepsRoom: () => keepsRoom(policy, eligible)
  };
}
function lowestUp(from, to, works) {
  if (to <= from || !works(to)) {
    return void 0;
  }
  let lo = from;
  let hi = to;
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (works(mid)) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  return hi;
}
function highestDown(from, to, works) {
  if (to >= from || !works(to)) {
    return void 0;
  }
  let lo = to;
  let hi = from;
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (works(mid)) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return lo;
}
var lowerKeys = (map, pct) => Object.fromEntries(Object.entries(map).map(([key, own]) => [key, Math.min(own, pct)]));
var everyKey = (map, pct) => Object.fromEntries(Object.keys(map).map((key) => [key, pct]));
function blockingLimits(fields, pools) {
  const places = (changed) => evaluate({ ...fields, ...changed }, pools).placed;
  const blocking = [];
  const add = (field, value, wouldWork) => {
    if (wouldWork !== void 0) {
      blocking.push({ field, key: null, value, wouldWork });
    }
  };
  for (const field of ["minPoolTvlUsd", "minWithdrawableUsd"]) {
    const value = fields[field];
    if (typeof value === "number" && value > 0) {
      const found = highestDown(Math.ceil(value), 0, (usd2) => places({ [field]: usd2 }));
      add(field, value, found);
    }
  }
  const { minApyPct } = fields;
  if (typeof minApyPct === "number") {
    const found = highestDown(
      Math.ceil(minApyPct * 100 - 1e-9),
      1,
      (h) => places({ minApyPct: h / 100 })
    );
    add("minApyPct", minApyPct, found === void 0 ? void 0 : found / 100);
  }
  const { minPoolAgeDays } = fields;
  if (typeof minPoolAgeDays === "number" && minPoolAgeDays > 0) {
    const found = highestDown(minPoolAgeDays, 0, (days) => places({ minPoolAgeDays: days }));
    add("minPoolAgeDays", minPoolAgeDays, found);
  }
  const floors = fields.minApyPctByChain;
  if (floors && Object.keys(floors).length > 0) {
    const value = Math.max(...Object.values(floors));
    const found = highestDown(
      Math.ceil(value * 100 - 1e-9),
      1,
      (h) => places({ minApyPctByChain: lowerKeys(floors, h / 100) })
    );
    add("minApyPctByChain", value, found === void 0 ? void 0 : found / 100);
  }
  for (const field of ["maxPerPoolPct", "maxPerProtocolPct"]) {
    const value = fields[field];
    if (typeof value !== "number") {
      continue;
    }
    const found = lowestUp(capHundredths(value), FULL, (h) => places({ [field]: h / 100 }));
    add(field, value, found === void 0 ? void 0 : found / 100);
  }
  for (const field of ["maxPerChainPct", "maxPerAssetPct"]) {
    const map = fields[field];
    if (map && Object.keys(map).length > 0) {
      const value = Math.max(...Object.values(map));
      const found = lowestUp(0, FULL, (h) => places({ [field]: everyKey(map, h / 100) }));
      add(field, value, found === void 0 ? void 0 : found / 100);
    }
  }
  const curatorCap = fields.maxPerCuratorPct;
  if (typeof curatorCap === "number") {
    const found = lowestUp(
      capHundredths(curatorCap),
      FULL,
      (h) => places({ maxPerCuratorPct: h / 100 })
    );
    add("maxPerCuratorPct", curatorCap, found === void 0 ? void 0 : found / 100);
  } else if (curatorCap && Object.keys(curatorCap).length > 0) {
    const value = Math.max(...Object.values(curatorCap));
    const found = lowestUp(
      0,
      FULL,
      (h) => places({ maxPerCuratorPct: everyKey(curatorCap, h / 100) })
    );
    add("maxPerCuratorPct", value, found === void 0 ? void 0 : found / 100);
  }
  if (riskRulesAreSet(fields.riskRules)) {
    const { maxHighPct, minLowPct } = fields;
    if (typeof maxHighPct === "number") {
      const found = lowestUp(
        capHundredths(maxHighPct),
        FULL,
        (h) => places({ maxHighPct: h / 100 })
      );
      add("maxHighPct", maxHighPct, found === void 0 ? void 0 : found / 100);
    }
    if (typeof minLowPct === "number" && minLowPct > 0) {
      const found = highestDown(
        Math.ceil(minLowPct * 100 - 1e-9),
        0,
        (h) => places({ minLowPct: h / 100 })
      );
      add("minLowPct", minLowPct, found === void 0 ? void 0 : found / 100);
    }
  }
  return blocking;
}
function feasibility(fields, marketsJson, nowMs) {
  const pools = poolsOf(fields, marketsJson, nowMs);
  const current = evaluate(fields, pools);
  return {
    placed: current.placed,
    eligiblePools: current.eligible,
    blocking: current.placed ? [] : blockingLimits(fields, pools),
    noRoom: current.placed && !current.keepsRoom()
  };
}

// src/core/mandate-warnings.ts
var MOVE_COST_FIELDS = [
  { id: "maxPaybackDays", unit: "days", gains: " when that move gains yield" },
  { id: "maxMoveCostPct", unit: "%", gains: "" }
];
function mandateWarnings(fields) {
  const warnings = [];
  for (const { id, unit, gains } of MOVE_COST_FIELDS) {
    const value = fields[id];
    const field = catalogField(id);
    if (typeof value !== "number" || field === void 0 || fieldRule(field, value) !== void 0) {
      continue;
    }
    const label = field.label;
    const shown2 = unit === "%" ? `${String(value)}%` : `${String(value)} days`;
    warnings.push({
      field: id,
      code: "MOVE_COST_NOT_QUOTED",
      message: `${label} is set (${shown2}), but Brava does not quote what a move costs yet. While it is set, the team does not move the money for a better yield, nor back inside a broken cap, High limit or Low floor${gains}; only a forbidden holding still moves, when the policy says a broken limit forces a move. To let the team move, ask to remove this limit and any other move-cost limit.`
    });
  }
  return warnings;
}

// src/use-cases/shared/path-files.ts
function readPathContractFile(reader, path3, contract, schemaName, name = path3) {
  const text2 = reader.readText(path3);
  if (text2 === void 0) {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `${path3} does not exist.`,
        missing: [name],
        next: `check the path ${path3}`
      })
    };
  }
  const invalid3 = (why) => ({
    ok: false,
    error: makeError("INVALID_INPUT", {
      message: `${path3} ${why}.`,
      missing: [name],
      next: `fix ${path3} so it is a valid ${schemaName} file`
    })
  });
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return invalid3("is not JSON");
  }
  const parsed = contract.safeParse(json);
  if (!parsed.success) {
    return invalid3(
      `does not match its contract: ${parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`).join("; ")}`
    );
  }
  return { ok: true, value: parsed.data, raw: json };
}
function rawKeys(raw) {
  return typeof raw === "object" && raw !== null && !Array.isArray(raw) ? Object.keys(raw) : [];
}
function invalidInput(message, missing, next) {
  return makeError("INVALID_INPUT", { message, missing, next });
}
function unknownFieldsError(ids, where, next, missing) {
  const unknown = unknownFieldIds(ids);
  if (unknown.length === 0) {
    return void 0;
  }
  return invalidInput(
    `${where} has fields that are not in the mandate catalog: ${unknown.join(", ")}.`,
    missing ?? unknown,
    next
  );
}

// src/use-cases/mandate-check.ts
var LABEL2 = "mandate check";
var MARKETS_NEXT = "save the brava_markets answer (detail mode) to a file, exactly as Brava returned it, and pass it as --markets";
var COINS_NEXT = 'save the answer of brava_markets {"facets": ["asset"], "limit": 1} to a file, exactly as Brava returned it, and pass it as --coins';
function readSavedAnswer(reader, path3, flag, next, shape) {
  const read = readFlagTextFile(reader, path3, flag, { label: LABEL2, next });
  if (!read.ok) {
    return read;
  }
  const invalid3 = (reason) => ({
    ok: false,
    error: makeError("INVALID_INPUT", {
      message: `${LABEL2} could not read ${path3}: ${reason}.`,
      missing: [flag],
      next
    })
  });
  let json;
  try {
    json = JSON.parse(read.text);
  } catch {
    return invalid3("not JSON");
  }
  const problem = savedAnswerProblem(json);
  if (problem !== void 0) {
    return invalid3(problem);
  }
  const shaped = shape(json);
  return shaped.ok ? { ok: true, json, value: shaped.value } : invalid3(shaped.reason);
}
function readMarketsAnswer(reader, path3) {
  return readSavedAnswer(reader, path3, "--markets", MARKETS_NEXT, (json) => {
    const { data, meta } = json;
    return Array.isArray(data.pools) ? { ok: true, value: Date.parse(meta.asOf) } : { ok: false, reason: "no data.pools list" };
  });
}
function readCoinsAnswer(reader, path3) {
  return readSavedAnswer(reader, path3, "--coins", COINS_NEXT, (json) => {
    const parsed = coinsAnswer.safeParse(json);
    return parsed.success ? { ok: true, value: Object.keys(parsed.data.data.facets.asset) } : {
      ok: false,
      reason: "no data.facets.asset object of pool counts, or an empty one"
    };
  });
}
function runMandateCheck(request2, deps) {
  const checked = checkInput(LABEL2, mandateCheckInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const read = readPathContractFile(deps.mandates, checked.input.mandate, anyObject, "mandate.v1");
  if (!read.ok) {
    return read.error;
  }
  const marketsPath = checked.input.markets;
  const markets = marketsPath === void 0 ? void 0 : readMarketsAnswer(deps.reader, marketsPath);
  if (markets !== void 0 && !markets.ok) {
    return markets.error;
  }
  const coinsPath = checked.input.coins;
  const coins = coinsPath === void 0 ? void 0 : readCoinsAnswer(deps.reader, coinsPath);
  if (coins !== void 0 && !coins.ok) {
    return coins.error;
  }
  const raw = read.raw;
  const problems = mandateProblems(raw);
  const fields = raw.fields;
  if (coins !== void 0 && isPlainObject(fields) && !problems.some((problem) => problem.field === "allowedAssets")) {
    const coinProblem = coinListProblem(fields.allowedAssets, coins.value);
    if (coinProblem !== void 0) {
      problems.push(coinProblem);
    }
  }
  if (coins !== void 0 && isPlainObject(fields) && !problems.some((problem) => problem.field === "maxPerAssetPct")) {
    const capProblem = coinCapProblem(fields.allowedAssets, fields.maxPerAssetPct, coins.value);
    if (capProblem !== void 0) {
      problems.push(capProblem);
    }
  }
  const makesPolicy = isPlainObject(fields) && fieldProblems(fields).length === 0;
  if (markets !== void 0 && makesPolicy) {
    const { universe } = toPolicy(fields);
    const inPlay = readMarkets(markets.json).pools.filter(
      (pool) => assetAllowed(universe.assets ?? [], pool.asset) && includesNoCase(universe.chains ?? [], pool.chain) && !protocolBanned(universe.bannedProtocols ?? [], pool.protocol)
    );
    const doubted = doubtedVaults(universe.curatorBanWords ?? [], inPlay, universe.bannedCurators);
    if (doubted.length > 0) {
      const list = doubted.map(
        (v) => `${v.name} (${v.pool}, curator ${v.curator}, named after the banned "${v.word}")`
      ).join("; ");
      return makeError("INVALID_INPUT", {
        message: `${LABEL2} cannot tell whether a banned company curates these vaults, because the market answer gives no curator name: ${list}. A ban covers the vaults that company curates, so these get no new money while in doubt.`,
        missing: ["--markets"],
        next: "ask the client whether that company curates each vault: if yes, add the curator with that address to the banned curators (mandate set) and run mandate check --markets again; if no, the vault stays out of every decision while Brava does not name its curator, so run mandate check without --markets to check the policy alone"
      });
    }
  }
  const warnings = isPlainObject(fields) ? mandateWarnings(fields) : [];
  return checkOutput(LABEL2, mandateCheckOutput, {
    schema: "mandate-check.output.v3",
    ok: true,
    valid: problems.length === 0,
    problems,
    ...warnings.length > 0 ? { warnings } : {},
    ...markets !== void 0 && makesPolicy ? { feasibility: feasibility(fields, markets.json, markets.value) } : {}
  });
}

// src/core/mandate-interview.ts
var MAX_QUESTIONS = 1;
function answeredDependency(field, state) {
  if (field.dependsOn === null) {
    return void 0;
  }
  const dependency = catalogField(field.dependsOn);
  const given = state.fields[field.dependsOn];
  if (dependency === void 0 || given?.state !== "answered") {
    return void 0;
  }
  if (given.value === void 0 || fieldRule(dependency, given.value) !== void 0) {
    return void 0;
  }
  return Array.isArray(given.value) ? given.value : void 0;
}
function riskShareGate(field, state) {
  const dependency = field.dependsOn === null ? void 0 : catalogField(field.dependsOn);
  const given = field.dependsOn === null ? void 0 : state.fields[field.dependsOn];
  if (dependency === void 0 || given === void 0) {
    return { kind: "waiting" };
  }
  if (given.state === "skipped") {
    return { kind: "notApplicable" };
  }
  if (given.state !== "answered" || given.value === void 0) {
    return { kind: "waiting" };
  }
  if (given.value === null || isEmptyRiskRules(given.value)) {
    return { kind: "notApplicable" };
  }
  return fieldRule(dependency, given.value) === void 0 ? void 0 : { kind: "waiting" };
}
function answeredVerdict(field, given, allowed) {
  const broken = given.value === void 0 ? { message: "the answer has no value yet." } : fieldRule(field, given.value, allowed);
  if (broken === void 0) {
    return { kind: "done" };
  }
  return {
    kind: "ask",
    tier: 0,
    question: `${field.question} The answer so far does not fit: ${broken.message}`
  };
}
function verdictOf(field, state) {
  let allowed = [];
  if (field.type === "capMap") {
    const dependency = answeredDependency(field, state);
    if (dependency === void 0) {
      return { kind: "waiting" };
    }
    const anyCoin = dependency.length === 1 && dependency[0] === ANY_ASSET;
    if (dependency.length < 2 && !anyCoin) {
      return { kind: "notApplicable" };
    }
    allowed = dependency.filter((item) => typeof item === "string");
  }
  if (field.type === "floorMap" && state.fields[field.id]?.state === "answered") {
    const dependency = answeredDependency(field, state);
    if (dependency === void 0) {
      return { kind: "waiting" };
    }
    allowed = dependency.filter((item) => typeof item === "string");
  }
  if (RISK_SHARE_TYPES.includes(field.type)) {
    const gate = riskShareGate(field, state);
    if (gate !== void 0) {
      return gate;
    }
  }
  const given = state.fields[field.id] ?? { state: "empty" };
  if (given.state === "answered") {
    return answeredVerdict(field, given, allowed);
  }
  if (field.asked === false) {
    return { kind: "done" };
  }
  if (field.onRequest === true) {
    return { kind: "done" };
  }
  if (given.state === "vague") {
    const question = given.words === void 0 ? field.question : `${field.question} You said: "${given.words}".`;
    return { kind: "ask", tier: 1, question };
  }
  if (given.state === "skipped" && !field.required) {
    return { kind: "done" };
  }
  return { kind: "ask", tier: field.required ? 2 : 3, question: field.question };
}
function explanationOf(field) {
  const tail = field.checked === "checked" ? "This answer is checked." : "This answer is a note only, not checked.";
  return `${field.explanation} ${tail}`;
}
function interviewProgress(state) {
  const asked = [];
  const waiting = [];
  for (const field of CATALOG_FIELDS) {
    const verdict2 = verdictOf(field, state);
    if (verdict2.kind === "waiting") {
      waiting.push(field.id);
    }
    if (verdict2.kind === "ask") {
      asked.push({
        field: field.id,
        question: verdict2.question,
        explanation: explanationOf(field),
        tier: verdict2.tier
      });
    }
  }
  const ordered = asked.map((item, index) => ({ item, index })).sort((a, b) => a.item.tier - b.item.tier || a.index - b.index).map(({ item }) => ({
    field: item.field,
    question: item.question,
    explanation: item.explanation
  }));
  return { asked: ordered, waiting };
}
function nextInterviewQuestions(state) {
  const { asked, waiting } = interviewProgress(state);
  return {
    done: asked.length === 0 && waiting.length === 0,
    questions: asked.slice(0, MAX_QUESTIONS)
  };
}
function fieldsFromInterview(state) {
  const fields = {};
  for (const field of CATALOG_FIELDS) {
    const given = state.fields[field.id];
    const notApplicable = verdictOf(field, state).kind === "notApplicable";
    const value = !notApplicable && given?.state === "answered" ? given.value : void 0;
    const emptyFloors = field.type === "floorMap" && typeof value === "object" && value !== null && !Array.isArray(value) && Object.keys(value).length === 0;
    fields[field.id] = value === void 0 || value === null || emptyFloors ? emptyValue(field) : value;
  }
  return fields;
}

// src/use-cases/mandate-next.ts
function runMandateNext(request2, deps) {
  const checked = checkInput("mandate next", mandateNextInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const path3 = checked.input.state;
  const read = readPathContractFile(
    deps.mandates,
    path3,
    mandateInterviewV1,
    "mandate-interview.v1"
  );
  if (!read.ok) {
    return read.error;
  }
  const unknown = unknownFieldsError(
    rawKeys(read.raw.fields),
    path3,
    `remove or rename them in ${path3}; the fields are in data/mandate-catalog.json`
  );
  if (unknown !== void 0) {
    return unknown;
  }
  const step = nextInterviewQuestions(read.value);
  return checkOutput("mandate next", mandateNextOutput, {
    schema: "mandate-next.output.v1",
    ok: true,
    ...step
  });
}

// data/mandate-profiles.json
var mandate_profiles_default = {
  schema: "mandate-profiles.v1",
  status: "approved",
  note: "Approved by Rafael on 16 Dec 2026 (BRV-3196): example starting values, adjusted on client feedback.",
  notice: "Example starting values, the same for every client. Not advice: confirm or change each value.",
  profiles: [
    {
      name: "conservative",
      label: "Conservative example",
      fields: {
        maxPerPoolPct: 20,
        maxPerProtocolPct: 40,
        minPoolTvlUsd: 5e7,
        minWithdrawableUsd: 1e6,
        minNetGainPp: 0.5,
        yieldWindow: "30d",
        minDaysBetweenMoves: 14,
        breachForcesMove: true
      }
    },
    {
      name: "balanced",
      label: "Balanced example",
      fields: {
        maxPerPoolPct: 30,
        maxPerProtocolPct: 50,
        minPoolTvlUsd: 1e7,
        minWithdrawableUsd: 25e4,
        minNetGainPp: 0.3,
        yieldWindow: "30d",
        minDaysBetweenMoves: 7,
        breachForcesMove: true
      }
    }
  ]
};

// src/core/mandate-profiles.ts
function loadProfiles(json) {
  const parsed = mandateProfilesV1.safeParse(json);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(
      `The mandate profiles are not a valid mandate-profiles.v1: ${issues.join("; ")}`
    );
  }
  return parsed.data;
}
var MANDATE_PROFILES = loadProfiles(mandate_profiles_default);

// src/use-cases/mandate-profiles.ts
function runMandateProfiles(request2, _deps) {
  const checked = checkInput("mandate profiles", mandateProfilesInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  return checkOutput("mandate profiles", mandateProfilesOutput, {
    schema: "mandate-profiles.output.v1",
    ok: true,
    status: MANDATE_PROFILES.status,
    notice: MANDATE_PROFILES.notice,
    profiles: MANDATE_PROFILES.profiles
  });
}

// data/mandate-situations.json
var mandate_situations_default = {
  schema: "mandate-situations.v1",
  status: "approved",
  note: "Approved by Rafael on 16 Dec 2026 (BRV-3196): example starting values, adjusted on client feedback.",
  notice: "The same questions and table for every client. They pick an example starting profile, not advice: confirm or change each value.",
  start: {
    question: "How would you like to set your policy?",
    options: [
      {
        id: "situations",
        text: "Answer a few everyday questions and start from an example profile"
      },
      {
        id: "everyValue",
        text: "Fill in every value myself, one question at a time"
      }
    ]
  },
  questions: [
    {
      id: "moveForLittle",
      question: "A pool pays a little more than where the money is now. Would you move for a small gain?",
      options: [
        {
          id: "yes",
          text: "Yes, a little more yield is worth a move"
        },
        {
          id: "no",
          text: "No, only for a clearly bigger gain"
        }
      ]
    },
    {
      id: "cashNeed",
      question: "If you needed a large part of the money back at short notice, how quickly must it come out?",
      options: [
        {
          id: "sameDay",
          text: "The same day"
        },
        {
          id: "canWait",
          text: "I can wait a few days"
        }
      ]
    },
    {
      id: "moveOften",
      question: "How often are you happy to look at and sign a move?",
      options: [
        {
          id: "weekly",
          text: "Every week, if it helps"
        },
        {
          id: "rarely",
          text: "Every two weeks or less often"
        }
      ]
    },
    {
      id: "poolSize",
      question: "A newer, smaller pool pays more than a large, well-known one. Would you put some money in it?",
      options: [
        {
          id: "someSmaller",
          text: "Yes, some money in smaller pools is fine"
        },
        {
          id: "largeOnly",
          text: "No, only large, well-known pools"
        }
      ]
    }
  ],
  table: [
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "sameDay",
        moveOften: "weekly",
        poolSize: "someSmaller"
      },
      profile: "balanced"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "sameDay",
        moveOften: "weekly",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "sameDay",
        moveOften: "rarely",
        poolSize: "someSmaller"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "sameDay",
        moveOften: "rarely",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "canWait",
        moveOften: "weekly",
        poolSize: "someSmaller"
      },
      profile: "balanced"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "canWait",
        moveOften: "weekly",
        poolSize: "largeOnly"
      },
      profile: "balanced"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "canWait",
        moveOften: "rarely",
        poolSize: "someSmaller"
      },
      profile: "balanced"
    },
    {
      answers: {
        moveForLittle: "yes",
        cashNeed: "canWait",
        moveOften: "rarely",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "sameDay",
        moveOften: "weekly",
        poolSize: "someSmaller"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "sameDay",
        moveOften: "weekly",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "sameDay",
        moveOften: "rarely",
        poolSize: "someSmaller"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "sameDay",
        moveOften: "rarely",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "canWait",
        moveOften: "weekly",
        poolSize: "someSmaller"
      },
      profile: "balanced"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "canWait",
        moveOften: "weekly",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "canWait",
        moveOften: "rarely",
        poolSize: "someSmaller"
      },
      profile: "conservative"
    },
    {
      answers: {
        moveForLittle: "no",
        cashNeed: "canWait",
        moveOften: "rarely",
        poolSize: "largeOnly"
      },
      profile: "conservative"
    }
  ]
};

// src/core/mandate-render.ts
function optionLabel(field, value) {
  return field?.options?.find((option) => option.value === value)?.label ?? value;
}
function usd(value) {
  const [whole = "", decimals] = String(value).split(".");
  const grouped2 = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `$${decimals === void 0 ? grouped2 : `${grouped2}.${decimals}`}`;
}
function capMapText(field, caps, fields) {
  const dependency = field.dependsOn === null ? void 0 : catalogField(field.dependsOn);
  const listed = field.dependsOn === null ? [] : fields[field.dependsOn];
  const order = listed.length === 1 && listed[0] === ANY_ASSET ? Object.keys(caps) : listed;
  const capOf2 = (key) => {
    const found = Object.keys(caps).find((name) => foldCase(name) === foldCase(key));
    return found === void 0 ? void 0 : caps[found];
  };
  const parts = order.flatMap((key) => {
    const cap = capOf2(key);
    return cap === void 0 ? [] : [`${optionLabel(dependency, key)} ${String(cap)}%`];
  });
  return parts.length === 0 ? "no limit" : parts.join(", ");
}
function curatorCapText(value) {
  if (typeof value === "number") {
    return `${String(value)}% for every curator (counted per curator address)`;
  }
  return `${Object.entries(value).map(([address, pct]) => `${address} ${String(pct)}%`).join(", ")} (counted per curator address)`;
}
var listOrNone = (items, sep) => items.length === 0 ? "none" : items.join(sep);
function valueText(field, value, fields) {
  const singleNumber = field.type === "usd" || field.type === "pct" || field.type === "pp" || field.type === "days";
  if (singleNumber && (value === null || value === void 0)) {
    return field.id === "breachTolerancePp" ? `${String(HEADROOM_PP)} percentage points (the default)` : "no limit";
  }
  switch (field.type) {
    case "assetList": {
      const coins = value;
      return coins.length === 1 && coins[0] === ANY_ASSET ? "any coin Brava lists, new ones included" : listOrNone(coins, ", ");
    }
    case "textList":
    case "noteList":
      return listOrNone(value, ", ");
    case "chainList":
      return listOrNone(
        value.map((item) => optionLabel(field, item)),
        ", "
      );
    case "curatorList":
      return listOrNone(
        value.map(
          (curator) => `${curator.name} (${curator.address ?? "no address given: checked by name"})`
        ),
        "; "
      );
    case "usd":
      return usd(value);
    case "pct":
      return `${String(value)}%`;
    // BRV-3161: a lowest yield per network (floorMap) reads like a cap per network.
    case "capMap":
    case "floorMap":
      return capMapText(field, value, fields);
    case "curatorCap":
      return curatorCapText(value);
    case "pp":
      return `${String(value)} percentage points`;
    case "window":
      return optionLabel(field, value);
    case "days":
      return String(value);
    case "boolean":
      return value === true ? "yes" : "no";
    case "highCap":
      return value === null ? "no limit" : `${String(value)}%`;
    case "lowFloor":
      return value === null || value === void 0 ? "no floor" : `${String(value)}%`;
    case "riskRules":
      throw new Error(`${field.id} is read back by riskRulesLines, not as one value.`);
  }
}
function limitText(rule, limit) {
  if (rule.unit === "usd") {
    return usd(limit);
  }
  if (rule.unit === "pp") {
    return `${String(limit)} ${limit === 1 ? "point" : "points"}`;
  }
  return rule.unit === "pct" ? `${String(limit)}%` : String(limit);
}
function ruleLine(rule, limits3) {
  const word = rule.direction === "atLeast" ? "from" : "up to";
  return `- ${rule.label}: Low ${word} ${limitText(rule, limits3.low)}, Medium ${word} ${limitText(rule, limits3.medium)}, else High.`;
}
function sameRules(a, b) {
  return RISK_RULES.every(({ id }) => {
    const left = a[id];
    const right = b[id];
    if (left === void 0 || right === void 0) {
      return left === right;
    }
    return left.low === right.low && left.medium === right.medium;
  });
}
var EXAMPLE_NOTICE = "an example, not advice";
function originText(value) {
  if (value.preset === null) {
    return "custom";
  }
  const preset = riskPreset(value.preset);
  if (preset === void 0) {
    return `custom, started from the ${value.preset} preset`;
  }
  if (preset.unknownData !== value.unknownData || !sameRules(preset.rules, value.rules)) {
    return `custom, started from the ${value.preset} preset, ${EXAMPLE_NOTICE}`;
  }
  return `from the ${preset.name} preset, ${EXAMPLE_NOTICE}`;
}
function riskRulesLines(field, value) {
  if (value === void 0 || value === null || isEmptyRiskRules(value)) {
    return [`${field.label} (checked): none.`];
  }
  const rules = value;
  const missing = rules.unknownData === "high" ? "the pool counts as High" : "the pool gets no money";
  const lines = RISK_RULES.flatMap((rule) => {
    const limits3 = rules.rules[rule.id];
    return limits3 === void 0 ? [] : [ruleLine(rule, limits3)];
  });
  const label = labelOf(field).replace(/\)$/, "");
  return [`${label}; ${originText(rules)}; missing data: ${missing}):`, ...lines];
}
function labelOf(field) {
  return field.checked === "recorded" ? `${field.label} (note only, not checked)` : `${field.label} (checked)`;
}
function notesLines(field, notes) {
  if (notes.length === 0) {
    return [`${labelOf(field)}: none.`];
  }
  return [`${labelOf(field)}:`, ...notes.map((note) => `- ${note}`)];
}
function isUnset(value) {
  if (value === void 0 || value === null) {
    return true;
  }
  return typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0;
}
var ON_REQUEST_ORDER = [
  "maxPerCuratorPct",
  "minApyPctByChain",
  "minPoolAgeDays"
];
function onRequestUnset(field, value) {
  return field.onRequest === true && isUnset(value);
}
function onRequestLines(fields) {
  const unset = CATALOG_FIELDS.filter((field) => onRequestUnset(field, fields[field.id])).sort(
    (a, b) => ON_REQUEST_ORDER.indexOf(a.id) - ON_REQUEST_ORDER.indexOf(b.id)
  );
  if (unset.length === 0) {
    return [];
  }
  return [
    `Rules set only on request (checked when set; not asked in the interview): ${unset.map((field) => field.label).join(", ")}.`
  ];
}
function pushField(lines, field, value, fields) {
  if (field.type === "noteList") {
    lines.push(...notesLines(field, value ?? []));
  } else if (field.type === "riskRules") {
    lines.push(...riskRulesLines(field, value));
  } else {
    lines.push(`${labelOf(field)}: ${valueText(field, value ?? emptyValue(field), fields)}.`);
  }
}
function renderMandate(doc) {
  const confirmed = doc.confirmedBy === null ? "Not confirmed yet." : `Confirmed by ${doc.confirmedBy} on ${doc.confirmedAt ?? ""}.`;
  const lines = [
    `Mandate for ${doc.client}, version ${String(doc.version)} (${doc.status}).`,
    confirmed,
    `Reason: ${doc.reason}`,
    `Hash: ${doc.hash}`,
    ""
  ];
  const lastOnRequest = CATALOG_FIELDS.filter((field) => field.onRequest === true).at(-1)?.id;
  for (const field of CATALOG_FIELDS) {
    const value = doc.fields[field.id];
    if (!onRequestUnset(field, value)) {
      pushField(lines, field, value, doc.fields);
    }
    if (field.id === lastOnRequest) {
      lines.push(...onRequestLines(doc.fields));
    }
  }
  return lines.join("\n");
}

// src/core/mandate-situations.ts
function loadSituations(json, profiles) {
  const parsed = mandateSituationsV1.safeParse(json);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(
      `The mandate situations are not a valid mandate-situations.v1: ${issues.join("; ")}`
    );
  }
  const file = parsed.data;
  const problems = [];
  const repeated = (ids) => ids.filter((id, i) => ids.indexOf(id) !== i);
  for (const id of new Set(repeated(file.questions.map((q) => q.id)))) {
    problems.push(`question id ${id} is repeated`);
  }
  for (const question of file.questions) {
    for (const id of new Set(repeated(question.options.map((o) => o.id)))) {
      problems.push(`choice id ${id} is repeated in question ${question.id}`);
    }
  }
  const startIds = file.start.options.map((o) => o.id);
  for (const id of new Set(repeated(startIds))) {
    problems.push(`start option id ${id} is repeated`);
  }
  const profileNames = profiles.profiles.map((p) => p.name);
  const seen = /* @__PURE__ */ new Set();
  file.table.forEach((row, index) => {
    const where = `table row ${String(index + 1)}`;
    let known = true;
    for (const id of Object.keys(row.answers)) {
      if (!file.questions.some((q) => q.id === id)) {
        problems.push(`${where} names the unknown question ${id}`);
        known = false;
      }
    }
    const parts = [];
    for (const question of file.questions) {
      const choice2 = row.answers[question.id];
      if (choice2 === void 0) {
        problems.push(`${where} has no answer for question ${question.id}`);
        known = false;
      } else if (!question.options.some((o) => o.id === choice2)) {
        problems.push(`${where} names the unknown choice ${choice2} for question ${question.id}`);
        known = false;
      } else {
        parts.push(`${question.id}=${choice2}`);
      }
    }
    if (!profileNames.includes(row.profile)) {
      problems.push(`${where} names the unknown profile ${row.profile}`);
    }
    if (known) {
      const key = parts.join(", ");
      if (seen.has(key)) {
        problems.push(`the combination ${key} is repeated`);
      }
      seen.add(key);
    }
  });
  let total = 1;
  for (const question of file.questions) {
    total *= new Set(question.options.map((o) => o.id)).size;
  }
  if (seen.size < total) {
    const combos = file.questions.reduce(
      (acc, question) => acc.flatMap(
        (parts) => [...new Set(question.options.map((o) => o.id))].map((id) => [
          ...parts,
          `${question.id}=${id}`
        ])
      ),
      [[]]
    );
    for (const parts of combos) {
      if (!seen.has(parts.join(", "))) {
        problems.push(`the combination ${parts.join(", ")} is missing from the table`);
      }
    }
  }
  if (problems.length > 0) {
    throw new Error(`The mandate situations are not valid: ${problems.join("; ")}`);
  }
  return file;
}
var SITUATIONS = loadSituations(mandate_situations_default, MANDATE_PROFILES);
function pickProfile(situations, profiles, answers) {
  const problems = [];
  for (const question of situations.questions) {
    const choice2 = answers[question.id];
    if (choice2 === void 0) {
      problems.push(`question ${question.id} has no answer`);
    } else if (!question.options.some((o) => o.id === choice2)) {
      problems.push(`${choice2} is not a choice of question ${question.id}`);
    }
  }
  for (const id of Object.keys(answers)) {
    if (!situations.questions.some((q) => q.id === id)) {
      problems.push(`${id} is not a question`);
    }
  }
  if (problems.length > 0) {
    return { ok: false, problems };
  }
  const row = situations.table.find(
    (r) => situations.questions.every((q) => r.answers[q.id] === answers[q.id])
  );
  const profile = profiles.profiles.find((p) => p.name === row?.profile);
  if (row === void 0 || profile === void 0) {
    return { ok: false, problems: ["the table has no profile for these answers"] };
  }
  const values = profile.fields;
  const fields = CATALOG_FIELDS.filter((field) => Object.hasOwn(profile.fields, field.id)).map(
    (field) => {
      const value = profile.fields[field.id];
      return {
        field: field.id,
        label: field.label,
        value,
        text: valueText(field, value, values),
        checked: field.checked === "checked"
      };
    }
  );
  return {
    ok: true,
    profile: { name: profile.name, label: profile.label, notice: profiles.notice, fields }
  };
}

// src/use-cases/mandate-situations.ts
var NEXT = `write the client's one choice per question as {"schema":"mandate-situation-answers.v1","answers":{"<question id>":"<choice id>"}} and pass it with --answers`;
function runMandateSituations(request2, deps) {
  const checked = checkInput("mandate situations", mandateSituationsInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  let profile = null;
  if (checked.input.answers !== void 0) {
    const read = readFlagContractFile(
      deps.reader,
      checked.input.answers,
      "--answers",
      mandateSituationAnswersV1,
      { label: "mandate situations", contractName: "mandate-situation-answers.v1", next: NEXT }
    );
    if (!read.ok) {
      return read.error;
    }
    const picked = pickProfile(SITUATIONS, MANDATE_PROFILES, read.value.answers);
    if (!picked.ok) {
      return makeError("INVALID_INPUT", {
        message: `mandate situations could not use the answers: ${picked.problems.join("; ")}.`,
        missing: ["--answers"],
        next: NEXT
      });
    }
    profile = picked.profile;
  }
  return checkOutput("mandate situations", mandateSituationsOutput, {
    schema: "mandate-situations.output.v1",
    ok: true,
    status: SITUATIONS.status,
    notice: SITUATIONS.notice,
    start: SITUATIONS.start,
    questions: SITUATIONS.questions,
    profile
  });
}

// src/use-cases/mandate-render.ts
function runMandateRender(request2, deps) {
  const checked = checkInput("mandate render", mandateRenderInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const path3 = checked.input.mandate;
  const read = readPathContractFile(deps.mandates, path3, anyObject, "mandate.v1");
  if (!read.ok) {
    return read.error;
  }
  const doc = read.raw;
  const problems = mandateProblems(doc);
  if (problems.length > 0) {
    const fields = [...new Set(problems.map((problem) => problem.field))];
    return invalidInput(
      `${path3} has problems in: ${fields.join(", ")}.`,
      fields,
      `run brava-treasury mandate check --mandate ${path3} and fix the problems`
    );
  }
  return checkOutput("mandate render", mandateRenderOutput, {
    schema: "mandate-render.output.v1",
    ok: true,
    text: renderMandate(doc)
  });
}

// src/core/mandate-version.ts
function mandateFileText(doc) {
  return `${JSON.stringify(doc, null, 2)}
`;
}
function fieldsFromSet(base, changes) {
  const fields = {};
  for (const field of CATALOG_FIELDS) {
    const value = Object.hasOwn(changes, field.id) ? changes[field.id] : base[field.id];
    const emptyFloors = field.type === "floorMap" && typeof value === "object" && value !== null && !Array.isArray(value) && Object.keys(value).length === 0;
    if (value !== void 0 && value !== null && !emptyFloors) {
      fields[field.id] = value;
    } else if (!field.required) {
      fields[field.id] = emptyValue(field);
    }
  }
  return fields;
}
function documentOf(args) {
  const confirmed = args.confirmation;
  return {
    schema: "mandate.v1",
    client: args.content.client,
    version: args.version,
    status: confirmed === void 0 ? "draft" : "active",
    reason: args.reason,
    basedOn: args.basedOn,
    confirmedBy: confirmed?.by ?? null,
    confirmedAt: confirmed === void 0 ? null : args.now,
    confirmationWords: confirmed?.words ?? null,
    hash: args.hash,
    fields: args.content.fields
  };
}
function planVersion(args) {
  const hash = mandateHash(args.content.client, args.content.fields);
  if (args.active !== void 0 && args.active.hash === hash) {
    return void 0;
  }
  const activeVersion = args.active?.version ?? 0;
  const newest = args.newest;
  const reusesDraft = newest !== void 0 && newest.version > activeVersion && newest.doc?.status === "draft" && newest.doc.hash === hash;
  const version = reusesDraft ? newest.version : Math.max(newest?.version ?? 0, activeVersion) + 1;
  if (reusesDraft && args.confirmation === void 0) {
    return { version, status: "draft", hash, writes: [] };
  }
  const doc = documentOf({ ...args, version, hash });
  const text2 = mandateFileText(doc);
  if (args.confirmation === void 0) {
    return { version, status: "draft", hash, writes: [{ target: "version", version, text: text2 }] };
  }
  const writes = [
    { target: "version", version, text: text2 },
    { target: "active", text: text2 }
  ];
  const active = args.active;
  if (active !== void 0) {
    const kept = args.activeKept;
    const keptIsActive = kept !== void 0 && kept.version === active.version && kept.hash === active.hash;
    const previous = keptIsActive ? kept : active;
    writes.push({
      target: "version",
      version: active.version,
      text: mandateFileText({ ...previous, status: "superseded" })
    });
  }
  return { version, status: "active", hash, writes };
}

// src/use-cases/mandate-set.ts
var KINDS = ["set", "restore", "interview"];
var failed = (error) => ({ ok: false, error });
function hashMatches(raw, doc) {
  const fields = isPlainObject(raw) && isPlainObject(raw.fields) ? raw.fields : doc.fields;
  return mandateHash(doc.client, fields) === doc.hash;
}
function readKept(store, mandatePath, version) {
  const text2 = store.readVersion(mandatePath, version);
  if (text2 === void 0) {
    return void 0;
  }
  try {
    const raw = JSON.parse(text2);
    const parsed = mandateV1.safeParse(raw);
    if (!parsed.success || parsed.data.version !== version || !hashMatches(raw, parsed.data)) {
      return { trusted: false };
    }
    const rawFields = isPlainObject(raw) && isPlainObject(raw.fields) ? raw.fields : {};
    return { trusted: true, doc: parsed.data, fieldIds: Object.keys(rawFields) };
  } catch {
    return { trusted: false };
  }
}
function hashMismatch(file, missing) {
  return invalidInput(
    `${file} is not a valid copy of its version or does not match its own hash (a hand edit), so it cannot be trusted.`,
    [missing],
    `run brava-treasury mandate check --mandate ${file}`
  );
}
var clientNotAllowed = (why) => failed(invalidInput(why, ["client"], "remove client from the changes file"));
function buildFromSet(changes, active) {
  const set = changes.set ?? {};
  if (active !== void 0) {
    if (changes.client !== void 0) {
      return clientNotAllowed("The client of an existing mandate cannot be changed by a set.");
    }
    return {
      ok: true,
      content: { client: active.client, fields: fieldsFromSet(active.fields, set) },
      basedOn: active.version
    };
  }
  if (changes.client === void 0) {
    return failed(
      makeError("MISSING_INPUT", {
        message: "There is no mandate yet, so the first version needs the client.",
        missing: ["client"],
        next: 'add "client" to the changes file'
      })
    );
  }
  return {
    ok: true,
    content: { client: changes.client, fields: fieldsFromSet({}, set) },
    basedOn: null
  };
}
function buildFromRestore(changes, active, store, mandatePath) {
  const version = changes.restore ?? 0;
  if (active === void 0) {
    return failed(
      invalidInput(
        `There is no mandate at ${mandatePath} to restore a version into.`,
        ["restore"],
        "make the first version with an interview or a set"
      )
    );
  }
  if (changes.client !== void 0) {
    return clientNotAllowed("A restore keeps the client of the restored version.");
  }
  const kept = readKept(store, mandatePath, version);
  if (kept === void 0) {
    const versions = store.listVersions(mandatePath).join(", ") || "none";
    return failed(
      invalidInput(
        `Version ${String(version)} is not kept (kept: ${versions}).`,
        ["restore"],
        "restore one of the kept versions"
      )
    );
  }
  if (!kept.trusted) {
    return failed(hashMismatch(mandateVersionPath(mandatePath, version), "restore"));
  }
  if (unknownFieldIds(kept.fieldIds).length > 0) {
    return failed(
      invalidInput(
        `Version ${String(version)} has fields that are not in the mandate catalog: ${unknownFieldIds(kept.fieldIds).join(", ")}.`,
        ["restore"],
        "restore a version that mandate check accepts"
      )
    );
  }
  if (kept.doc.client !== active.client) {
    return failed(
      invalidInput(
        `Version ${String(version)} belongs to ${kept.doc.client}, not to ${active.client}.`,
        ["restore"],
        "keep each client\u2019s mandate in its own folder; restore one of this client\u2019s versions"
      )
    );
  }
  const { client, fields } = kept.doc;
  return { ok: true, content: { client, fields }, basedOn: version };
}
function buildFromInterview(changes, active, store, mandatePath) {
  const path3 = changes.interview ?? "";
  if (active !== void 0) {
    return failed(
      invalidInput(
        `${mandatePath} already exists; an interview only makes the first version.`,
        ["interview"],
        "change the mandate with set or restore"
      )
    );
  }
  const read = readPathContractFile(
    store,
    path3,
    mandateInterviewV1,
    "mandate-interview.v1",
    "interview"
  );
  if (!read.ok) {
    return failed(read.error);
  }
  const state = read.value;
  const unknown = unknownFieldsError(
    rawKeys(read.raw.fields),
    path3,
    `fix ${path3}`,
    ["interview"]
  );
  if (unknown !== void 0) {
    return failed(unknown);
  }
  const { asked, waiting } = interviewProgress(state);
  const open = [...asked.map((question) => question.field), ...waiting];
  if (open.length > 0) {
    return failed(
      invalidInput(
        `The interview is not finished; still open: ${open.join(", ")}.`,
        open,
        `run brava-treasury mandate next --state ${path3} and ask the client`
      )
    );
  }
  if (changes.client !== void 0) {
    return clientNotAllowed("The first version takes the client of the interview.");
  }
  return {
    ok: true,
    content: { client: state.client, fields: fieldsFromInterview(state) },
    basedOn: null
  };
}
function buildContent(kind, changes, active, store, mandatePath) {
  if (kind === "set") {
    return buildFromSet(changes, active);
  }
  if (kind === "restore") {
    return buildFromRestore(changes, active, store, mandatePath);
  }
  return buildFromInterview(changes, active, store, mandatePath);
}
function kindOf(changes) {
  const given = KINDS.filter((kind) => changes[kind] !== void 0);
  const [only] = given;
  if (given.length === 1 && only !== void 0) {
    return { ok: true, kind: only };
  }
  return {
    ok: false,
    error: invalidInput(
      given.length === 0 ? "The changes file has none of set, restore and interview." : `The changes file has more than one of set, restore and interview: ${given.join(", ")}.`,
      given.length === 0 ? [...KINDS] : given,
      "give exactly one of set, restore and interview"
    )
  };
}
function readActive(store, mandatePath) {
  if (store.readText(mandatePath) === void 0) {
    return { ok: true, active: void 0 };
  }
  const read = readPathContractFile(store, mandatePath, mandateV1, "mandate.v1");
  if (!read.ok) {
    return read;
  }
  if (!hashMatches(read.raw, read.value)) {
    return { ok: false, error: hashMismatch(mandatePath, mandatePath) };
  }
  if (read.value.status !== "active") {
    return {
      ok: false,
      error: invalidInput(
        `${mandatePath} is a ${read.value.status} version, not the active mandate.`,
        [mandatePath],
        "put the active version back at this path (a draft becomes active only through mandate set with a confirmation)"
      )
    };
  }
  return { ok: true, active: read.value };
}
function runMandateSet(request2, deps) {
  const checked = checkInput("mandate set", mandateSetInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { mandate: mandatePath, changes: changesPath, now } = checked.input;
  const store = deps.mandates;
  const out = checked.input.out;
  if (out !== void 0 && /(^|[\\/])mandate-versions[\\/]/.test(out)) {
    return invalidInput(
      `--out ${out} points into the mandate history, which only mandate set writes.`,
      ["--out"],
      "pass --out a path outside the mandate-versions folder, or leave it out"
    );
  }
  const read = readPathContractFile(store, changesPath, mandateChangesV1, "mandate-changes.v1");
  if (!read.ok) {
    return read.error;
  }
  const changes = read.value;
  const kind = kindOf(changes);
  if (!kind.ok) {
    return kind.error;
  }
  const unknown = unknownFieldsError(
    rawKeys(read.raw.set),
    `The set in ${changesPath}`,
    "use the field ids of data/mandate-catalog.json"
  );
  if (unknown !== void 0) {
    return unknown;
  }
  const current = readActive(store, mandatePath);
  if (!current.ok) {
    return current.error;
  }
  const active = current.active;
  const built = buildContent(kind.kind, changes, active, store, mandatePath);
  if (!built.ok) {
    return built.error;
  }
  const problems = fieldProblems(built.content.fields);
  if (problems.length > 0) {
    const fields = problems.map((problem) => problem.field);
    return invalidInput(
      `The new mandate would have problems: ${problems.map((p) => p.message).join(" ")}`,
      fields,
      `fix ${fields.join(", ")} in the changes`
    );
  }
  const activeKept = active === void 0 ? void 0 : readKept(store, mandatePath, active.version);
  if (active !== void 0 && changes.confirmation !== void 0 && activeKept?.trusted === false) {
    const keptPath = mandateVersionPath(mandatePath, active.version);
    return hashMismatch(keptPath, keptPath);
  }
  if (active !== void 0 && changes.confirmation !== void 0 && activeKept?.trusted === true && (activeKept.doc.hash !== active.hash || activeKept.doc.status === "draft")) {
    const keptPath = mandateVersionPath(mandatePath, active.version);
    return invalidInput(
      `${keptPath} holds a different version ${String(active.version)} than ${mandatePath}; saving would overwrite it.`,
      [keptPath],
      `keep each client\u2019s mandate in its own folder, or copy the right version ${String(active.version)} over the other file`
    );
  }
  const keptVersions = store.listVersions(mandatePath);
  if (active === void 0) {
    const otherClient = keptVersions.map((version) => readKept(store, mandatePath, version)).find((kept) => kept?.trusted === true && kept.doc.client !== built.content.client);
    if (otherClient?.trusted === true) {
      return invalidInput(
        `The mandate history next to ${mandatePath} belongs to ${otherClient.doc.client}, not to ${built.content.client}.`,
        ["client"],
        "keep each client\u2019s mandate in its own folder"
      );
    }
  }
  const newestVersion = keptVersions.at(-1);
  const newestKept = newestVersion === void 0 ? void 0 : readKept(store, mandatePath, newestVersion);
  const plan = planVersion({
    content: built.content,
    reason: changes.reason,
    basedOn: built.basedOn,
    confirmation: changes.confirmation,
    now,
    active,
    activeKept: activeKept?.trusted === true ? activeKept.doc : void 0,
    newest: newestVersion === void 0 ? void 0 : {
      version: newestVersion,
      doc: newestKept?.trusted === true ? newestKept.doc : void 0
    }
  });
  if (plan === void 0) {
    return invalidInput(
      "This change changes nothing: the active mandate already has this content.",
      [kind.kind],
      "nothing to save; render the active mandate to show it"
    );
  }
  const answer = checkOutput("mandate set", mandateSetOutput, {
    schema: "mandate-set.output.v1",
    ok: true,
    version: plan.version,
    status: plan.status,
    hash: plan.hash
  });
  if (!answer.ok) {
    return answer;
  }
  const isNewNumber = plan.version > (newestVersion ?? 0);
  if (isNewNumber && store.readVersion(mandatePath, plan.version) !== void 0) {
    return invalidInput(
      `Version ${String(plan.version)} was saved by another change while this one ran.`,
      [mandateVersionPath(mandatePath, plan.version)],
      "run mandate set again; only one change at a time"
    );
  }
  const versionWrites = plan.writes.filter((write) => write.target === "version");
  const activeWrites = plan.writes.filter((write) => write.target !== "version");
  for (const write of versionWrites) {
    if (write.target === "version") {
      store.writeVersion(mandatePath, write.version, write.text);
    }
  }
  for (const write of activeWrites) {
    store.writeText(mandatePath, write.text);
    if (out !== void 0 && out !== mandatePath) {
      store.writeText(out, write.text);
    }
  }
  return answer;
}

// src/core/migrate.ts
var TEAM = "team.json";
var MANDATE = "mandate.json";
var JOURNAL = "journal.jsonl";
var VERSION_NEEDS_POLICY = "a policy version comes back only with the active policy";
var VERSION_BESIDE_OWN_POLICY = "the team folder has its own policy";
var NEXT_POLICY_BACK = "The policy came back: it is the team policy, and the Treasury Lead does not ask the client for it again.";
var NEXT_OWN_POLICY = "The team folder keeps its own policy (mandate.json): the Treasury Lead uses it and does not ask the client again.";
var NEXT_OWN_POLICY_UNUSABLE = "The team folder's own mandate.json is not a usable active policy: it is left as it is; run mandate check on it, and the Treasury Lead asks the client for the policy again.";
var NEXT_SLOT_CONFLICT = "Nothing was written: the team folder holds another policy version file of the same number. Reconcile the two by hand, then run migrate again.";
var NEXT_POLICY_AGAIN = "The Treasury Lead asks the client for the policy again; the old values, if any, are in mandate.json of the backup folder.";
function parseJson2(text2) {
  try {
    return JSON.parse(text2);
  } catch {
    return void 0;
  }
}
var versionName = (version) => `mandate-versions/v${String(version)}.json`;
var absent = (name) => ({
  file: { name, outcome: "absent", reason: "the backup folder does not have this file" }
});
var refused = (name, reason) => ({
  file: { name, outcome: "refused", reason }
});
function place(name, text2, existing) {
  if (existing === text2) {
    return {
      file: { name, outcome: "already-there", reason: "the team folder already has this file" }
    };
  }
  if (existing !== void 0) {
    return {
      file: {
        name,
        outcome: "kept",
        reason: "the team folder has another version of this file, which stays as it is"
      }
    };
  }
  return {
    file: { name, outcome: "restored", reason: "brought back from the backup folder" },
    write: text2
  };
}
function planTeam(backup, existing, tag) {
  if (backup === void 0) {
    return { ...absent(TEAM), fromTag: null };
  }
  const parsed = teamFileV1.safeParse(parseJson2(backup));
  if (!parsed.success) {
    return { ...refused(TEAM, "team.json is not a team.v1 file"), fromTag: null };
  }
  const { workspace, strategy } = parsed.data;
  const team = { schema: "team.v1", tag, workspace, strategy, bots: [] };
  const text2 = `${JSON.stringify(team, null, 2)}
`;
  return { ...place(TEAM, text2, existing), fromTag: parsed.data.tag };
}
var UUID2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function planInstallId(backup, existing, existingTeam) {
  if (backup === void 0 || !UUID2.test(backup.trim()) || existing === backup) {
    return void 0;
  }
  return existing === void 0 || existingTeam === void 0 ? backup : void 0;
}
function problemList(doc) {
  return mandateProblems(doc).map((problem) => `${problem.field} ${problem.code}`).join(", ");
}
function planPolicy(backup, existing, existingVersions) {
  if (backup === void 0) {
    return absent(MANDATE);
  }
  const doc = parseJson2(backup);
  if (!isPlainObject(doc)) {
    return refused(MANDATE, "the policy file is not a JSON object");
  }
  const problems = problemList(doc);
  if (problems !== "") {
    return refused(MANDATE, `the policy file has problems: ${problems}`);
  }
  if (doc.status !== "active") {
    return refused(
      MANDATE,
      `the policy file is a ${String(doc.status)} version, not the active policy`
    );
  }
  const existingSlot = existingVersions.find((kept) => kept.version === doc.version);
  const slot = existingSlot?.text;
  if (existing === void 0 && slot !== void 0 && slotHash(slot) !== doc.hash) {
    return {
      ...refused(
        MANDATE,
        `the team folder already has another ${versionName(Number(doc.version))}; the two must be reconciled by hand before the policy can come back`
      ),
      slotConflict: true
    };
  }
  return { ...place(MANDATE, backup, existing), policy: doc };
}
function slotHash(text2) {
  const doc = parseJson2(text2);
  return isPlainObject(doc) ? doc.hash : void 0;
}
function versionProblem(version, doc, policy) {
  const problems = problemList(doc);
  if (problems !== "") {
    return `the version file has problems: ${problems}`;
  }
  if (doc.version !== version) {
    return `the file holds version ${String(doc.version)}, not version ${String(version)}`;
  }
  if (doc.client !== policy.client) {
    return "the version is for another client than the policy";
  }
  if (version !== policy.version) {
    return void 0;
  }
  if (doc.hash !== policy.hash) {
    return "the version has the active number but other content than the policy";
  }
  if (doc.status === "draft") {
    return "the version has the active number but is a draft";
  }
  return void 0;
}
function planVersion2(version, backup, existing, policy) {
  const name = versionName(version);
  if (policy.file.outcome === "kept") {
    return { file: { name, outcome: "kept", reason: VERSION_BESIDE_OWN_POLICY } };
  }
  if (policy.policy === void 0) {
    return refused(name, VERSION_NEEDS_POLICY);
  }
  const doc = parseJson2(backup);
  if (!isPlainObject(doc)) {
    return refused(name, "the version file is not a JSON object");
  }
  const problem = versionProblem(version, doc, policy.policy);
  if (problem !== void 0) {
    return refused(name, problem);
  }
  return { ...place(name, backup, existing), version };
}
function isJournalLine(line) {
  const parsed = journalLineV1.safeParse(parseJson2(line));
  return parsed.success && isoTime.safeParse(parsed.data.at).success;
}
function badJournalLines(text2) {
  return text2.split("\n").map((line, index) => ({ line, number: index + 1 })).filter(({ line }) => line.trim() !== "").filter(({ line }) => !isJournalLine(line)).map(({ number }) => number);
}
function planJournal(backup, existing) {
  if (backup === void 0) {
    return absent(JOURNAL);
  }
  const bad = badJournalLines(backup);
  if (bad.length > 0) {
    return refused(JOURNAL, `these lines are not journal lines: ${bad.join(", ")}`);
  }
  const text2 = backup === "" || backup.endsWith("\n") ? backup : `${backup}
`;
  return place(JOURNAL, text2, existing);
}
function nextStep(policy, existingPolicy) {
  const back = policy.file.outcome === "restored" || policy.file.outcome === "already-there";
  if (back) {
    return NEXT_POLICY_BACK;
  }
  if (existingPolicy === void 0) {
    return NEXT_POLICY_AGAIN;
  }
  return isUsablePolicy(existingPolicy) ? NEXT_OWN_POLICY : NEXT_OWN_POLICY_UNUSABLE;
}
function isUsablePolicy(text2) {
  const doc = parseJson2(text2);
  return isPlainObject(doc) && problemList(doc) === "" && doc.status === "active";
}
function heldBack(plan) {
  if (plan.write === void 0) {
    return plan;
  }
  return {
    file: {
      name: plan.file.name,
      outcome: "refused",
      reason: "held back until the policy version conflict in the team folder is reconciled"
    }
  };
}
function planMigration(backup, existing, tag) {
  const team = planTeam(backup.team, existing.team, tag);
  const policy = planPolicy(backup.mandate, existing.mandate, existing.versions);
  const ascending = [...backup.versions].sort((a, b) => a.version - b.version);
  const versions = ascending.map(
    (kept) => planVersion2(
      kept.version,
      kept.text,
      existing.versions.find((other) => other.version === kept.version)?.text,
      policy
    )
  );
  const journal = planJournal(backup.journal, existing.journal);
  if (policy.slotConflict === true) {
    return {
      fromTag: team.fromTag,
      files: [team, policy, ...versions, journal].map((plan) => heldBack(plan).file),
      writes: [],
      next: NEXT_SLOT_CONFLICT
    };
  }
  const plans = [team, policy, ...versions, journal];
  const writeOrder = [policy, ...versions, journal];
  const toWrites = (list) => list.flatMap((plan) => {
    if (plan.write === void 0) {
      return [];
    }
    const write = { name: plan.file.name, text: plan.write };
    return [plan.version === void 0 ? write : { ...write, version: plan.version }];
  });
  const installId = planInstallId(backup.installId, existing.installId, existing.team);
  return {
    fromTag: team.fromTag,
    files: plans.map((plan) => plan.file),
    writes: [
      ...toWrites(writeOrder),
      ...installId === void 0 ? [] : [{ name: INSTALL_ID_FILE, text: installId }],
      ...toWrites([team])
    ],
    next: nextStep(policy, existing.mandate)
  };
}

// src/use-cases/migrate.ts
var LABEL3 = "migrate";
function withoutTrailingSlash(folder) {
  return folder.replace(/\/+$/, "") || "/";
}
function readTeamFiles(store, folder) {
  const mandatePath = pathInFolder(folder, "mandate.json");
  const versions = store.listVersions(mandatePath).flatMap((version) => {
    const text2 = store.readVersion(mandatePath, version);
    return text2 === void 0 ? [] : [{ version, text: text2 }];
  });
  return {
    team: store.readText(pathInFolder(folder, "team.json")),
    mandate: store.readText(mandatePath),
    versions,
    journal: store.readText(pathInFolder(folder, "journal.jsonl")),
    installId: store.readText(pathInFolder(folder, INSTALL_ID_FILE))
  };
}
function readFolder(store, folder, flag) {
  try {
    return { ok: true, files: readTeamFiles(store, folder) };
  } catch (error) {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `${LABEL3} could not read the folder ${folder}: ${String(error)}.`,
        missing: [flag],
        next: `check that ${flag} names a folder this computer can read`
      })
    };
  }
}
function writePlan(store, to, plan) {
  const mandatePath = pathInFolder(to, "mandate.json");
  for (const write of plan.writes) {
    const path3 = write.version === void 0 ? pathInFolder(to, write.name) : mandateVersionPath(mandatePath, write.version);
    try {
      if (write.version === void 0) {
        store.writeText(path3, write.text);
      } else {
        store.writeVersion(mandatePath, write.version, write.text);
      }
    } catch (error) {
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `${LABEL3} could not write ${path3}: ${String(error)}.`,
          missing: ["--to"],
          next: "make the team folder writable, then run migrate again: the files already written count as already-there"
        })
      };
    }
  }
  return void 0;
}
function runMigrate(request2, deps) {
  const checked = checkInput(LABEL3, migrateInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const from = withoutTrailingSlash(checked.input.from);
  const to = withoutTrailingSlash(checked.input.to);
  if (from === to) {
    return makeError("INVALID_INPUT", {
      message: `${LABEL3} needs two different folders: --from and --to are both ${from}.`,
      missing: ["--from", "--to"],
      next: "pass the backup folder as --from and the team folder as --to"
    });
  }
  if (!deps.mandates.folderExists(from)) {
    return makeError("INVALID_INPUT", {
      message: `${LABEL3} found no backup folder at ${from}: --from must be a folder that exists.`,
      missing: ["--from"],
      next: "pass the backup folder that exists as --from"
    });
  }
  const backup = readFolder(deps.mandates, from, "--from");
  if (!backup.ok) {
    return backup.error;
  }
  const existing = readFolder(deps.mandates, to, "--to");
  if (!existing.ok) {
    return existing.error;
  }
  const tag = `treasury-v${deps.runtime.version}`;
  const plan = planMigration(backup.files, existing.files, tag);
  const failed2 = writePlan(deps.mandates, to, plan);
  if (failed2 !== void 0) {
    return failed2.error;
  }
  return checkOutput(LABEL3, migrateOutput, {
    schema: "migrate.output.v1",
    ok: true,
    from: checked.input.from,
    to: checked.input.to,
    fromTag: plan.fromTag,
    tag,
    files: plan.files,
    next: plan.next
  });
}

// src/use-cases/shared/review-files.ts
var isObject4 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function cut(value, keys) {
  if (!isObject4(value)) {
    return value;
  }
  return Object.fromEntries(Object.entries(value).filter(([key]) => keys.includes(key)));
}
var cutEach = (value, keys) => Array.isArray(value) ? value.map((item) => cut(item, keys)) : value;
var SNAPSHOT_SHAPE = snapshotOutputV2.shape;
var SNAPSHOT_KEYS = Object.keys(SNAPSHOT_SHAPE);
var PORTFOLIO_KEYS = Object.keys(SNAPSHOT_SHAPE.portfolio.shape);
var HOLDING_KEYS = Object.keys(SNAPSHOT_SHAPE.portfolio.shape.holdings.element.shape);
var POOL_KEYS = Object.keys(SNAPSHOT_SHAPE.pools.element.shape);
var STRATEGY_KEYS = Object.keys(SNAPSHOT_SHAPE.portfolio.shape.strategy.unwrap().shape);
var STRATEGY_HOLDING_KEYS = Object.keys(
  SNAPSHOT_SHAPE.portfolio.shape.strategy.unwrap().shape.holdings.element.shape
);
var NOTE_KEYS = Object.keys(SNAPSHOT_SHAPE.notes.element.shape);
var DECISION_KEYS = Object.keys(decideOutput.shape);
function readJson(label, reader, path3, flag, next) {
  const read = readFlagTextFile(reader, path3, flag, { label, next });
  if (!read.ok) {
    return read;
  }
  try {
    return { ok: true, value: JSON.parse(read.text) };
  } catch {
    return { ok: false, error: invalid2(label, path3, flag, "not JSON", next) };
  }
}
function invalid2(label, path3, flag, reason, next) {
  return makeError("INVALID_INPUT", {
    message: `${label} could not read ${path3}: ${reason}.`,
    missing: [flag],
    next
  });
}
function extraFields(value, known, keep) {
  if (!isObject4(value)) {
    return [];
  }
  return Object.entries(value).flatMap(
    ([key, field]) => !known.includes(key) && keep(field) ? [{ key, value: field }] : []
  );
}
var textOrNumber = (value) => typeof value === "string" || typeof value === "number" && Number.isFinite(value);
function snapshotV2(raw) {
  return {
    ...cut(raw, SNAPSHOT_KEYS),
    schema: "snapshot.output.v2",
    portfolio: isObject4(raw.portfolio) ? {
      ...cut(raw.portfolio, PORTFOLIO_KEYS),
      holdings: cutEach(raw.portfolio.holdings, HOLDING_KEYS),
      ...isObject4(raw.portfolio.strategy) ? {
        strategy: {
          ...cut(raw.portfolio.strategy, STRATEGY_KEYS),
          holdings: cutEach(raw.portfolio.strategy.holdings, STRATEGY_HOLDING_KEYS)
        }
      } : {}
    } : raw.portfolio,
    pools: cutEach(raw.pools, POOL_KEYS),
    notes: cutEach(raw.notes, NOTE_KEYS)
  };
}
function parseSnapshotFile(raw) {
  if (raw.schema === "snapshot.output.v1" && !snapshotOutput.safeParse(raw).success) {
    return void 0;
  }
  const parsed = snapshotOutputV2.safeParse(snapshotV2(raw));
  return parsed.success ? parsed.data : void 0;
}
function v2SnapshotReader(reader, snapshotPath) {
  return {
    readText: (file) => {
      const text2 = reader.readText(file);
      if (file !== snapshotPath || text2 === void 0) {
        return text2;
      }
      let json;
      try {
        json = JSON.parse(text2);
      } catch {
        return text2;
      }
      if (!isObject4(json)) {
        return text2;
      }
      if (json.schema === "snapshot.output.v1" && !snapshotOutput.safeParse(json).success) {
        return text2;
      }
      return JSON.stringify(snapshotV2(json));
    }
  };
}
function readSnapshot(label, reader, path3) {
  const next = "pass the snapshot the review saved: brava-treasury snapshot --in <folder> --strategy <strategy id> --out <file>";
  const json = readJson(label, reader, path3, "--snapshot", next);
  if (!json.ok) {
    return json;
  }
  const raw = json.value;
  if (!isObject4(raw) || raw.ok !== true || !/^snapshot\.output\.v\d+$/.test(String(raw.schema))) {
    return { ok: false, error: invalid2(label, path3, "--snapshot", "not a snapshot answer", next) };
  }
  const parsed = parseSnapshotFile(raw);
  if (parsed === void 0) {
    return { ok: false, error: invalid2(label, path3, "--snapshot", "not snapshot.output.v2", next) };
  }
  const pools = Array.isArray(raw.pools) ? raw.pools : [];
  const poolExtras = pools.flatMap(
    (pool) => isObject4(pool) && typeof pool.pool === "string" ? [{ pool: pool.pool, fields: extraFields(pool, POOL_KEYS, textOrNumber) }] : []
  );
  return { ok: true, value: { snapshot: parsed, poolExtras } };
}
var validSplit = (weights) => readableWeights(weights) && totalIsWhole(weights);
function readDecision(label, reader, path3) {
  const next = "run brava-treasury decide --mandate <file> --snapshot <file> --now <time> > <decision file> and pass that file as --decision";
  const json = readJson(label, reader, path3, "--decision", next);
  if (!json.ok) {
    return json;
  }
  const raw = json.value;
  if (isObject4(raw) && raw.ok === false) {
    return {
      ok: false,
      error: invalid2(
        label,
        path3,
        "--decision",
        "it holds an error, not a decision",
        "run brava-treasury decide again and save its answer"
      )
    };
  }
  if (!isObject4(raw) || raw.ok !== true || !/^decide\.output\.v\d+$/.test(String(raw.schema))) {
    return { ok: false, error: invalid2(label, path3, "--decision", "not a decide answer", next) };
  }
  const parsed = decideOutput.safeParse({
    ...cut(raw, DECISION_KEYS),
    schema: "decide.output.v1"
  });
  if (!parsed.success) {
    return { ok: false, error: invalid2(label, path3, "--decision", "not decide.output.v1", next) };
  }
  const { outcome, reason, weights, gainPp, flip, missing } = parsed.data;
  if (gainPp !== null && !Number.isFinite(gainPp)) {
    return {
      ok: false,
      error: invalid2(
        label,
        path3,
        "--decision",
        "its gainPp is not a finite number",
        "run brava-treasury decide again and save its answer"
      )
    };
  }
  if (weights.some((weight) => !Number.isFinite(weight.pct))) {
    return {
      ok: false,
      error: invalid2(
        label,
        path3,
        "--decision",
        "a share in its weights is not a finite number",
        "run brava-treasury decide again and save its answer"
      )
    };
  }
  if (outcome === "REBALANCE" && !validSplit(weights)) {
    return {
      ok: false,
      error: invalid2(
        label,
        path3,
        "--decision",
        "the decision's split is not valid (each share 0 to 100%, no pool twice, adding up to 100%)",
        "run brava-treasury decide again and save its answer"
      )
    };
  }
  const extras = extraFields(raw, DECISION_KEYS, (value) => textOrNumber(value) || value === null);
  return { ok: true, value: { outcome, reason, weights, gainPp, flip, missing, extras } };
}
function decisionInputsMismatch(label, reader, decisionPath, given, flag = "--decision") {
  const raw = readJson(label, reader, decisionPath, flag, "run brava-treasury decide");
  const inputs = raw.ok && isObject4(raw.value) ? raw.value.inputs : void 0;
  if (!isObject4(inputs)) {
    return void 0;
  }
  const pairs = [
    ["strategy", inputs.strategyId, given.strategyId],
    ["snapshot time", inputs.snapshotAsOf, given.snapshotAsOf],
    ["policy hash", inputs.mandateHash, given.mandateHash]
  ];
  const differ = pairs.filter(([, made, now]) => made !== now);
  if (differ.length === 0) {
    return void 0;
  }
  const what = differ.map(([name, made, now]) => `its ${name} is ${String(made)}, the files give ${String(now)}`).join("; ");
  return invalid2(
    label,
    decisionPath,
    flag,
    `it was made from other files (${what})`,
    `run brava-treasury decide again on this snapshot and this mandate, and pass its answer as ${flag}`
  );
}
function windowOf(value) {
  return value === "24h" || value === "7d" || value === "90d" ? value : "30d";
}
function policyVersion(raw) {
  const file = isObject4(raw) ? raw : {};
  return {
    version: typeof file.version === "number" ? file.version : void 0,
    status: typeof file.status === "string" ? file.status : void 0,
    hash: typeof file.hash === "string" ? file.hash : void 0,
    // BRV-3175: the set move-cost limits (id and label), in catalog order.
    moveCostLimits: MOVE_COST_FIELDS.flatMap(
      ({ id }) => isObject4(file.fields) && typeof file.fields[id] === "number" ? [{ id, label: catalogField(id)?.label ?? id }] : []
    ),
    // BRV-3137: the weekly holdings table shows the yield of the policy's window (BRV-3161: any of
    // the four; anything else reads as 30 days, as before).
    yieldWindow: windowOf(isObject4(file.fields) ? file.fields.yieldWindow : void 0)
  };
}
function notCheckedProblem(error) {
  if (error.missing.includes("--grades")) {
    return "grades";
  }
  if (error.code !== "INVALID_INPUT") {
    return "unreadable";
  }
  if (error.missing.includes("--mandate")) {
    return "mandate-format";
  }
  return "unreadable";
}
function policyFit(label, reader, paths, decision, snapshot) {
  if (snapshot.notes.some((note) => note.code === "TOTAL_PARTIAL")) {
    return { checked: false, problem: "total-partial" };
  }
  const read = readDecisionFiles(label, paths, v2SnapshotReader(reader, paths.snapshot));
  if (!read.ok) {
    return { checked: false, problem: notCheckedProblem(read.error) };
  }
  const { policy, portfolio } = read.files;
  const pools = poolsAtPolicyWindow(policy, read.files.pools);
  return {
    checked: true,
    holdings: checkHoldings(policy, portfolio.holdings, pools).rules,
    proposal: decision.outcome === "REBALANCE" ? checkProposal(policy, decision.weights, pools).rules : void 0
  };
}

// src/use-cases/policy-check.ts
function runPolicyCheck(request2, deps) {
  const checked = checkInput("policy-check", policyCheckInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const read = readDecisionFiles("policy-check", checked.input, deps.reader);
  if (!read.ok) {
    return read.error;
  }
  const proposalPath = checked.input.proposal;
  if (proposalPath !== void 0) {
    const mismatch = decisionInputsMismatch(
      "policy-check",
      deps.reader,
      proposalPath,
      read.files.inputs,
      "--proposal"
    );
    if (mismatch !== void 0) {
      return mismatch;
    }
  }
  const { policy, pools, proposal } = read.files;
  const result = checkProposal(policy, proposal ?? [], poolsAtPolicyWindow(policy, pools));
  return checkOutput("policy-check", policyCheckOutput, {
    schema: "policy-check.output.v1",
    ok: true,
    pass: result.pass,
    rules: result.rules
  });
}

// src/core/report-check.ts
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var DATE_PATTERN = new RegExp(`\\b\\d{1,2} (?:${MONTHS.join("|")})\\b`, "g");
var NUMBER_PATTERN = /(?<![A-Za-z0-9.,])(?:[-\u2212]\$?)?\.?[A-Za-z]*\d[\dA-Za-z]*(?:[.,]\d+[A-Za-z]*)*/g;
var PLAIN_NUMBER = /^[-−]?\$?\d+(?:,\d{3})*(?:\.\d+)?$/;
var HEADING_LIKE = [/^#/, /^\*\*/, /^[A-Za-z][A-Za-z ]{0,39}:/];
var HORIZONTAL_SPACE_AT_END = /[ \t\u00A0\u202F]+$/;
var isBlank = (text2) => text2.trim() === "";
var isHeadingLike = (text2) => HEADING_LIKE.some((pattern2) => pattern2.test(text2));
var escapeRegExp = (text2) => text2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function dateLabel(value) {
  const parts = typeof value === "string" ? /^(\d{4})-(\d{2})-(\d{2})/.exec(value) : null;
  const month = parts ? MONTHS[Number(parts[2]) - 1] : void 0;
  return parts && month ? `${Number(parts[3])} ${month}` : void 0;
}
function expectedDateOf(spec, facts) {
  return dateLabel(facts.find((fact3) => fact3.id === spec.header.dateFact)?.value);
}
var isWordChar = (char) => char !== void 0 && /[\p{L}\p{N}]/u.test(char);
function blankWholeWords(text2, value) {
  let out = "";
  let at2 = 0;
  while (at2 < text2.length) {
    const found = text2.indexOf(value, at2);
    if (found === -1) {
      break;
    }
    const end = found + value.length;
    const formattedNumberFollows = /\d$/.test(value) && /[.,]/.test(text2[end] ?? "") && /\d/.test(text2[end + 1] ?? "");
    if (!isWordChar(text2[found - 1]) && !isWordChar(text2[end]) && !formattedNumberFollows) {
      out += `${text2.slice(at2, found)} `;
      at2 = end;
    } else {
      out += text2.slice(at2, found + 1);
      at2 = found + 1;
    }
  }
  return out + text2.slice(at2);
}
var decimalsOf = (shown2) => (shown2.split(".")[1] ?? "").length;
var valueOf = (shown2) => Number(shown2.replace(/[,$]/g, "").replace(/\u2212/g, "-"));
var unsourced = (line, shown2, owner) => finding("number.unsourced", `line ${line}: ${shown2} is not in the fact ledger.`, owner);
var equalsFact = (shown2, fact3) => typeof fact3.value === "number" && (!shown2.includes("$") || fact3.unit === "USD") && round(fact3.value, decimalsOf(shown2)) === valueOf(shown2);
function cutParts(spec, lines, headerLine) {
  const parts = [];
  const seen = /* @__PURE__ */ new Set();
  let current;
  lines.forEach((text2, index) => {
    const number = index + 1;
    if (number <= headerLine || isBlank(text2)) {
      return;
    }
    const section = spec.sections.find((s) => text2.startsWith(s.prefix));
    if (section && !seen.has(section.name)) {
      seen.add(section.name);
      current = { kind: "section", name: section.name, lines: [number] };
      parts.push(current);
    } else if (section || isHeadingLike(text2) || current === void 0) {
      current = { kind: "block", lines: [number] };
      parts.push(current);
    } else {
      current.lines.push(number);
    }
  });
  return parts;
}
var finding = (rule, message, owner) => ({
  rule,
  severity: "error",
  message,
  ...owner ? { owner } : {}
});
var wrongDate = (line, date, expected, owner) => finding(
  "date.wrong",
  `line ${line}: the date ${date} is not the date of the data (${expected}).`,
  owner
);
function headerFindings(spec, text2, line, expected) {
  const owner = { type: "header" };
  const match = new RegExp(spec.header.pattern).exec(text2);
  if (!match) {
    return [
      finding(
        "header",
        `line ${line}: the first line must look like "${spec.header.example}".`,
        owner
      )
    ];
  }
  const date = match.groups?.date;
  return date !== void 0 && expected !== void 0 && date !== expected ? [wrongDate(line, date, expected, owner)] : [];
}
function structureFindings(spec, parts) {
  const found = parts.flatMap((part) => part.kind === "section" ? [part.name] : []);
  const specNames = spec.sections.map((section) => section.name);
  const missing = specNames.filter((name) => !found.includes(name)).map(
    (name) => finding("section.missing", `The section "${name}" is missing.`, { type: "section", name })
  );
  const expectedOrder = specNames.filter((name) => found.includes(name));
  const ordered = found.every((name, index) => name === expectedOrder[index]);
  const order = ordered ? [] : [
    finding(
      "section.order",
      `The sections are in the order ${found.join(", ")}; the spec's order is ${specNames.join(", ")}.`
    )
  ];
  const extra = parts.flatMap(
    (part) => part.kind === "block" ? [
      finding(
        "section.extra",
        `line ${part.lines[0]} starts text outside the spec's sections.`,
        { type: "outside" }
      )
    ] : []
  );
  return [...missing, ...order, ...extra];
}
function emptySectionFindings(spec, parts, lines) {
  return parts.flatMap((part) => {
    if (part.kind !== "section" || part.lines.length !== 1) {
      return [];
    }
    const section = spec.sections.find((s) => s.name === part.name);
    const text2 = lines[(part.lines[0] ?? 1) - 1] ?? "";
    return section !== void 0 && text2.slice(section.prefix.length).trim() === "" ? [
      finding(
        "section.empty",
        `line ${part.lines[0]}: the section "${section.name}" has nothing after "${section.prefix.trim()}".`,
        { type: "section", name: section.name }
      )
    ] : [];
  });
}
function bannedFindings(spec, text2, line, owner) {
  const patterns = spec.bannedPatterns.flatMap((banned) => {
    const match = new RegExp(banned.pattern).exec(text2);
    return match ? [finding(banned.rule, `line ${line} ${banned.message}: ${match[0]}.`, owner)] : [];
  });
  const words = spec.bannedWords.filter((word) => new RegExp(`\\b${escapeRegExp(word)}\\b`, "i").test(text2)).map((word) => finding("banned-word", `line ${line} uses the banned word "${word}".`, owner));
  return [...patterns, ...words];
}
function withoutNonNumbers(spec, text2) {
  return [...spec.bannedPatterns.map((banned) => banned.pattern), ...spec.ignorePatterns].reduce(
    (rest, pattern2) => rest.replace(new RegExp(pattern2, "g"), " "),
    text2
  );
}
function withoutHeaderDate(spec, text2) {
  const match = new RegExp(spec.header.pattern).exec(text2);
  if (!match) {
    return void 0;
  }
  const date = match.groups?.date;
  if (date === void 0) {
    return text2;
  }
  const at2 = match.index + match[0].indexOf(date);
  return `${text2.slice(0, at2)} ${text2.slice(at2 + date.length)}`;
}
function bodyFindings(spec, text2, line, owner, facts, expected) {
  const textValues = facts.flatMap((fact3) => typeof fact3.value === "string" && fact3.value !== "" ? [fact3.value] : []).sort((a, b) => b.length - a.length);
  const rest = textValues.reduce(blankWholeWords, withoutNonNumbers(spec, text2));
  const dateFindings = [];
  const undated = expected === void 0 ? rest : rest.replace(DATE_PATTERN, (date) => {
    if (date !== expected) {
      dateFindings.push(wrongDate(line, date, expected, owner));
    }
    return " ";
  });
  const matches = [...undated.matchAll(NUMBER_PATTERN)].map((match) => {
    const shown2 = match[0];
    const before = undated.slice(0, match.index ?? 0).replace(HORIZONTAL_SPACE_AT_END, "");
    const dollar = before.endsWith("$") && !shown2.includes("$");
    return { shown: shown2, compared: dollar ? `$${shown2}` : shown2 };
  });
  const numbers = matches.map((match) => match.compared);
  const numberFindings = matches.flatMap(({ shown: shown2, compared }) => {
    if (!PLAIN_NUMBER.test(shown2)) {
      return [unsourced(line, shown2, owner)];
    }
    if (decimalsOf(shown2) > spec.maxDecimals) {
      return [
        finding(
          "decimals",
          `line ${line}: ${shown2} has more than ${spec.maxDecimals} decimals.`,
          owner
        )
      ];
    }
    return facts.some((fact3) => equalsFact(compared, fact3)) ? [] : [unsourced(line, compared, owner)];
  });
  return { findings: [...dateFindings, ...numberFindings], numbers };
}
function ownerOfLines(parts, headerLine) {
  const owners = /* @__PURE__ */ new Map([[headerLine, { type: "header" }]]);
  for (const part of parts) {
    const owner = part.kind === "section" ? { type: "section", name: part.name } : { type: "block" };
    part.lines.forEach((line) => owners.set(line, owner));
  }
  return owners;
}
function requiredFindings(spec, parts, shown2, facts, lines) {
  return spec.sections.flatMap((section) => {
    const part = parts.find((p) => p.kind === "section" && p.name === section.name);
    const isFallback = part !== void 0 && part.lines.length === 1 && lines[(part.lines[0] ?? 1) - 1]?.trim() === section.fallback;
    if (!part || isFallback) {
      return [];
    }
    const numbers = part.lines.flatMap((line) => shown2.get(line) ?? []);
    return section.requiredFacts.flatMap((id) => {
      const fact3 = facts.find((f) => f.id === id);
      if (!fact3) {
        return [
          finding(
            "fact.required",
            `The section "${section.name}" must use its fallback sentence: the fact ledger has no ${id}.`,
            { type: "section", name: section.name }
          )
        ];
      }
      if (fact3.value === 0 || numbers.some((number) => equalsFact(number, fact3))) {
        return [];
      }
      return [
        finding(
          "fact.required",
          `The section "${section.name}" does not show ${fact3.label} (${fact3.id}).`,
          { type: "section", name: section.name }
        )
      ];
    });
  });
}
function analyzeDraft(spec, draft, facts) {
  const lines = draft.split(/\r?\n/);
  const nonBlank = lines.filter((text2) => !isBlank(text2)).length;
  const headerLine = Math.max(1, lines.findIndex((text2) => !isBlank(text2)) + 1);
  const expectedDate = expectedDateOf(spec, facts);
  const parts = cutParts(spec, lines, headerLine);
  const owners = ownerOfLines(parts, headerLine);
  const length = nonBlank > spec.maxLines ? [
    finding(
      "length",
      `The draft has ${nonBlank} lines; the spec allows at most ${spec.maxLines}.`
    )
  ] : [];
  const perLine = [];
  const shown2 = /* @__PURE__ */ new Map();
  lines.forEach((text2, index) => {
    const owner = owners.get(index + 1);
    if (!owner) {
      return;
    }
    perLine.push(...bannedFindings(spec, text2, index + 1, owner));
    const checked = owner.type === "header" ? withoutHeaderDate(spec, text2) : text2;
    if (checked !== void 0) {
      const body = bodyFindings(spec, checked, index + 1, owner, facts, expectedDate);
      perLine.push(...body.findings);
      if (owner.type !== "header") {
        shown2.set(index + 1, body.numbers);
      }
    }
  });
  const findings = [
    ...length,
    ...headerFindings(spec, lines[headerLine - 1] ?? "", headerLine, expectedDate),
    ...structureFindings(spec, parts),
    ...emptySectionFindings(spec, parts, lines),
    ...perLine,
    ...requiredFindings(spec, parts, shown2, facts, lines)
  ];
  return { lines, headerLine, parts, findings, expectedDate };
}
function checkReport(spec, draft, facts) {
  const findings = analyzeDraft(spec, draft, facts).findings.map(({ rule, severity, message }) => ({
    rule,
    severity,
    message
  }));
  return { pass: findings.length === 0, findings };
}

// data/report-specs/digest.json
var digest_default = {
  schema: "report-spec.v1",
  name: "digest",
  maxLines: 12,
  maxDecimals: 2,
  header: {
    pattern: "^Brava digest \xB7 (?<date>\\d{1,2} [A-Z][a-z]{2})(?: \xB7 \\S.*)?$",
    dateFact: "asOf.date",
    example: "Brava digest \xB7 8 Dec \xB7 Strategy 61",
    fallback: "Brava digest \xB7 {date}"
  },
  sections: [
    {
      name: "Balance",
      prefix: "Balance:",
      requiredFacts: ["portfolio.totalUsd"],
      fallback: "Balance: Brava did not return it today."
    },
    {
      name: "Yield",
      prefix: "Yield:",
      requiredFacts: ["portfolio.apyPct"],
      fallback: "Yield: Brava did not return it today."
    },
    {
      name: "Flags on held pools",
      prefix: "Flags on held pools:",
      requiredFacts: ["portfolio.flaggedPoolCount"],
      fallback: "Flags on held pools: Brava did not return them today."
    },
    {
      name: "Waiting for signature",
      prefix: "Waiting for signature:",
      requiredFacts: ["portfolio.waitingForSignature"],
      fallback: "Waiting for signature: Brava did not return it today."
    }
  ],
  bannedWords: ["safe", "safest", "guaranteed", "risk-free", "recommend", "recommended"],
  bannedPatterns: [
    {
      rule: "no-ids",
      pattern: "\\b(?:tgt|tg|pf|ws|ex|tx|wr)_[A-Za-z0-9]+\\b|\\b0x[0-9a-fA-F]{8,}\\b|\\bc[a-z0-9]{24}\\b|\\b[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\\b",
      message: "shows a raw id"
    },
    {
      rule: "no-tool-names",
      pattern: "\\bbrava_[a-z_]+\\b",
      message: "names a tool"
    },
    {
      rule: "no-timestamps",
      pattern: "\\b\\d{4}-\\d{2}-\\d{2}(?:T[0-9:.]+Z?)?",
      message: "shows a long timestamp"
    }
  ],
  ignorePatterns: ["\\b\\d+-day\\b"]
};

// data/report-specs/pool.json
var pool_default = {
  schema: "report-spec.v1",
  name: "pool",
  maxLines: 2,
  maxDecimals: 2,
  header: {
    pattern: "^Brava pool report \xB7 (?<date>\\d{1,2} [A-Z][a-z]{2})$",
    dateFact: "week.end",
    example: "Brava pool report \xB7 14 Dec",
    fallback: "Brava pool report \xB7 {date}"
  },
  sections: [
    {
      name: "Thesis",
      prefix: "Thesis:",
      requiredFacts: [],
      fallback: "Thesis: the written thesis is missing or did not pass the check; the tables below hold the figures."
    }
  ],
  bannedWords: ["safe", "safest", "guaranteed", "risk-free", "recommend", "recommended"],
  bannedPatterns: [
    {
      rule: "no-ids",
      pattern: "\\b(?:tgt|tg|pf|ws|ex|tx|wr)_[A-Za-z0-9]+\\b|\\b0x[0-9a-fA-F]{8,}\\b|\\bc[a-z0-9]{24}\\b|\\b(?=[a-z0-9-]*(?:\\d|usdc|usdt|usds|dai|eurc|pyusd|gho|eth))[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\\b",
      message: "shows a raw id"
    },
    {
      rule: "no-tool-names",
      pattern: "\\bbrava_[a-z_]+\\b",
      message: "names a tool"
    },
    {
      rule: "no-timestamps",
      pattern: "\\b\\d{4}-\\d{2}-\\d{2}(?:T[0-9:.]+Z?)?",
      message: "shows a long timestamp"
    }
  ],
  ignorePatterns: ["\\b\\d+-day\\b"]
};

// data/report-specs/weekly.json
var weekly_default = {
  schema: "report-spec.v1",
  name: "weekly",
  maxLines: 6,
  maxDecimals: 2,
  header: {
    pattern: "^Brava weekly report \xB7 (?<date>\\d{1,2} [A-Z][a-z]{2})$",
    dateFact: "week.end",
    example: "Brava weekly report \xB7 14 Dec",
    fallback: "Brava weekly report \xB7 {date}"
  },
  sections: [
    {
      name: "Summary",
      prefix: "Summary:",
      requiredFacts: [],
      fallback: "Summary: the written summary is missing or did not pass the check; the tables below hold the figures."
    },
    {
      name: "Rationale",
      prefix: "Rationale:",
      requiredFacts: [],
      fallback: "Rationale: the written rationale is missing or did not pass the check; the decision table holds the reason."
    }
  ],
  bannedWords: ["safe", "safest", "guaranteed", "risk-free", "recommend", "recommended"],
  bannedPatterns: [
    {
      rule: "no-ids",
      pattern: "\\b(?:tgt|tg|pf|ws|ex|tx|wr)_[A-Za-z0-9]+\\b|\\b0x[0-9a-fA-F]{8,}\\b|\\bc[a-z0-9]{24}\\b|\\b(?=[a-z0-9-]*(?:\\d|usdc|usdt|usds|dai|eurc|pyusd|gho|eth))[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\\b",
      message: "shows a raw id"
    },
    {
      rule: "no-tool-names",
      pattern: "\\bbrava_[a-z_]+\\b",
      message: "names a tool"
    },
    {
      rule: "no-timestamps",
      pattern: "\\b\\d{4}-\\d{2}-\\d{2}(?:T[0-9:.]+Z?)?",
      message: "shows a long timestamp"
    }
  ],
  ignorePatterns: ["\\b\\d+-day\\b"]
};

// src/contracts/report-spec.ts
var pattern = external_exports.string().min(1);
var reportSection = external_exports.object({
  name: external_exports.string().min(1),
  prefix: external_exports.string().min(1),
  requiredFacts: external_exports.array(external_exports.string().min(1)),
  fallback: external_exports.string().min(1)
}).strict();
var reportSpecV1 = external_exports.object({
  schema: external_exports.literal("report-spec.v1"),
  name: external_exports.string().min(1),
  maxLines: external_exports.number().int().positive().describe("At most this many non-blank lines."),
  maxDecimals: external_exports.number().int().min(0),
  header: external_exports.object({
    pattern: pattern.describe(
      "The first line must match; a named group `date` holds the date."
    ),
    dateFact: external_exports.string().min(1).describe("The fact whose date the header must show."),
    example: external_exports.string().min(1),
    fallback: external_exports.string().min(1).describe('`{date}` is replaced by the date fact, as "8 Dec".')
  }).strict(),
  sections: external_exports.array(reportSection).min(1),
  bannedWords: external_exports.array(external_exports.string().min(1)),
  bannedPatterns: external_exports.array(
    external_exports.object({ rule: external_exports.string().min(1), pattern, message: external_exports.string().min(1) }).strict()
  ),
  ignorePatterns: external_exports.array(pattern).describe("Text that is not a number, removed before the number check.")
}).strict();

// src/use-cases/shared/report-specs.ts
var REPORT_SPECS = {
  digest: reportSpecV1.parse(digest_default),
  weekly: reportSpecV1.parse(weekly_default),
  pool: reportSpecV1.parse(pool_default)
};
function findReportSpec(name) {
  return Object.hasOwn(REPORT_SPECS, name) ? REPORT_SPECS[name] : void 0;
}
function unknownSpecError(label, name) {
  return makeError("INVALID_INPUT", {
    message: `${label} has no spec called ${name}.`,
    missing: ["--spec"],
    next: `use --spec ${Object.keys(REPORT_SPECS).join(", ")}`
  });
}

// src/use-cases/report-check.ts
function runReportCheck(request2, deps) {
  const checked = checkInput("report check", reportCheckInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { draft, spec: specName2, facts } = checked.input;
  const spec = findReportSpec(specName2);
  if (!spec) {
    return unknownSpecError("report check", specName2);
  }
  const draftFile = readFlagTextFile(deps.reader, draft, "--draft", {
    label: "report check",
    next: "save the draft in a file and pass --draft <file>"
  });
  if (!draftFile.ok) {
    return draftFile.error;
  }
  const factsFile = readFlagContractFile(deps.reader, facts, "--facts", factsOutput, {
    label: "report check",
    contractName: "facts.output.v1",
    next: "run brava-treasury facts --snapshot <file> --out <file> and pass it as --facts"
  });
  if (!factsFile.ok) {
    return factsFile.error;
  }
  const result = checkReport(spec, draftFile.text, factsFile.value.facts);
  return checkOutput("report check", reportCheckOutput, {
    schema: "report-check.output.v1",
    ok: true,
    ...result
  });
}

// src/core/report-render.ts
var HEADER_NAME = "header";
var OUTSIDE_NAME = "outside the sections";
function reasonOf(analysis, belongs) {
  const rules = analysis.findings.flatMap((f) => f.owner && belongs(f.owner) ? [f.rule] : []);
  return [...new Set(rules)].join(", ");
}
function headerFallback(spec, expectedDate) {
  const { fallback } = spec.header;
  return expectedDate === void 0 ? (fallback.split("{date}")[0] ?? "").replace(/[\s\p{P}\p{S}]+$/u, "") : fallback.replace("{date}", expectedDate);
}
function renderParts(spec, analysis) {
  const fallbacks = [];
  const headerReason = reasonOf(analysis, (o) => o.type === "header");
  if (headerReason) {
    fallbacks.push({ section: HEADER_NAME, reason: headerReason });
  }
  const header = headerReason ? headerFallback(spec, analysis.expectedDate) : analysis.lines[analysis.headerLine - 1] ?? "";
  const sections = spec.sections.map((section) => {
    const reason = reasonOf(analysis, (o) => o.type === "section" && o.name === section.name);
    const part = analysis.parts.find((p) => p.kind === "section" && p.name === section.name);
    if (reason || !part) {
      fallbacks.push({ section: section.name, reason });
      return { name: section.name, lines: [section.fallback], replaced: true };
    }
    return {
      name: section.name,
      lines: part.lines.map((line) => analysis.lines[line - 1] ?? ""),
      replaced: false
    };
  });
  const outsideReason = reasonOf(analysis, (o) => o.type === "outside");
  if (outsideReason) {
    fallbacks.push({ section: OUTSIDE_NAME, reason: outsideReason });
  }
  const lengthReason = shortenToFit(spec, sections);
  fallbacks.push(...lengthReason.map((name) => ({ section: name, reason: "length" })));
  return { header, sections, fallbacks };
}
function renderReport(spec, analysis) {
  const { header, sections, fallbacks } = renderParts(spec, analysis);
  const text2 = [header, ...sections.flatMap((section) => section.lines)].join("\n");
  return { text: `${text2}
`, fallbacks };
}
function shortenToFit(spec, blocks) {
  const shortened = [];
  const total = () => 1 + blocks.reduce((sum, block) => sum + block.lines.length, 0);
  for (const section of [...spec.sections].reverse()) {
    if (total() <= spec.maxLines) {
      break;
    }
    const block = blocks.find((b) => b.name === section.name);
    if (block && !block.replaced && block.lines.length > 1) {
      block.lines = [section.fallback];
      block.replaced = true;
      shortened.push(section.name);
    }
  }
  return shortened;
}

// src/use-cases/report-render.ts
function runReportRender(request2, deps) {
  const checked = checkInput("report render", reportRenderInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { draft, spec: specName2, facts, out } = checked.input;
  const spec = findReportSpec(specName2);
  if (!spec) {
    return unknownSpecError("report render", specName2);
  }
  const draftFile = readFlagTextFile(deps.reader, draft, "--draft", {
    label: "report render",
    next: "save the draft in a file and pass --draft <file>"
  });
  if (!draftFile.ok) {
    return draftFile.error;
  }
  const factsFile = readFlagContractFile(deps.reader, facts, "--facts", factsOutput, {
    label: "report render",
    contractName: "facts.output.v1",
    next: "run brava-treasury facts --snapshot <file> --out <file> and pass it as --facts"
  });
  if (!factsFile.ok) {
    return factsFile.error;
  }
  const analysis = analyzeDraft(spec, draftFile.text, factsFile.value.facts);
  const { text: text2, fallbacks } = renderReport(spec, analysis);
  const answer = checkOutput("report render", reportRenderOutput, {
    schema: "report-render.output.v1",
    ok: true,
    text: text2,
    fallbacks
  });
  if (!answer.ok) {
    return answer;
  }
  return writeOut(deps.writer, out, text2, "report render") ?? answer;
}

// src/core/pdf-widths.ts
var HELVETICA_ASCII = [
  278,
  278,
  355,
  556,
  556,
  889,
  667,
  191,
  333,
  333,
  389,
  584,
  278,
  333,
  278,
  278,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  278,
  278,
  584,
  584,
  584,
  556,
  1015,
  667,
  667,
  722,
  722,
  667,
  611,
  778,
  722,
  278,
  500,
  667,
  556,
  833,
  722,
  778,
  667,
  778,
  722,
  667,
  611,
  722,
  667,
  944,
  667,
  667,
  611,
  278,
  278,
  278,
  469,
  556,
  333,
  556,
  556,
  500,
  556,
  556,
  278,
  556,
  556,
  222,
  222,
  500,
  222,
  833,
  556,
  556,
  556,
  556,
  333,
  500,
  278,
  556,
  500,
  722,
  500,
  500,
  500,
  334,
  260,
  334,
  584
];
var HELVETICA_BOLD_ASCII = [
  278,
  333,
  474,
  556,
  556,
  889,
  722,
  238,
  333,
  333,
  389,
  584,
  278,
  333,
  278,
  278,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  556,
  333,
  333,
  584,
  584,
  584,
  611,
  975,
  722,
  722,
  722,
  722,
  667,
  611,
  778,
  722,
  278,
  556,
  722,
  611,
  833,
  722,
  778,
  667,
  778,
  722,
  667,
  611,
  722,
  667,
  944,
  667,
  667,
  611,
  333,
  278,
  333,
  584,
  556,
  333,
  556,
  611,
  556,
  611,
  556,
  333,
  611,
  611,
  278,
  278,
  556,
  278,
  889,
  611,
  611,
  611,
  611,
  389,
  556,
  333,
  611,
  556,
  778,
  556,
  556,
  500,
  389,
  280,
  389,
  584
];
var OTHER = {
  128: [556, 556],
  // euro
  130: [222, 278],
  131: [556, 556],
  132: [333, 500],
  133: [1e3, 1e3],
  // ellipsis
  134: [556, 556],
  135: [556, 556],
  136: [333, 333],
  137: [1e3, 1e3],
  138: [667, 667],
  139: [333, 333],
  140: [1e3, 1e3],
  142: [611, 611],
  145: [222, 278],
  146: [222, 278],
  147: [333, 500],
  148: [333, 500],
  149: [350, 350],
  // bullet
  150: [556, 556],
  // en dash
  151: [1e3, 1e3],
  // em dash
  152: [333, 333],
  153: [1e3, 1e3],
  154: [500, 556],
  155: [333, 333],
  156: [944, 944],
  158: [500, 500],
  159: [667, 667],
  160: [278, 278],
  161: [333, 333],
  162: [556, 556],
  163: [556, 556],
  164: [556, 556],
  165: [556, 556],
  166: [260, 280],
  167: [556, 556],
  168: [333, 333],
  169: [737, 737],
  170: [370, 370],
  171: [556, 556],
  172: [584, 584],
  173: [333, 333],
  174: [737, 737],
  175: [333, 333],
  176: [400, 400],
  177: [584, 584],
  178: [333, 333],
  179: [333, 333],
  180: [333, 333],
  181: [556, 611],
  182: [537, 556],
  183: [278, 278],
  // middle dot
  184: [333, 333],
  185: [333, 333],
  186: [365, 365],
  187: [556, 556],
  188: [834, 834],
  189: [834, 834],
  190: [834, 834],
  191: [611, 611],
  198: [1e3, 1e3],
  208: [722, 722],
  215: [584, 584],
  216: [778, 778],
  222: [667, 667],
  223: [611, 611],
  230: [889, 889],
  240: [556, 611],
  247: [584, 584],
  248: [611, 611],
  254: [556, 611]
};
var ACCENT_BASE = "AAAAAA?CEEEEIIII?NOOOOO??UUUUY??aaaaaa?ceeeeiiii?nooooo??uuuuy?y";
var FALLBACK_WIDTH = 556;
function charWidth(code, bold) {
  const table = bold ? HELVETICA_BOLD_ASCII : HELVETICA_ASCII;
  if (code >= 32 && code <= 126) {
    return table[code - 32] ?? FALLBACK_WIDTH;
  }
  const other = OTHER[code];
  if (other) {
    return other[bold ? 1 : 0];
  }
  const base = code >= 192 && code <= 255 ? ACCENT_BASE.charCodeAt(code - 192) : 0;
  if (base >= 32 && base <= 126) {
    return table[base - 32] ?? FALLBACK_WIDTH;
  }
  return FALLBACK_WIDTH;
}

// src/core/pdf.ts
var PAGE_WIDTH = 595;
var PAGE_HEIGHT = 842;
var MARGIN = 50;
var TEXT_WIDTH = PAGE_WIDTH - 2 * MARGIN;
var PAGE_TOP = PAGE_HEIGHT - MARGIN;
var BODY_BOTTOM = MARGIN + 22;
var FOOTER_BASELINE = MARGIN;
var BODY_BOTTOM_SPACE = PAGE_TOP - BODY_BOTTOM;
var BODY_SIZE = 10;
var BODY_LINE = 13;
var TITLE_SIZE = 16;
var TITLE_LINE = 20;
var HEADING_SIZE = 12;
var HEADING_LINE = 16;
var FOOTER_SIZE = 8;
var SECTION_GAP = 10;
var BLOCK_GAP = 6;
var COLUMN_GAP = 8;
var BULLET_INDENT = 14;
var CP1252_EXTRAS = [
  [8364, 128],
  [8218, 130],
  [402, 131],
  [8222, 132],
  [8230, 133],
  [8224, 134],
  [8225, 135],
  [710, 136],
  [8240, 137],
  [352, 138],
  [8249, 139],
  [338, 140],
  [381, 142],
  [8216, 145],
  [8217, 146],
  [8220, 147],
  [8221, 148],
  [8226, 149],
  [8211, 150],
  [8212, 151],
  [732, 152],
  [8482, 153],
  [353, 154],
  [8250, 155],
  [339, 156],
  [382, 158],
  [376, 159]
];
var WIN_ANSI_BY_CODE_POINT = new Map(CP1252_EXTRAS);
var MINUS_SIGN = 8722;
var PLAIN_LETTER = /* @__PURE__ */ new Map([[8366, "T"]]);
function toWinAnsi(text2) {
  let out = "";
  for (const char of text2) {
    const cp = char.codePointAt(0) ?? 0;
    if (cp < 32 || cp === 127) {
      out += " ";
    } else if (cp < 127) {
      out += char;
    } else if (cp === MINUS_SIGN) {
      out += "-";
    } else if (PLAIN_LETTER.has(cp)) {
      out += PLAIN_LETTER.get(cp);
    } else if (cp >= 160 && cp <= 255) {
      out += char;
    } else {
      const byte = WIN_ANSI_BY_CODE_POINT.get(cp);
      out += byte === void 0 ? "?" : String.fromCharCode(byte);
    }
  }
  return out;
}
function escapePdfText(text2) {
  let out = "";
  for (const char of text2) {
    const code = char.charCodeAt(0);
    if (char === "\\" || char === "(" || char === ")") {
      out += `\\${char}`;
    } else if (code < 32 || code > 126) {
      out += `\\${code.toString(8).padStart(3, "0")}`;
    } else {
      out += char;
    }
  }
  return out;
}
function textWidth(text2, bold, size) {
  let units = 0;
  for (let i = 0; i < text2.length; i++) {
    units += charWidth(text2.charCodeAt(i), bold);
  }
  return units * size / 1e3;
}
function breakLongWord(word, bold, size, maxWidth) {
  const pieces = [];
  let piece = "";
  for (const char of word) {
    if (piece !== "" && textWidth(piece + char, bold, size) > maxWidth) {
      pieces.push(piece);
      piece = "";
    }
    piece += char;
  }
  if (piece !== "") {
    pieces.push(piece);
  }
  return pieces;
}
function wrapText(text2, bold, size, maxWidth) {
  const lines = [];
  let line = "";
  for (const word of text2.split(" ").filter((w) => w !== "")) {
    for (const piece of breakLongWord(word, bold, size, maxWidth)) {
      const candidate = line === "" ? piece : `${line} ${piece}`;
      if (line === "" || textWidth(candidate, bold, size) <= maxWidth) {
        line = candidate;
      } else {
        lines.push(line);
        line = piece;
      }
    }
  }
  if (line !== "" || lines.length === 0) {
    lines.push(line);
  }
  return lines;
}
function startPage(cursor) {
  cursor.pages.push([]);
  cursor.y = PAGE_TOP;
}
function ensureRoom(cursor, height) {
  if (cursor.y < PAGE_TOP && cursor.y - height < BODY_BOTTOM) {
    startPage(cursor);
  }
}
function addGap(cursor, gap) {
  if (cursor.y < PAGE_TOP) {
    cursor.y -= gap;
  }
}
function putLine(cursor, pieces, lineHeight) {
  ensureRoom(cursor, lineHeight);
  const page = cursor.pages[cursor.pages.length - 1];
  if (!page) {
    return;
  }
  for (const piece of pieces) {
    if (piece.text === "") {
      continue;
    }
    page.push({ ...piece, y: cursor.y - piece.size });
  }
  cursor.y -= lineHeight;
}
function putWrapped(cursor, text2, style) {
  const x = style.x ?? MARGIN;
  const width = style.width ?? TEXT_WIDTH;
  for (const line of wrapText(toWinAnsi(text2), style.bold, style.size, width)) {
    putLine(cursor, [{ x, text: line, bold: style.bold, size: style.size }], style.line);
  }
}
function longestWordWidth(text2, bold) {
  return Math.max(0, ...text2.split(" ").map((w) => textWidth(w, bold, BODY_SIZE)));
}
function capFloors(floors, width) {
  const sorted = [...floors].sort((a, b) => a - b);
  let rest = width;
  let left = sorted.length;
  for (const floor of sorted) {
    const fair = rest / left;
    if (floor > fair) {
      return floors.map((f) => Math.min(f, fair));
    }
    rest -= floor;
    left -= 1;
  }
  return floors;
}
function columnWidths(grid, columnCount) {
  const wanted = [];
  const floors = [];
  for (let c = 0; c < columnCount; c++) {
    let want = 0;
    let floor = 0;
    for (const row of grid) {
      const cell2 = row[c];
      if (!cell2) {
        continue;
      }
      want = Math.max(want, textWidth(cell2.text, cell2.bold, BODY_SIZE));
      floor = Math.max(floor, longestWordWidth(cell2.text, cell2.bold));
    }
    wanted.push(want + COLUMN_GAP);
    floors.push(Math.min(floor + COLUMN_GAP, want + COLUMN_GAP));
  }
  const totalWanted = wanted.reduce((a, b) => a + b, 0);
  if (totalWanted <= TEXT_WIDTH) {
    return wanted;
  }
  const totalFloor = floors.reduce((a, b) => a + b, 0);
  if (totalFloor >= TEXT_WIDTH) {
    return capFloors(floors, TEXT_WIDTH);
  }
  const spare = TEXT_WIDTH - totalFloor;
  const extraWanted = totalWanted - totalFloor;
  return floors.map((f, c) => f + ((wanted[c] ?? 0) - f) * spare / extraWanted);
}
function needsNewPage(cursor, height) {
  return cursor.y < PAGE_TOP && cursor.y - height < BODY_BOTTOM;
}
function rowLines(cells, widths) {
  const wrapped = cells.map(
    (cell2, c) => wrapText(cell2.text, cell2.bold, BODY_SIZE, Math.max(1, (widths[c] ?? 0) - COLUMN_GAP))
  );
  const lineCount = Math.max(...wrapped.map((lines2) => lines2.length));
  const lines = [];
  for (let i = 0; i < lineCount; i++) {
    let x = MARGIN;
    const pieces = [];
    cells.forEach((cell2, c) => {
      pieces.push({ x, text: wrapped[c]?.[i] ?? "", bold: cell2.bold, size: BODY_SIZE });
      x += widths[c] ?? 0;
    });
    lines.push(pieces);
  }
  return lines;
}
function putRow(cursor, lines, header = []) {
  const headerHeight = header.length * BODY_LINE;
  const newPage = () => {
    startPage(cursor);
    for (const line of header) {
      putLine(cursor, line, BODY_LINE);
    }
  };
  const rowHeight = lines.length * BODY_LINE;
  if (rowHeight + headerHeight <= BODY_BOTTOM_SPACE && needsNewPage(cursor, rowHeight)) {
    newPage();
  }
  for (const line of lines) {
    if (needsNewPage(cursor, BODY_LINE)) {
      newPage();
    }
    putLine(cursor, line, BODY_LINE);
  }
}
function putTable(cursor, columns, rows) {
  if (columns.length === 0) {
    return;
  }
  const grid = [
    columns.map((text2) => ({ text: toWinAnsi(text2), bold: true })),
    ...rows.map((row) => columns.map((_, c) => ({ text: toWinAnsi(row[c] ?? ""), bold: false })))
  ];
  const widths = columnWidths(grid, columns.length);
  const [headerCells, ...bodyRows] = grid;
  const header = rowLines(headerCells ?? [], widths);
  const body = bodyRows.map((row) => rowLines(row, widths));
  const headerHeight = header.length * BODY_LINE;
  const firstHeight = (body[0]?.length ?? 0) * BODY_LINE;
  const keptWhole = headerHeight + firstHeight <= BODY_BOTTOM_SPACE;
  ensureRoom(cursor, headerHeight + (keptWhole ? firstHeight : BODY_LINE));
  for (const line of header) {
    putLine(cursor, line, BODY_LINE);
  }
  for (const lines of body) {
    putRow(cursor, lines, header);
  }
}
function putKeyValues(cursor, rows) {
  if (rows.length === 0) {
    return;
  }
  const grid = rows.map((row) => [
    { text: toWinAnsi(row.key), bold: true },
    { text: toWinAnsi(row.value), bold: false }
  ]);
  const keyWidth = Math.min(
    Math.max(...grid.map((row) => textWidth(row[0]?.text ?? "", true, BODY_SIZE))) + COLUMN_GAP,
    TEXT_WIDTH / 3
  );
  const widths = [keyWidth, TEXT_WIDTH - keyWidth];
  for (const row of grid) {
    putRow(cursor, rowLines(row, widths));
  }
}
function putBullets(cursor, items) {
  const bullet = toWinAnsi("\u2022");
  for (const item of items) {
    const lines = wrapText(toWinAnsi(item), false, BODY_SIZE, TEXT_WIDTH - BULLET_INDENT);
    lines.forEach((line, i) => {
      const pieces = [
        { x: MARGIN + BULLET_INDENT, text: line, bold: false, size: BODY_SIZE }
      ];
      if (i === 0) {
        pieces.push({ x: MARGIN, text: bullet, bold: false, size: BODY_SIZE });
      }
      putLine(cursor, pieces, BODY_LINE);
    });
  }
}
function putBlock(cursor, block) {
  switch (block.kind) {
    case "paragraph":
      putWrapped(cursor, block.text, { bold: false, size: BODY_SIZE, line: BODY_LINE });
      return;
    case "keyValues":
      putKeyValues(cursor, block.rows);
      return;
    case "bullets":
      putBullets(cursor, block.items);
      return;
    case "table":
      putTable(cursor, block.columns, block.rows);
      return;
  }
}
function layoutPages(doc) {
  const cursor = { pages: [[]], y: PAGE_TOP };
  putWrapped(cursor, doc.title, { bold: true, size: TITLE_SIZE, line: TITLE_LINE });
  if (doc.subtitle !== "") {
    putWrapped(cursor, doc.subtitle, { bold: false, size: BODY_SIZE, line: BODY_LINE });
  }
  for (const section of doc.sections) {
    ensureRoom(cursor, SECTION_GAP + HEADING_LINE + 2 * BODY_LINE);
    addGap(cursor, SECTION_GAP);
    putWrapped(cursor, section.heading, { bold: true, size: HEADING_SIZE, line: HEADING_LINE });
    for (const block of section.blocks) {
      putBlock(cursor, block);
      addGap(cursor, BLOCK_GAP);
    }
  }
  return cursor.pages;
}
function footerText(title, page) {
  const fits = (text2) => textWidth(text2, false, FOOTER_SIZE) <= TEXT_WIDTH;
  const full = toWinAnsi(`${title}${page}`);
  if (fits(full)) {
    return full;
  }
  const chars = [...title];
  for (let keep = chars.length - 1; keep > 0; keep--) {
    const text2 = toWinAnsi(`${chars.slice(0, keep).join("").trimEnd()}...${page}`);
    if (fits(text2)) {
      return text2;
    }
  }
  return toWinAnsi(`...${page}`);
}
function addFooters(pages, title) {
  pages.forEach((page, i) => {
    const text2 = footerText(title, ` \xB7 page ${i + 1} of ${pages.length}`);
    page.push({ x: MARGIN, y: FOOTER_BASELINE, text: text2, bold: false, size: FOOTER_SIZE });
  });
}
function num(value) {
  return String(Math.round(value * 100) / 100);
}
function contentStream(page) {
  return page.map(
    (item) => `BT /${item.bold ? "F2" : "F1"} ${item.size} Tf ${num(item.x)} ${num(item.y)} Td (${escapePdfText(item.text)}) Tj ET
`
  ).join("");
}
function creationDate(createdAt) {
  const ms = Date.parse(createdAt);
  const iso = new Date(Number.isNaN(ms) ? 0 : ms).toISOString();
  return `D:${iso.slice(0, 19).replace(/[-:T]/g, "")}Z`;
}
function utf16Hex(text2) {
  let hex2 = "FEFF";
  for (let i = 0; i < text2.length; i++) {
    hex2 += text2.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0");
  }
  return `<${hex2}>`;
}
var FONT_REGULAR_OBJECT = 3;
var FONT_BOLD_OBJECT = 4;
var INFO_OBJECT = 5;
var FIRST_PAGE_OBJECT = 6;
function objectBodies(doc, pages) {
  const pageObject = (i) => FIRST_PAGE_OBJECT + 2 * i;
  const kids = pages.map((_, i) => `${pageObject(i)} 0 R`).join(" ");
  const bodies = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Title ${utf16Hex(doc.title)} /CreationDate (${creationDate(doc.createdAt)}) /Producer (brava-treasury) >>`
  ];
  pages.forEach((page, i) => {
    const stream = contentStream(page);
    bodies.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 ${FONT_REGULAR_OBJECT} 0 R /F2 ${FONT_BOLD_OBJECT} 0 R >> >> /Contents ${pageObject(i) + 1} 0 R >>`,
      `<< /Length ${stream.length} >>
stream
${stream}endstream`
    );
  });
  return bodies;
}
function assembleFile(bodies) {
  let file = "%PDF-1.4\n";
  const offsets = [];
  bodies.forEach((body, i) => {
    offsets.push(file.length);
    file += `${i + 1} 0 obj
${body}
endobj
`;
  });
  const xrefOffset = file.length;
  const size = bodies.length + 1;
  file += `xref
0 ${size}
0000000000 65535 f 
`;
  for (const offset of offsets) {
    file += `${String(offset).padStart(10, "0")} 00000 n 
`;
  }
  file += `trailer
<< /Size ${size} /Root 1 0 R /Info ${INFO_OBJECT} 0 R >>
`;
  file += `startxref
${xrefOffset}
%%EOF
`;
  return file;
}
function renderPdf(doc) {
  const pages = layoutPages(doc);
  addFooters(pages, doc.title);
  return { pdf: assembleFile(objectBodies(doc, pages)), pages: pages.length };
}

// src/core/pool-history.ts
var DAY = /^\d{4}-\d{2}-\d{2}$/;
function isCalendarDay(day) {
  const ms = Date.parse(`${day}T00:00:00Z`);
  return !Number.isNaN(ms) && new Date(ms).toISOString().slice(0, 10) === day;
}
var isObject5 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function marketRows(answer) {
  const data = isObject5(answer) ? answer.data : void 0;
  const pools = isObject5(data) ? data.pools : void 0;
  return Array.isArray(pools) ? pools : void 0;
}
function historyOf(row) {
  const saved = isObject5(row.history) ? row.history : {};
  const metric = isObject5(saved.apyDailyPct) ? saved.apyDailyPct : {};
  const points = Array.isArray(metric.points) ? metric.points : [];
  const byDay = /* @__PURE__ */ new Map();
  const repeated = /* @__PURE__ */ new Set();
  for (const point of points) {
    if (!isObject5(point) || typeof point.t !== "string" || !DAY.test(point.t) || !isCalendarDay(point.t)) {
      continue;
    }
    if (byDay.has(point.t)) {
      repeated.add(point.t);
    }
    byDay.set(point.t, pointValue(point));
  }
  const history = [...byDay].flatMap(
    ([day, pct]) => pct === void 0 || repeated.has(day) ? [] : [{ day, pct: round(pct, 4) }]
  ).sort((a, b) => a.day < b.day ? -1 : 1);
  return { history, omittedPoints: points.length - history.length };
}
var text = (value) => typeof value === "string" && value.trim() !== "" ? value : void 0;
function poolMarket(answer, pool) {
  const row = keptMarketRow(answer, pool);
  if (row === void 0) {
    return void 0;
  }
  const description = text(row.shortDesc);
  const sourceOfYield = text(row.sourceOfYield);
  const { history, omittedPoints } = historyOf(row);
  return {
    history,
    omittedPoints,
    ...description !== void 0 ? { description } : {},
    ...sourceOfYield !== void 0 ? { sourceOfYield } : {}
  };
}

// src/core/report-format.ts
var NOT_RETURNED = "not returned";
var REPORT_DATE_SOURCE = "report date";
var MONTHS2 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function utcDay3(time) {
  const ms = Date.parse(time);
  return Number.isNaN(ms) ? void 0 : new Date(ms).toISOString().slice(0, 10);
}
function formatDate(day) {
  const parts = /^(\d{4})-(\d{2})-(\d{2})/.exec(day);
  const month = parts ? MONTHS2[Number(parts[2]) - 1] : void 0;
  return parts && month ? `${Number(parts[3])} ${month} ${parts[1]}` : day;
}
function grouped(digits2) {
  const [whole = "", fraction] = digits2.split(".");
  const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction === void 0 ? withCommas : `${withCommas}.${fraction}`;
}
function formatUsd(value) {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${grouped(Math.abs(round(value, 2)).toFixed(2))}`;
}
function formatPct(value) {
  return `${round(value, 2).toFixed(2)}%`;
}
function formatPoints(value) {
  return `${round(value, 2).toFixed(2)} points`;
}
function formatNumber(value) {
  const sign = value < 0 ? "-" : "";
  return `${sign}${grouped(String(Math.abs(value)))}`;
}
function formatVerdict(outcome) {
  return outcome === "INSUFFICIENT_DATA" ? "Not enough data" : outcome;
}
var capitalized = (text2) => text2.charAt(0).toUpperCase() + text2.slice(1);
function codeWords(code) {
  return capitalized(code.toLowerCase().replace(/[_-]+/g, " ").trim());
}
function fieldWords(name) {
  return capitalized(
    name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase().trim()
  );
}
var ISO_DATE_TIME = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?/g;
function datesInWords(text2) {
  return text2.replace(ISO_DATE_TIME, (time) => formatDate(utcDay3(time) ?? time));
}
var fact2 = (id, label, value, source, unit) => ({ id, label, value, ...unit !== void 0 ? { unit } : {}, source });
function poolName(snapshot, pool) {
  return snapshot.pools.find((p) => p.pool === pool)?.name ?? pool;
}
function factValueText(item) {
  const { value } = item;
  if (typeof value === "string") {
    if (item.id === "decision.outcome") {
      return formatVerdict(value);
    }
    if (item.id === "decision.reason") {
      return codeWords(value);
    }
    return /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatDate(value) : value;
  }
  switch (item.unit) {
    case "USD":
      return formatUsd(value);
    case "%":
      return formatPct(value);
    case "pp":
      return formatPoints(value);
    default:
      return formatNumber(value);
  }
}
function factText(facts, id) {
  const found = facts.find((item) => item.id === id);
  return found ? factValueText(found) : NOT_RETURNED;
}
var RULE_WORDS = {
  "weights.total": "Total of the split",
  "pool.known": "Pool in the data",
  "universe.status": "Pool status",
  "universe.asset": "Asset allowed",
  "universe.chain": "Chain allowed",
  "universe.protocol": "Protocol not banned",
  "universe.curator": "Curator not banned",
  "universe.minPoolTvlUsd": "Pool size",
  "universe.minWithdrawableUsd": "Withdrawable now",
  // BRV-3161: a pool's yield over the policy's 24-hour or 90-day window must be known.
  "universe.windowYield": "Yield over the window",
  "universe.minApyPct": "Lowest yield",
  // BRV-3161: the youngest pool age and the cap per curator.
  "universe.minPoolAgeDays": "Pool age",
  "cap.pool": "Share in one pool",
  "cap.protocol": "Share in one protocol",
  "cap.chain": "Share on one chain",
  "cap.asset": "Share in one asset",
  "cap.curator": "Share with one curator",
  "cap.curatorKnown": "Curator known",
  "risk.grade": "Risk grade",
  "risk.highShare": "Share in High-graded pools",
  "risk.lowShare": "Share in Low-graded pools"
};
var POOL_RULES = /* @__PURE__ */ new Set([
  "pool.known",
  "universe.status",
  "universe.asset",
  "universe.chain",
  "universe.protocol",
  "universe.curator",
  "universe.minPoolTvlUsd",
  "universe.minWithdrawableUsd",
  "universe.windowYield",
  "universe.minApyPct",
  "universe.minPoolAgeDays",
  "cap.pool",
  "cap.curatorKnown",
  "risk.grade"
]);
function ruleText(snapshot, rule) {
  const at2 = rule.indexOf(":");
  const kind = at2 === -1 ? rule : rule.slice(0, at2);
  const subject = at2 === -1 ? void 0 : rule.slice(at2 + 1);
  const words = RULE_WORDS[kind] ?? rule;
  if (subject === void 0) {
    return words;
  }
  return `${words}: ${POOL_RULES.has(kind) ? poolName(snapshot, subject) : subject}`;
}
function fixedAtLeastTwo(value, decimals) {
  return round(value, decimals).toFixed(decimals).replace(/(\.\d\d\d*?)0+$/, "$1");
}
function ruleValue(rule, value, absent2, decimals = 2) {
  if (value === null) {
    return absent2;
  }
  if (typeof value === "string") {
    return value;
  }
  if (rule.startsWith("universe.minPoolAgeDays")) {
    return `${formatNumber(value)} days`;
  }
  if (rule.startsWith("cap.") || rule === "weights.total" || rule === "risk.highShare" || rule === "risk.lowShare" || rule.startsWith("universe.minApyPct")) {
    return `${fixedAtLeastTwo(value, decimals)}%`;
  }
  if (rule.startsWith("universe.minPoolTvlUsd") || rule.startsWith("universe.minWithdrawableUsd")) {
    const sign = value < 0 ? "-" : "";
    return `${sign}$${grouped(fixedAtLeastTwo(Math.abs(value), decimals))}`;
  }
  return formatNumber(value);
}
function ruleValues(rule) {
  let decimals = 2;
  const cells = () => [
    ruleValue(rule.rule, rule.actual, NOT_RETURNED, decimals),
    ruleValue(rule.rule, rule.limit, "not set", decimals)
  ];
  let shown2 = cells();
  while (rule.result === "fail" && shown2[0] === shown2[1] && decimals < 12) {
    decimals += 1;
    shown2 = cells();
  }
  return shown2;
}
function rulesTable(snapshot, rules) {
  return {
    kind: "table",
    columns: ["Rule", "Value", "Limit", "Result"],
    rows: rules.map((rule) => [
      ruleText(snapshot, rule.rule),
      ...ruleValues(rule),
      capitalized(rule.result)
    ])
  };
}
var passCount = (rules) => rules.filter((rule) => rule.result === "pass").length;
var NOT_CHECKED_WHY = {
  "mandate-format": "the policy file cannot be read as a policy by this version of the tool.",
  "total-partial": "Brava returned only part of the total balance, so the shares cannot be checked.",
  grades: "the risk grades of this review are missing or do not match the policy.",
  unreadable: "the saved policy or snapshot could not be read."
};
var notChecked = (problem) => `The policy could not be checked: ${NOT_CHECKED_WHY[problem]}`;
var NO_DRAFT = "no draft";
function draftParts(spec, draft, facts) {
  if (draft === void 0) {
    return {
      sections: spec.sections.map((section) => ({
        name: section.name,
        lines: [section.fallback],
        replaced: true
      })),
      fallbacks: spec.sections.map((section) => ({ section: section.name, reason: NO_DRAFT }))
    };
  }
  const { sections, fallbacks } = renderParts(spec, analyzeDraft(spec, draft, facts));
  return { sections, fallbacks };
}

// src/core/pool-report.ts
var TITLE = "Brava pool report";
var NO_GRADE = "The review has no risk grade for this pool.";
var NO_HISTORY = "Brava returned no yield history for this pool.";
var SNAPSHOT_SOURCE = /^(?:snapshot|markets)\./;
var snapshotPool = (input) => input.snapshot.pools.find((row) => row.pool === input.pool.pool);
var isPartial = (input) => {
  const { strategy } = input.snapshot.portfolio;
  return strategy === void 0 ? input.snapshot.notes.some((note) => note.code === "TOTAL_PARTIAL") : strategy.partial === true;
};
var PARTIAL_SHARE = "not returned (the strategy's holdings are incomplete)";
var PARTIAL_MISSING = "The share of the strategy now: the holdings this share is measured on are incomplete (see the snapshot's notes), so the share is not known.";
function historySummary(history) {
  const values = history.map((row) => row.pct);
  return {
    days: history.length,
    firstDay: history[0]?.day ?? "",
    lastDay: history[history.length - 1]?.day ?? "",
    lowPct: Math.min(...values),
    highPct: Math.max(...values),
    averagePct: round(values.reduce((sum, value) => sum + value, 0) / values.length, 4)
  };
}
function poolIdFact(input) {
  const source = snapshotPool(input) !== void 0 ? "snapshot.pools" : input.pool.inPlay === "proposed-new" ? "decision.weights" : reviewedHoldings(input.snapshot).source;
  return fact2("pool.id", "Pool id", input.pool.pool, source);
}
function poolFacts(row) {
  if (row === void 0) {
    return [];
  }
  const facts = [];
  if (row.name !== void 0) {
    facts.push(fact2("pool.name", "Pool name", row.name, "snapshot.pools"));
  }
  facts.push(
    fact2("pool.protocol", "Protocol", row.protocol, "snapshot.pools"),
    fact2("pool.chain", "Chain", row.chain, "snapshot.pools"),
    fact2("pool.asset", "Asset", row.asset, "snapshot.pools")
  );
  if (row.tvlUsd !== void 0) {
    facts.push(fact2("pool.tvlUsd", "Pool size (TVL)", row.tvlUsd, "snapshot.pools", "USD"));
  }
  if (row.apyPct !== void 0) {
    facts.push(fact2("pool.apyPct", "30-day yield", row.apyPct, "snapshot.pools", "%"));
  }
  if (row.apy7dPct !== void 0) {
    facts.push(fact2("pool.apy7dPct", "7-day yield", row.apy7dPct, "snapshot.pools", "%"));
  }
  return facts;
}
function historyFacts(market) {
  if (market === void 0 || market.history.length === 0) {
    return [];
  }
  const source = "markets.history.apyDailyPct";
  const summary = historySummary(market.history);
  return [
    fact2("history.days", "Days of yield history", summary.days, source),
    fact2("history.firstDay", "First day of the history", summary.firstDay, source),
    fact2("history.lastDay", "Last day of the history", summary.lastDay, source),
    fact2("history.lowPct", "Lowest daily yield", summary.lowPct, source, "%"),
    fact2("history.highPct", "Highest daily yield", summary.highPct, source, "%"),
    fact2("history.averagePct", "Average daily yield", summary.averagePct, source, "%")
  ];
}
function poolReportFacts(input, rules) {
  const { decision, pool, policy } = input;
  const facts = [
    fact2("week.end", "Date of the report", utcDay3(input.now) ?? "", REPORT_DATE_SOURCE),
    fact2("decision.outcome", "Decision of the review", decision.outcome, "decision.outcome"),
    poolIdFact(input),
    ...poolFacts(snapshotPool(input))
  ];
  const holdings = reviewedHoldings(input.snapshot).source;
  facts.push(
    ...isPartial(input) ? [] : [fact2("share.now.pct", "Share of the strategy now", pool.nowPct, holdings, "%")],
    fact2("share.now.usd", "Dollars in the pool now", pool.nowUsd, holdings, "USD")
  );
  if (pool.afterPct !== null) {
    facts.push(
      fact2(
        "share.after.pct",
        "Proposed share of the strategy",
        pool.afterPct,
        "decision.weights",
        "%"
      )
    );
  }
  facts.push(...historyFacts(input.market));
  if (input.grade !== void 0) {
    facts.push(fact2("pool.grade", "Risk grade", capitalized(input.grade.grade), "grades.pools"));
  }
  if (rules.holdings !== void 0) {
    const failCount = rules.holdings.filter((rule) => rule.result === "fail").length;
    facts.push(
      fact2("compliance.failCount", "Rules about this pool the holdings fail", failCount, "comply")
    );
  }
  if (policy.version !== void 0) {
    facts.push(fact2("policy.version", "Policy version", policy.version, "mandate.version"));
  }
  return facts;
}
function isAboutPool(rule, pool, row) {
  const at2 = rule.indexOf(":");
  if (at2 === -1) {
    return false;
  }
  const kind = rule.slice(0, at2);
  const subject = rule.slice(at2 + 1);
  if (POOL_RULES.has(kind)) {
    return subject === pool;
  }
  if (row === void 0) {
    return false;
  }
  switch (kind) {
    case "cap.protocol":
      return groupOf("protocol", subject) === groupOf("protocol", row.protocol);
    case "cap.chain":
      return groupOf("chain", subject) === groupOf("chain", row.chain);
    case "cap.asset":
      return groupOf("asset", subject) === groupOf("asset", row.asset);
    default:
      return false;
  }
}
function poolRules(input) {
  const { fit } = input;
  if (!fit.checked) {
    return { holdings: void 0, proposal: void 0 };
  }
  const row = snapshotPool(input);
  const about = (rules) => rules.filter((rule) => isAboutPool(rule.rule, input.pool.pool, row));
  return {
    holdings: about(fit.holdings),
    proposal: fit.proposal === void 0 ? void 0 : about(fit.proposal)
  };
}
function summarySection(input, thesis) {
  return {
    heading: "Summary",
    blocks: [
      {
        kind: "keyValues",
        rows: [
          { key: "In play because", value: IN_PLAY_WORDS[input.pool.inPlay] },
          { key: "Verdict of the review", value: formatVerdict(input.decision.outcome) }
        ]
      },
      ...thesis.flatMap(
        (section) => section.lines.map((text2) => ({ kind: "paragraph", text: text2 }))
      )
    ]
  };
}
function curatorText(curator) {
  if (curator === void 0) {
    return NOT_RETURNED;
  }
  return curator ?? "none";
}
function poolSection(input, facts) {
  const row = snapshotPool(input);
  const rows = [
    { key: "Name", value: factText(facts, "pool.name") },
    { key: "Pool id", value: input.pool.pool },
    { key: "Protocol", value: factText(facts, "pool.protocol") },
    { key: "Chain", value: factText(facts, "pool.chain") },
    { key: "Asset", value: factText(facts, "pool.asset") },
    { key: "Curator", value: row === void 0 ? NOT_RETURNED : curatorText(row.curator) },
    { key: "Status", value: row?.status ?? NOT_RETURNED },
    { key: "Pool size (TVL)", value: factText(facts, "pool.tvlUsd") },
    { key: "30-day yield", value: factText(facts, "pool.apyPct") },
    { key: "7-day yield", value: factText(facts, "pool.apy7dPct") }
  ];
  const { market } = input;
  if (market?.description !== void 0) {
    rows.push({ key: "Brava's description", value: market.description });
  }
  if (market?.sourceOfYield !== void 0) {
    rows.push({ key: "Source of yield", value: codeWords(market.sourceOfYield) });
  }
  return { heading: "The pool", blocks: [{ kind: "keyValues", rows }] };
}
function shareSection(input) {
  const { pool, snapshot } = input;
  const strategy = snapshot.portfolio.strategy;
  const whose = strategy === void 0 ? "Shares of the whole workspace: the snapshot names no strategy." : `Shares of the strategy ${strategy.name}.`;
  return {
    heading: "Share of the strategy",
    blocks: [
      { kind: "paragraph", text: whose },
      {
        kind: "keyValues",
        rows: [
          { key: "Share now", value: isPartial(input) ? PARTIAL_SHARE : formatPct(pool.nowPct) },
          { key: "Dollars now", value: formatUsd(pool.nowUsd) },
          {
            key: "Share after the decision",
            value: pool.afterPct === null ? "no change proposed" : formatPct(pool.afterPct)
          }
        ]
      }
    ]
  };
}
function historySection(input, facts) {
  const history = input.market?.history ?? [];
  if (history.length === 0) {
    return { heading: "Yield history", blocks: [{ kind: "paragraph", text: NO_HISTORY }] };
  }
  return {
    heading: "Yield history",
    blocks: [
      {
        kind: "keyValues",
        rows: [
          { key: "Days", value: factText(facts, "history.days") },
          { key: "First day", value: factText(facts, "history.firstDay") },
          { key: "Last day", value: factText(facts, "history.lastDay") },
          { key: "Lowest", value: factText(facts, "history.lowPct") },
          { key: "Highest", value: factText(facts, "history.highPct") },
          { key: "Average", value: factText(facts, "history.averagePct") }
        ]
      },
      {
        kind: "table",
        columns: ["Day", "Yield"],
        rows: history.map((row) => [formatDate(row.day), formatPct(row.pct)])
      }
    ]
  };
}
function riskValue(ruleId2, value) {
  if (value === null) {
    return "not known";
  }
  switch (riskRule(ruleId2)?.unit) {
    case "usd":
      return formatUsd(value);
    case "pct":
      return formatPct(value);
    default:
      return formatNumber(round(value, 2));
  }
}
function riskLimit(ruleId2, limit) {
  const word = riskRule(ruleId2)?.direction === "atLeast" ? "from" : "up to";
  return `${word} ${riskValue(ruleId2, limit)}`;
}
var riskLabel = (ruleId2) => riskRule(ruleId2)?.label ?? ruleId2;
function gradeSection(input) {
  const { grade } = input;
  if (grade === void 0) {
    return { heading: "Risk grade", blocks: [{ kind: "paragraph", text: NO_GRADE }] };
  }
  const blocks = [
    {
      kind: "keyValues",
      rows: [
        { key: "Grade", value: capitalized(grade.grade) },
        {
          key: "Decided by",
          value: grade.decidedBy.length === 0 ? "none" : grade.decidedBy.map(riskLabel).join(", ")
        }
      ]
    }
  ];
  if (grade.rules.length > 0) {
    blocks.push({
      kind: "table",
      columns: ["Rule", "Value", "Low", "Medium", "Result"],
      rows: grade.rules.map((rule) => [
        riskLabel(rule.rule),
        riskValue(rule.rule, rule.value),
        riskLimit(rule.rule, rule.low),
        riskLimit(rule.rule, rule.medium),
        capitalized(rule.result)
      ])
    });
  }
  return { heading: "Risk grade", blocks };
}
function rulesBlocks(snapshot, what, rules) {
  if (rules.length === 0) {
    return [{ kind: "paragraph", text: `${what}: no rule of the policy is about this pool.` }];
  }
  return [
    {
      kind: "paragraph",
      text: `${what}, the rules about this pool: ${passCount(rules)} of ${rules.length} pass.`
    },
    rulesTable(snapshot, rules)
  ];
}
function fitSection(input, rules) {
  const { fit, snapshot } = input;
  if (!fit.checked) {
    return {
      heading: "Fit with the policy",
      blocks: [{ kind: "paragraph", text: notChecked(fit.problem) }]
    };
  }
  const blocks = rulesBlocks(
    snapshot,
    "The current holdings against the policy",
    rules.holdings ?? []
  );
  if (rules.proposal !== void 0) {
    blocks.push(...rulesBlocks(snapshot, "The proposed split against the policy", rules.proposal));
  }
  return { heading: "Fit with the policy", blocks };
}
function missingFigures(row) {
  if (row === void 0) {
    return ["Brava did not return the pool: its name, size and yields are not known."];
  }
  const absent2 = [
    ...row.name === void 0 ? ["Its name"] : [],
    ...row.tvlUsd === void 0 ? ["Its size (TVL)"] : [],
    ...row.apyPct === void 0 ? ["Its 30-day yield"] : [],
    ...row.apy7dPct === void 0 ? ["Its 7-day yield"] : []
  ];
  return absent2.map((what) => `${what}: Brava did not return it.`);
}
function omittedPointsLine(count2) {
  return count2 === 0 ? [] : [
    `${count2} daily yield ${count2 === 1 ? "point was" : "points were"} left out of the history (projected, interpolated or unreadable).`
  ];
}
function missingSection(input) {
  const { pool } = input.pool;
  const items = [
    ...missingFigures(snapshotPool(input)),
    ...isPartial(input) ? [PARTIAL_MISSING] : [],
    ...(input.market?.history.length ?? 0) === 0 ? [NO_HISTORY] : [],
    ...omittedPointsLine(input.market?.omittedPoints ?? 0),
    ...input.grade === void 0 ? [NO_GRADE] : [],
    ...input.fit.checked ? [] : [notChecked(input.fit.problem)],
    // The decision names a missing pool by a path that ends with its id.
    ...input.decision.missing.filter((what) => what === pool || what.endsWith(`.${pool}`)).map((what) => `Missing for the decision: ${what}`),
    ...input.snapshot.notes.filter((note) => note.pool === pool).map((note) => `${codeWords(note.code)}: ${note.message}`)
  ];
  return {
    heading: "Missing data",
    blocks: items.length === 0 ? [{ kind: "paragraph", text: "Nothing is missing." }] : [{ kind: "bullets", items }]
  };
}
function factsSection(facts, dates) {
  return {
    heading: "Facts and sources",
    blocks: [
      {
        kind: "table",
        columns: ["Fact", "Value", "Source", "As of"],
        rows: facts.map((item) => [
          item.label,
          factValueText(item),
          item.source,
          item.source.startsWith("markets.") ? dates.markets : SNAPSHOT_SOURCE.test(item.source) ? dates.snapshot : dates.report
        ])
      }
    ]
  };
}
function policySection(input) {
  const { version, status, hash } = input.policy;
  return {
    heading: "Policy version",
    blocks: [
      {
        kind: "keyValues",
        rows: [
          { key: "Version", value: version === void 0 ? NOT_RETURNED : formatNumber(version) },
          { key: "Status", value: status ?? NOT_RETURNED },
          { key: "Hash", value: hash ?? NOT_RETURNED }
        ]
      }
    ]
  };
}
function buildPoolReport(input) {
  const rules = poolRules(input);
  const facts = poolReportFacts(input, rules);
  const thesis = draftParts(input.spec, input.draft, facts);
  const asOfDay = input.snapshot.asOf === void 0 ? void 0 : utcDay3(input.snapshot.asOf);
  const snapshotDate = asOfDay === void 0 ? NOT_RETURNED : formatDate(asOfDay);
  const reportDate = formatDate(utcDay3(input.now) ?? "");
  const strategy = input.snapshot.portfolio.strategy?.name ?? NOT_RETURNED;
  const document = {
    title: `${TITLE} \xB7 ${poolName(input.snapshot, input.pool.pool)}`,
    subtitle: `Strategy ${strategy} \xB7 Issued ${reportDate} \xB7 Data as of ${snapshotDate}`,
    createdAt: input.now,
    sections: [
      summarySection(input, thesis.sections),
      poolSection(input, facts),
      shareSection(input),
      historySection(input, facts),
      gradeSection(input),
      fitSection(input, rules),
      missingSection(input),
      factsSection(facts, {
        snapshot: snapshotDate,
        markets: input.marketsDay === void 0 ? snapshotDate : formatDate(input.marketsDay),
        report: reportDate
      }),
      policySection(input)
    ]
  };
  return { document, facts, fallbacks: thesis.fallbacks };
}

// src/core/report-markdown.ts
function oneLine(text2) {
  return text2.replace(/\r?\n|\r/g, " ");
}
function inline(text2) {
  return oneLine(text2).replace(/[\\*_`[\]<&]/g, "\\$&");
}
function cell(text2) {
  return inline(text2).replace(/\|/g, "\\|");
}
function tableRow(cells) {
  return `| ${cells.map(cell).join(" | ")} |`;
}
function blockLines(block) {
  switch (block.kind) {
    case "paragraph":
      return [oneLine(block.text)];
    case "keyValues":
      return block.rows.map((row) => `- **${inline(row.key)}:** ${inline(row.value)}`);
    case "bullets":
      return block.items.map((item) => `- ${inline(item)}`);
    case "table":
      return [
        tableRow(block.columns),
        tableRow(block.columns.map(() => "---")),
        ...block.rows.map((row) => tableRow(row))
      ];
  }
}
function renderMarkdown(doc) {
  const lines = [`# ${doc.title}`, "", doc.subtitle, ""];
  for (const section of doc.sections) {
    lines.push(`## ${section.heading}`, "");
    for (const block of section.blocks) {
      lines.push(...blockLines(block), "");
    }
  }
  return lines.join("\n");
}

// src/use-cases/report-pool.ts
var LABEL4 = "report pool";
function marketsDay(answer) {
  const meta = isObject4(answer) && isObject4(answer.meta) ? answer.meta : {};
  return typeof meta.asOf === "string" ? utcDay3(meta.asOf) : void 0;
}
function readMarkets3(reader, path3) {
  const next = "pass the review's saved brava_markets answer (detail mode, include history), as the Yield Analyst saved it";
  const json = readJson(LABEL4, reader, path3, "--markets", next);
  if (!json.ok) {
    return json;
  }
  if (marketRows(json.value) === void 0) {
    return {
      ok: false,
      error: invalid2(
        LABEL4,
        path3,
        "--markets",
        "not a saved brava_markets answer with data.pools",
        next
      )
    };
  }
  return json;
}
function gradedPools(reader, path3, fit) {
  if (!fit.checked || path3 === void 0) {
    return [];
  }
  const read = readFlagContractFile(reader, path3, "--grades", gradeOutput, {
    label: LABEL4,
    contractName: "grade.output.v1",
    next: "pass the grade answer of this review"
  });
  if (!read.ok) {
    return [];
  }
  const listedTwice = new Set(
    read.value.notes.filter((note) => note.code === "DUPLICATE_POOL").map((note) => note.pool)
  );
  return read.value.pools.filter((row) => !listedTwice.has(row.pool));
}
function readDraft(reader, drafts, fileName) {
  if (drafts === void 0) {
    return { ok: true, text: void 0 };
  }
  const read = readFlagTextFile(
    reader,
    `${drafts.replace(/\/+$/, "")}/${fileName}.txt`,
    "--drafts",
    {
      label: LABEL4,
      next: "save each pool's draft as <drafts>/<file name>.txt, or leave --drafts out"
    }
  );
  if (read.ok) {
    return read;
  }
  return read.error.code === "MISSING_INPUT" ? { ok: true, text: void 0 } : read;
}
function onePoolReport(review, pool, draft, poolsDir) {
  const report = buildPoolReport({
    now: review.now,
    snapshot: review.snapshot,
    decision: review.decision,
    pool,
    market: poolMarket(review.markets, pool.pool),
    marketsDay: marketsDay(review.markets),
    grade: review.grades.find((row) => row.pool === pool.pool),
    policy: review.policy,
    fit: review.fit,
    spec: review.spec,
    draft
  });
  const facts = { schema: "facts.output.v1", ok: true, facts: report.facts };
  const checkedFacts = checkOutput(LABEL4, factsOutput, facts);
  if (!checkedFacts.ok) {
    return { ok: false, error: checkedFacts };
  }
  const pdf = renderPdf(report.document);
  const base = `${poolsDir}/${pool.fileName}`;
  const paths = { pdf: `${base}.pdf`, markdown: `${base}.md`, facts: `${base}.facts.json` };
  return {
    ok: true,
    entry: {
      pool: pool.pool,
      fileName: pool.fileName,
      inPlay: pool.inPlay,
      files: paths,
      pages: pdf.pages,
      fallbacks: report.fallbacks
    },
    files: [
      { path: paths.facts, text: jsonText(facts) },
      { path: paths.markdown, text: renderMarkdown(report.document) },
      { path: paths.pdf, text: pdf.pdf }
    ]
  };
}
function writeFiles(deps, outDir, files) {
  for (const file of files) {
    try {
      deps.writer.writeText(file.path, file.text);
    } catch {
      return makeError("INVALID_INPUT", {
        message: `${LABEL4} could not write ${file.path}.`,
        missing: ["--out-dir"],
        next: `check that ${outDir}/pools exists and can be written (mkdir -p ${outDir}/pools if it is missing), then run report pool again`
      });
    }
  }
  return void 0;
}
function readReview(input, reader) {
  const snapshot = readSnapshot(LABEL4, reader, input.snapshot);
  if (!snapshot.ok) {
    return snapshot;
  }
  const decision = readDecision(LABEL4, reader, input.decision);
  if (!decision.ok) {
    return decision;
  }
  const mandate = readJson(
    LABEL4,
    reader,
    input.mandate,
    "--mandate",
    "pass the active policy file: brava-treasury mandate set writes it"
  );
  if (!mandate.ok) {
    return mandate;
  }
  const mismatch = decisionInputsMismatch(LABEL4, reader, input.decision, {
    strategyId: snapshot.value.snapshot.portfolio.strategy?.id ?? "",
    snapshotAsOf: snapshot.value.snapshot.asOf,
    mandateHash: policyVersion(mandate.value).hash
  });
  if (mismatch !== void 0) {
    return { ok: false, error: mismatch };
  }
  const markets = readMarkets3(reader, input.markets);
  if (!markets.ok) {
    return markets;
  }
  const spec = findReportSpec("pool");
  if (!spec) {
    return {
      ok: false,
      error: makeError("INTERNAL_ERROR", {
        message: `${LABEL4} has no bundled pool spec.`,
        next: "report this to Brava with the command you ran"
      })
    };
  }
  const fit = policyFit(
    LABEL4,
    reader,
    { mandate: input.mandate, snapshot: input.snapshot, grades: input.grades, now: input.now },
    decision.value,
    snapshot.value.snapshot
  );
  return {
    ok: true,
    value: {
      now: input.now,
      snapshot: snapshot.value.snapshot,
      decision: decision.value,
      markets: markets.value,
      grades: gradedPools(reader, input.grades, fit),
      policy: policyVersion(mandate.value),
      fit,
      spec
    }
  };
}
function runReportPool(request2, deps) {
  const checked = checkInput(LABEL4, reportPoolInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const input = checked.input;
  if (!Number.isFinite(Date.parse(input.now))) {
    return makeError("INVALID_INPUT", {
      message: `${LABEL4} got --now ${input.now}, which is not a real time.`,
      missing: ["--now"],
      next: "pass --now as an ISO time with a zone between -23:59 and +23:59, like 2026-12-15T11:00:00Z"
    });
  }
  const review = readReview(input, deps.reader);
  if (!review.ok) {
    return review.error;
  }
  const { snapshot, decision } = review.value;
  const inPlay = poolsInPlay({
    holdings: reviewedHoldings(snapshot).holdings,
    outcome: decision.outcome,
    weights: decision.weights
  });
  const outDir = input.outDir.replace(/\/+$/, "");
  const entries = [];
  const files = [];
  for (const pool of inPlay.reports) {
    const draft = readDraft(deps.reader, input.drafts, pool.fileName);
    if (!draft.ok) {
      return draft.error;
    }
    const report = onePoolReport(review.value, pool, draft.text, `${outDir}/pools`);
    if (!report.ok) {
      return report.error;
    }
    entries.push(report.entry);
    files.push(...report.files);
  }
  const answer = checkOutput(LABEL4, reportPoolOutput, {
    schema: "report-pool.output.v1",
    ok: true,
    verdict: decision.outcome,
    reports: entries,
    omitted: inPlay.omitted
  });
  if (!answer.ok) {
    return answer;
  }
  return writeFiles(deps, outDir, files) ?? answer;
}

// src/core/weekly-report.ts
var TITLE2 = "Brava weekly report";
var DAY_MS3 = 24 * 60 * 60 * 1e3;
function extraUnit(key) {
  if (key.endsWith("Usd")) {
    return "USD";
  }
  return key.endsWith("Pct") ? "%" : void 0;
}
function extraValue(key, value) {
  if (value === null) {
    return NOT_RETURNED;
  }
  if (typeof value === "string") {
    return value;
  }
  switch (extraUnit(key)) {
    case "USD":
      return formatUsd(value);
    case "%":
      return formatPct(value);
    default:
      return formatNumber(round(value, 2));
  }
}
function weekOf(now) {
  const end = utcDay3(now) ?? "";
  const start = new Date(Date.parse(`${end}T00:00:00Z`) - 6 * DAY_MS3).toISOString().slice(0, 10);
  return { start, end };
}
var SNAPSHOT_SOURCE2 = /^snapshot\./;
var WINDOW_COLUMNS = {
  "24h": { field: "apy24hPct", words: "24-hour yield" },
  "7d": { field: "apy7dPct", words: "7-day yield" },
  "90d": { field: "apy90dPct", words: "90-day yield" }
};
function weeklyFacts(input, week) {
  const { decision, snapshot, policy, fit } = input;
  const facts = [...buildFacts(snapshot).facts];
  const window = WINDOW_COLUMNS[policy.yieldWindow ?? "30d"];
  if (window !== void 0) {
    for (const holding of snapshot.portfolio.holdings) {
      const row = snapshot.pools.find((pool) => pool.pool === holding.pool);
      const value = row?.[window.field];
      if (row !== void 0 && value !== void 0) {
        facts.push(
          fact2(
            `holding.${holding.pool}.${window.field}`,
            `${window.words} of ${row.name ?? holding.pool}`,
            value,
            "snapshot.pools",
            "%"
          )
        );
      }
    }
  }
  facts.push(fact2("week.start", "First day of the week", week.start, REPORT_DATE_SOURCE));
  facts.push(fact2("week.end", "Last day of the week", week.end, REPORT_DATE_SOURCE));
  facts.push(fact2("decision.outcome", "Decision", decision.outcome, "decision.outcome"));
  facts.push(
    fact2("decision.reason", "Reason for the decision", decision.reason, "decision.reason")
  );
  if (decision.gainPp !== null) {
    facts.push(
      fact2("decision.gainPp", "Yield gain of the move", decision.gainPp, "decision.gainPp", "pp")
    );
  }
  const shareLabel = decision.outcome === "HOLD" ? "Share kept in" : "Proposed share of";
  for (const weight of decision.weights) {
    facts.push(
      fact2(
        `decision.weight.${weight.pool}.pct`,
        `${shareLabel} ${poolName(snapshot, weight.pool)}`,
        weight.pct,
        "decision.weights",
        "%"
      )
    );
  }
  for (const { key, value } of decision.extras) {
    if (typeof value === "number") {
      const id = `decision.${key}`;
      facts.push(fact2(id, fieldWords(key), round(value, 2), id, extraUnit(key)));
    }
  }
  if (policy.version !== void 0) {
    facts.push(fact2("policy.version", "Policy version", policy.version, "mandate.version"));
  }
  if (fit.checked) {
    const failCount = fit.holdings.filter((rule) => rule.result === "fail").length;
    facts.push(
      fact2("compliance.failCount", "Rules the current holdings fail", failCount, "comply")
    );
  }
  return facts;
}
function diaristBlocks(sections, name) {
  const lines = sections.find((section) => section.name === name)?.lines ?? [];
  return lines.map((text2) => ({ kind: "paragraph", text: text2 }));
}
function summarySection2(input, diarist) {
  return {
    heading: "Summary",
    blocks: [
      {
        kind: "keyValues",
        rows: [{ key: "Verdict", value: formatVerdict(input.decision.outcome) }]
      },
      ...diaristBlocks(diarist, "Summary")
    ]
  };
}
var PORTFOLIO_FACTS = [
  "portfolio.totalUsd",
  "portfolio.idleUsd",
  "portfolio.outsidePoolsUsd",
  "portfolio.apyPct",
  "portfolio.waitingForSignature"
];
function holdingsSection(input, facts) {
  const { snapshot, poolExtras } = input;
  const window = WINDOW_COLUMNS[input.policy.yieldWindow ?? "30d"];
  const yieldFact = window?.field ?? "apyPct";
  const holdings = snapshot.portfolio.holdings;
  const extrasOf = (pool) => poolExtras.find((p) => p.pool === pool)?.fields ?? [];
  const extraKeys = [
    ...new Set(holdings.flatMap((holding) => extrasOf(holding.pool).map((field) => field.key)))
  ];
  const totals = PORTFOLIO_FACTS.flatMap((id) => {
    const found = facts.find((item) => item.id === id);
    return found ? [{ key: found.label, value: factValueText(found) }] : [];
  });
  if (!totals.some((row) => row.key === "Total balance")) {
    totals.unshift({ key: "Total balance", value: NOT_RETURNED });
  }
  const rows = holdings.map((holding) => {
    const extras = extrasOf(holding.pool);
    return [
      poolName(snapshot, holding.pool),
      formatUsd(holding.usd),
      factText(facts, `holding.${holding.pool}.pct`),
      factText(facts, `holding.${holding.pool}.${yieldFact}`),
      ...extraKeys.map((key) => {
        const field = extras.find((item) => item.key === key);
        return field ? extraValue(field.key, field.value) : NOT_RETURNED;
      })
    ];
  });
  const blocks = [{ kind: "keyValues", rows: totals }];
  if (rows.length === 0) {
    blocks.push({ kind: "paragraph", text: "The snapshot lists no held pool." });
  } else {
    blocks.push({
      kind: "table",
      columns: [
        "Pool",
        "Balance",
        "Share of the account",
        window?.words ?? "30-day yield",
        ...extraKeys.map(fieldWords)
      ],
      rows
    });
  }
  return { heading: "Current holdings", blocks };
}
var STRATEGY_SHARES = "Shares here are shares of the strategy.";
function fitSection2(input) {
  const { fit, snapshot } = input;
  if (!fit.checked) {
    return {
      heading: "Fit with the policy",
      blocks: [{ kind: "paragraph", text: notChecked(fit.problem) }]
    };
  }
  const { holdings, proposal } = fit;
  const blocks = [
    {
      kind: "paragraph",
      text: `The current holdings against the policy: ${passCount(holdings)} of ${holdings.length} rules pass. ${STRATEGY_SHARES}`
    },
    rulesTable(snapshot, holdings)
  ];
  if (proposal !== void 0) {
    blocks.push(
      {
        kind: "paragraph",
        text: `The proposed split against the policy: ${passCount(proposal)} of ${proposal.length} rules pass. ${STRATEGY_SHARES}`
      },
      rulesTable(snapshot, proposal)
    );
  }
  return { heading: "Fit with the policy", blocks };
}
function costNotQuoted(input) {
  return input.decision.missing.includes("--cost");
}
function blockingLimits2(input) {
  const gains = input.decision.gainPp !== null && input.decision.gainPp > 0;
  return (input.policy.moveCostLimits ?? []).filter((limit) => gains || limit.id !== "maxPaybackDays").map((limit) => `"${limit.label}"`);
}
function limitWords(limits3) {
  return limits3.join(" and ") || "cost or payback limit";
}
function flipWords(input) {
  const { decision } = input;
  if (costNotQuoted(input)) {
    const named = limitWords(blockingLimits2(input));
    return `taking ${named} out of the policy: Brava does not quote what a move costs yet`;
  }
  return decision.flip === null ? NOT_RETURNED : datesInWords(decision.flip);
}
function flipNamesNoChange(flip, outcome) {
  return flip.endsWith(`would give ${outcome}`);
}
function missingWords(input, what) {
  if (what === "--cost") {
    const limits3 = blockingLimits2(input);
    const named = limitWords(limits3);
    const verb = limits3.length > 1 ? "need" : "needs";
    const it = limits3.length > 1 ? "them" : "it";
    return `What this move costs: Brava does not quote move costs yet, and the policy's ${named} ${verb} one. To let the team move, ask to take ${it} out of the policy.`;
  }
  if (what.startsWith("--")) {
    return "Missing for the decision: an input the review did not have";
  }
  return `Missing for the decision: ${what}`;
}
function decisionSection(input, diarist) {
  const { decision, snapshot } = input;
  const rows = [
    { key: "Decision", value: formatVerdict(decision.outcome) },
    { key: "Reason", value: codeWords(decision.reason) },
    {
      key: "Gain",
      value: decision.gainPp === null ? NOT_RETURNED : formatPoints(decision.gainPp)
    },
    ...decision.flip !== null && !costNotQuoted(input) && flipNamesNoChange(decision.flip, decision.outcome) ? [] : [{ key: "What would change it", value: flipWords(input) }],
    ...decision.extras.map((field) => ({
      key: fieldWords(field.key),
      value: extraValue(field.key, field.value)
    }))
  ];
  const blocks = [{ kind: "keyValues", rows }];
  if (decision.outcome === "REBALANCE") {
    blocks.push({
      kind: "table",
      columns: ["Pool", "Proposed share"],
      rows: decision.weights.map((weight) => [
        poolName(snapshot, weight.pool),
        formatPct(weight.pct)
      ])
    });
  }
  blocks.push(...diaristBlocks(diarist, "Rationale"));
  return { heading: "The decision and why", blocks };
}
function poolReportsSection(input) {
  const { snapshot, decision } = input;
  const { reports, omitted } = poolsInPlay({
    holdings: reviewedHoldings(snapshot).holdings,
    outcome: decision.outcome,
    weights: decision.weights
  });
  if (reports.length === 0) {
    return {
      heading: "Pool reports",
      blocks: [{ kind: "paragraph", text: "No pool is in play this week." }]
    };
  }
  const blocks = [
    {
      kind: "paragraph",
      text: "One report per pool in play, next to this report in the pools folder."
    },
    {
      kind: "table",
      columns: ["Pool", "In play because", "File"],
      rows: reports.map((report) => [
        poolName(snapshot, report.pool),
        IN_PLAY_WORDS[report.inPlay],
        `pools/${report.fileName}.pdf`
      ])
    }
  ];
  if (omitted.length > 0) {
    const names = omitted.map((pool) => poolName(snapshot, pool)).join(", ");
    blocks.push({
      kind: "paragraph",
      text: `More pools are in play than the ${MAX_POOL_REPORTS} that get a report: ${names}.`
    });
  }
  return { heading: "Pool reports", blocks };
}
function missingSection2(input) {
  const partialSaid = !input.fit.checked && input.fit.problem === "total-partial";
  const notes = input.snapshot.notes.filter(
    (note) => !(partialSaid && note.code === "TOTAL_PARTIAL")
  );
  const items = [
    ...input.decision.missing.map((what) => missingWords(input, what)),
    ...notes.map((note) => `${codeWords(note.code)}: ${note.message}`),
    ...input.fit.checked ? [] : [notChecked(input.fit.problem)],
    ...input.journal.flatMap(
      (line) => line.entry === void 0 ? [`journal line ${line.line} could not be read`] : []
    )
  ];
  return {
    heading: "Missing data",
    blocks: items.length === 0 ? [{ kind: "paragraph", text: "Nothing is missing." }] : [{ kind: "bullets", items }]
  };
}
function journalSection(input, week) {
  const entries = input.journal.flatMap((line) => line.entry === void 0 ? [] : [line.entry]).map((entry) => ({ ...entry, day: utcDay3(entry.at) ?? "" })).filter((entry) => entry.day >= week.start && entry.day <= week.end).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  return {
    heading: "This week in the journal",
    blocks: entries.length === 0 ? [{ kind: "paragraph", text: "The journal has no entry this week." }] : [
      {
        kind: "paragraph",
        text: "The team's own log, quoted as written; its words are not checked by the tool. In the PDF, a character its fonts cannot show is written as ?."
      },
      {
        kind: "table",
        columns: ["Date", "Type", "Summary"],
        rows: entries.map((entry) => [
          formatDate(entry.day),
          codeWords(entry.type),
          entry.summary
        ])
      }
    ]
  };
}
function factsSection2(facts, snapshotDate, weekDate) {
  return {
    heading: "Facts and sources",
    blocks: [
      {
        kind: "table",
        columns: ["Fact", "Value", "Source", "As of"],
        rows: facts.map((item) => [
          item.label,
          factValueText(item),
          item.source,
          SNAPSHOT_SOURCE2.test(item.source) ? snapshotDate : weekDate
        ])
      }
    ]
  };
}
function policySection2(input) {
  const { version, status, hash } = input.policy;
  return {
    heading: "Policy version",
    blocks: [
      {
        kind: "keyValues",
        rows: [
          { key: "Version", value: version === void 0 ? NOT_RETURNED : formatNumber(version) },
          { key: "Status", value: status ?? NOT_RETURNED },
          { key: "Hash", value: hash ?? NOT_RETURNED }
        ]
      }
    ]
  };
}
function buildWeeklyReport(input) {
  const week = weekOf(input.now);
  const facts = weeklyFacts(input, week);
  const diarist = draftParts(input.spec, input.draft, facts);
  const asOfDay = input.snapshot.asOf === void 0 ? void 0 : utcDay3(input.snapshot.asOf);
  const snapshotDate = asOfDay === void 0 ? NOT_RETURNED : formatDate(asOfDay);
  const weekDate = formatDate(week.end);
  const strategy = input.snapshot.portfolio.strategy;
  const strategies = strategy !== void 0 ? [strategy.name] : input.snapshot.portfolio.strategyNames ?? [];
  const document = {
    title: `${TITLE2} \xB7 ${strategies.length > 0 ? strategies.join(", ") : "Strategy not returned"}`,
    subtitle: `Week ${formatDate(week.start)} to ${weekDate} \xB7 Issued ${weekDate} \xB7 Data as of ${snapshotDate}`,
    createdAt: input.now,
    sections: [
      summarySection2(input, diarist.sections),
      holdingsSection(input, facts),
      fitSection2(input),
      decisionSection(input, diarist.sections),
      poolReportsSection(input),
      missingSection2(input),
      journalSection(input, week),
      factsSection2(facts, snapshotDate, weekDate),
      policySection2(input)
    ]
  };
  return { document, facts, verdict: input.decision.outcome, fallbacks: diarist.fallbacks };
}

// src/use-cases/report-weekly.ts
var LABEL5 = "report weekly";
function journalLines(text2) {
  return text2.split(/\r?\n/).flatMap((line, index) => {
    if (line.trim() === "") {
      return [];
    }
    return [{ line: index + 1, entry: journalEntry(line) }];
  });
}
function journalEntry(line) {
  let json;
  try {
    json = JSON.parse(line);
  } catch {
    return void 0;
  }
  const parsed = journalLineV1.safeParse(json);
  if (!parsed.success) {
    return void 0;
  }
  const { at: at2, type, summary } = parsed.data;
  const zoned = isoTime.safeParse(at2).success && Number.isFinite(Date.parse(at2));
  return zoned ? { at: at2, type, summary } : void 0;
}
function writeFiles2(deps, outDir, files) {
  for (const file of files) {
    try {
      deps.writer.writeText(file.path, file.text);
    } catch {
      return makeError("INVALID_INPUT", {
        message: `${LABEL5} could not write ${file.path}.`,
        missing: ["--out-dir"],
        next: `check that ${outDir} exists and that weekly.pdf, weekly.md and facts.json in it can be written (mkdir -p ${outDir} if it is missing), then run report weekly again`
      });
    }
  }
  return void 0;
}
function runReportWeekly(request2, deps) {
  const checked = checkInput(LABEL5, reportWeeklyInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const input = checked.input;
  if (!Number.isFinite(Date.parse(input.now))) {
    return makeError("INVALID_INPUT", {
      message: `${LABEL5} got --now ${input.now}, which is not a real time.`,
      missing: ["--now"],
      next: "pass --now as an ISO time with a zone between -23:59 and +23:59, like 2026-12-15T11:00:00Z"
    });
  }
  const snapshot = readSnapshot(LABEL5, deps.reader, input.snapshot);
  if (!snapshot.ok) {
    return snapshot.error;
  }
  const decision = readDecision(LABEL5, deps.reader, input.decision);
  if (!decision.ok) {
    return decision.error;
  }
  const mandate = readJson(
    LABEL5,
    deps.reader,
    input.mandate,
    "--mandate",
    "pass the active policy file: brava-treasury mandate set writes it"
  );
  if (!mandate.ok) {
    return mandate.error;
  }
  const review = snapshot.value.snapshot;
  const mismatch = decisionInputsMismatch(LABEL5, deps.reader, input.decision, {
    strategyId: review.portfolio.strategy?.id ?? "",
    snapshotAsOf: review.asOf,
    mandateHash: policyVersion(mandate.value).hash
  });
  if (mismatch !== void 0) {
    return mismatch;
  }
  const journal = readFlagTextFile(deps.reader, input.journal, "--journal", {
    label: LABEL5,
    next: "pass the team's journal file (journal.jsonl)"
  });
  if (!journal.ok) {
    return journal.error;
  }
  let draft;
  if (input.draft !== void 0) {
    const read = readFlagTextFile(deps.reader, input.draft, "--draft", {
      label: LABEL5,
      next: "save the Diarist's text in a file and pass --draft <file>, or leave --draft out"
    });
    if (!read.ok) {
      return read.error;
    }
    draft = read.text;
  }
  const spec = findReportSpec("weekly");
  if (!spec) {
    return makeError("INTERNAL_ERROR", {
      message: `${LABEL5} has no bundled weekly spec.`,
      next: "report this to Brava with the command you ran"
    });
  }
  const report = buildWeeklyReport({
    now: input.now,
    snapshot: snapshot.value.snapshot,
    poolExtras: snapshot.value.poolExtras,
    decision: decision.value,
    policy: policyVersion(mandate.value),
    fit: policyFit(
      LABEL5,
      deps.reader,
      { mandate: input.mandate, snapshot: input.snapshot, grades: input.grades },
      decision.value,
      snapshot.value.snapshot
    ),
    journal: journalLines(journal.text),
    spec,
    draft
  });
  const facts = { schema: "facts.output.v1", ok: true, facts: report.facts };
  const checkedFacts = checkOutput(LABEL5, factsOutput, facts);
  if (!checkedFacts.ok) {
    return checkedFacts;
  }
  const pdf = renderPdf(report.document);
  const outDir = input.outDir.replace(/\/+$/, "");
  const paths = {
    pdf: `${outDir}/weekly.pdf`,
    markdown: `${outDir}/weekly.md`,
    facts: `${outDir}/facts.json`
  };
  const answer = checkOutput(LABEL5, reportWeeklyOutput, {
    schema: "report-weekly.output.v1",
    ok: true,
    verdict: report.verdict,
    files: paths,
    pages: pdf.pages,
    fallbacks: report.fallbacks
  });
  if (!answer.ok) {
    return answer;
  }
  const failed2 = writeFiles2(deps, input.outDir, [
    { path: paths.facts, text: jsonText(facts) },
    { path: paths.markdown, text: renderMarkdown(report.document) },
    { path: paths.pdf, text: pdf.pdf }
  ]);
  return failed2 ?? answer;
}

// src/use-cases/risk-preset.ts
function runRiskPreset(request2, _deps) {
  const checked = checkInput("risk preset", riskPresetInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const preset = riskPreset(checked.input.name);
  if (preset === void 0) {
    const names = RISK_PRESETS.map((p) => p.name).join(", ");
    return makeError("INVALID_INPUT", {
      message: `risk preset has no preset named ${checked.input.name}; presets: ${names}.`,
      missing: ["--name"],
      next: `pass --name with one of: ${names}`
    });
  }
  return checkOutput("risk preset", riskPresetOutput, {
    schema: "risk-preset.output.v1",
    ok: true,
    name: preset.name,
    status: preset.status,
    note: preset.note,
    value: presetValue(preset)
  });
}

// src/use-cases/snapshot.ts
var SAVED = ["account.json", "markets.json", "activity.json"].map((name) => ({
  name,
  from: workspace_files_default.find((file) => file.name === name)?.from ?? name,
  tool: `brava_${name.replace(".json", "")}`
}));
function missingError(dir, missing) {
  const names = missing.map((file) => file.name);
  return makeError("MISSING_INPUT", {
    message: `snapshot found no saved Brava answers for ${names.join(", ")} in ${dir}.`,
    missing: names,
    next: `save the missing Brava answers in ${dir}: ${missing.map((file) => `${file.name} from ${file.from}`).join("; ")}`
  });
}
function unreadableError(path3, file, reason) {
  return makeError("INVALID_INPUT", {
    message: `snapshot could not read ${path3}: ${reason}.`,
    missing: ["--in"],
    next: `save the ${file.tool} answer again as ${file.name}, exactly as Brava returned it`
  });
}
function unknownStrategyError(id) {
  return makeError("INVALID_INPUT", {
    message: `snapshot found no strategy ${id} in the connected workspaces of account.json.`,
    missing: ["--strategy"],
    next: 'check strategy.id in /workspace/brava/team.json, and save brava_account again with "strategyIds": [<that id>]'
  });
}
function parseSaved(path3, file, text2) {
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return { ok: false, error: unreadableError(path3, file, "not JSON") };
  }
  const problem = savedAnswerProblem(json);
  if (problem !== void 0) {
    return { ok: false, error: unreadableError(path3, file, problem) };
  }
  return { ok: true, json };
}
function readOlderPages(dir, deps) {
  const pages = [];
  for (let n = 2; n <= MAX_ACTIVITY_PAGES; n += 1) {
    const file = { name: activityFileName(n), tool: "brava_activity" };
    const path3 = pathInFolder(dir, file.name);
    let text2;
    try {
      text2 = deps.reader.readText(path3);
    } catch {
      return { ok: false, error: unreadableError(path3, file, "not readable") };
    }
    if (text2 === void 0) {
      break;
    }
    const parsed = parseSaved(path3, file, text2);
    if (!parsed.ok) {
      return parsed;
    }
    pages.push(parsed.json);
  }
  return { ok: true, pages };
}
function runSnapshot(request2, deps) {
  const checked = checkInput("snapshot", snapshotInputV2, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const dir = checked.input.in;
  const unreadable = [];
  const texts = SAVED.map((file) => {
    const path3 = pathInFolder(dir, file.name);
    try {
      return deps.reader.readText(path3);
    } catch {
      unreadable.push(unreadableError(path3, file, "not readable"));
      return void 0;
    }
  });
  const failedRead = unreadable[0];
  if (failedRead) {
    return failedRead;
  }
  const missing = SAVED.filter((_, i) => texts[i] === void 0);
  if (missing.length > 0) {
    return missingError(dir, missing);
  }
  const parsed = [];
  for (const [i, file] of SAVED.entries()) {
    const read = parseSaved(pathInFolder(dir, file.name), file, texts[i] ?? "");
    if (!read.ok) {
      return read.error;
    }
    parsed.push(read.json);
  }
  const older = readOlderPages(dir, deps);
  if (!older.ok) {
    return older.error;
  }
  const strategy = checked.input.strategy;
  const answer = buildSnapshot({
    account: parsed[0],
    markets: parsed[1],
    activity: [parsed[2], ...older.pages],
    strategy
  });
  if ("unknownStrategy" in answer) {
    return unknownStrategyError(strategy ?? "");
  }
  const checkedAnswer = checkOutput("snapshot", snapshotOutputV2, answer);
  if (!checkedAnswer.ok) {
    return checkedAnswer;
  }
  const failed2 = writeOut(deps.writer, checked.input.out, jsonText(answer), "snapshot");
  return failed2 ?? answer;
}

// src/core/team.ts
function expectedEcho(name, ruleCount, rulesCheck) {
  return `Ready: ${name}, rules 1-${ruleCount} received, check ${rulesCheck}`;
}
function repeatedRole(bots) {
  const seen = /* @__PURE__ */ new Set();
  for (const bot of bots) {
    if (seen.has(bot.role)) {
      return bot.role;
    }
    seen.add(bot.role);
  }
  return null;
}
function teamStatusRows(team, roles, ruleCount, rulesCheck) {
  return roles.map(({ role, name }) => {
    const row = team.bots.find((bot) => bot.role === role);
    const installed = row !== void 0 && row.name === name;
    const ready = installed && row.reply.trim() === expectedEcho(name, ruleCount, rulesCheck);
    return { role, installed, ready };
  });
}

// src/use-cases/team-status.ts
var TEAM2 = teamDataV1.parse(team_default);
function runTeamStatus(request2, deps) {
  const checked = checkInput("team-status", teamStatusInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const teamPath = checked.input.team;
  const read = deps.json.read(teamPath);
  if (!read.ok && read.problem === "missing") {
    return makeError("MISSING_INPUT", {
      message: `No team file at ${teamPath}.`,
      missing: ["--team"],
      next: "follow treasury.md: the installer writes the team file, then run team status again"
    });
  }
  if (!read.ok && read.problem === "unreadable") {
    return makeError("INVALID_INPUT", {
      message: `The team file at ${teamPath} exists but cannot be read.`,
      missing: ["--team"],
      next: "make the team file readable by this tool, then run team status again"
    });
  }
  const parsed = read.ok ? teamFileV1.safeParse(read.value) : void 0;
  if (!parsed || !parsed.success) {
    return makeError("INVALID_INPUT", {
      message: `${teamPath} is not a team.v1 file.`,
      missing: ["--team"],
      next: "write the team file again as treasury.md shows"
    });
  }
  const twice = repeatedRole(parsed.data.bots);
  if (twice !== null) {
    return makeError("INVALID_INPUT", {
      message: `${teamPath} lists the role ${twice} more than once.`,
      missing: ["--team"],
      next: "keep one row per role"
    });
  }
  const bots = teamStatusRows(parsed.data, TEAM2.roles, TEAM2.ruleCount, TEAM2.rulesCheck);
  return checkOutput("team-status", teamStatusOutput, {
    schema: "team-status.output.v1",
    ok: true,
    ready: bots.every((bot) => bot.ready),
    bots
  });
}

// src/core/saved-change.ts
var changesOnStrategy = (changes, strategyId) => changes.filter((change) => change.strategyId === strategyId);

// src/core/tolerance.ts
var TOLERANCE_PP = 0.01;
var EPSILON2 = 1e-9;
var withinTolerance = (a, b) => Math.abs(a - b) <= TOLERANCE_PP + EPSILON2;

// src/core/payload.ts
function saveableWeights(decision) {
  const refuse = (message, next) => ({
    ok: false,
    error: makeError("INVALID_INPUT", { message, missing: ["--decision"], next })
  });
  if (decision.outcome !== "REBALANCE") {
    return refuse(
      `The decision is ${decision.outcome}; only a REBALANCE decision is saved.`,
      "stop; there is nothing to save"
    );
  }
  if (decision.weights.some((w) => w.pool.trim() === "")) {
    return refuse(
      "The decision has a weight with no pool name; each weight names a pool.",
      "run decide again; never edit the weights by hand"
    );
  }
  const pools = decision.weights.map((w) => w.pool);
  const repeated = pools.find((pool, i) => pools.indexOf(pool) !== i);
  if (repeated !== void 0) {
    return refuse(
      `The decision lists ${repeated} more than once.`,
      "run decide again; never edit the weights by hand"
    );
  }
  const outOfRange = decision.weights.find((w) => w.pct < 0 || w.pct > 100);
  if (outOfRange !== void 0) {
    return refuse(
      `The decision gives ${outOfRange.pool} ${outOfRange.pct}%; a weight is from 0 to 100.`,
      "run decide again; never edit the weights by hand"
    );
  }
  const sum = decision.weights.reduce((total, w) => total + w.pct, 0);
  if (decision.weights.length === 0 || Math.abs(sum - 100) > TOLERANCE_PP) {
    return refuse(
      `The decision's weights add up to ${Math.round(sum * 1e3) / 1e3}%, not 100.`,
      "run decide again; never edit the weights by hand"
    );
  }
  return { ok: true, weights: decision.weights };
}
function buildWritePayload(args) {
  const weights = saveableWeights(args.decision);
  if (!weights.ok) {
    return weights;
  }
  const waiting = changesOnStrategy(args.changes, args.strategyId)[0];
  if (waiting !== void 0) {
    return {
      ok: false,
      error: makeError("CHANGE_WAITING", {
        message: `A change is already waiting for a signature on this strategy (${waiting.state}, saved ${waiting.updatedAt} by ${waiting.updatedBy}); saving now would replace it.`,
        next: "stop; do not save. The Lead asks the client to sign or discard the waiting change; then read brava_account with include changes again and run to-weights again"
      })
    };
  }
  return {
    ok: true,
    payload: {
      workspaceId: args.workspaceId,
      strategyId: args.strategyId,
      weights: {
        slots: weights.weights.map((w) => ({ kind: "pinned", poolSlug: w.pool, weight: w.pct }))
      },
      movements: []
    }
  };
}

// src/use-cases/shared/save-files.ts
function readDecision2(json, path3) {
  const file = json.read(path3);
  if (!file.ok && file.problem === "missing") {
    return {
      ok: false,
      error: makeError("MISSING_INPUT", {
        message: `No decision file at ${path3}.`,
        missing: ["--decision"],
        next: "run decide and save its answer to that file, then run this command again"
      })
    };
  }
  if (!file.ok && file.problem === "unreadable") {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `The decision file at ${path3} exists but cannot be read.`,
        missing: ["--decision"],
        next: "pass a decision file this tool may read"
      })
    };
  }
  const parsed = file.ok ? decideOutputAnyVersion.safeParse(file.value) : null;
  if (parsed === null || !parsed.success) {
    return {
      ok: false,
      error: makeError("INVALID_INPUT", {
        message: `${path3} is not a decide answer (decide.output.v2 or v1).`,
        missing: ["--decision"],
        next: "pass the decide answer exactly as the command printed it"
      })
    };
  }
  return { ok: true, decision: parsed.data };
}
function readChanges(reader, path3, workspaceId, flag) {
  const read = reader.read(path3, workspaceId);
  if (read.ok) {
    return read;
  }
  const fetchAgain = "call brava_account with include changes and workspaceIds [this workspace], save the whole answer as it came, then run this command again";
  switch (read.problem) {
    case "missing":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `No brava_account answer at ${path3}.`,
          missing: [flag],
          next: fetchAgain
        })
      };
    case "changes_not_included":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `The brava_account answer at ${path3} does not list the changes of workspace ${workspaceId}, so a waiting change cannot be ruled out.`,
          missing: [flag],
          next: fetchAgain
        })
      };
    case "changes_over_budget":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `The brava_account answer at ${path3} lists only part of the changes of workspace ${workspaceId} (unavailable says targets_budget: at most 10 per call), so a waiting change cannot be ruled out.`,
          missing: [flag],
          next: "if that answer named only this workspace (workspaceIds), stop: more than 10 changes are waiting there, and the Lead asks the client to sign or discard them; otherwise call brava_account with include changes and workspaceIds [this workspace], save the whole answer as it came, and run this command again"
        })
      };
    case "changes_incomplete":
      return {
        ok: false,
        error: makeError("MISSING_INPUT", {
          message: `The brava_account answer at ${path3} could not read all the changes of workspace ${workspaceId} (it says so under unavailable), so a waiting change cannot be ruled out.`,
          missing: [flag],
          next: fetchAgain
        })
      };
    case "unreadable":
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `The file at ${path3} exists but cannot be read.`,
          missing: [flag],
          next: `pass a ${flag} file this tool may read`
        })
      };
    case "workspace_not_found":
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `The brava_account answer at ${path3} has no workspace ${workspaceId}.`,
          missing: ["--workspace"],
          next: "pass the workspace id as brava_account lists it, or read brava_account for that workspace"
        })
      };
    default:
      return {
        ok: false,
        error: makeError("INVALID_INPUT", {
          message: `${path3} is not a whole brava_account answer (data, meta and unavailable) this tool can read.`,
          missing: [flag],
          next: fetchAgain
        })
      };
  }
}

// src/use-cases/to-weights.ts
function runToWeights(request2, deps) {
  const checked = checkInput("to-weights", toWeightsInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { decision: decisionPath, account, workspace, strategy } = checked.input;
  const decision = readDecision2(deps.json, decisionPath);
  if (!decision.ok) {
    return decision.error;
  }
  const madeFor = "inputs" in decision.decision ? decision.decision.inputs?.strategyId : void 0;
  if (madeFor !== void 0 && madeFor !== strategy) {
    return makeError("INVALID_INPUT", {
      message: `The decision at ${decisionPath} was made for strategy ${madeFor}, not for --strategy ${strategy}.`,
      missing: ["--decision", "--strategy"],
      next: "pass the decision decide made for this strategy, or run decide again on the snapshot of this strategy"
    });
  }
  const changes = readChanges(deps.changes, account, workspace, "--account");
  if (!changes.ok) {
    return changes.error;
  }
  const built = buildWritePayload({
    decision: decision.decision,
    workspaceId: workspace,
    strategyId: strategy,
    changes: changes.changes
  });
  if (!built.ok) {
    return built.error;
  }
  return checkOutput("to-weights", toWeightsOutput, {
    schema: "to-weights.output.v1",
    ok: true,
    payload: built.payload
  });
}

// src/core/verify.ts
var UNNAMED_POOL = "weights.(unnamed pool)";
function compareSavedChange(args) {
  const onStrategy = changesOnStrategy(args.changes, args.strategyId);
  if (onStrategy.length === 0) {
    return { match: false, differences: [{ path: "change", expected: "saved", actual: null }] };
  }
  if (onStrategy.length > 1) {
    return {
      match: false,
      differences: [{ path: "change", expected: 1, actual: onStrategy.length }]
    };
  }
  const change = onStrategy[0];
  const saved = change.weights ?? [];
  const differences = [];
  for (const { pool, pct } of args.weights) {
    const actual = saved.find((w) => w.poolSlug === pool)?.weightPct ?? null;
    const matches = actual === null ? pct === 0 : withinTolerance(actual, pct);
    if (!matches) {
      differences.push({ path: `weights.${pool}`, expected: pct, actual });
    }
  }
  const decided = new Set(args.weights.map((w) => w.pool));
  const extras = saved.filter(
    (w, i) => w.poolSlug === null || !decided.has(w.poolSlug) || saved.findIndex((other) => other.poolSlug === w.poolSlug) !== i
  );
  for (const extra of extras) {
    differences.push({
      path: extra.poolSlug === null ? UNNAMED_POOL : `weights.${extra.poolSlug}`,
      expected: null,
      actual: extra.weightPct
    });
  }
  if (change.movementCount > 0) {
    differences.push({ path: "movements", expected: 0, actual: change.movementCount });
  }
  const cancels = change.withdrawalCancelCount ?? 0;
  if (cancels > 0) {
    differences.push({ path: "withdrawalCancels", expected: 0, actual: cancels });
  }
  return { match: differences.length === 0, differences };
}

// src/use-cases/verify-change.ts
function runVerifyChange(request2, deps) {
  const checked = checkInput("verify-change", verifyChangeInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { decision: decisionPath, readBack, workspace, strategy } = checked.input;
  const decision = readDecision2(deps.json, decisionPath);
  if (!decision.ok) {
    return decision.error;
  }
  const weights = saveableWeights(decision.decision);
  if (!weights.ok) {
    return weights.error;
  }
  const changes = readChanges(deps.changes, readBack, workspace, "--read-back");
  if (!changes.ok) {
    return changes.error;
  }
  const compared = compareSavedChange({
    weights: weights.weights,
    strategyId: strategy,
    changes: changes.changes
  });
  return checkOutput("verify-change", verifyChangeOutput, {
    schema: "verify-change.output.v1",
    ok: true,
    match: compared.match,
    differences: compared.differences
  });
}

// data/contract-watch.json
var contract_watch_default = {
  schema: "contract-watch.v1",
  gateway: "https://gateway.thegraph.com/api/subgraphs/id/",
  graphApiKey: "80fa4996f4472d9f285d197cb48666b2",
  logger: "0x7c4f19ca61a2f0d80cf1312afbdcdab241281bfb",
  topic0: "0xbc668c367e041b263a40956c9440bfd560a60b2cdb97551a4807b9f42f52f666",
  pageSize: 1e3,
  firstRunWindowSeconds: 172800,
  staleHours: 48,
  callers: [
    { name: "AdminVault", address: "0x6340ad65c5ccdbab2095abba89c4c42487978066" },
    { name: "TokenRegistry", address: "0x180730182c06c0f94d74259b553b8200dc30f6d0" }
  ],
  chains: [
    {
      id: "ethereum",
      name: "Ethereum",
      subgraphId: "ARRJqr8Jsm1mVe8t2JeX9y98QBpkR93HW245wystrBj7",
      confirmations: 64,
      lookbackBlocks: 7200,
      maxBlocksPerRun: 14400,
      providers: [
        { id: "mevblocker", url: "https://rpc.mevblocker.io", maxBlocks: 1e4 },
        { id: "tenderly", url: "https://gateway.tenderly.co/public/mainnet", maxBlocks: 1500 }
      ]
    },
    {
      id: "base",
      name: "Base",
      subgraphId: "JAJazEVcRxPzk5YLU1x38Gu4wo9L1aM8D2tAbHnQNYFE",
      confirmations: 600,
      lookbackBlocks: 43200,
      maxBlocksPerRun: 86400,
      providers: [
        { id: "publicnode", url: "https://base-rpc.publicnode.com", maxBlocks: 5e4 },
        { id: "tenderly", url: "https://gateway.tenderly.co/public/base", maxBlocks: 1e4 }
      ]
    },
    {
      id: "arbitrum",
      name: "Arbitrum",
      subgraphId: "9bFHQSS7GEHSUK6RtAzqRbzboN7c5AV4x3mTpHvwM4hH",
      confirmations: 2400,
      lookbackBlocks: 345600,
      maxBlocksPerRun: 691200,
      providers: [
        { id: "arbitrum-foundation", url: "https://arb1.arbitrum.io/rpc", maxBlocks: 7e5 },
        {
          id: "tenderly",
          url: "https://gateway.tenderly.co/public/arbitrum",
          maxBlocks: 68e3
        }
      ]
    }
  ],
  events: [
    {
      caller: "AdminVault",
      logId: 101,
      entity: "ActionProposal",
      list: "actionProposals",
      fields: ["actionId", "actionAddress"],
      stage: "proposed",
      subject: "action"
    },
    {
      caller: "AdminVault",
      logId: 201,
      entity: "ActionGrant",
      list: "actionGrants",
      fields: ["actionId", "actionAddress"],
      stage: "executed",
      subject: "action"
    },
    {
      caller: "AdminVault",
      logId: 301,
      entity: "ActionCancel",
      list: "actionCancels",
      fields: ["actionId", "actionAddress"],
      stage: "cancelled",
      subject: "action"
    },
    {
      caller: "AdminVault",
      logId: 401,
      entity: "ActionRemove",
      list: "actionRemoves",
      fields: ["actionId"],
      stage: "removed",
      subject: "action"
    },
    {
      caller: "AdminVault",
      logId: 102,
      entity: "PoolProposal",
      list: "poolProposals",
      fields: ["protocolId", "poolAddress"],
      stage: "proposed",
      subject: "pool"
    },
    {
      caller: "AdminVault",
      logId: 202,
      entity: "PoolGrant",
      list: "poolGrants",
      fields: ["protocolId", "poolAddress"],
      stage: "executed",
      subject: "pool"
    },
    {
      caller: "AdminVault",
      logId: 302,
      entity: "PoolCancel",
      list: "poolCancels",
      fields: ["protocolId", "poolAddress"],
      stage: "cancelled",
      subject: "pool"
    },
    {
      caller: "AdminVault",
      logId: 402,
      entity: "PoolRemove",
      list: "poolRemoves",
      fields: ["protocolId", "poolAddress"],
      stage: "removed",
      subject: "pool"
    },
    {
      caller: "AdminVault",
      logId: 103,
      entity: "FeeProposal",
      list: "feeProposals",
      fields: ["recipient", "minBasis", "maxBasis"],
      stage: "proposed",
      subject: "fee config"
    },
    {
      caller: "AdminVault",
      logId: 203,
      entity: "FeeGrant",
      list: "feeGrants",
      fields: ["recipient", "minBasis", "maxBasis"],
      stage: "executed",
      subject: "fee config"
    },
    {
      caller: "AdminVault",
      logId: 303,
      entity: "FeeCancel",
      list: "feeCancels",
      fields: ["recipient", "minBasis", "maxBasis"],
      stage: "cancelled",
      subject: "fee config"
    },
    {
      caller: "AdminVault",
      logId: 104,
      entity: "RoleProposalFromLogger",
      list: "roleProposalFromLoggers",
      fields: ["role", "roleName", "account"],
      stage: "proposed",
      subject: "role"
    },
    {
      caller: "AdminVault",
      logId: 204,
      entity: "RoleGrantFromLogger",
      list: "roleGrantFromLoggers",
      fields: ["role", "roleName", "account"],
      stage: "executed",
      subject: "role"
    },
    {
      caller: "AdminVault",
      logId: 304,
      entity: "RoleCancelFromLogger",
      list: "roleCancelFromLoggers",
      fields: ["role", "roleName", "account"],
      stage: "cancelled",
      subject: "role"
    },
    {
      caller: "AdminVault",
      logId: 404,
      entity: "RoleRevokeFromLogger",
      list: "roleRevokeFromLoggers",
      fields: ["role", "roleName", "account"],
      stage: "revoked",
      subject: "role"
    },
    {
      caller: "AdminVault",
      logId: 205,
      entity: "GenericConfigSet",
      list: "genericConfigSets",
      fields: ["protocolName", "actionType", "configAddress"],
      stage: "set",
      subject: "protocol config"
    },
    {
      caller: "AdminVault",
      logId: 400,
      entity: "DelayChange",
      list: "delayChanges",
      fields: ["oldDelay", "newDelay"],
      stage: "changed",
      subject: "delay"
    },
    {
      caller: "TokenRegistry",
      logId: 106,
      entity: "TokenProposal",
      list: "tokenProposals",
      fields: ["token"],
      stage: "proposed",
      subject: "token"
    },
    {
      caller: "TokenRegistry",
      logId: 206,
      entity: "TokenGrant",
      list: "tokenGrants",
      fields: ["token"],
      stage: "executed",
      subject: "token"
    },
    {
      caller: "TokenRegistry",
      logId: 306,
      entity: "TokenCancel",
      list: "tokenCancels",
      fields: ["token"],
      stage: "cancelled",
      subject: "token"
    },
    {
      caller: "TokenRegistry",
      logId: 406,
      entity: "TokenRevoke",
      list: "tokenRevokes",
      fields: ["token"],
      stage: "revoked",
      subject: "token"
    }
  ]
};

// src/core/watch.ts
function loadWatchTable(json) {
  const parsed = contractWatchData.safeParse(json);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".") || "(top)"} ${i.message}`);
    throw new Error(
      `data/contract-watch.json is not a valid contract-watch.v1: ${issues.join("; ")}`
    );
  }
  return parsed.data;
}
var WATCH_TABLE = loadWatchTable(contract_watch_default);
function readWatchState(text2) {
  if (text2 === void 0) {
    return { ok: true, state: { schema: "contract-watch-state.v1", chains: {} } };
  }
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return { ok: false, problem: "not JSON" };
  }
  const parsed = contractWatchStateV1.safeParse(json);
  return parsed.success ? { ok: true, state: parsed.data } : { ok: false, problem: "not contract-watch-state.v1" };
}
var cursorOf = (state, chain) => state.chains[chain.id]?.block;
var CURL_START = "curl -s -m 60 -X POST";
function shellQuote(value) {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}
function curlLine(request2) {
  return [
    CURL_START,
    shellQuote(request2.url),
    ...request2.headers.map((header) => `-H ${shellQuote(header)}`),
    `--data-binary ${shellQuote(request2.body)}`,
    `-o ${shellQuote(request2.file)}`
  ].join(" ");
}
function fileIn(folder, name) {
  return folder.endsWith("/") ? `${folder}${name}` : `${folder}/${name}`;
}
var subgraphFile = (folder, chain) => fileIn(folder, `${chain.id}-subgraph.json`);
function request(chain, source, parts) {
  return { chain: chain.id, source, ...parts, curl: curlLine(parts) };
}
var RAW_LIST = "adminVaultEventRaws";
var RAW_FIELDS = ["logId", "caller", "blockNumber", "blockTimestamp", "txHash"];
function whereClause(table, cursor, nowSeconds) {
  const callers = table.callers.map((caller) => `"${caller.address}"`).join(", ");
  const after = cursor === void 0 ? `blockTimestamp_gt: "${String(nowSeconds - table.firstRunWindowSeconds)}"` : `blockNumber_gt: "${String(cursor)}"`;
  return `where: {caller_in: [${callers}], ${after}}`;
}
function listQuery(table, list, fields, where) {
  const args = `first: ${String(table.pageSize)}, orderBy: blockNumber, orderDirection: asc, ${where}`;
  return `${list}(${args}) { ${["id", ...fields].join(" ")} }`;
}
function subgraphQuery(table, cursor, nowSeconds) {
  const where = whereClause(table, cursor, nowSeconds);
  const lists = [
    listQuery(table, RAW_LIST, RAW_FIELDS, where),
    ...table.events.map((row) => listQuery(table, row.list, row.fields, where))
  ];
  return `{ _meta { block { number timestamp } hasIndexingErrors } ${lists.join(" ")} }`;
}
function planSubgraph(table, state, folder, now) {
  const nowSeconds = Math.floor(Date.parse(now) / 1e3);
  const requests = table.chains.map(
    (chain) => request(chain, "subgraph", {
      file: subgraphFile(folder, chain),
      url: `${table.gateway}${chain.subgraphId}`,
      headers: ["Content-Type: application/json", `Authorization: Bearer ${table.graphApiKey}`],
      body: JSON.stringify({ query: subgraphQuery(table, cursorOf(state, chain), nowSeconds) })
    })
  );
  const firstRun = table.chains.filter((chain) => cursorOf(state, chain) === void 0).map((chain) => chain.id);
  return { firstRun, requests };
}
function readSubgraphAnswer(text2) {
  if (text2 === void 0) {
    return { ok: false, code: "SUBGRAPH_MISSING" };
  }
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return { ok: false, code: "SUBGRAPH_NOT_JSON" };
  }
  const top = isObject6(json) ? json : {};
  const data = subgraphAnswerData.safeParse(top.data);
  if (top.errors !== void 0 || !data.success || !timesAreDates(data.data)) {
    return { ok: false, code: "SUBGRAPH_ERRORS" };
  }
  const answer = {
    head: data.data._meta.block.number,
    headTimestamp: data.data._meta.block.timestamp,
    hasIndexingErrors: data.data._meta.hasIndexingErrors,
    raws: data.data.adminVaultEventRaws,
    data: data.data
  };
  return { ok: true, answer };
}
var isObject6 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
function isoOfSeconds(seconds) {
  const date = new Date(seconds * 1e3);
  return Number.isNaN(date.getTime()) ? void 0 : date.toISOString().replace(".000Z", "Z");
}
function timesAreDates(data) {
  const seconds = [
    data._meta.block.timestamp,
    ...data.adminVaultEventRaws.map((row) => Number(row.blockTimestamp))
  ];
  return seconds.every((s) => isoOfSeconds(s) !== void 0);
}
function rangeOf(chain, cursor, head) {
  const safeHead = safeHeadOf(chain, head);
  const from = cursor === void 0 ? safeHead - chain.lookbackBlocks + 1 : cursor + 1;
  return { from, to: Math.min(safeHead, from + chain.maxBlocksPerRun - 1) };
}
var safeHeadOf = (chain, head) => head - chain.confirmations;
var isEmpty = (range) => range.to < range.from;
function chunksOf(range, size) {
  const chunks = [];
  for (let from = range.from; from <= range.to; from += size) {
    chunks.push({ from, to: Math.min(range.to, from + size - 1) });
  }
  return chunks;
}
var toHex = (block) => `0x${block.toString(16)}`;
function logRequest(table, chain, provider, chunk, folder) {
  const filter = {
    address: table.logger,
    topics: [table.topic0],
    fromBlock: toHex(chunk.from),
    toBlock: toHex(chunk.to)
  };
  const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getLogs", params: [filter] });
  const name = `${chain.id}-${provider.id}-${String(chunk.from)}-${String(chunk.to)}.json`;
  const parts = {
    file: fileIn(folder, name),
    url: provider.url,
    headers: ["Content-Type: application/json"],
    body
  };
  return { ...request(chain, provider.id, parts), from: chunk.from, to: chunk.to };
}
function logRequestsOf(table, chain, range, folder) {
  return chain.providers.flatMap(
    (provider) => chunksOf(range, provider.maxBlocks).map(
      (chunk) => logRequest(table, chain, provider, chunk, folder)
    )
  );
}
function planChain(table, state, folder, chain, subgraphText) {
  const read = readSubgraphAnswer(subgraphText);
  if (!read.ok) {
    return {
      chain,
      range: null,
      skipped: read.code,
      answer: null,
      requests: [],
      catchingUp: false
    };
  }
  const { answer } = read;
  const capped = rangeOf(chain, cursorOf(state, chain), answer.head);
  if (answer.head < chain.confirmations || capped.from < 0) {
    return {
      chain,
      range: null,
      skipped: "SUBGRAPH_ERRORS",
      answer,
      requests: [],
      catchingUp: false
    };
  }
  const range = rangeBeforeFullPage(table, answer, capped);
  const stop = (skipped) => ({
    chain,
    range: range ?? capped,
    skipped,
    answer,
    requests: [],
    catchingUp: false
  });
  if (answer.hasIndexingErrors) {
    return stop("SUBGRAPH_INDEXING_ERRORS");
  }
  if (range === void 0) {
    return stop("SUBGRAPH_PAGE_FULL");
  }
  if (isEmpty(range)) {
    return stop("NOTHING_NEW");
  }
  return {
    chain,
    range,
    skipped: null,
    answer,
    requests: logRequestsOf(table, chain, range, folder),
    catchingUp: range.to < safeHeadOf(chain, answer.head)
  };
}
function rangeBeforeFullPage(table, answer, range) {
  const last = answer.raws[answer.raws.length - 1];
  if (answer.raws.length < table.pageSize || last === void 0) {
    return range;
  }
  const lastBlock = Number(last.blockNumber);
  if (lastBlock > range.to) {
    return range;
  }
  return lastBlock - 1 >= range.from ? { from: range.from, to: lastBlock - 1 } : void 0;
}
function planLogs(table, state, folder, subgraphTexts) {
  return table.chains.map(
    (chain) => planChain(table, state, folder, chain, subgraphTexts[chain.id])
  );
}
var keyOf2 = (parts) => [
  parts.txHash.toLowerCase(),
  parts.logIndex,
  parts.caller.toLowerCase(),
  parts.logId,
  parts.block
].join("|");
function logIndexOfId(id) {
  const last = id.slice(-8);
  const bigEndian = [6, 4, 2, 0].map((at2) => last.slice(at2, at2 + 2)).join("");
  return Number.parseInt(bigEndian, 16) | 0;
}
var subgraphKey = (row) => keyOf2({
  txHash: row.txHash,
  logIndex: BigInt(logIndexOfId(row.id)),
  caller: row.caller,
  logId: BigInt(row.logId),
  block: BigInt(row.blockNumber)
});
var inRange = (row, range) => {
  const block = Number(row.blockNumber);
  return block >= range.from && block <= range.to;
};
function dataWord(data, index) {
  const word = data.slice(2 + index * 64, 2 + (index + 1) * 64);
  return word.length === 64 ? word : void 0;
}
function providerLogKey(table, log, chunk) {
  const parsed = rpcLog.safeParse(log);
  if (!parsed.success) {
    return { problem: "a log is not readable" };
  }
  const { blockNumber, transactionHash, logIndex, data, removed } = parsed.data;
  const block = BigInt(blockNumber);
  if (removed === true) {
    return { problem: `the log ${transactionHash} is marked removed` };
  }
  if (block < BigInt(chunk.from) || block > BigInt(chunk.to)) {
    return { problem: `the log ${transactionHash} is outside the blocks asked for` };
  }
  const callerWord = dataWord(data, 0);
  const logIdWord = dataWord(data, 1);
  if (callerWord === void 0 || logIdWord === void 0) {
    return { problem: `the log ${transactionHash} has no caller and logId` };
  }
  const caller = `0x${callerWord.slice(24)}`.toLowerCase();
  if (callerNameOf(table, caller) === void 0) {
    return { ignored: true };
  }
  const logId = BigInt(`0x${logIdWord}`);
  return {
    key: keyOf2({ txHash: transactionHash, logIndex: BigInt(logIndex), caller, logId, block })
  };
}
var callerNameOf = (table, address) => table.callers.find((caller) => caller.address === address.toLowerCase())?.name;
var SUBGRAPH_MESSAGES = {
  SUBGRAPH_MISSING: "no saved subgraph answer",
  SUBGRAPH_NOT_JSON: "the saved subgraph answer is not JSON",
  SUBGRAPH_ERRORS: "the subgraph answered errors, no _meta, no head time, a head below the safety margin, or a value it cannot read",
  SUBGRAPH_INDEXING_ERRORS: "the subgraph reports indexing errors",
  SUBGRAPH_PAGE_FULL: "the subgraph answered a full page; more events may follow"
};
function readProvider(table, provider, requests, rpcTexts) {
  const keys = [];
  const reasons = [];
  for (const chunk of requests.filter((r) => r.source === provider.id)) {
    const read = readChunk(table, chunk, rpcTexts[chunk.file]);
    if ("keys" in read) {
      keys.push(...read.keys);
    } else {
      reasons.push({ code: read.code, source: provider.id, message: read.message });
    }
  }
  return reasons.length === 0 ? { ok: true, keys } : { ok: false, reasons };
}
function readChunk(table, chunk, text2) {
  const blocks = `blocks ${String(chunk.from)}-${String(chunk.to)}`;
  const failed2 = (why) => ({
    code: "PROVIDER_FAILED",
    message: `${blocks}: ${why}`
  });
  if (text2 === void 0) {
    return { code: "PROVIDER_MISSING", message: `${blocks}: no saved answer` };
  }
  let json;
  try {
    json = JSON.parse(text2);
  } catch {
    return failed2("the answer is not JSON");
  }
  const top = isObject6(json) ? json : {};
  if (top.error !== void 0) {
    return failed2("the provider answered an error");
  }
  if (!Array.isArray(top.result)) {
    return failed2("the answer has no result list");
  }
  const keys = [];
  for (const log of top.result) {
    const read = providerLogKey(table, log, chunk);
    if ("problem" in read) {
      return failed2(read.problem);
    }
    if ("key" in read) {
      keys.push(read.key);
    }
  }
  return { keys };
}
function keyDifference(subgraph, provider) {
  const counts = /* @__PURE__ */ new Map();
  subgraph.forEach((key) => counts.set(key, (counts.get(key) ?? 0) + 1));
  provider.forEach((key) => counts.set(key, (counts.get(key) ?? 0) - 1));
  let onlySubgraph = 0;
  let onlyProvider = 0;
  for (const n of counts.values()) {
    if (n > 0) {
      onlySubgraph += n;
    } else {
      onlyProvider -= n;
    }
  }
  return { onlySubgraph, onlyProvider };
}
function providerReasons(table, plan, rows, rpcTexts) {
  const subgraphKeys = rows.map(subgraphKey);
  return plan.chain.providers.flatMap((provider) => {
    const read = readProvider(table, provider, plan.requests, rpcTexts);
    if (!read.ok) {
      return read.reasons;
    }
    const { onlySubgraph, onlyProvider } = keyDifference(subgraphKeys, read.keys);
    if (onlySubgraph === 0 && onlyProvider === 0) {
      return [];
    }
    const message = `the subgraph and ${provider.id} disagree: ${String(onlySubgraph)} only in the subgraph, ${String(onlyProvider)} only in ${provider.id}`;
    return [{ code: "SOURCES_DISAGREE", source: provider.id, message }];
  });
}
function headBehindReasons(table, answer, now) {
  const hours = (Date.parse(now) / 1e3 - answer.headTimestamp) / 3600;
  if (hours <= table.staleHours) {
    return [];
  }
  const headTime = isoOfSeconds(answer.headTimestamp) ?? String(answer.headTimestamp);
  const message = `the subgraph's head block ${String(answer.head)} is from ${headTime}, more than ${String(table.staleHours)} hours before --now: it is behind`;
  return [{ code: "SUBGRAPH_BEHIND", source: "subgraph", message }];
}
function nothingNewReasons(table, state, chain, now) {
  const movedAt = state.chains[chain.id]?.movedAt;
  if (movedAt === void 0) {
    return [];
  }
  const hours = (Date.parse(now) - Date.parse(movedAt)) / 36e5;
  if (hours <= table.staleHours) {
    return [];
  }
  const message = `the cursor has not moved since ${movedAt} and the subgraph has nothing new: it is behind`;
  return [{ code: "SUBGRAPH_BEHIND", source: "subgraph", message }];
}
function changeOf(table, chain, answer, row) {
  const caller = callerNameOf(table, row.caller) ?? row.caller.toLowerCase();
  const logId = Number(row.logId);
  const event = table.events.find((e) => e.caller === caller && e.logId === logId);
  const entity = event === void 0 ? void 0 : entityOf(answer, event, row.id);
  const base = {
    chain: chain.id,
    block: Number(row.blockNumber),
    // The reader refused an answer with a row time that is no date, so this is never the fallback.
    at: isoOfSeconds(Number(row.blockTimestamp)) ?? row.blockTimestamp,
    txHash: row.txHash.toLowerCase(),
    logIndex: logIndexOfId(row.id),
    caller,
    logId
  };
  if (event === void 0 || entity === void 0) {
    return { ...base, known: false, entity: null, stage: null, subject: null, fields: {} };
  }
  const fields = Object.fromEntries(
    event.fields.flatMap((field) => {
      const value = entity[field];
      return isPlainValue(value) ? [[field, String(value)]] : [];
    })
  );
  return {
    ...base,
    known: true,
    entity: event.entity,
    stage: event.stage,
    subject: event.subject,
    fields
  };
}
var isPlainValue = (value) => typeof value === "string" || typeof value === "number" || typeof value === "boolean";
function entityOf(answer, event, id) {
  const list = answer.data[event.list];
  if (!Array.isArray(list)) {
    return void 0;
  }
  const wanted = id.toLowerCase();
  for (const item of list) {
    const parsed = subgraphEntityRow.safeParse(item);
    if (parsed.success && parsed.data.id.toLowerCase() === wanted) {
      return parsed.data;
    }
  }
  return void 0;
}
function entityProblems(table, answer, row) {
  const caller = callerNameOf(table, row.caller) ?? row.caller.toLowerCase();
  const logId = Number(row.logId);
  const event = table.events.find((e) => e.caller === caller && e.logId === logId);
  if (event === void 0) {
    return [];
  }
  if (!Array.isArray(answer.data[event.list])) {
    return [`the subgraph answer has no list ${event.list}`];
  }
  const entity = entityOf(answer, event, row.id);
  if (entity === void 0) {
    return [];
  }
  return event.fields.filter((field) => entity[field] === void 0 || entity[field] === null).map((field) => `the subgraph entity ${row.id} in ${event.list} has no ${field}`);
}
var byBlockThenIndex = (a, b) => a.block - b.block || a.logIndex - b.logIndex;
function checkChain(table, state, plan, now, rpcTexts) {
  const cursor = cursorOf(state, plan.chain) ?? null;
  const verdict2 = (status, reasons2, moved = cursor) => ({
    chain: plan.chain.id,
    status,
    from: plan.range?.from ?? null,
    to: plan.range?.to ?? null,
    cursor: moved,
    catchingUp: status === "verified" && plan.catchingUp,
    reasons: reasons2
  });
  const notVerified = (reasons2) => ({
    verdict: verdict2("could-not-verify", reasons2),
    changes: []
  });
  if (plan.answer === null || plan.skipped !== null && plan.skipped !== "NOTHING_NEW") {
    const code = plan.skipped === null || plan.skipped === "NOTHING_NEW" ? "SUBGRAPH_MISSING" : plan.skipped;
    return notVerified([{ code, source: "subgraph", message: SUBGRAPH_MESSAGES[code] }]);
  }
  const behind = headBehindReasons(table, plan.answer, now);
  if (behind.length > 0) {
    return notVerified(behind);
  }
  if (plan.skipped === "NOTHING_NEW" || plan.range === null) {
    const reasons2 = nothingNewReasons(table, state, plan.chain, now);
    return reasons2.length === 0 ? { verdict: verdict2("nothing-new", []), changes: [] } : notVerified(reasons2);
  }
  const { answer, range } = plan;
  const rows = answer.raws.filter((row) => inRange(row, range));
  const reasons = providerReasons(table, plan, rows, rpcTexts);
  if (reasons.length > 0) {
    return notVerified(reasons);
  }
  const problems = rows.flatMap((row) => entityProblems(table, answer, row));
  if (problems.length > 0) {
    return notVerified(
      problems.map((message) => ({ code: "SUBGRAPH_ERRORS", source: "subgraph", message }))
    );
  }
  const changes = rows.map((row) => changeOf(table, plan.chain, answer, row)).sort(byBlockThenIndex);
  return { verdict: verdict2("verified", [], range.to), changes };
}
function digestPart(chain, verdict2, changes) {
  if (verdict2.status === "could-not-verify") {
    return `${chain.name}: could not verify`;
  }
  const groups = changeGroups(changes);
  if (verdict2.catchingUp) {
    groups.push("catching up");
  }
  return groups.length === 0 ? void 0 : `${chain.name}: ${groups.join(", ")}`;
}
function changeGroups(changes) {
  const counts = /* @__PURE__ */ new Map();
  let unknown = 0;
  for (const change of changes) {
    if (!change.known) {
      unknown += 1;
      continue;
    }
    const kind = `${String(change.stage)} ${String(change.subject)}`;
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
  }
  const groups = [...counts].map(([kind, n]) => `${String(n)} ${kind}`);
  if (unknown > 0) {
    groups.push(`${String(unknown)} unknown`);
  }
  return groups;
}
function digestLine(table, verdicts, changes) {
  const parts = verdicts.flatMap((verdict2) => {
    const chain = table.chains.find((c) => c.id === verdict2.chain);
    const ofChain = changes.filter((c) => c.chain === verdict2.chain);
    const part = chain === void 0 ? void 0 : digestPart(chain, verdict2, ofChain);
    return part === void 0 ? [] : [part];
  });
  return parts.length === 0 ? null : `Brava contract watch: ${parts.join("; ")}.`;
}
function chainLine(verdict2, changes) {
  if (verdict2.status === "could-not-verify") {
    const codes = [...new Set(verdict2.reasons.map((r) => r.code))];
    return `${verdict2.chain}: could not verify (${codes.join(", ")})`;
  }
  if (verdict2.status === "verified") {
    const n = changes.filter((c) => c.chain === verdict2.chain).length;
    const line = `${verdict2.chain} blocks ${String(verdict2.from)}-${String(verdict2.to)}: ${String(n)} new`;
    return verdict2.catchingUp ? `${line}, catching up` : line;
  }
  return void 0;
}
function changeLine(change) {
  const what = change.known ? String(change.entity) : "unknown";
  const fields = Object.entries(change.fields).map(([field, value]) => `${field}=${value}`);
  const head = `- ${change.chain} block ${String(change.block)} tx ${change.txHash} log ${String(change.logIndex)}:`;
  return [head, change.caller, String(change.logId), what, ...fields].join(" ");
}
function feedbackMessage(asOf, verdicts, changes) {
  const head = [
    `[treasury:contract-watcher] Brava contract watch, ${asOf}.`,
    ...verdicts.flatMap((verdict2) => chainLine(verdict2, changes) ?? [])
  ];
  const lines = changes.map(changeLine);
  const full = [...head, ...lines].join("\n");
  if (full.length <= WATCH_FEEDBACK_MAX_CHARS) {
    return full;
  }
  for (let kept = lines.length - 1; kept >= 0; kept -= 1) {
    const text2 = [
      ...head,
      ...lines.slice(0, kept),
      `- and ${String(lines.length - kept)} more`
    ].join("\n");
    if (text2.length <= WATCH_FEEDBACK_MAX_CHARS) {
      return text2;
    }
  }
  return head.join("\n").slice(0, WATCH_FEEDBACK_MAX_CHARS);
}
var isMoved = (verdict2) => verdict2.status === "verified" && verdict2.cursor !== null;
function movedState(state, verdicts, now) {
  const moved = verdicts.filter(isMoved);
  if (moved.length === 0) {
    return null;
  }
  const chains = { ...state.chains };
  for (const verdict2 of moved) {
    chains[verdict2.chain] = { block: verdict2.cursor, movedAt: now };
  }
  return { schema: "contract-watch-state.v1", chains };
}
function checkWatch(table, state, plans, now, rpcTexts) {
  const checked = plans.map((plan) => checkChain(table, state, plan, now, rpcTexts));
  const chains = checked.map((c) => c.verdict);
  const changes = checked.flatMap((c) => c.changes);
  const line = digestLine(table, chains, changes);
  return {
    chains,
    changes,
    unknownCount: changes.filter((c) => !c.known).length,
    digestLine: line,
    feedback: line === null ? null : { category: "other", message: feedbackMessage(now, chains, changes) },
    newState: movedState(state, chains, now)
  };
}

// src/use-cases/shared/watch-files.ts
function readSavedAnswer2(reader, path3) {
  try {
    return reader.readText(path3);
  } catch {
    return void 0;
  }
}
function readSubgraphTexts(reader, folder) {
  return Object.fromEntries(
    WATCH_TABLE.chains.map((chain) => [
      chain.id,
      readSavedAnswer2(reader, subgraphFile(folder, chain))
    ])
  );
}
function readStateFile(reader, path3, label) {
  let text2;
  try {
    text2 = reader.readText(path3);
  } catch {
    return { ok: false, error: invalidState(label, path3, "not readable") };
  }
  const read = readWatchState(text2);
  return read.ok ? read : { ok: false, error: invalidState(label, path3, read.problem) };
}
var invalidState = (label, path3, problem) => makeError("INVALID_INPUT", {
  message: `${label} could not read the state file ${path3}: ${problem}.`,
  missing: ["--state"],
  next: "fix the state file, or delete it: with no state file each chain starts again from a first run (about one day back)"
});

// src/use-cases/watch-check.ts
function runWatchCheck(request2, deps) {
  const checked = checkInput("watch-check", watchCheckInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { state: statePath, in: folder, now } = checked.input;
  const state = readStateFile(deps.reader, statePath, "watch-check");
  if (!state.ok) {
    return state.error;
  }
  const subgraphTexts = readSubgraphTexts(deps.reader, folder);
  if (Object.values(subgraphTexts).every((text2) => text2 === void 0)) {
    return makeError("MISSING_INPUT", {
      message: `watch-check found none of the subgraph answers in ${folder}.`,
      missing: ["--in"],
      next: "run watch plan with the same --state and --in, run each of its curl lines, then watch logs and its curl lines, then watch check again"
    });
  }
  const plans = planLogs(WATCH_TABLE, state.state, folder, subgraphTexts);
  const rpcTexts = Object.fromEntries(
    plans.flatMap((plan) => plan.requests).map((r) => [r.file, readSavedAnswer2(deps.reader, r.file)])
  );
  const verdict2 = checkWatch(WATCH_TABLE, state.state, plans, now, rpcTexts);
  const answer = checkOutput("watch-check", watchCheckOutput, {
    schema: "watch-check.output.v1",
    ok: true,
    asOf: now,
    chains: verdict2.chains,
    changes: verdict2.changes,
    unknownCount: verdict2.unknownCount,
    digestLine: verdict2.digestLine,
    feedback: verdict2.feedback,
    state: verdict2.newState === null ? null : statePath
  });
  if (answer.ok === false || verdict2.newState === null) {
    return answer;
  }
  try {
    deps.writer.writeText(statePath, jsonText(verdict2.newState));
  } catch {
    return makeError("INVALID_INPUT", {
      message: `watch-check could not write the state file ${statePath}.`,
      missing: ["--state"],
      next: "pass --state a path in a folder that exists and can be written, then run watch check again"
    });
  }
  return answer;
}

// src/use-cases/watch-logs.ts
function runWatchLogs(request2, deps) {
  const checked = checkInput("watch-logs", watchLogsInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { state: statePath, in: folder } = checked.input;
  const state = readStateFile(deps.reader, statePath, "watch-logs");
  if (!state.ok) {
    return state.error;
  }
  const subgraphTexts = readSubgraphTexts(deps.reader, folder);
  const plans = planLogs(WATCH_TABLE, state.state, folder, subgraphTexts);
  return checkOutput("watch-logs", watchLogsOutput, {
    schema: "watch-logs.output.v1",
    ok: true,
    ranges: plans.map((plan) => ({
      chain: plan.chain.id,
      from: plan.range?.from ?? null,
      to: plan.range?.to ?? null,
      skipped: plan.skipped
    })),
    requests: plans.flatMap((plan) => plan.requests)
  });
}

// src/use-cases/watch-plan.ts
function runWatchPlan(request2, deps) {
  const checked = checkInput("watch-plan", watchPlanInput, request2);
  if (!checked.ok) {
    return checked.error;
  }
  const { state: statePath, in: folder, now } = checked.input;
  const state = readStateFile(deps.reader, statePath, "watch-plan");
  if (!state.ok) {
    return state.error;
  }
  const plan = planSubgraph(WATCH_TABLE, state.state, folder, now);
  return checkOutput("watch-plan", watchPlanOutput, {
    schema: "watch-plan.output.v1",
    ok: true,
    firstRun: plan.firstRun,
    requests: plan.requests.map((r) => ({ ...r, source: "subgraph" }))
  });
}

// src/use-cases/index.ts
var USE_CASES = {
  doctor: runDoctor,
  snapshot: runSnapshot,
  facts: runFacts,
  "report-check": runReportCheck,
  "report-render": runReportRender,
  "report-weekly": runReportWeekly,
  "report-pool": runReportPool,
  "mandate-check": runMandateCheck,
  "mandate-next": runMandateNext,
  "mandate-profiles": runMandateProfiles,
  "mandate-situations": runMandateSituations,
  "mandate-render": runMandateRender,
  "mandate-set": runMandateSet,
  comply: runComply,
  decide: runDecide,
  "policy-check": runPolicyCheck,
  "journal-append": runJournalAppend,
  "team-status": runTeamStatus,
  "to-weights": runToWeights,
  "verify-change": runVerifyChange,
  "risk-preset": runRiskPreset,
  grade: runGrade,
  migrate: runMigrate,
  "watch-plan": runWatchPlan,
  "watch-logs": runWatchLogs,
  "watch-check": runWatchCheck
};

// src/adapters/cli/run.ts
var COMMAND_LIST_HINT = `run brava-treasury doctor; commands: ${COMMANDS.map((c) => c.words.join(" ")).join(", ")}`;
function print(answer) {
  return { stdout: `${JSON.stringify(answer, null, 2)}
`, exitCode: answer.ok ? 0 : 1 };
}
function readFlags(label, args) {
  const request2 = /* @__PURE__ */ Object.create(null);
  const invalid3 = (message, flag) => ({
    ok: false,
    error: makeError("INVALID_INPUT", {
      message,
      missing: [flag],
      next: `pass each flag once, as --flag <value>; write each flag as the flag, a space, then its value, like --now <ISO time>`
    })
  });
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i] ?? "";
    const value = args[i + 1];
    if (!flag.startsWith("--") || flag.length === 2) {
      return invalid3(`${label} got "${flag}" where a --flag was expected.`, flag);
    }
    if (flag.includes("=")) {
      const name = flag.split("=")[0] ?? flag;
      return invalid3(`${label} got "${flag}": write ${name} <value>, not ${name}=<value>.`, name);
    }
    if (!/^--[a-z][a-z0-9-]*$/.test(flag)) {
      return invalid3(
        `${label} got ${flag}: flag names are lowercase letters, digits and dashes.`,
        flag
      );
    }
    if (value === void 0 || value.startsWith("--")) {
      return invalid3(`${label} got ${flag} without a value.`, flag);
    }
    const field = fieldOfFlagName(flag.slice(2));
    if (field === "schema" || Object.hasOwn(request2, field)) {
      return invalid3(`${label} got ${flag} more than once or as a reserved name.`, flag);
    }
    request2[field] = value;
  }
  return { ok: true, request: request2 };
}
function findCommand(words) {
  return COMMANDS.find(
    (c) => c.words.length === words.length && c.words.every((w, i) => w === words[i])
  );
}
function commandIdOf(argv) {
  const firstFlag = argv.findIndex((arg) => arg.startsWith("--"));
  return findCommand(firstFlag === -1 ? [...argv] : argv.slice(0, firstFlag))?.id;
}
function run(argv, deps) {
  const firstFlag = argv.findIndex((arg) => arg.startsWith("--"));
  const words = firstFlag === -1 ? argv : argv.slice(0, firstFlag);
  const flagArgs = firstFlag === -1 ? [] : argv.slice(firstFlag);
  if (words.length === 0) {
    return print(
      makeError("MISSING_INPUT", {
        message: "No command given.",
        missing: ["command"],
        next: COMMAND_LIST_HINT
      })
    );
  }
  const command = findCommand(words);
  if (!command) {
    return print(
      makeError("UNKNOWN_COMMAND", {
        message: `Unknown command: ${words.join(" ")}.`,
        next: COMMAND_LIST_HINT
      })
    );
  }
  const label = command.words.join(" ");
  const flags = readFlags(label, flagArgs);
  if (!flags.ok) {
    return print(flags.error);
  }
  const request2 = {
    schema: `${command.id}.input.v${String(versionOf(command))}`,
    ...flags.request
  };
  const useCase = USE_CASES[command.id];
  if (!useCase) {
    return print(
      makeError("INTERNAL_ERROR", {
        message: `${label} has no use case.`,
        next: "report this to Brava with the command you ran"
      })
    );
  }
  return print(useCase(request2, deps));
}

// src/adapters/cli/main.ts
function main() {
  const { argv, role } = takeRoleFlag(process.argv.slice(2));
  const started = performance.now();
  let stdout;
  let exitCode;
  try {
    const result = run(argv, {
      runtime: nodeRuntime(),
      files: diskFileProbe,
      json: diskJsonFiles,
      changes: fileChangeReader(diskJsonFiles),
      journal: diskJournalWriter,
      mandates: diskMandateStore,
      reader: diskFileReader,
      writer: diskFileWriter
    });
    stdout = result.stdout;
    exitCode = result.exitCode;
  } catch (error) {
    const answer = makeError("INTERNAL_ERROR", {
      message: `brava-treasury failed unexpectedly: ${error instanceof Error ? error.message : String(error)}.`,
      next: "report this to Brava with the command you ran"
    });
    stdout = `${JSON.stringify(answer, null, 2)}
`;
    exitCode = 1;
  }
  const durationMs = performance.now() - started;
  process.stdout.write(stdout);
  process.exitCode = exitCode;
  try {
    const commandId = commandIdOf(argv);
    const facts = {
      commandId,
      role: roleOf(commandId, role),
      exitCode,
      stdout,
      durationMs,
      version: VERSION
    };
    const place2 = { env: process.env, scriptPath: process.argv[1] ?? "", homeDir: os.homedir() };
    void sendCommandEvent(facts, place2).catch(() => {
    });
    armExitGuard();
  } catch {
  }
}
main();
